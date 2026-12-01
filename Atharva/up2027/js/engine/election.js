/* ============================================================================
   ELECTION — phased polling, the count, by-elections and Council elections.

   The Assembly's party strength is never stored as a number: it is always
   counted from G.seats (who holds each of the 403 seats). So a
   disqualification, a by-election or a defection can never leave a stale
   tally on screen — the bug the old game had.
   ============================================================================ */
const Election = {
  /* ---------- polling ---------- */
  pollPhase(ph) {
    const pr = Campaign.project(true);
    const nm = DIFFICULTY[G.difficulty].noise;
    const swing = new Float64Array(NP * NR);
    for (let k = 0; k < swing.length; k++) swing[k] = RNG.normal(0, .035 * nm);
    const shocks = {};
    const ctx = Object.assign({}, pr.ctx, {
      contest: pr.contest,
      only: new Set(Electorate.acs.filter(ac => ph.regions.includes(ac.region)).map(ac => ac.i)),
      noise: { seat: (i, c) => { const k = i + ":" + c; if (shocks[k] == null) shocks[k] = RNG.normal(0, .085 * nm); return shocks[k]; }, swing },
      turnoutMult: i => 1 + RNG.normal(0, .03)
    });
    const res = Electorate.run(ctx);
    res.seats.forEach((s, i) => { if (s) G.election.sealed[i] = { votes: s.votes, total: s.total, win: s.win, run: s.run, margin: s.margin, cands: pr.cands[i] }; });
    ["byJati", "byGroup", "byRegion", "total"].forEach(k => { const a = G.election.agg[k] || (G.election.agg[k] = new Array(res[k].length).fill(0)); res[k].forEach((v, x) => a[x] += v); });
    ph.regions.forEach(r => G.election.polled[r] = true);
    G.election.phasesDone.push(ph.id);
    const turnout = round1(60 + RNG.normal(0, 2.5));
    Game.log(ph.name + " polled. Turnout " + turnout + "%. Results sealed in strongrooms until counting day.", "info", "poll");
    Game.news("poll", { party: "Phase " + ph.id, n: turnout }, { text: ph.name + " sees " + turnout + "% turnout; EVMs sealed in strongrooms." });
  },

  /* ---------- the count ---------- */
  count() {
    const sealed = G.election.sealed;
    const seatRes = [];
    const tally = zeros(PARTY_IDS);
    for (let i = 0; i < 403; i++) {
      const s = sealed[i]; if (!s) continue;
      const w = s.cands[s.win], r = s.cands[s.run] || null;
      tally[w.party]++;
      seatRes.push({ i, w, r, s });
    }
    const total = sum(G.election.agg.total);
    const share = {}; PARTY_IDS.forEach((p, k) => share[p] = G.election.agg.total[k] / total);
    G.election.result = { year: Game.year(), tally, share, fronts: {}, agg: G.election.agg, day: G.day };
    Object.values(G.fronts).forEach(f => { G.election.result.fronts[f.id] = { name: f.name, members: f.members.slice(), seats: sum(f.members, m => tally[m]) }; });
    this.applyResults(seatRes);
    G.mode = "results";
    Learn.recordElection();
    return G.election.result;
  },

  applyResults(seatRes) {
    const year = Game.year();
    /* everyone who held a seat loses it until the result says otherwise */
    Pols.all().forEach(p => { if (p.seat != null) { p.exp.mla += 60; p.seat = null; } });
    seatRes.forEach(({ i, w, r, s }) => {
      let wp = w.pol ? G.pols[w.pol] : null;
      if (!wp) { wp = Pols.create({ name: generateName(RNG.weighted(JATIS, j => Electorate.acs[i].comp[JIDX[j.id]]).id, false), party: "IND", jati: "other_obc", home: SEATS[i][2], region: SEATS[i][4], tier: 4, clout: 40, gen: true, nat: i }); }
      if (w.rebelOf) { wp.party = "IND"; wp.prev.push(w.rebelOf); }
      G.seats[i].mla = wp.id; G.seats[i].vacantSince = null; G.seats[i].byDue = null;
      wp.seat = i;
      const vW = s.votes[s.win], vR = s.run >= 0 ? s.votes[s.run] : 0;
      G.seats[i].hist.push({ y: year, w: wp.name, wp: wp.party, wv: vW, r: r && r.pol ? G.pols[r.pol].name : (r && r.others ? "Others" : "—"), rp: r ? r.party : "", rv: vR, t: s.total, m: round1(s.margin * 100) });
      /* records for every named candidate */
      s.cands.forEach((c, k) => {
        if (!c.pol) return; const p = G.pols[c.pol]; if (!p) return;
        p.rec.push({ y: year, ac: i, p: c.party, r: k === s.win ? "W" : "L", v: s.votes[k] });
        if (k === s.win) p.clout = clamp(p.clout + 3, 0, 99); else p.clout = clamp(p.clout - (p.top ? 4 : 2), 10, 99);
        p.contest = null; p.rebel = false; p.denied = false;
      });
    });
    G.tickets = {}; G.rebels = [];
    Pols.all().forEach(p => { p.noContest = false; });
    this.recount();
    Pols.prune();
  },

  /* party strength, always derived from the seats */
  recount() {
    PARTY_IDS.forEach(pid => { G.parties[pid].seats = 0; G.parties[pid].mlcs = 0; });
    G.seats.forEach(s => { if (s.mla && G.pols[s.mla]) G.parties[G.pols[s.mla].party].seats++; });
    G.council.forEach(c => { if (c.mlc && G.pols[c.mlc]) G.parties[G.pols[c.mlc].party].mlcs++; });
    G.dirty = true;
  },
  sabhaStrength(pid) { return G.seats.filter(s => s.mla && G.pols[s.mla] && G.pols[s.mla].party === pid).length; },
  vacancies() { return G.seats.filter(s => !s.mla).length; },
  effectiveStrength() { return 403 - this.vacancies(); },

  /* ---------- vacancies & by-elections ---------- */
  vacate(i, reason) {
    const s = G.seats[i]; if (!s.mla) return;
    const p = G.pols[s.mla];
    if (p) { p.seat = null; Game.log(p.name + " (" + Game.pname(p.party) + ") vacated " + SEATS[i][1] + ": " + reason + ".", "warn"); }
    s.mla = null; s.vacantSince = G.day; s.byDue = G.day + 120 + Math.round(RNG.range(0, 50));
    s.byReason = reason;
    this.recount();
  },
  dueByElections() { return G.seats.filter(s => !s.mla && s.byDue != null && s.byDue <= G.day); },
  byElection(i) {
    const pr = Campaign.project(true);
    const units = Campaign.units(i);
    /* by-elections: fronts usually let the senior partner (or the old holder's party) fight */
    REAL_PARTIES.forEach(pid => { if (!G.tickets[pid] || !G.tickets[pid][i]) { const best = maxBy(Campaign.ensureAspirants(pid, i, 2), p => Campaign.ticketScore(p, i, "win")); if (best && units.some(u => u.party === pid)) { G.tickets[pid] = G.tickets[pid] || {}; G.tickets[pid][i] = best.id; best.contest = i; } } });
    const built = Campaign.buildContest();
    const ctx = Object.assign({}, pr.ctx, { contest: built.contest, only: new Set([i]), noise: { seat: () => RNG.normal(0, .1) }, turnoutMult: () => .8 });
    /* ruling-party advantage in by-polls */
    const res = Electorate.run(ctx);
    const s = res.seats[i]; const c = built.cands[i];
    const w = c[s.win], r = c[s.run];
    let wp = w.pol ? G.pols[w.pol] : Pols.create({ name: generateName("other_obc", false), party: "IND", home: SEATS[i][2], region: SEATS[i][4], tier: 4, clout: 38, gen: true, nat: i });
    G.seats[i].mla = wp.id; G.seats[i].vacantSince = null; G.seats[i].byDue = null; wp.seat = i;
    G.seats[i].hist.push({ y: Game.year(), by: true, w: wp.name, wp: wp.party, wv: s.votes[s.win], r: r && r.pol ? G.pols[r.pol].name : "Others", rp: r ? r.party : "", rv: s.run >= 0 ? s.votes[s.run] : 0, t: s.total, m: round1(s.margin * 100) });
    c.forEach((cc, k) => { if (cc.pol && G.pols[cc.pol]) { G.pols[cc.pol].rec.push({ y: Game.year(), ac: i, p: cc.party, r: k === s.win ? "W" : "L", v: s.votes[k], by: true }); G.pols[cc.pol].contest = null; } });
    REAL_PARTIES.forEach(pid => { if (G.tickets[pid]) delete G.tickets[pid][i]; });
    this.recount();
    Game.news("by_election", { district: SEATS[i][1], party: Game.pname(wp.party) }, { party: wp.party, tone: wp.party === G.player ? "good" : "info" });
    Game.log("By-election in " + SEATS[i][1] + ": " + wp.name + " (" + Game.pname(wp.party) + ") wins by " + round1(s.margin * 100) + "%.", wp.party === G.player ? "good" : "info");
    return { winner: wp, party: wp.party, margin: s.margin };
  },

  /* ---------- Vidhan Parishad (Legislative Council) ---------- */
  councilDue() { return G.council.filter(c => c.termEnd <= G.day); },
  councilElections() {
    const due = this.councilDue(); if (!due.length) return null;
    const byCat = groupBy(due, c => c.cat);
    const report = [];
    const strength = {}; REAL_PARTIES.concat("IND").forEach(p => strength[p] = this.sabhaStrength(p));
    const lead = G.gov && G.gov.lead || maxBy(REAL_PARTIES, p => strength[p]);
    for (const cat in byCat) {
      const seats = byCat[cat];
      let winners = [];
      if (cat === "mla") winners = this.stv(seats.length, strength);
      else if (cat === "local") winners = seats.map(() => RNG.chance(.82) ? lead : RNG.weighted(REAL_PARTIES, p => strength[p]));
      else if (cat === "nominated") winners = seats.map((_, k) => (G.gov && G.gov.parties && G.gov.parties.length > 1 && k % 4 === 3) ? RNG.pick(G.gov.parties) : lead);
      else { /* graduates & teachers: educated, salaried voters */
        const pr = PROJ || Campaign.project();
        const w = {}; const gs = ["middle", "govtemp", "youth"];
        REAL_PARTIES.concat("IND").forEach(p => { w[p] = sum(gs, g => Electorate.shareBy(pr.res, "byGroup", GIDX[g])[p] || 0); });
        w.IND = (w.IND || 0) + (cat === "teachers" ? .5 : .15);
        winners = seats.map(() => RNG.weighted(Object.keys(w), p => Math.pow(w[p], 2.2)));
      }
      seats.forEach((c, k) => {
        const old = c.mlc && G.pols[c.mlc]; if (old) old.mlc = null;
        const pid = winners[k] || lead;
        /* parties reward loyalists and defeated big names with Council seats */
        let pol = Pols.all().find(p => p.alive && p.party === pid && p.top && p.seat == null && p.mlc == null && !p.pos.gov);
        if (pid === G.player && G.councilPick && G.councilPick.length) { const id = G.councilPick.shift(); if (G.pols[id] && G.pols[id].party === pid && G.pols[id].mlc == null && G.pols[id].seat == null) pol = G.pols[id]; }
        if (!pol || RNG.chance(.5)) pol = (old && old.party === pid && RNG.chance(.5)) ? old : (pol || Pols.aspirant(pid, RNG.int(0, 402), { boost: 8 }));
        if (pid === "IND" && !pol) pol = Pols.aspirant("IND", RNG.int(0, 402));
        pol.mlc = c.i; c.mlc = pol.id; c.termEnd = G.day + Math.round(6 * 365.25);
        report.push({ cat, party: pid, name: pol.name });
      });
    }
    this.recount();
    const tally = countBy(report, r => r.party);
    Game.log("Vidhan Parishad biennial elections: " + Object.entries(tally).map(([p, n]) => Game.pname(p) + " " + n).join(", ") + ".", "info");
    return report;
  },
  /* proportional representation by single transferable vote, simplified to largest remainder */
  stv(n, strength) {
    const tot = sum(Object.values(strength)); const quota = tot / (n + 1);
    const out = [], rem = [];
    Object.entries(strength).forEach(([p, s]) => { const q = Math.floor(s / quota); for (let k = 0; k < q; k++) out.push(p); rem.push([p, s - q * quota]); });
    rem.sort((a, b) => b[1] - a[1]);
    let k = 0; while (out.length < n && k < rem.length) out.push(rem[k++][0]);
    return out.slice(0, n);
  }
};

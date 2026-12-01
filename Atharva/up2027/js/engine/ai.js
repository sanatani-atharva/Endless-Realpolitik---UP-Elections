/* ============================================================================
   AI — the other parties play the same game you do, through the same
   functions your buttons call. Each picks a STRATEGY (an "arm") at the start
   of a campaign by Thompson sampling over what has worked before — in this
   browser and, if community sync is on, across every player. Then, every
   turn, it spends capital and money where the seat maths says it matters.
   ============================================================================ */
const AI_ARMS = {
  core:      { name: "Consolidate the core",  jati: 1.4, region: .8, group: .6, attack: .5, polarise: .6, booth: 1.2, poach: .6, ally: .8 },
  expand:    { name: "Social engineering",     jati: 1.6, region: .9, group: .8, attack: .4, polarise: .2, booth: .8, poach: 1.2, ally: 1 },
  polarise:  { name: "Polarise the contest",   jati: .7,  region: 1, group: .4, attack: 1, polarise: 1.8, booth: .9, poach: .6, ally: .6 },
  welfare:   { name: "Welfare & promises",     jati: .6,  region: .8, group: 1.6, attack: .5, polarise: .2, booth: .8, poach: .6, ally: .8, promise: 1.6 },
  poachwar:  { name: "Poach-and-grow",         jati: .9,  region: .8, group: .6, attack: .6, polarise: .3, booth: .7, poach: 2.2, ally: 1 },
  alliance:  { name: "Alliance maximiser",     jati: .9,  region: .9, group: .7, attack: .6, polarise: .3, booth: .9, poach: .8, ally: 2 },
  ground:    { name: "Ground game",            jati: .8,  region: 1.4, group: .6, attack: .3, polarise: .3, booth: 2, poach: .5, ally: .8 }
};

const AI = {
  pickArms() {
    REAL_PARTIES.forEach(pid => {
      if (pid === G.player) return;
      const P = G.parties[pid];
      P.ai.arm = Learn.pickArm(pid);
      P.ai.aggr = .8 + .4 * RNG.next();
      P.ai.poach = AI_ARMS[P.ai.arm].poach;
      P.ai.startSeats = PROJ ? PROJ.seats[pid] : 0;
    });
  },
  /* where does this party gain the most seats per unit of effort? */
  elasticity(pid) {
    const pr = PROJ || Campaign.project();
    const el = Electorate.elasticity(pr.res, pr.contest, PIDX[pid]);
    const jati = {}, region = {}, group = {};
    JATI_IDS.forEach((j, k) => { let t = 0; for (let ri = 0; ri < NR; ri++) t += el.byRJ[ri * NJ + k]; jati[j] = t; });
    REGION_IDS.forEach((r, ri) => { let t = 0; for (let k = 0; k < NJ; k++) t += el.byRJ[ri * NJ + k]; region[r] = t; });
    GROUP_IDS.forEach((g, k) => group[g] = el.byG[k]);
    const norm = o => { const m = Math.max(1e-9, ...Object.values(o)); for (const k in o) o[k] /= m; return o; };
    return { jati: norm(jati), region: norm(region), group: norm(group) };
  },

  campaignTurn(pid) {
    this.spend(pid);
    this.payroll(pid);
    Poach.aiTurn(pid);
    if (G.week <= DEADLINES.alliance) this.allianceMoves(pid);
  },
  /* spend this turn's capital where the seat maths says it matters (also the player's "auto-campaign") */
  spend(pid) {
    const P = G.parties[pid]; const arm = AI_ARMS[P.ai.arm || "core"];
    const skill = DIFFICULTY[G.difficulty].aiSkill;
    const el = P.ai.el = this.elasticity(pid);
    const open = r => !G.election.polled[r];
    const regs = REGION_IDS.filter(open);
    const out = [];
    if (!regs.length) return out;
    /* manifesto early on */
    if (G.week <= 6 && P.manifesto.length < 7 && (pid === G.player || RNG.chance(.6))) {
      const pl = maxBy(PLANKS.filter(x => !P.manifesto.includes(x.id)), x => this.plankValue(pid, x, el) * (arm.promise || 1) + RNG.normal(0, .3));
      if (pl && this.plankValue(pid, pl, el) > .15) Campaign.act(pid, "promise", { plank: pl.id });
    }
    let guard = 0;
    while (P.capital >= 2 && guard++ < 12) {
      const opts = [];
      const topR = sortBy(regs, r => el.region[r] + RNG.normal(0, .15 / skill), true)[0];
      const topJ = sortBy(JATI_IDS, j => el.jati[j] + RNG.normal(0, .15 / skill), true)[0];
      const topG = sortBy(GROUP_IDS, g => el.group[g] + RNG.normal(0, .15 / skill), true)[0];
      const tier = P.fund > 120 ? 3 : P.fund > 25 ? 2 : 1;
      opts.push({ a: "rally", o: { region: topR, tier, leader: (maxBy(Pols.top(pid), l => Pols.competence(l).regions[topR] + l.orat) || {}).id }, w: arm.region * el.region[topR] * 1.1 });
      opts.push({ a: "sammelan", o: { jati: topJ }, w: arm.jati * el.jati[topJ] });
      opts.push({ a: "outreach", o: { group: topG }, w: arm.group * el.group[topG] * .9 });
      opts.push({ a: "booth", o: { region: topR }, w: arm.booth * el.region[topR] * (G.week >= 5 ? 1.2 : .6) });
      const rival = this.mainRival(pid);
      if (rival) opts.push({ a: "attack", o: { party: rival }, w: arm.attack * .6 });
      if (Math.abs(PARTIES[pid].ideology.hindutva) > .3) opts.push({ a: "polarise", o: {}, w: arm.polarise * .55 });
      const tourist = Pols.top(pid).find(l => l.tourDay !== G.day);
      if (tourist) { const r = maxBy(regs, r => el.region[r] * Pols.competence(tourist).regions[r]); opts.push({ a: "tour", o: { leader: tourist.id, region: r }, w: .9 * el.region[r] }); }
      if (P.fund > 80) opts.push({ a: "ads", o: {}, w: .5 });
      if (P.fund > 15) opts.push({ a: "social", o: {}, w: .45 });
      const pick = RNG.weighted(opts, x => Math.pow(Math.max(.01, x.w), 1.5 * skill));
      const cost = Campaign.actionCost(pid, pick.a, pick.o);
      if (cost.fund > P.fund * .25 && pick.a !== "attack") { if (P.capital < 4) break; pick.o.tier = 1; }
      const r = Campaign.act(pid, pick.a, pick.o);
      if (out) out.push(r.ok ? r.msg : null);
      if (!r.ok) { if (/funds/.test(r.msg) || guard > 8) break; }
    }
    return out;
  },
  mainRival(pid) {
    if (!PROJ) return null;
    return maxBy(REAL_PARTIES.filter(p => p !== pid && !Fronts.allied(p, pid)), p => PROJ.seats[p] + 30 * (p === G.player ? 1 : 0) * DIFFICULTY[G.difficulty].aiSkill);
  },
  plankValue(pid, pl, el) {
    const fit = 1 - Fronts.plankDist(pid, pl) * 2;
    let ap = 0; for (const j in pl.appeal.jati || {}) ap += (el.jati[j] || 0) * pl.appeal.jati[j]; for (const g in pl.appeal.groups || {}) ap += (el.group[g] || 0) * pl.appeal.groups[g];
    return .25 * ap + .5 * fit - pl.cost / 120;
  },
  payroll(pid) {
    const P = G.parties[pid];
    Pols.top(pid).forEach(l => {
      const f = Pols.fairSalary(l);
      if (l.salary < f * .95 && P.fund > 20) l.salary = round2(f);
      if (l.happy < 35 && P.fund > 40 && !l.pos.wr && P.wr.members.length < WR_SIZE) Parties.addToWarRoom(pid, l.id);
    });
  },

  /* alliance diplomacy before the seat-sharing deadline */
  allianceMoves(pid) {
    const P = G.parties[pid]; const arm = AI_ARMS[P.ai.arm || "core"];
    if (!RNG.chance(.25 * arm.ally * DIFFICULTY[G.difficulty].aiTempo)) return;
    const f = Fronts.of(pid);
    const pw = Fronts.power(pid);
    /* small solo parties look for a big partner */
    if (!f && pw.bp < 12) {
      const options = Object.values(G.fronts).filter(fr => fr.leader !== G.player && Fronts.compat(pid, fr.leader) > -.2).map(fr => ({ fr, need: Fronts.demand(pid, fr.leader, fr.members) }));
      const solos = REAL_PARTIES.filter(p => p !== pid && !Fronts.of(p) && p !== G.player && Fronts.power(p).bp > pw.bp * 2 && Fronts.compat(pid, p) > 0);
      const best = maxBy(options, o => Fronts.compat(pid, o.fr.leader) * 10 + o.need / 5);
      if (best) {
        const offer = { seats: Math.round(best.need * .9) };
        const joinerOK = Fronts.evaluate(pid, best.fr.leader, offer, best.fr.members).ok;
        const leaderNeeds = (PROJ.fronts[best.fr.id] || 0) < 235 || RNG.chance(.25);
        if (joinerOK && leaderNeeds) { Fronts.join(pid, best.fr.id, offer); return; }
      }
      if (solos.length && RNG.chance(.4)) { const s = RNG.pick(solos); const offer = { seats: Fronts.demand(pid, s) }; if (Fronts.evaluate(pid, s, offer).ok && Fronts.evaluate(s, s, {}).score > -50) { Fronts.pact(s, pid, offer); return; } }
    }
    /* unhappy partners may walk (and they sometimes shop around) */
    if (f && f.leader !== pid && (f.sat[pid] || 60) < 30 && RNG.chance(.35)) {
      const other = Object.values(G.fronts).find(fr => fr.id !== f.id && fr.leader !== G.player && Fronts.compat(pid, fr.leader) > -.1);
      if (other) { G.parties[pid].ai.mem["burned_" + f.leader] = (G.parties[pid].ai.mem["burned_" + f.leader] || 0) + .5; Fronts.join(pid, other.id, { seats: Fronts.demand(pid, other.leader, other.members) }); }
      else Fronts.leave(pid, "seat-sharing talks collapsed");
      return;
    }
    /* front leaders court small solo parties (including the player) */
    if (f && f.leader === pid) {
      const targets = REAL_PARTIES.filter(p => !Fronts.of(p) && Fronts.compat(pid, p) > -.1 && p !== "BSP");
      const t = maxBy(targets, p => Fronts.power(p).captive * 100 + Fronts.power(p).strongholds - Fronts.ideoDist(p, pid) * 20);
      if (!t) return;
      const offer = { seats: Fronts.demand(t, pid, f.members), ministries: 1 };
      if (t === G.player) {
        if (!G.inbox.some(i => i.type === "ally_offer" && i.by === pid)) G.inbox.push({ id: seqId("i"), type: "ally_offer", by: pid, front: f.id, offer, day: G.day, expires: G.day + 14 });
      } else if (Fronts.evaluate(t, pid, offer, f.members).ok) Fronts.join(t, f.id, offer);
    }
  },

  /* ---------- between elections ---------- */
  governTurn(pid) {
    const P = G.parties[pid];
    const ruling = Game.isRuling(pid);
    this.payroll(pid);
    P.ai.el = this.elasticity(pid);
    let guard = 0;
    while (P.capital >= 6 && guard++ < 2) {
      const g = maxBy(GROUP_IDS, x => P.ai.el.group[x] - Parties.mood(pid, "group", x) / 20 + RNG.normal(0, .2));
      const r = maxBy(REGION_IDS, x => P.ai.el.region[x] + RNG.normal(0, .2));
      if (!ruling && P.seats >= 3 && RNG.chance(.3)) Campaign.act(pid, "protest", { group: g });
      else if (RNG.chance(.5)) Campaign.act(pid, "padyatra", { region: r });
      else Campaign.act(pid, "sammelan", { jati: maxBy(JATI_IDS, j => P.ai.el.jati[j] + RNG.normal(0, .2)) });
    }
    Poach.aiTurn(pid);
    /* opposition pressure on a weak government */
    if (!ruling && G.gov && G.gov.formed && Gov.govSeats() < Gov.majority() + 4 && G.gov.stability < 35 && P.seats >= 30 && RNG.chance(.15)) Gov.noConfidence(pid);
    /* late in the term, start building fronts again */
    if (G.month >= 44) this.allianceMoves(pid);
  }
};

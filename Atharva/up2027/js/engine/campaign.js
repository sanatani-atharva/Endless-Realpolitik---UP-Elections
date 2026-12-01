/* ============================================================================
   CAMPAIGN — who stands where, what parties do every turn, projections and
   polls. All parties (player and AI) use exactly these functions.
   ============================================================================ */
let PROJ = null;     /* current projection (not saved; rebuilt on load) */
const FATIGUE = { day: -1, m: {} };   /* diminishing returns within one turn (not saved) */
const DEFAULT_CONTEST_N = { BJP: 403, SP: 403, BSP: 403, INC: 403, RLD: 55, SBSP: 60, NISHAD: 45, ADS: 60, ADK: 35, JDL: 25, AIMIM: 95, ASP: 110 };
const POLL_AGENCIES = ["Janmat Insights", "Lok Survey Bureau", "Prashna Analytics", "Bharat Pulse", "Awadh Data Lab", "Ganga-Yamuna Research"];

const ACTIONS = [
  { id: "rally", name: "Rally", icon: "📢", when: "both", target: "region", tiers: ["Nukkad sabha", "Big rally", "Mega rally"], desc: "Crowds, speeches, headlines. Stronger with a good regional in-charge and a star speaker." },
  { id: "sammelan", name: "Caste Sammelan", icon: "🤝", when: "both", target: "jati", desc: "A community convention led by a leader the community trusts. Rival communities may resent it." },
  { id: "outreach", name: "Group Outreach", icon: "🎯", when: "both", target: "group", desc: "Kisan chaupal, Yuva samvad, Mahila samvad, Vyapari sammelan…" },
  { id: "booth", name: "Booth Management", icon: "🗳️", when: "both", target: "region", desc: "Panna pramukhs and door-to-door work. Builds a ground game that turns out your voters on polling day." },
  { id: "tour", name: "Star Campaigner Tour", icon: "🚁", when: "campaign", target: "leader_region", desc: "Send one of your top leaders to tour a region. Each leader can tour once per week." },
  { id: "social", name: "Social Media Blitz", icon: "📱", when: "both", target: "state", desc: "Reels, WhatsApp groups and influencers. Strong with the young." },
  { id: "ads", name: "Ad Campaign", icon: "📺", when: "campaign", target: "state", desc: "TV, print and hoardings across the state. Expensive." },
  { id: "attack", name: "Attack a Rival", icon: "⚔️", when: "both", target: "party", desc: "Go after a rival on corruption, caste or law & order. Can backfire." },
  { id: "polarise", name: "Ideological Mobilisation", icon: "🔥", when: "both", target: "state", desc: "Rally your ideological base hard. Consolidates your core — and the other side's." },
  { id: "promise", name: "Manifesto Promise", icon: "📜", when: "campaign", target: "plank", desc: "Add a plank to your manifesto. Popular now, but you will be judged on delivery." },
  { id: "padyatra", name: "Padyatra / Yatra", icon: "🚶", when: "govern", target: "region", desc: "A month-long march through a region. Slow, cheap, durable." },
  { id: "protest", name: "Andolan against Govt", icon: "✊", when: "govern", target: "group", oppOnly: true, desc: "Take a public grievance to the streets. Hurts the government, energises your cadre." },
  { id: "scheme", name: "Launch Govt Scheme", icon: "🏛️", when: "govern", target: "group", govOnly: true, desc: "Use the state exchequer for a targeted welfare scheme (₹ thousands of crore)." }
];
const JATI_RIVALRY = { yadav: ["kurmi", "maurya", "lodh", "nishad", "pal", "rajbhar"], jatav: ["pasi", "valmiki", "other_sc"], pasi: ["jatav"], kurmi: ["yadav"], brahmin: ["thakur"], thakur: ["brahmin"], jat: ["gujjar", "jatav"], ashraf: ["pasmanda"], pasmanda: ["ashraf"] };

const Campaign = {
  /* ---------- who contests where ---------- */
  contestSeats(pid) {
    const P = G.parties[pid];
    if (P.front) return null;                       /* fronts decide via owner map */
    const n = P.contestN != null ? P.contestN : DEFAULT_CONTEST_N[pid] || 50;
    if (n >= 403) return null;                      /* null = everywhere */
    if (P._contestCache && P._contestCache.set instanceof Set && P._contestCache.n === n && P._contestCache.day === G.day) return P._contestCache.set;
    const pi = PIDX[pid];
    const str = PROJ && PROJ.str;
    const order = Electorate.acs.map(ac => ({ i: ac.i, s: str ? str[ac.i * NP + pi] : hash01(pid + ac.i) })).sort((a, b) => b.s - a.s);
    const set = new Set(order.slice(0, n).map(o => o.i));
    P._contestCache = { n, day: G.day, set };
    return set;
  },
  /* contesting units in a seat: [{party, mem:[...], front}] */
  units(i) {
    const out = [], seen = new Set();
    Object.values(G.fronts).forEach(f => {
      const own = Fronts.ownerOf(f, i);
      out.push({ party: own, mem: f.members.filter(m => m !== own), front: f.id });
      f.members.forEach(m => seen.add(m));
    });
    REAL_PARTIES.forEach(pid => {
      if (seen.has(pid)) return;
      const set = this.contestSeats(pid);
      if (!set || set.has(i)) out.push({ party: pid, mem: [], front: null });
    });
    return out;
  },
  contests(pid, i) { return this.units(i).some(u => u.party === pid); },

  /* ---------- candidates ---------- */
  candidate(pid, i) {
    const id = G.tickets[pid] && G.tickets[pid][i];
    if (id && G.pols[id] && G.pols[id].party === pid && G.pols[id].alive) return G.pols[id];
    /* default before tickets are given: the natural claimant */
    const mla = G.seats[i].mla && G.pols[G.seats[i].mla];
    if (mla && mla.party === pid && mla.contest == null) return mla;
    return null;
  },
  claimants(pid, i) { /* aspirants for a ticket */
    const ac = Electorate.acs[i];
    const list = Pols.all().filter(p => p.alive && p.party === pid && (p.nat === i || p.contest === i) && !(p.contest != null && p.contest !== i) && (ac.res === "GEN" || JATIS.find(j => j.id === p.jati).bloc === "sc"));
    return list;
  },
  ensureAspirants(pid, i, n = 3) {
    let list = this.claimants(pid, i);
    while (list.length < n) { Pols.aspirant(pid, i); list = this.claimants(pid, i); }
    return list;
  },
  ticketScore(p, i, strategy = "win", pid) {
    const ac = Electorate.acs[i];
    let s = p.clout + 120 * ac.comp[JIDX[p.jati]] + p.money * .6 + Pols.wins(p) * 4 + (p.top ? 25 : 0);
    if (p.seat === i) s += 8;
    if (strategy === "loyal") s += p.loyal * .6;
    if (strategy === "balance" && pid) s += this.repGap(pid, p.jati) * 260;
    return s;
  },
  repGap(pid, jati) { /* how under-represented a jati is in this party's tickets vs the state */
    const t = G.tickets[pid] || {}; const ids = Object.values(t); if (!ids.length) return 0;
    const c = ids.filter(id => G.pols[id] && G.pols[id].jati === jati).length / ids.length;
    return JATIS.find(j => j.id === jati).share / 100 - c;
  },
  giveTicket(pid, i, polId) {
    G.tickets[pid] = G.tickets[pid] || {};
    const prev = G.tickets[pid][i];
    if (prev && G.pols[prev] && G.pols[prev].contest === i) G.pols[prev].contest = null;
    const p = G.pols[polId];
    if (p.contest != null && p.contest !== i && G.tickets[pid][p.contest] === polId) delete G.tickets[pid][p.contest];
    G.tickets[pid][i] = polId; p.contest = i; p.denied = false; G.dirty = true;
  },
  autoTickets(pid, strategy = "win", onlyEmpty = true) {
    G.tickets[pid] = G.tickets[pid] || {};
    for (const ac of Electorate.acs) {
      const i = ac.i;
      if (!this.contests(pid, i)) { if (G.tickets[pid][i] && !this.isLeaderSeat(pid, i)) { const p = G.pols[G.tickets[pid][i]]; if (p) p.contest = null; delete G.tickets[pid][i]; } continue; }
      if (onlyEmpty && G.tickets[pid][i] && G.pols[G.tickets[pid][i]] && G.pols[G.tickets[pid][i]].party === pid) continue;
      const cl = this.ensureAspirants(pid, i, 2).filter(p => p.contest == null || p.contest === i);
      const best = maxBy(cl, p => this.ticketScore(p, i, strategy, pid));
      if (best) this.giveTicket(pid, i, best.id);
    }
  },
  isLeaderSeat(pid, i) { const id = G.tickets[pid] && G.tickets[pid][i]; return !!(id && G.pols[id] && G.pols[id].top); },
  /* tickets finalised: anyone who expected one and did not get it is "denied" */
  finaliseTickets() {
    REAL_PARTIES.forEach(pid => {
      this.autoTickets(pid, "win", true);
      Pols.mlas(pid).forEach(m => { if (m.contest == null && !m.top) { m.denied = true; m.happy = Math.max(0, m.happy - 30); } });
    });
    this.spawnRebels();
  },
  spawnRebels() {
    G.rebels = [];
    Pols.all().forEach(p => {
      if (!p.alive || !p.denied || p.contest != null || p.seat == null) return;
      const i = p.seat;
      const chance = clamp((p.clout - 35) / 60 + (p.amb - 50) / 150 - (p.loyal - 50) / 120, 0, .7);
      if (RNG.chance(chance)) { p.rebel = true; G.rebels.push({ pol: p.id, i, of: p.party }); Game.news("rebel_contest", { leader: p.name, district: SEATS[i][2] }, { party: p.party, tone: "warn" }); }
    });
  },

  /* top leaders: auto-pick a safe seat (PDF: "generally they fight from safe seats") */
  safeSeatFor(p) {
    const pid = p.party;
    const cand = Electorate.acs.filter(ac => this.contests(pid, ac.i) && (ac.res === "GEN" || JATIS.find(j => j.id === p.jati).bloc === "sc") && !(G.tickets[pid] && G.tickets[pid][ac.i] && G.pols[G.tickets[pid][ac.i]] && G.pols[G.tickets[pid][ac.i]].top && G.tickets[pid][ac.i] !== p.id));
    if (!cand.length) return null;
    const pi = PIDX[pid];
    return maxBy(cand, ac => {
      const s = PROJ && PROJ.res && PROJ.res.seats[ac.i] ? PROJ.res.seats[ac.i] : null;
      let marg = 0;
      if (s) { const ci = PROJ.cands[ac.i].findIndex(c => c.party === pid); marg = ci >= 0 ? (s.votes[ci] - Math.max(...s.votes.filter((v, k) => k !== ci))) / s.total : -.3; }
      return marg * 100 + (ac.i === p.nat ? 6 : 0) + (ac.district === p.home ? 4 : 0) + (ac.region === p.region ? 2 : 0) + 30 * ac.comp[JIDX[p.jati]];
    }).i;
  },
  assignLeaderSeat(p, i) {
    if (i == null) { if (p.contest != null && G.tickets[p.party] && G.tickets[p.party][p.contest] === p.id) delete G.tickets[p.party][p.contest]; p.contest = null; p.noContest = true; G.dirty = true; return; }
    p.noContest = false;
    this.giveTicket(p.party, i, p.id);
  },
  autoLeaderSeats(pid, onlyUnset = true) {
    Pols.top(pid).forEach(p => {
      if (onlyUnset && (p.contest != null || p.noContest)) return;
      /* national figures in Parliament usually stay out unless they are the CM face */
      if (["MP", "RS"].includes(p.houseAtStart) && p.pos.wr !== "cmface" && p.seat == null) { p.noContest = true; return; }
      if (p.mlc != null && p.pos.wr !== "cmface" && p.seat == null && RNG.chance(.6)) { p.noContest = true; return; }
      const i = this.safeSeatFor(p);
      if (i != null) this.assignLeaderSeat(p, i);
    });
  },

  /* ---------- turning all of this into model input ---------- */
  quality(p, i) {
    if (!p) return -0.08;
    let q = .004 * (p.clout - 50) + Math.min(.04, p.money * .002);
    if (p.seat === i) q += .03;
    if (p.top) q += p.tier === 1 ? .22 : p.tier === 2 ? .12 : .06;
    if (G.day - p.joined < 120 && p.prev.length) q -= .04;
    return q;
  },
  buildContest() {
    const contest = new Array(403), cands = new Array(403);
    const stars = {};   /* seat → {party: bonus} for the neighbour ripple */
    for (const ac of Electorate.acs) {
      const i = ac.i, row = [], info = [];
      this.units(i).forEach(u => {
        const p = this.candidate(u.party, i);
        const tau = u.mem.length ? clamp(.88 - .3 * avg(u.mem, m => Fronts.ideoDist(m, u.party)) * 2, .45, .9) : .75;
        const q = this.quality(p, i);
        row.push({ p: PIDX[u.party], mem: u.mem.map(m => PIDX[m]), q, j: p ? JIDX[p.jati] : -1, rebelOf: -1, tau });
        info.push({ party: u.party, pol: p ? p.id : null, front: u.front });
        if (p && p.top && p.tier <= 2) (stars[i] = stars[i] || {})[u.party] = Math.max((stars[i] || {})[u.party] || 0, q);
      });
      (G.rebels || []).filter(r => r.i === i).forEach(r => {
        const p = G.pols[r.pol]; if (!p || p.contest != null) return;
        row.push({ p: PIDX.IND, mem: [], q: this.quality(p, i) - .05, j: JIDX[p.jati], rebelOf: PIDX[r.of], pull: clamp(.12 + p.clout / 250, .15, .45) });
        info.push({ party: "IND", pol: p.id, rebelOf: r.of });
      });
      row.push({ p: PIDX.IND, mem: [], q: -.05, j: -1, rebelOf: -1 });
      info.push({ party: "IND", pol: null, others: true });
      contest[i] = row; cands[i] = info;
    }
    /* a heavyweight lifts the party next door too (and draws the rival's fire) */
    for (const s in stars) {
      Geo.neighbours(+s + 1).forEach(nAc => {
        const n = nAc - 1; if (!contest[n]) return;
        for (const party in stars[s]) {
          const k = cands[n].findIndex(c => c.party === party);
          if (k >= 0) contest[n][k].q += .3 * stars[s][party];
        }
      });
    }
    return { contest, cands };
  },
  /* jati representation in tickets (balanced tickets please communities) */
  ticketEffects(ctx) {
    REAL_PARTIES.forEach(pid => {
      const t = G.tickets[pid]; if (!t) return;
      const ids = Object.values(t).filter(id => G.pols[id]); if (ids.length < 40) return;
      const c = countBy(ids, id => G.pols[id].jati), n = ids.length, pi = PIDX[pid];
      JATIS.forEach((j, k) => { ctx.dynJ[pi * NJ + k] += .035 * clamp(Math.log(((c[j.id] || 0) / n + .006) / (j.share / 100 + .006)), -1, 1); });
    });
  },
  strengths(ctx) {
    const str = new Float64Array(403 * NP), E = new Float64Array(NP);
    for (const ac of Electorate.acs) {
      for (let j = 0; j < NJ; j++) {
        let t = 0;
        for (let p = 0; p < NP; p++) { E[p] = Math.exp(Electorate.A[j * NP + p] + Electorate.D[ac.i * NP + p] + Electorate.RL[ac.ri * NP + p] + ctx.dynJ[p * NJ + j] + ctx.dynR[p * NR + ac.ri] + ctx.dynAll[p]); t += E[p]; }
        for (let p = 0; p < NP; p++) str[ac.i * NP + p] += ac.comp[j] * E[p] / t;
      }
    }
    return str;
  },

  /* ---------- projection (what the war room believes today) ---------- */
  project(force) {
    if (PROJ && !G.dirty && !force && PROJ.day === G.day) return PROJ;
    const ctx = Parties.buildCtx();
    this.ticketEffects(ctx);
    const str = this.strengths(ctx);
    PROJ = PROJ || {}; PROJ.str = str;              /* contest decisions need strengths first */
    const { contest, cands } = this.buildContest();
    ctx.contest = contest;
    const res = Electorate.run(ctx);
    const seats = zeros(PARTY_IDS), fronts = {};
    res.seats.forEach((s, i) => { if (!s) return; const c = cands[i][s.win]; seats[c.party]++; if (c.front) fronts[c.front] = (fronts[c.front] || 0) + 1; });
    const strong = zeros(PARTY_IDS);
    for (let i = 0; i < 403; i++) for (let p = 0; p < NP; p++) if (str[i * NP + p] > .18) strong[PARTY_IDS[p]]++;
    const close = res.seats.filter(s => s && s.margin < .03).length;
    PROJ = { day: G.day, res, share: Electorate.shareTotal(res), seats, fronts, strong, str, contest, cands, ctx, close };
    G.dirty = false;
    return PROJ;
  },

  /* ---------- actions ---------- */
  actionCost(pid, a, opts = {}) {
    const sc = Pols.partyScale(pid);
    const reg = opts.region ? REGIONS.find(r => r.id === opts.region) : null;
    const rs = reg ? Electorate.acs.filter(ac => ac.region === reg.id).length / 80 : 1;
    const t = opts.tier || 1;
    switch (a) {
      case "rally": return { capital: [2, 3, 5][t - 1], fund: round1([1.2, 3.5, 9][t - 1] * rs * (.3 + .7 * sc)) };
      case "sammelan": return { capital: 3, fund: round1(2.5 * (.3 + .7 * sc)) };
      case "outreach": return { capital: 3, fund: round1(2.2 * (.3 + .7 * sc)) };
      case "booth": return { capital: 2, fund: round1(1.8 * rs * (.3 + .7 * sc)) };
      case "tour": return { capital: 2, fund: round1(1.2 * (.3 + .7 * sc)) };
      case "social": return { capital: 2, fund: round1(4 * (.25 + .75 * sc)) };
      case "ads": return { capital: 1, fund: round1(12 * (.25 + .75 * sc)) };
      case "attack": return { capital: 4, fund: 1 };
      case "polarise": return { capital: 5, fund: round1(3 * (.3 + .7 * sc)) };
      case "promise": return { capital: 4, fund: 0 };
      case "padyatra": return { capital: 8, fund: round1(3 * (.3 + .7 * sc)) };
      case "protest": return { capital: 6, fund: round1(1.5 * (.3 + .7 * sc)) };
      case "scheme": return { capital: 6, fund: 0, exchequer: 2500 };
    }
    return { capital: 3, fund: 2 };
  },
  /* how much this party has already done in this place this turn (diminishing returns) */
  fatigue(pid, key) { if (FATIGUE.day !== G.day) { FATIGUE.day = G.day; FATIGUE.m = {}; } const k = pid + key; FATIGUE.m[k] = (FATIGUE.m[k] || 0) + 1; return 1 / Math.sqrt(FATIGUE.m[k]); },
  inChargeMult(pid, region) { const h = Parties.role(pid, "in_" + region); return h ? .6 + .8 * Pols.competence(h).regions[region] / 100 : .65; },
  chiefMult(pid) { const c = Parties.role(pid, "campaign"); return c ? .85 + .3 * (c.org + c.orat) / 200 : .9; },

  /* execute an action for any party. returns {ok, msg, eff} */
  act(pid, a, o = {}) {
    const def = ACTIONS.find(x => x.id === a); if (!def) return { ok: false, msg: "Unknown action" };
    if (def.when === "campaign" && G.mode !== "campaign") return { ok: false, msg: "Only during the campaign." };
    if (def.when === "govern" && G.mode !== "govern") return { ok: false, msg: "Only between elections." };
    if (def.oppOnly && Game.isRuling(pid)) return { ok: false, msg: "Only opposition parties can do this." };
    if (def.govOnly && !(G.gov && G.gov.lead === pid)) return { ok: false, msg: "Only the party leading the government can do this." };
    if (o.region && G.mode === "campaign" && G.election.polled[o.region]) return { ok: false, msg: "That region has already voted." };
    const cost = this.actionCost(pid, a, o);
    if (cost.exchequer && Fin.space() < cost.exchequer) return { ok: false, msg: "The state treasury has no room for this." };
    if (!Parties.canAfford(pid, cost)) return { ok: false, msg: "Not enough " + (G.parties[pid].capital < (cost.capital || 0) ? "political capital" : "funds") + "." };
    const mc = this.chiefMult(pid);
    const eff = { all: 0, jati: {}, groups: {}, regions: {} };
    let msg = "";
    switch (a) {
      case "rally": {
        const t = o.tier || 1, r = o.region;
        const sp = o.leader ? G.pols[o.leader] : null;
        const m = this.inChargeMult(pid, r) * mc * (sp ? .7 + .6 * sp.orat / 100 : 1) * this.fatigue(pid, "rally" + r);
        eff.regions[r] = [1.2, 2.3, 3.8][t - 1] * m;
        if (sp) eff.jati[sp.jati] = .6 * m;
        msg = def.tiers[t - 1] + " in " + REGIONS.find(x => x.id === r).name;
        if (t === 3) Game.news("rally", { party: Game.pname(pid), leader: sp ? sp.name : Game.pname(pid) + " leaders", district: RNG.pick(Electorate.acs.filter(ac => ac.region === r)).district }, { party: pid });
        break;
      }
      case "sammelan": {
        const j = o.jati;
        const ld = o.leader ? G.pols[o.leader] : maxBy(Pols.top(pid), p => Pols.competence(p).jatis[j]);
        const comp = ld ? Pols.competence(ld).jatis[j] : 30;
        const m = mc * (comp / 70) * this.fatigue(pid, "sam" + j);
        eff.jati[j] = 2.4 * m;
        (JATI_RIVALRY[j] || []).forEach(x => eff.jati[x] = (eff.jati[x] || 0) - .45 * m);
        msg = JATIS.find(x => x.id === j).name + " sammelan" + (ld ? " led by " + ld.name : "");
        break;
      }
      case "outreach": {
        const g = o.group; const m = mc * this.fatigue(pid, "grp" + g);
        eff.groups[g] = 2.2 * m; msg = GROUPS.find(x => x.id === g).name + " outreach";
        break;
      }
      case "booth": {
        const r = o.region; const m = this.inChargeMult(pid, r) * mc * this.fatigue(pid, "booth" + r);
        G.parties[pid].ground[r] = clamp(G.parties[pid].ground[r] + 9 * m, 0, 100);
        eff.regions[r] = .7 * m; msg = "Booth committees strengthened in " + REGIONS.find(x => x.id === r).name;
        break;
      }
      case "tour": {
        const ld = G.pols[o.leader], r = o.region;
        if (!ld || ld.party !== pid) return { ok: false, msg: "Pick one of your leaders." };
        if (!REGION_IDS.includes(r)) return { ok: false, msg: "Pick a region." };
        if (ld.tourDay === G.day) return { ok: false, msg: ld.name + " is already touring this week." };
        ld.tourDay = G.day;
        const m = (ld.clout / 70) * (Pols.competence(ld).regions[r] / 70) * mc * this.fatigue(pid, "tour" + r);
        eff.regions[r] = 1.6 * m; eff.jati[ld.jati] = .9 * m;
        msg = ld.name + " tours " + REGIONS.find(x => x.id === r).name;
        break;
      }
      case "social": {
        const md = Parties.role(pid, "media"); const m = (md ? .8 + .5 * md.orat / 100 : .8) * this.fatigue(pid, "social");
        eff.all = .6 * m; eff.groups = { youth: 1.3 * m, middle: .6 * m }; msg = "Social media blitz";
        break;
      }
      case "ads": { const m = this.fatigue(pid, "ads"); eff.all = 1.2 * m; eff.groups = { homemakers: .4 * m }; msg = "Statewide ad campaign"; break; }
      case "attack": {
        const tgt = o.party; if (!tgt || tgt === pid) return { ok: false, msg: "Pick a rival." };
        const md = Parties.role(pid, "media"); const m = (md ? .8 + .5 * md.orat / 100 : .8) * this.fatigue(pid, "atk" + tgt);
        const tmd = Parties.role(tgt, "media"); const def2 = tmd ? 1 - .3 * tmd.orat / 100 : 1;
        if (RNG.chance(.16)) { eff.all = -1; msg = "Attack on " + Game.pname(tgt) + " backfired"; }
        else { Parties.shift(tgt, { all: -.8 * m * def2 }); eff.all = .25 * m; msg = "Attacked " + Game.pname(tgt); G.parties[pid].momentum += 1; Game.news("opposition_attack", { party: Game.pname(pid), rival: Game.pname(tgt) }, { party: pid }); }
        break;
      }
      case "polarise": {
        const h = PARTIES[pid].ideology.hindutva;
        const m = mc * this.fatigue(pid, "pol");
        if (h > .2) { eff.jati = { brahmin: 2 * m, thakur: 2 * m, vaishya: 1.8 * m, lodh: 1 * m, other_obc: .8 * m, pasmanda: -2.5 * m, ashraf: -2.5 * m }; consolidateAgainst(pid, ["pasmanda", "ashraf"], 1.2 * m); msg = "Hindutva mobilisation"; }
        else { eff.jati = { pasmanda: 2.2 * m, ashraf: 2.2 * m, jatav: .8 * m, yadav: .6 * m, brahmin: -1 * m, thakur: -1 * m }; consolidateAgainst(pid, ["brahmin", "thakur", "vaishya"], .8 * m); msg = "'Save the Constitution' mobilisation"; }
        break;
      }
      case "promise": {
        const pl = PLANKS.find(x => x.id === o.plank); const P = G.parties[pid];
        if (!pl || P.manifesto.includes(pl.id)) return { ok: false, msg: "Already promised." };
        if (P.manifesto.length >= 10) return { ok: false, msg: "Manifesto is full (10 planks)." };
        const cred = this.credibility(pid);
        const fit = 1 - Fronts.plankDist(pid, pl);
        Parties.shift(pid, { jati: pl.appeal.jati || {}, groups: pl.appeal.groups || {} }, .8 * cred * (.5 + fit));
        P.manifesto.push(pl.id);
        msg = "Promised: " + pl.name;
        break;
      }
      case "padyatra": { const r = o.region; eff.regions[r] = 3 * this.inChargeMult(pid, r); G.parties[pid].ground[r] = clamp(G.parties[pid].ground[r] + 10, 0, 100); msg = "Padyatra through " + REGIONS.find(x => x.id === r).name; break; }
      case "protest": {
        const g = o.group; eff.groups[g] = 2.4 * mc; eff.all = .3;
        if (G.gov) { const w = .25 + 1.2 * (PROJ ? PROJ.share[pid] || 0 : .1); Game.ruling().forEach(rp => Parties.shift(rp, { groups: { [g]: -1.2 * w } })); G.gov.approval = clamp(G.gov.approval - w, 0, 100); Fin.idx("lawOrder", -.2 * w); }
        msg = "Andolan on behalf of " + GROUPS.find(x => x.id === g).name; Game.news("protest", { group: GROUPS.find(x => x.id === g).name, district: RNG.pick(SEATS)[2] }, { party: pid });
        break;
      }
      case "scheme": {
        const g = o.group; Fin.addScheme("Scheme for " + GROUPS.find(x => x.id === g).name, cost.exchequer, { groups: { [g]: 3 } });
        Game.ruling().forEach(rp => Parties.shift(rp, { groups: { [g]: rp === pid ? 3 : 1 } }, 1, "base"));
        msg = "Launched a ₹" + inr(cost.exchequer) + " Cr scheme for " + GROUPS.find(x => x.id === g).name;
        break;
      }
    }
    Parties.spend(pid, cost);
    if (cost.exchequer) Fin.spendExtra(cost.exchequer, "scheme");
    if (G.mode === "campaign" && G.week >= DEADLINES.mcc && Game.isRuling(pid) && a === "scheme") Parties.shift(pid, { all: -2 });
    Parties.shift(pid, eff);
    G.parties[pid].momentum = clamp(G.parties[pid].momentum + .12, -10, 10);
    Learn.count("action", pid + ":" + a);
    return { ok: true, msg, eff, cost };
  },
  credibility(pid) {
    const P = G.parties[pid];
    const kept = P.kept.length, broken = P.broken.length;
    let c = .65 + .35 * (kept + 1) / (kept + broken + 2);
    const bill = sum(P.manifesto, id => (PLANKS.find(x => x.id === id) || { cost: 0 }).cost);
    if (bill > 90) c -= Math.min(.3, (bill - 90) / 300);
    return clamp(c, .3, 1.1);
  },

  /* ---------- polls ---------- */
  publishPoll(precise) {
    const pr = this.project();
    const ag = RNG.pick(POLL_AGENCIES), sd = precise ? .006 : .015;
    const share = {}; let t = 0;
    PARTY_IDS.forEach(p => { share[p] = Math.max(0, pr.share[p] + RNG.normal(0, sd * Math.sqrt(pr.share[p] / .3 + .05))); t += share[p]; });
    PARTY_IDS.forEach(p => share[p] /= t);
    const seats = {}; PARTY_IDS.forEach(p => { seats[p] = Math.max(0, Math.round(pr.seats[p] * (1 + RNG.normal(0, precise ? .04 : .1)))); });
    const poll = { day: G.day, agency: precise ? "Your internal survey" : ag, share, seats, precise: !!precise };
    G.polls.unshift(poll); if (G.polls.length > 40) G.polls.length = 40;
    if (!precise) Game.news("poll", { party: Game.pname(maxBy(REAL_PARTIES, p => seats[p])), n: Math.max(...REAL_PARTIES.map(p => seats[p])) }, { tone: "info" });
    return poll;
  }
};

/* Ideological mobilisation pushes the targeted communities towards your main opponent */
function consolidateAgainst(pid, jatis, amt) {
  const rival = maxBy(REAL_PARTIES.filter(p => p !== pid && !Fronts.allied(p, pid)), p => (PROJ ? PROJ.share[p] : 0) - 2 * Fronts.ideoDist(p, pid) * 0);
  if (!rival) return;
  const eff = { jati: {} }; jatis.forEach(j => eff.jati[j] = amt);
  Parties.shift(rival, eff);
}

/* ============================================================================
   POLITICIANS — every leader, MLA, MLC and aspirant is a persistent person.
     • Top leaders come from data/leaders.js (real people).
     • All 403 sitting MLAs and 403 runners-up come from the real 2022 result,
       linked to their own 2012/2017 record in the same seat.
     • Competence (by region / jati / group), salary expectations and mood are
       derived from stats, home, community, experience and offices held.
   ============================================================================ */
const REGION_NEIGHBOURS = { west: ["rohil", "awadh"], rohil: ["west", "awadh"], awadh: ["west", "rohil", "bund", "purva"], bund: ["awadh", "purva"], purva: ["awadh", "bund"] };
const POSITIONS = {
  cm: { name: "Chief Minister", value: 100, sal: .30 }, dycm: { name: "Deputy CM", value: 70, sal: .18 },
  minister: { name: "Cabinet Minister", value: 45, sal: .10 }, mos: { name: "Minister of State", value: 25, sal: .05 },
  speaker: { name: "Speaker", value: 50, sal: .08 }, lop: { name: "Leader of Opposition", value: 50, sal: .08 },
  council: { name: "Coalition Council", value: 30, sal: .05 }
};
const WAR_ROOM_ROLES = [
  { id: "cmface",    name: "CM Face",            icon: "👑", desc: "The face on every poster. Clout and caste of the CM face move votes statewide." },
  { id: "president", name: "State President",    icon: "🏛️", desc: "Runs the organisation. Organisational skill adds political capital every turn." },
  { id: "campaign",  name: "Campaign Chief",     icon: "📣", desc: "Strategy. Oratory and organisation make every campaign action stronger." },
  { id: "treasurer", name: "Treasurer",          icon: "💰", desc: "Raises money. Clout and organisation add to weekly party income." },
  { id: "media",     name: "Media & Social Media", icon: "📱", desc: "Shapes the narrative. Oratory adds momentum and protects from attacks." },
  { id: "in_west",   name: "In-charge: Paschim", icon: "🌾", region: "west" },
  { id: "in_rohil",  name: "In-charge: Rohilkhand", icon: "🕌", region: "rohil" },
  { id: "in_awadh",  name: "In-charge: Awadh",   icon: "🏛", region: "awadh" },
  { id: "in_bund",   name: "In-charge: Bundelkhand", icon: "🏜", region: "bund" },
  { id: "in_purva",  name: "In-charge: Purvanchal", icon: "🛕", region: "purva" }
];
const WR_SIZE = 10;

const Pols = {
  get(id) { return G.pols[id]; },
  all() { return Object.values(G.pols); },
  ofParty(pid) { return this.all().filter(p => p.party === pid && p.alive); },
  top(pid) { return this.all().filter(p => p.top && p.party === pid && p.alive).sort((a, b) => (a.tier - b.tier) || (b.clout - a.clout)); },
  mlas(pid) { return G.seats.map(s => s.mla).filter(Boolean).map(id => G.pols[id]).filter(p => !pid || p.party === pid); },
  region(p) { return p.region || "awadh"; },

  create(o) {
    const id = o.id || seqId("p");
    const p = Object.assign({
      id, name: "Unknown", party: "IND", jati: "other_obc", f: false, born: 1970, home: "Lucknow", region: "awadh",
      tier: 5, clout: 40, orat: 45, org: 45, loyal: 60, amb: 50, ideo: 50, grp: {}, wiki: "", look: null, bio: "", fict: false,
      role: "", top: false, owner: false, salary: 0, happy: 60, seat: null, mlc: null, contest: null, nat: null,
      pos: {}, exp: { wr: 0, gov: 0, cc: 0, mla: 0, mlc: 0 }, rec: [], joined: 0, prev: [], offers: [], money: 2,
      denied: false, rebel: false, alive: true, gen: false
    }, o, { id });
    G.pols[id] = p;
    return p;
  },

  /* ---------- compact saves ---------- */
  DEF: null,
  defaults() {
    if (!this.DEF) this.DEF = { party: "IND", jati: "other_obc", f: false, born: 1970, home: "Lucknow", region: "awadh", tier: 5, clout: 40, orat: 45, org: 45, loyal: 60, amb: 50, ideo: 50, grp: {}, wiki: "", look: null, bio: "", fict: false, role: "", top: false, owner: false, salary: 0, happy: 60, seat: null, mlc: null, contest: null, nat: null, pos: {}, exp: { wr: 0, gov: 0, cc: 0, mla: 0, mlc: 0 }, rec: [], joined: 0, prev: [], offers: [], money: 2, denied: false, rebel: false, alive: true, gen: false };
    return this.DEF;
  },
  pack() {
    const D = this.defaults(), out = {};
    for (const id in G.pols) {
      const p = G.pols[id], o = {};
      for (const k in p) { const v = p[k], d = D[k]; if (k === "id") continue; if (v === d) continue; if (typeof v === "object" && v !== null && JSON.stringify(v) === JSON.stringify(d)) continue; if (typeof v === "number" && !Number.isInteger(v)) o[k] = Math.round(v * 100) / 100; else o[k] = v; }
      out[id] = o;
    }
    return out;
  },
  unpack(packed) {
    const D = this.defaults(), out = {};
    for (const id in packed) out[id] = Object.assign(clone(D), packed[id], { id });
    return out;
  },
  /* forget generated nobodies after an election so saves stay small */
  prune() {
    const keep = new Set();
    G.seats.forEach(s => s.mla && keep.add(s.mla));
    G.council.forEach(c => c.mlc && keep.add(c.mlc));
    Object.values(G.parties).forEach(P => { P.wr.members.forEach(id => keep.add(id)); });
    if (G.gov) { [G.gov.cm, G.gov.speaker, G.gov.lop, ...(G.gov.dycm || []), ...(G.gov.council || []), ...Object.values(G.gov.ministers || {})].forEach(id => id && keep.add(id)); }
    G.inbox.forEach(i => i.pol && keep.add(i.pol));
    Object.values(G.tickets || {}).forEach(t => Object.values(t).forEach(id => keep.add(id)));
    let n = 0;
    for (const id in G.pols) {
      const p = G.pols[id];
      if (keep.has(id) || p.top) continue;
      if ((p.gen && !this.wins(p) && p.clout < 52) || !p.alive) { delete G.pols[id]; n++; }
    }
    return n;
  },

  /* ---------- initial population ---------- */
  initAll() {
    G.pols = {};
    const H = SEAT_HISTORY;
    /* 1. top leaders from data */
    (typeof LEADERS !== "undefined" ? LEADERS : []).forEach(l => {
      const seatIdx = l.seat ? l.seat - 1 : null;
      const reg = (SEATS.find(s => s[2] === l.home) || [0, 0, 0, 0, "awadh"])[4];
      this.create({
        id: "L_" + l.id, name: l.name, party: l.party, jati: l.jati, f: l.gender === "F", born: l.born || 1970, home: l.home, region: reg,
        tier: l.tier || 2, clout: l.clout, orat: l.oratory, org: l.org, loyal: l.loyalty, amb: l.ambition, ideo: l.ideologue,
        grp: l.groups || {}, wiki: l.wiki || "", look: l.look || null, bio: l.bio || "", fict: !!l.fictional, role: l.role || "",
        top: true, nat: seatIdx, houseAtStart: l.house || "none", money: 5 + l.clout / 4
      });
    });
    /* owner = biggest name of every party except the BJP (cadre party, no single owner) */
    REAL_PARTIES.forEach(pid => {
      if (pid === "BJP") return;
      const t = this.all().filter(p => p.party === pid && p.top && p.tier === 1).sort((a, b) => b.clout - a.clout)[0];
      if (t) { t.owner = true; t.loyal = 99; t.ideo = Math.max(t.ideo, 90); }
    });
    const leaders = this.all();
    const findLeader = (name) => leaders.find(l => sameName(l.name, name));
    /* 2. every 2022 winner and runner-up */
    G.seats = SEATS.map((s, i) => ({ i, mla: null, vacantSince: null, byDue: null, hist: [] }));
    Electorate.acs.forEach(ac => {
      const i = ac.i;
      [0, 1].forEach(k => {
        const row = H["2022"][i];
        const name = row[k * 3], party = PARTY_IDS.includes(row[k * 3 + 1]) ? row[k * 3 + 1] : "IND";
        let p = findLeader(name);
        if (p && p.party !== party && p.top) { /* a leader who has since switched — keep their current party */ }
        if (!p) {
          const inf = inferJatiFromName(name, ac);
          const wins = ["2012", "2017"].filter(y => sameName(H[y][i][0], name)).length + (k === 0 ? 1 : 0);
          const margin = k === 0 ? (row[7] - row[8]) : 0;
          const born = 1955 + Math.floor(hash01("b" + name) * 30);
          p = this.create({
            name, party, jati: inf.jati, f: inf.female, born, home: ac.district, region: ac.region, tier: 4,
            clout: Math.round(clamp(34 + wins * 9 + margin * .6 + hash01("c" + name) * 12, 25, 80)),
            orat: Math.round(35 + hash01("o" + name) * 35), org: Math.round(35 + hash01("g" + name) * 35),
            loyal: Math.round(45 + hash01("l" + name) * 40), amb: Math.round(30 + hash01("a" + name) * 55), ideo: Math.round(20 + hash01("i" + name) * 60),
            nat: i, money: Math.round(1 + hash01("m" + name) * 12)
          });
        }
        if (p.nat == null) p.nat = i;
        if (k === 0 && G.seats[i].mla == null) { G.seats[i].mla = p.id; p.seat = i; }
        /* electoral record in this seat */
        ["2012", "2017", "2022"].forEach(y => {
          const r = H[y][i];
          [0, 1].forEach(kk => { if (sameName(r[kk * 3], p.name)) p.rec.push({ y: +y, ac: i, p: r[kk * 3 + 1], r: kk === 0 ? "W" : "L", v: r[kk * 3 + 2] }); });
        });
      });
    });
    /* 3. Legislative Council (100) — composition close to the real House */
    this.initCouncil();
    /* everyone starts at peace with their party */
    this.all().forEach(p => { p.joined = -400; p.happy = 55 + Math.round(hash01("h" + p.id) * 20); if (p.top) p.salary = round2(this.fairSalary(p)); });
  },

  initCouncil() {
    const plan = { mla: { n: 38, mix: { BJP: 30, SP: 6, ADS: 1, NISHAD: 1 } }, local: { n: 36, mix: { BJP: 33, SP: 1, IND: 2 } }, graduates: { n: 8, mix: { BJP: 6, SP: 1, IND: 1 } }, teachers: { n: 8, mix: { BJP: 3, SP: 1, IND: 4 } }, nominated: { n: 10, mix: { BJP: 8, SBSP: 1, RLD: 1 } } };
    G.council = [];
    const mlcLeaders = this.all().filter(p => p.top && p.houseAtStart === "MLC");
    Object.entries(plan).forEach(([cat, c]) => {
      const parties = []; Object.entries(c.mix).forEach(([pid, n]) => { for (let k = 0; k < n; k++) parties.push(pid); });
      parties.forEach((pid, k) => {
        const cohort = k % 3;
        const termEnd = Math.round((Date.UTC(2028 + 2 * cohort, 0, 31) - EPOCH) / 86400000);
        const idx = G.council.length;
        let pol = mlcLeaders.find(l => l.party === pid && l.mlc == null);
        if (!pol) {
          const jati = RNG.weighted(JATIS, j => j.share * ((VOTE_2022_BY_JATI[j.id] || {})[pid] || 1));
          const home = RNG.pick(SEATS)[2];
          pol = this.create({ name: generateName(jati.id, RNG.chance(.15)), party: pid, jati: jati.id, home, region: SEATS.find(s => s[2] === home)[4], tier: 4, clout: RNG.int(30, 62), orat: RNG.int(35, 70), org: RNG.int(35, 70), loyal: RNG.int(55, 85), amb: RNG.int(30, 70), ideo: RNG.int(30, 75), gen: true });
        }
        pol.mlc = idx;
        G.council.push({ i: idx, cat, mlc: pol.id, termEnd });
      });
    });
  },

  /* ---------- aspirants (generated when a party needs a candidate) ---------- */
  aspirant(pid, seatIdx, opts = {}) {
    const ac = Electorate.acs[seatIdx];
    let jati = opts.jati;
    if (!jati) {
      const pool = JATIS.filter(j => ac.res === "GEN" || j.bloc === "sc");
      const R = Electorate.shareTotal ? null : null;
      jati = RNG.weighted(pool, j => ac.comp[JIDX[j.id]] * Math.pow(Math.max(.01, (VOTE_2022_BY_JATI[j.id] || {})[pid] || 1) / 30, .8)).id;
    }
    const f = RNG.chance(.13);
    return this.create({
      name: generateName(jati, f), party: pid, jati, f, born: RNG.int(1958, 1992), home: ac.district, region: ac.region, tier: 5,
      clout: RNG.int(22, 58) + (opts.boost || 0), orat: RNG.int(30, 72), org: RNG.int(30, 72), loyal: RNG.int(40, 85), amb: RNG.int(30, 85), ideo: RNG.int(20, 75),
      nat: seatIdx, money: RNG.int(1, 25), gen: true, joined: G.day
    });
  },

  /* ---------- derived numbers ---------- */
  age(p) { return (G ? Game.year() : 2026) - p.born; },
  expTotal(p) { return p.exp.wr + p.exp.gov + p.exp.cc + p.exp.mla * .5 + p.exp.mlc * .4; },
  wins(p) { return p.rec.filter(r => r.r === "W").length; },
  posList(p) {
    const out = [];
    if (p.pos.gov) out.push(POSITIONS[p.pos.gov] ? POSITIONS[p.pos.gov].name : "Minister");
    if (p.pos.portfolio) out.push((PORTFOLIOS.find(x => x.id === p.pos.portfolio) || {}).name + " Minister");
    if (p.pos.wr) out.push((WAR_ROOM_ROLES.find(r => r.id === p.pos.wr) || { name: "War Room" }).name);
    else if (p.pos.wrMember) out.push("War Room member");
    if (p.pos.cc) out.push("Coalition Council");
    if (p.pos.spk) out.push("Speaker");
    if (p.pos.lop) out.push("Leader of Opposition");
    if (p.seat != null) out.push("MLA, " + SEATS[p.seat][1]);
    if (p.mlc != null) out.push("MLC");
    return out;
  },
  house(p) { return p.seat != null ? "MLA" : p.mlc != null ? "MLC" : p.houseAtStart && ["MP", "RS"].includes(p.houseAtStart) ? p.houseAtStart : "—"; },
  posValue(p) {
    let v = 0;
    if (p.pos.gov) v += (POSITIONS[p.pos.gov] || { value: 30 }).value;
    if (p.pos.wr) v += p.pos.wr === "cmface" ? 60 : p.pos.wr === "president" ? 45 : 22;
    else if (p.pos.wrMember) v += 12;
    if (p.pos.cc) v += 25; if (p.pos.spk) v += 45; if (p.pos.lop) v += 45;
    if (p.seat != null) v += 10;
    if (p.mlc != null) v += 8;
    return v;
  },

  competence(p) {
    const c = { regions: {}, jatis: {}, groups: {} };
    const xp = Math.min(15, this.expTotal(p) * .25);
    const myJ = JATIS.find(j => j.id === p.jati);
    REGIONS.forEach(r => {
      let v = 22 + .33 * p.clout + .15 * p.org + xp;
      if (p.region === r.id) v += 24; else if ((REGION_NEIGHBOURS[p.region] || []).includes(r.id)) v += 5; else v -= 9;
      if (myJ) v += clamp(9 * Math.log((myJ.regionMult[r.id] || 1) / 1), -9, 9);
      c.regions[r.id] = Math.round(clamp(v, 0, 99));
    });
    JATIS.forEach(j => {
      let v = 12 + .3 * p.clout + .15 * p.orat + xp * .8;
      if (j.id === p.jati) v += 45; else if (myJ && j.bloc === myJ.bloc) v += 16;
      else if (myJ && ((myJ.bloc === "obc" && j.bloc === "yadav") || (myJ.bloc === "yadav" && j.bloc === "obc"))) v += 5;
      c.jatis[j.id] = Math.round(clamp(v, 0, 99));
    });
    const JG = { jat: "farmers", gujjar: "farmers", kurmi: "farmers", yadav: "farmers", vaishya: "traders", brahmin: "middle", valmiki: "labour", nishad: "labour" };
    GROUPS.forEach(g => {
      let v = 18 + .25 * p.clout + .2 * p.orat + 16 * (p.grp[g.id] || 0) + xp * .5;
      if (JG[p.jati] === g.id) v += 8;
      if (g.id === "homemakers" && p.f) v += 14;
      if (g.id === "youth" && this.age(p) < 42) v += 10;
      c.groups[g.id] = Math.round(clamp(v, 0, 99));
    });
    return c;
  },
  bestRegion(p) { const c = this.competence(p).regions; return maxBy(REGION_IDS, r => c[r]); },
  influence(p) { return Math.round(p.clout * (1 + this.posValue(p) / 180) + this.wins(p) * 3 + (p.top ? 8 : 0)); },

  partyScale(pid) {
    const pr = PROJ ? (PROJ.share[pid] || 0) : (PARTIES[pid].base2022 / 100);
    return clamp(0.32 + 0.68 * Math.sqrt(pr / 0.30), .3, 1.15);
  },
  /* What this person thinks they are worth per WEEK (₹ crore) */
  fairSalary(p) {
    if (p.owner) return 0;
    let s = 0.04 + 0.0045 * Math.max(0, p.clout - 30);
    if (p.pos.gov) s += (POSITIONS[p.pos.gov] || { sal: .06 }).sal;
    if (p.pos.wr === "cmface") s += .25; else if (p.pos.wr === "president") s += .12; else if (p.pos.wr) s += .05; else if (p.pos.wrMember) s += .02;
    if (p.pos.cc) s += .05;
    const recent = p.offers.filter(o => G.day - o.day < 120);
    if (recent.length) s += .3 * Math.max(...recent.map(o => o.v)) / 10;
    s *= (1.15 - .3 * p.loyal / 100);
    s *= this.partyScale(p.party);
    return round2(s);
  },
  payRatio(p) { const f = this.fairSalary(p); return f <= 0 ? 1.2 : p.salary / f; },

  /* mood drifts every turn; months count ~4× weeks */
  tickMood(p, k) {
    if (!p.alive || !p.top) return;
    let target = 58;
    target += clamp((this.payRatio(p) - 1) * 30, -25, 12);
    const wants = p.amb * .6, has = this.posValue(p);
    target += clamp((has - wants) * .25, -18, 14);
    if (p.denied) target -= 25;
    const pr = PROJ && PROJ.seats ? (PROJ.seats[p.party] || 0) / 403 : .2;
    target += clamp((pr - .2) * 30, -6, 10);
    p.happy = clamp(p.happy + (target - p.happy) * .18 * k, 0, 100);
    p.loyal = clamp(p.loyal + (p.happy - 50) * .012 * k, 15, 99);
    if (p.owner) { p.happy = Math.max(p.happy, 80); p.loyal = 99; }
  },

  /* ---------- changing sides ---------- */
  changeParty(p, to, reason) {
    const from = p.party;
    if (from === to) return;
    /* leave all offices in the old party */
    if (p.pos.wr || p.pos.wrMember) Parties.removeFromWarRoom(from, p.id);
    if (p.pos.cc) Gov.removeFromCouncil(p.id);
    if (p.pos.gov) Gov.removeMinister(p.id);
    if (p.pos.lop) p.pos.lop = false;
    p.prev.push(from); p.party = to; p.joined = G.day; p.offers = []; p.denied = false; p.rebel = false;
    p.happy = 70; p.loyal = clamp(p.loyal * .75, 25, 80);
    if (G.tickets) Object.keys(G.tickets).forEach(pid => { for (const s in G.tickets[pid]) if (G.tickets[pid][s] === p.id && pid !== to) delete G.tickets[pid][s]; });
    if (p.contest != null && G.mode === "campaign") p.contest = null;
    p.salary = p.top ? round2(this.fairSalary(p)) : 0;
    /* a sitting MLA who switches mid-term must face the voters again */
    if (p.seat != null && G.mode === "govern") Election.vacate(p.seat, "resigned to join " + Game.pname(to));
    if (p.mlc != null && G.mode === "govern") { /* MLCs can be disqualified too */ G.council[p.mlc].mlc = null; G.council[p.mlc].vacantSince = G.day; p.mlc = null; }
    Learn.count("defection", from + ">" + to);
    Bus.emit("defection", { p, from, to, reason });
  },

  retireOld() { /* very old non-top members fade away between cycles */
    this.all().forEach(p => { if (p.alive && !p.top && this.age(p) > 82 && p.seat == null && p.mlc == null) p.alive = false; });
  },

  /* rank lists for the Talent board: top N by jati / region / group */
  rankBy(kind, key, n = 5, filter) {
    let list = this.all().filter(p => p.alive && (p.top || p.seat != null || p.mlc != null || p.tier <= 4) && (!filter || filter(p)));
    if (kind === "jati") list = list.filter(p => p.jati === key);
    if (kind === "region") list = list.filter(p => p.region === key);
    if (kind === "group") return list.map(p => ({ p, s: this.competence(p).groups[key] + this.influence(p) * .4 })).sort((a, b) => b.s - a.s).slice(0, n).map(x => x.p);
    return list.sort((a, b) => this.influence(b) - this.influence(a)).slice(0, n);
  }
};

/* ============================================================================
   FRONTS — pre-poll alliances, bargaining power and seat sharing.

   Bargaining power = vote share + seat strength + captive caste vote banks
   + regional strongholds + momentum. Seat demands are proportional to power
   but bent so a small party with a real base (Jansatta Dal in Kunda, SBSP in
   Ghazipur) still asks for its strongholds plus a cushion, while two near-
   equal parties split close to half and half.
   ============================================================================ */
const HARD_NEVER = new Set(["BJP|INC", "BJP|SP", "BJP|AIMIM", "BJP|ASP", "INC|BJP", "SP|BJP", "AIMIM|BJP", "ASP|BJP"]);
const DEFAULT_FRONTS = [
  { id: "NDA", name: "NDA", leader: "BJP", members: ["BJP", "ADS", "NISHAD", "RLD", "SBSP"] },
  { id: "INDIA", name: "INDIA bloc", leader: "SP", members: ["SP", "INC", "ADK"] }
];

const Fronts = {
  init() {
    G.fronts = {};
    DEFAULT_FRONTS.forEach(f => this.create(f.id, f.name, f.leader, f.members.slice()));
  },
  create(id, name, leader, members) {
    id = id || seqId("F");
    G.fronts[id] = { id, name: name || (Game.pname(leader) + "+"), leader, members, alloc: {}, owner: {}, terms: {}, formed: G.day, sat: {} };
    members.forEach(m => { G.parties[m].front = id; G.fronts[id].sat[m] = 60; });
    G.dirty = true;
    return G.fronts[id];
  },
  of(pid) { const f = G.parties[pid].front; return f ? G.fronts[f] : null; },
  partners(pid) { const f = this.of(pid); return f ? f.members.filter(m => m !== pid) : []; },
  allied(a, b) { const f = this.of(a); return !!f && f.members.includes(b); },
  never(a, b) { return HARD_NEVER.has(a + "|" + b); },
  ideoDist(a, b) { const A = PARTIES[a].ideology, B = PARTIES[b].ideology; return Math.sqrt(sum(AXIS_IDS, k => Math.pow((A[k] || 0) - (B[k] || 0), 2))) / Math.sqrt(AXIS_IDS.length * 4); },
  compat(a, b) { return this.never(a, b) ? -1 : 1 - 2.2 * this.ideoDist(a, b); },

  leave(pid, why) {
    const f = this.of(pid); if (!f) return;
    f.members = f.members.filter(m => m !== pid); delete f.alloc[pid]; delete f.sat[pid]; delete f.terms[pid];
    for (const s in f.owner) if (f.owner[s] === pid) delete f.owner[s];
    G.parties[pid].front = null;
    if (f.members.length <= 1) { f.members.forEach(m => G.parties[m].front = null); delete G.fronts[f.id]; }
    else if (f.leader === pid) f.leader = maxBy(f.members, m => this.power(m).bp);
    Game.news("alliance_broken", { a: Game.pname(pid), b: Game.pname(f.leader), party: Game.pname(pid) }, { party: pid, tone: "warn" });
    Game.log(Game.pname(pid) + " walked out of the " + f.name + (why ? " — " + why : "") + ".", "warn");
    Learn.count("alliance_break", pid);
    G.dirty = true;
  },
  join(pid, frontId, terms) {
    if (this.of(pid)) this.leave(pid, "switching sides");
    const f = G.fronts[frontId]; if (!f) return;
    f.members.push(pid); G.parties[pid].front = frontId; f.terms[pid] = terms || {}; f.sat[pid] = 65;
    if (terms && terms.seats) f.alloc[pid] = terms.seats;
    this.allocate(f);
    Game.news("alliance_formed", { a: Game.pname(f.leader), b: Game.pname(pid) }, { party: pid, tone: "good" });
    if (terms && terms.seats) Game.news("seat_deal", { a: Game.pname(f.leader), b: Game.pname(pid), n: terms.seats }, { party: pid });
    Learn.count("alliance", f.leader + "+" + pid);
    G.dirty = true;
  },
  /* two solo parties make a new front */
  pact(a, b, terms) {
    const leader = this.power(a).bp >= this.power(b).bp ? a : b, other = leader === a ? b : a;
    if (this.of(leader)) { this.join(other, this.of(leader).id, terms); return this.of(leader); }
    const f = this.create(null, Game.pname(leader) + "–" + Game.pname(other) + " Morcha", leader, [leader]);
    this.join(other, f.id, terms);
    return f;
  },

  /* ---------- bargaining power ---------- */
  power(pid) {
    const share = PROJ ? (PROJ.share[pid] || 0) : PARTIES[pid].base2022 / 100;
    const seats = PROJ ? (PROJ.seats[pid] || 0) : 0;
    let captive = 0, strongholds = 0;
    if (PROJ && PROJ.res) {
      const pi = PIDX[pid];
      JATI_IDS.forEach((j, k) => {
        const t = Electorate.votesBy(PROJ.res, "byJati", k); if (!t) return;
        const sj = PROJ.res.byJati[k * NP + pi] / t;
        if (sj > .2) captive += sj * JATIS[k].share / 100;
      });
      strongholds = PROJ.strong ? (PROJ.strong[pid] || 0) : 0;
    }
    const P = G.parties[pid];
    const bp = 100 * (.55 * share + .25 * seats / 403 + .2 * captive) + clamp(P.momentum, -10, 10) * .1;
    return { bp: Math.max(.1, bp), share, seats, captive, strongholds };
  },
  /* how many seats `q` will ask for to fight alongside `leader` (and its current partners) */
  demand(q, leader, others = []) {
    const g = 1.15;
    const Bq = Math.pow(this.power(q).bp, g);
    const Bo = Math.pow(this.power(leader).bp, g) + sum(others.filter(o => o !== q && o !== leader), o => Math.pow(this.power(o).bp, g));
    const prop = 403 * Bq / (Bq + Bo);
    const floor = 1.5 * this.power(q).strongholds + 4;
    let d = Math.max(prop, floor);
    d *= 1 + clamp(G.parties[q].momentum, -10, 10) * .01;
    return Math.round(clamp(d, 3, 395));
  },

  /* ---------- which seats each partner contests ---------- */
  allocate(f) {
    if (!f || f.members.length < 2) return;
    const st = PROJ && PROJ.str ? PROJ.str : null;
    const lead = f.leader;
    const minors = f.members.filter(m => m !== lead).sort((a, b) => (f.alloc[a] || 0) - (f.alloc[b] || 0));
    minors.forEach(m => { if (!f.alloc[m]) f.alloc[m] = Math.min(this.demand(m, lead, f.members), 60); });
    const taken = {};
    /* manual (player) placements survive re-allocation */
    for (const s in f.owner) if (f.members.includes(f.owner[s]) && f.manual && f.manual[s]) taken[s] = f.owner[s];
    const owner = {};
    minors.forEach(m => {
      let need = f.alloc[m] - Object.values(taken).filter(x => x === m).length;
      const mi = PIDX[m], li = PIDX[lead];
      const order = Electorate.acs.map(ac => {
        const i = ac.i; let score = st ? st[i * NP + mi] / Math.max(.02, st[i * NP + li]) : hash01(m + i);
        const mla = G.seats[i].mla && G.pols[G.seats[i].mla];
        if (mla && mla.party === m) score += 5;
        if (mla && mla.party === lead) score -= 2;
        return { i, score };
      }).sort((a, b) => b.score - a.score);
      for (const o of order) { if (need <= 0) break; if (taken[o.i] != null) continue; taken[o.i] = m; need--; }
    });
    Electorate.acs.forEach(ac => { owner[ac.i] = taken[ac.i] != null ? taken[ac.i] : lead; });
    f.owner = owner;
    G.dirty = true;
  },
  /* who stands for the front in seat i (or null if pid fights alone) */
  ownerOf(f, i) { return f.owner && f.owner[i] != null ? f.owner[i] : f.leader; },
  seatsOf(f, pid) { return Object.values(f.owner || {}).filter(x => x === pid).length; },

  /* ---------- deciding on an alliance offer ----------
     offer = { seats, dycm, ministries, council, funds, planks:[...] }
     returns { ok, score, need, reasons[] }                                   */
  evaluate(q, leader, offer, members) {
    const reasons = [];
    if (this.never(q, leader)) return { ok: false, score: -99, need: 0, reasons: [Game.pname(q) + " will never stand with " + Game.pname(leader) + "."] };
    const need = this.demand(q, leader, members || [leader]);
    let score = 0;
    const s = offer.seats || 0;
    score += 40 * (s - need) / Math.max(8, need);
    if (s < need * .7) reasons.push("Wants about " + need + " seats; you offered " + s + ".");
    score += 35 * this.compat(q, leader);
    if (this.compat(q, leader) < 0) reasons.push("Ideologically uncomfortable with " + Game.pname(leader) + ".");
    if (offer.dycm) score += 14;
    score += (offer.ministries || 0) * 3 + (offer.council || 0) * 4 + (offer.funds || 0) * .35;
    (offer.planks || []).forEach(pl => { const P = PLANKS.find(x => x.id === pl); if (P) score += 4 * (1 - 2 * this.plankDist(q, P)); });
    /* does the deal improve q's prospects? small parties need partners */
    const pq = this.power(q), pl = this.power(leader);
    if (pq.seats < 5) score += 12;
    if (pl.share > .3) score += 8;
    if (pl.share < pq.share) { score -= 20; reasons.push("Will not play junior partner to a smaller party."); }
    /* trust: being dumped before hurts */
    score -= (G.parties[q].ai.mem["burned_" + leader] || 0) * 12;
    if (q === "BSP" && G.player !== "BSP") { score -= 70; reasons.push("Behenji's line: the BSP fights alone."); }
    return { ok: score >= 0, score: Math.round(score), need, reasons };
  },
  plankDist(pid, plank) {
    const I = PARTIES[pid].ideology; let d = 0, n = 0;
    for (const k in plank.axes) { d += Math.abs(plank.axes[k] - (I[k] || 0)); n++; }
    return n ? d / (2 * n) : .3;
  },

  /* member happiness inside a front, updated weekly */
  tick() {
    Object.values(G.fronts).forEach(f => {
      f.members.forEach(m => {
        if (m === f.leader) return;
        const got = this.seatsOf(f, m) || f.alloc[m] || 0, need = this.demand(m, f.leader, f.members);
        const target = 60 + 30 * (got - need) / Math.max(10, need) + 15 * this.compat(m, f.leader);
        f.sat[m] = clamp((f.sat[m] || 60) * .85 + target * .15, 0, 100);
      });
    });
  }
};

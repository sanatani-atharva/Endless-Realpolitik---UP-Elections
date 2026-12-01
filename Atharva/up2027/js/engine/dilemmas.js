/* ============================================================================
   DILEMMAS — event cards drawn for the player each turn (data/events.js).
   AI parties get their own (silent) shocks so nobody is spared fortune.
   ============================================================================ */
const Evt = {
  eligible(e) {
    const phase = G.mode === "campaign" ? "campaign" : "govern";
    if (e.phase !== "any" && e.phase !== phase) return false;
    const ruling = G.mode === "campaign" ? Game.isRuling(G.player) : Game.playerRuling();
    if (e.who === "ruling" && !ruling) return false;
    if (e.who === "opposition" && ruling) return false;
    const seen = G.seenEvents[e.id];
    if (seen != null && G.day - seen < (G.mode === "campaign" ? 120 : 540)) return false;
    return true;
  },
  draw() {
    const n = G.mode === "campaign" ? (RNG.chance(.75) ? 1 : 0) : (RNG.chance(.45) ? 2 : 1);
    for (let k = 0; k < n; k++) {
      const pool = EVENTS.filter(e => this.eligible(e) && !G.pendingEvents.some(p => p.id === e.id));
      if (!pool.length) return;
      const e = RNG.weighted(pool, x => (x.weight || 1) * (x.region && PROJ ? 1 : 1));
      G.seenEvents[e.id] = G.day;
      const region = e.region || RNG.pick(REGION_IDS);
      const district = RNG.pick(Electorate.acs.filter(ac => ac.region === region)).district;
      const leader = RNG.pick(Pols.top(G.player)) || { name: "a senior leader" };
      const cm = G.gov && G.gov.cm && G.pols[G.gov.cm] ? G.pols[G.gov.cm].name : "the Chief Minister";
      G.pendingEvents.push({ uid: seqId("e"), id: e.id, vars: { party: Game.pname(G.player), rival: Game.pname(AI.mainRival(G.player) || "SP"), cm, leader: leader.name, district }, region, day: G.day });
    }
  },
  def(id) { return EVENTS.find(e => e.id === id); },
  canAfford(c) {
    c = c || {};
    if (!Parties.canAfford(G.player, { fund: c.fund || 0, capital: c.capital || 0 })) return false;
    if (c.exchequer && !(Game.playerRuling())) return true;
    return true;
  },
  apply(eff, mult = 1) {
    if (!eff) return;
    const me = G.player;
    Parties.shift(me, { all: eff.all || 0, jati: eff.jati, groups: eff.groups, regions: eff.regions }, mult);
    for (const p in eff.rivals || {}) Parties.shift(p, { all: eff.rivals[p] }, mult);
    if (eff.momentum) G.parties[me].momentum += eff.momentum * mult;
    if (G.gov && G.gov.formed) {
      if (eff.approval && Game.playerRuling()) G.gov.approval = clamp(G.gov.approval + eff.approval * mult, 0, 100);
      if (eff.stability && Game.playerRuling()) G.gov.parties.forEach(p => { if (p !== G.gov.lead && G.gov.sat[p] != null) G.gov.sat[p] = clamp(G.gov.sat[p] + eff.stability * mult, 0, 100); });
    }
    if (eff.unrest) G.unrest = clamp((G.unrest || 20) + eff.unrest * mult, 0, 100);
    if (G.fin) {
      if (eff.lawOrder) Fin.idx("lawOrder", eff.lawOrder * mult);
      if (eff.economy) G.fin.realGrowth = clamp(G.fin.realGrowth + eff.economy * .08 * mult, 1, 11);
      if (eff.centre) G.fin.centre = clamp(G.fin.centre + eff.centre * mult, 0, 100);
    }
  },
  resolve(uid, idx) {
    const inst = G.pendingEvents.find(x => x.uid === uid); if (!inst) return null;
    const e = this.def(inst.id), ch = e.choices[idx]; if (!ch) return null;
    const c = ch.cost || {};
    const anyAffordable = e.choices.some(x => this.canAfford(x.cost));
    if (!Parties.spend(G.player, { fund: c.fund || 0, capital: c.capital || 0 })) {
      if (anyAffordable) return { ok: false, msg: "You cannot afford that option." };
      /* nothing is affordable: the party scrapes together what it can */
      const P = G.parties[G.player]; P.fund = Math.max(0, P.fund - (c.fund || 0)); P.capital = Math.max(0, P.capital - (c.capital || 0)); P.momentum -= 2;
    }
    if (c.exchequer && Game.playerRuling()) Fin.spendExtra(c.exchequer * 1000);
    this.apply(ch.effects);
    let riskText = null;
    if (ch.risk && RNG.chance(ch.risk.chance)) { this.apply(ch.risk.effects); riskText = fill(ch.risk.text, inst.vars); }
    G.pendingEvents = G.pendingEvents.filter(x => x.uid !== uid);
    Learn.event(e.id, idx);
    Game.log(e.icon + " " + fill(e.title, inst.vars) + " → " + ch.label + (riskText ? ". " + riskText : ""), riskText ? "warn" : "info");
    return { ok: true, risk: riskText };
  },
  /* AI parties face fortune too */
  aiShocks(k) {
    REAL_PARTIES.forEach(pid => {
      if (pid === G.player || !RNG.chance(.18 * k)) return;
      const j = RNG.pick(JATI_IDS), g = RNG.pick(GROUP_IDS);
      Parties.shift(pid, { jati: { [j]: RNG.normal(0, 1.5) }, groups: { [g]: RNG.normal(0, 1.2) }, all: RNG.normal(0, .6) });
    });
  }
};

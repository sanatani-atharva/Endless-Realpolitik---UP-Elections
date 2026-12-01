/* ============================================================================
   GOVERNMENT — who forms it, what they promise each other, who sits in the
   cabinet and the Coalition Council, and whether it survives.
   ============================================================================ */
const COUNCIL_SIZE = 10;
const Gov = {
  blank() { return { formed: false, lead: null, parties: [], cm: null, dycm: [], ministers: {}, council: [], cmp: [], stability: 70, approval: 60, since: G.day, speaker: null, lop: null, sat: {}, deals: {}, presidentRule: false, prUntil: null, consulted: {} }; },

  /* ---------- after the count ---------- */
  startFormation() {
    Election.recount();
    const blocs = this.blocs();
    const maj = this.majority();
    const winner = blocs.find(b => b.seats >= maj);
    if (winner) { this.form(winner.lead, winner.members.filter(m => G.parties[m].seats > 0 || m === winner.lead), {}); return { formed: true }; }
    G.mode = "formation";
    G.formation = { round: 1, maxRounds: 3, offers: {}, committed: {}, log: [], indOffers: {} };
    blocs.forEach(b => b.members.forEach(m => { G.formation.committed[m] = b.lead; }));
    Game.news("hung_assembly", {}, { tone: "warn", big: true });
    Game.log("Hung Assembly. No front has " + maj + " seats. The Raj Bhavan waits.", "warn");
    return { formed: false };
  },
  majority() { return Math.floor(Election.effectiveStrength() / 2) + 1; },
  /* current blocs: pre-poll fronts plus solo parties, each with seats */
  blocs() {
    const out = [], seen = new Set();
    Object.values(G.fronts).forEach(f => { const members = f.members.slice(); members.forEach(m => seen.add(m)); out.push({ id: f.id, name: f.name, lead: f.leader, members, seats: sum(members, m => G.parties[m].seats) }); });
    REAL_PARTIES.forEach(p => { if (!seen.has(p) && G.parties[p].seats > 0) out.push({ id: p, name: Game.pname(p), lead: p, members: [p], seats: G.parties[p].seats }); });
    return out.sort((a, b) => b.seats - a.seats);
  },
  supportFor(lead) { /* seats currently committed to a formateur */
    const F = G.formation; if (!F) return 0;
    let s = sum(Object.keys(F.committed).filter(p => F.committed[p] === lead), p => G.parties[p].seats);
    s += sum(Object.values(F.indOffers).filter(o => o.with === lead), o => 1);
    return s;
  },
  formateurs() {
    const F = G.formation;
    const leads = [...new Set(Object.values(F.committed))];
    return leads.map(l => ({ lead: l, seats: this.supportFor(l) })).sort((a, b) => b.seats - a.seats).slice(0, 3);
  },
  /* value a party places on joining `lead`'s government with `offer` */
  partyUtility(q, lead, offer = {}) {
    if (q === lead) return 999;
    if (Fronts.never(q, lead)) return -999;
    let u = 30 * Fronts.compat(q, lead) + 15;
    u += (offer.dycm ? 25 : 0) + (offer.ministries || 0) * 6 + (offer.council || 0) * 4 + (offer.funds || 0) * .3;
    (offer.planks || []).forEach(pl => { const P = PLANKS.find(x => x.id === pl); if (P) u += 5 * (1 - 2 * Fronts.plankDist(q, P)); });
    const pre = Fronts.of(q);
    if (pre && pre.leader !== lead && !pre.members.includes(lead)) u -= 18;     /* post-poll switch looks opportunistic */
    if (pre && pre.members.includes(lead)) u += 25;
    u -= (G.parties[q].ai.mem["burned_" + lead] || 0) * 10;
    return u;
  },
  /* the AI formateurs' standard offer to a party */
  aiOffer(lead, q) {
    const s = G.parties[q].seats, short = Math.max(1, this.majority() - this.supportFor(lead));
    const need = s >= short;
    return { dycm: need && s >= 15, ministries: Math.max(1, Math.round(s / 7) + (need ? 2 : 0)), council: Math.max(1, Math.round(s / 30)), planks: G.parties[q].manifesto.slice(0, need ? 3 : 1), funds: 0 };
  },
  playerOffer(q, offer) { G.formation.offers[q] = G.formation.offers[q] || {}; G.formation.offers[q][G.player] = offer; },
  /* one day of horse-trading */
  formationRound() {
    const F = G.formation;
    const leads = this.formateurs().map(f => f.lead);
    if (!leads.includes(G.player) && G.parties[G.player].seats > 0 && Game.me().front == null && !F.committed[G.player]) leads.push(G.player);
    /* AI formateurs make offers to everyone not firmly theirs */
    REAL_PARTIES.forEach(q => {
      if (G.parties[q].seats <= 0) return;
      F.offers[q] = F.offers[q] || {};
      leads.forEach(l => { if (l !== q && l !== G.player) F.offers[q][l] = this.aiOffer(l, q); });
    });
    /* every party (except the player, who decides in the UI) picks the best deal */
    REAL_PARTIES.forEach(q => {
      if (q === G.player || G.parties[q].seats <= 0) return;
      if (leads.includes(q) && this.supportFor(q) >= G.parties[q].seats * 1.5) return; /* a formateur with partners stays one */
      let best = F.committed[q] || q, bu = this.partyUtility(q, best, (F.offers[q] || {})[best]);
      Object.entries(F.offers[q] || {}).forEach(([l, o]) => { if (l === q) return; const u = this.partyUtility(q, l, o) + RNG.normal(0, 4); if (u > bu + 6) { best = l; bu = u; } });
      if (best !== F.committed[q] && bu > 0) {
        F.committed[q] = best; F.deals = F.deals || {}; F.deals[q] = (F.offers[q] || {})[best] || {};
        F.log.push(Game.pname(q) + " backs " + Game.pname(best) + ".");
        if (q !== best) Game.news("alliance_formed", { a: Game.pname(best), b: Game.pname(q) }, { party: q });
      }
    });
    /* independents go where the money and the berths are */
    Pols.mlas("IND").forEach(m => {
      const bids = leads.map(l => ({ l, v: (l === G.player ? (F.indBid || 0) : 1.5 + 4 * (this.supportFor(l) / 403)) + (m.prev.length ? 3 * (1 - Fronts.ideoDist(m.prev[m.prev.length - 1] || "IND", l)) : 0) + RNG.normal(0, 1) }));
      const b = maxBy(bids, x => x.v); if (b) F.indOffers[m.id] = { with: b.l };
    });
    F.round++;
    const maj = this.majority();
    const top = this.formateurs()[0];
    if (top && top.seats >= maj) { this.formFromFormation(top.lead); return { done: true, lead: top.lead }; }
    if (F.round > F.maxRounds) {
      /* the Governor invites the largest bloc to prove its majority */
      if (top && top.seats >= maj - 3 && RNG.chance(.5)) { this.formFromFormation(top.lead); return { done: true, lead: top.lead, shaky: true }; }
      this.presidentsRule("No party or coalition could show a majority.");
      return { done: true, pr: true };
    }
    return { done: false };
  },
  playerCommit(lead) { G.formation.committed[G.player] = lead; G.formation.deals = G.formation.deals || {}; G.formation.deals[G.player] = ((G.formation.offers[G.player] || {})[lead]) || {}; },
  formFromFormation(lead) {
    const F = G.formation;
    const members = REAL_PARTIES.filter(p => F.committed[p] === lead && G.parties[p].seats > 0);
    if (!members.includes(lead)) members.unshift(lead);
    const deals = {}; members.forEach(m => deals[m] = (F.deals || {})[m] || {});
    G.formation = null;
    this.form(lead, members, deals);
  },

  /* ---------- swearing-in ---------- */
  form(lead, parties, deals) {
    const old = G.gov;
    if (old && old.parties) old.parties.forEach(p => Pols.top(p).forEach(l => { if (l.pos.gov) delete l.pos.gov; delete l.pos.portfolio; delete l.pos.cc; delete l.pos.spk; }));
    Pols.all().forEach(p => { delete p.pos.gov; delete p.pos.portfolio; delete p.pos.cc; delete p.pos.spk; delete p.pos.lop; });
    G.gov = this.blank();
    const g = G.gov;
    g.formed = true; g.lead = lead; g.parties = parties.slice(); g.deals = deals || {}; g.since = G.day;
    parties.forEach(p => g.sat[p] = 65);
    /* CM: the lead party's CM face, else its biggest name with a House seat */
    const face = Parties.role(lead, "cmface");
    const cm = face || maxBy(Pols.top(lead).concat(Pols.mlas(lead)), p => p.clout + (p.seat != null ? 10 : 0));
    if (cm) { g.cm = cm.id; cm.pos.gov = "cm"; }
    /* Deputy CMs: promised ones first, then a balancing face from the lead party */
    parties.forEach(p => { if (p !== lead && deals && deals[p] && deals[p].dycm) { const d = maxBy(Pols.top(p), x => x.clout); if (d) { d.pos.gov = "dycm"; g.dycm.push(d.id); } } });
    if (g.dycm.length < 2) {
      const cmBloc = cm ? JATIS.find(j => j.id === cm.jati).bloc : "";
      const d = maxBy(Pols.top(lead).filter(x => !x.pos.gov && JATIS.find(j => j.id === x.jati).bloc !== cmBloc), x => x.clout);
      if (d && Pols.top(lead).length > 6) { d.pos.gov = "dycm"; g.dycm.push(d.id); }
    }
    this.autoCabinet();
    if (parties.length > 1) this.autoCouncil();
    /* CMP: lead manifesto + each partner's top planks */
    const cmp = new Set(G.parties[lead].manifesto);
    parties.forEach(p => { if (p !== lead) G.parties[p].manifesto.slice(0, 3).forEach(x => cmp.add(x)); });
    g.cmp = [...cmp];
    /* Speaker & Leader of Opposition */
    const spk = maxBy(Pols.mlas(lead).filter(x => !x.pos.gov && !x.top), x => Pols.wins(x) * 10 + x.clout);
    if (spk) { g.speaker = spk.id; spk.pos.spk = true; }
    this.setLoP();
    g.approval = 62; g.stability = parties.length > 1 ? 68 : 85;
    G.mode = "govern"; G.month = G.month || 0;
    G.budgetDue = true;
    G.gov.term = (G.gov.term || 0) + 1;
    Game.news("govt_formed", { cm: cm ? cm.name : Game.pname(lead), party: Game.pname(lead) }, { tone: lead === G.player ? "good" : "info", big: true });
    Game.log((cm ? cm.name : Game.pname(lead)) + " sworn in as Chief Minister. Government of " + parties.map(Game.pname).join(" + ") + ".", "good");
    Learn.count("gov_formed", lead);
    G.dirty = true;
  },
  setLoP() {
    const g = G.gov; Pols.all().forEach(p => delete p.pos.lop);
    const opp = REAL_PARTIES.filter(p => !g.parties.includes(p)).sort((a, b) => G.parties[b].seats - G.parties[a].seats)[0];
    if (opp && G.parties[opp].seats >= 40) { const l = maxBy(Pols.mlas(opp), x => x.clout + (x.top ? 30 : 0)); if (l) { l.pos.lop = true; g.lop = l.id; } }
    else g.lop = null;
  },
  /* portfolios shared by seats, deals honoured */
  autoCabinet() {
    const g = G.gov; g.ministers = {};
    const seats = {}; g.parties.forEach(p => seats[p] = G.parties[p].seats);
    const total = sum(Object.values(seats));
    const quota = {}; g.parties.forEach(p => { quota[p] = Math.max(p === g.lead ? 0 : 1, Math.round(PORTFOLIOS.length * seats[p] / total)); if (g.deals[p] && g.deals[p].ministries) quota[p] = Math.max(quota[p], Math.min(8, g.deals[p].ministries)); });
    const order = PORTFOLIOS.slice().sort((a, b) => b.weight - a.weight);
    const pool = p => Pols.top(p).concat(Pols.mlas(p)).filter(x => !x.pos.gov && !x.pos.spk);
    order.forEach(port => {
      const owner = port.id === "home" || port.id === "finance" ? g.lead : maxBy(g.parties, p => (quota[p] || 0) - Object.values(g.ministers).filter(id => G.pols[id].party === p).length + (p === g.lead ? .01 : 0));
      const best = maxBy(pool(owner), x => x.clout + x.org * .5 + (x.seat != null || x.mlc != null ? 15 : 0));
      if (best) { g.ministers[port.id] = best.id; best.pos.gov = "minister"; best.pos.portfolio = port.id; }
    });
    if (g.cm && !g.ministers.home) { g.ministers.home = g.cm; G.pols[g.cm].pos.portfolio = "home"; }
  },
  assignPortfolio(port, polId) {
    const g = G.gov; const prev = g.ministers[port];
    if (prev && G.pols[prev] && prev !== g.cm) { const p = G.pols[prev]; delete p.pos.portfolio; if (p.pos.gov === "minister") delete p.pos.gov; p.happy -= 12; }
    if (!polId) { delete g.ministers[port]; return; }
    const p = G.pols[polId];
    for (const k in g.ministers) if (g.ministers[k] === polId) delete g.ministers[k];
    g.ministers[port] = polId; p.pos.portfolio = port; if (!p.pos.gov) p.pos.gov = "minister"; p.happy += 10;
    this.partnerShareCheck();
  },
  removeMinister(polId) { const g = G.gov; if (!g) return; for (const k in g.ministers) if (g.ministers[k] === polId) delete g.ministers[k]; g.dycm = g.dycm.filter(x => x !== polId); if (g.cm === polId) g.cm = null; },
  minister(port) { return G.gov && G.gov.ministers[port] ? G.pols[G.gov.ministers[port]] : null; },
  ministerSkill(port) { const m = this.minister(port); return m ? (m.org + m.clout) / 200 : .35; },
  partnerShareCheck() {
    const g = G.gov; if (!g || g.parties.length < 2) return;
    g.parties.forEach(p => { if (p === g.lead) return; const have = Object.values(g.ministers).filter(id => G.pols[id].party === p).length; const promised = (g.deals[p] || {}).ministries || 1; if (have < promised) g.sat[p] = clamp(g.sat[p] - 6 * (promised - have), 0, 100); });
  },

  /* ---------- Coalition Council: 10 members, every partner represented ---------- */
  autoCouncil() {
    const g = G.gov; g.council.forEach(id => { if (G.pols[id]) delete G.pols[id].pos.cc; }); g.council = [];
    const seats = {}; g.parties.forEach(p => seats[p] = G.parties[p].seats);
    const total = sum(Object.values(seats));
    const quota = {}; g.parties.forEach(p => quota[p] = 1);
    let left = COUNCIL_SIZE - g.parties.length;
    while (left > 0) { const p = maxBy(g.parties, x => seats[x] / total * COUNCIL_SIZE - quota[x]); quota[p]++; left--; }
    g.parties.forEach(p => { if (g.deals[p] && g.deals[p].council) quota[p] = Math.max(quota[p], Math.min(4, g.deals[p].council)); });
    g.parties.forEach(p => {
      const ppl = Pols.top(p).sort((a, b) => b.clout - a.clout).slice(0, quota[p]);
      ppl.forEach(x => { if (g.council.length < COUNCIL_SIZE + 2) { g.council.push(x.id); x.pos.cc = true; } });
    });
  },
  setCouncil(ids) {
    const g = G.gov; g.council.forEach(id => { if (G.pols[id]) delete G.pols[id].pos.cc; });
    g.council = ids.slice(0, COUNCIL_SIZE); g.council.forEach(id => G.pols[id].pos.cc = true);
    g.parties.forEach(p => { if (!g.council.some(id => G.pols[id].party === p)) g.sat[p] = clamp(g.sat[p] - 15, 0, 100); });
  },
  removeFromCouncil(polId) { const g = G.gov; if (!g) return; g.council = g.council.filter(x => x !== polId); if (G.pols[polId]) delete G.pols[polId].pos.cc; },
  councilValid() { const g = G.gov; return g.parties.length < 2 || (g.council.length <= COUNCIL_SIZE && g.parties.every(p => g.council.some(id => G.pols[id] && G.pols[id].party === p))); },

  /* ---------- numbers on the floor ---------- */
  govSeats() { return G.gov ? sum(G.gov.parties, p => Election.sabhaStrength(p)) : 0; },
  oppSeats() { return Election.effectiveStrength() - this.govSeats(); },
  /* a floor test: partners with low satisfaction may abstain or vote against */
  floorTest(reason) {
    const g = G.gov; let aye = 0, no = 0, abst = 0;
    REAL_PARTIES.concat("IND").forEach(p => {
      const s = Election.sabhaStrength(p); if (!s) return;
      if (g.parties.includes(p)) {
        const sat = g.sat[p] != null ? g.sat[p] : 70;
        if (p === g.lead || sat > 35) aye += s; else if (sat > 20) abst += s; else no += s;
      } else if (p === "IND") { const k = Math.round(s * .5); aye += k; no += s - k; }
      else no += s;
    });
    const pass = aye > no;
    Game.log("Floor test (" + reason + "): " + aye + " for, " + no + " against, " + abst + " abstained — " + (pass ? "government survives." : "GOVERNMENT FALLS."), pass ? "good" : "bad");
    if (!pass) this.fall(reason);
    return { pass, aye, no, abst };
  },
  fall(reason) {
    const g = G.gov;
    Game.news("no_confidence", { party: Game.pname(g.lead) }, { tone: "bad", big: true });
    Learn.count("gov_fell", g.lead);
    /* can someone else form a government in this House? */
    G.mode = "formation";
    G.formation = { round: 1, maxRounds: 2, offers: {}, committed: {}, log: ["The government of " + Game.pname(g.lead) + " fell: " + reason + "."], indOffers: {}, midterm: true };
    REAL_PARTIES.forEach(p => { if (G.parties[p].seats > 0) G.formation.committed[p] = (Fronts.of(p) || { leader: p }).leader; });
    g.parties.forEach(p => { if (p !== g.lead) G.formation.committed[p] = p; });
    G.gov.formed = false;
  },
  presidentsRule(reason) {
    G.gov = this.blank(); G.gov.presidentRule = true;
    G.formation = null;
    Game.log("President's Rule imposed: " + reason + " Fresh elections in two months.", "bad");
    Game.news("hung_assembly", {}, { text: "President's Rule in Uttar Pradesh; fresh polls announced.", tone: "bad", big: true });
    Turn.startCampaign(8);
  },
  /* any party can move a no-confidence motion */
  noConfidence(byParty) {
    if (!G.gov || !G.gov.formed) return null;
    const cost = { capital: 15 };
    if (!Parties.spend(byParty, cost)) return { ok: false, msg: "Need 15 political capital." };
    const r = this.floorTest("no-confidence motion moved by " + Game.pname(byParty));
    if (r.pass) Parties.shift(byParty, { all: -1.5 }); else Parties.shift(byParty, { all: 2 });
    return Object.assign({ ok: true }, r);
  },

  /* ---------- monthly upkeep of the coalition ---------- */
  tick() {
    const g = G.gov; if (!g || !g.formed) return;
    g.parties.forEach(p => {
      if (p === g.lead) return;
      let target = 60;
      const have = Object.values(g.ministers).filter(id => G.pols[id] && G.pols[id].party === p).length;
      target += 4 * (have - ((g.deals[p] || {}).ministries || 1));
      if ((g.deals[p] || {}).dycm && !g.dycm.some(id => G.pols[id] && G.pols[id].party === p)) target -= 20;
      if (!g.council.some(id => G.pols[id] && G.pols[id].party === p) && g.parties.length > 1) target -= 12;
      const cmpDone = g.cmp.filter(x => G.parties[g.lead].kept.includes(x)).length;
      target += 2 * cmpDone;
      target += (g.approval - 50) * .2;
      g.sat[p] = clamp(g.sat[p] * .8 + target * .2 + RNG.normal(0, 1.5), 0, 100);
      if (g.sat[p] < 18 && p !== G.player && RNG.chance(.25)) this.partnerExit(p, "unhappy with the alliance");
    });
    const parts = g.parties.filter(p => p !== g.lead);
    g.stability = clamp(parts.length ? avg(parts, p => g.sat[p]) : 85, 0, 100);
    if (g.cm && G.pols[g.cm]) G.pols[g.cm].exp.gov += 1;
    Object.values(g.ministers).forEach(id => { if (G.pols[id]) G.pols[id].exp.gov += 1; });
    g.council.forEach(id => { if (G.pols[id]) G.pols[id].exp.cc += 1; });
  },
  partnerExit(p, why) {
    const g = G.gov; if (!g.parties.includes(p)) return;
    g.parties = g.parties.filter(x => x !== p);
    Object.keys(g.ministers).forEach(k => { const m = G.pols[g.ministers[k]]; if (m && m.party === p) { delete m.pos.gov; delete m.pos.portfolio; delete g.ministers[k]; } });
    g.dycm = g.dycm.filter(id => G.pols[id] && G.pols[id].party !== p);
    g.council.filter(id => G.pols[id] && G.pols[id].party === p).forEach(id => this.removeFromCouncil(id));
    G.parties[p].ai.mem["burned_" + g.lead] = (G.parties[p].ai.mem["burned_" + g.lead] || 0) + 1;
    Game.news("council_rift", { party: Game.pname(p) }, { tone: "bad", big: true });
    Game.log(Game.pname(p) + " withdraws support from the government (" + why + ").", "bad");
    if (this.govSeats() < this.majority()) this.floorTest(Game.pname(p) + " pulled out");
  }
};

/* ============================================================================
   TURN — the game clock. A campaign turn is a week; a governance turn is a
   month. Everything that happens "by itself" is sequenced here.
   ============================================================================ */
const Setup = {
  newGame(opts) {
    const seed = opts.seed || Math.floor(Math.random() * 1e9);
    RNG.seed(seed);
    let adaptive = null;
    if (opts.difficulty === "adaptive") { const k = Learn.adaptiveSkill(); adaptive = { aiSkill: clamp(.85 * k, .5, 1.2), aiTempo: clamp(k, .6, 1.5), playerFund: clamp(1 / k, .7, 1.4), noise: 1 }; Object.assign(DIFFICULTY.adaptive, adaptive); }
    G = {
      v: SAVE_VERSION, seed, player: opts.party, difficulty: opts.difficulty || "normal", chiefName: opts.chief || "Adhyaksh ji",
      mode: "campaign", week: 1, month: 0, day: 0, cycle: 1, electionDay: 77,
      parties: {}, pols: {}, seats: [], council: [], fronts: {}, tickets: {}, rebels: [],
      gov: null, bills: [], acts: [], fin: null, polls: [], news: [], log: [], inbox: [],
      pendingEvents: [], seenEvents: {}, election: null, history: [], houseReports: [], unrest: 22, centre: "BJP",
      dirty: true, stats: { actions: 0, turns: 0 }, adaptive
    };
    Electorate.build(); Geo.decode(); Leg.index();
    Parties.init(G.difficulty);
    Pols.initAll();
    Fronts.init();
    Fin.init();
    Election.recount();
    /* the outgoing NDA government (2022–27) */
    G.gov = Gov.blank();
    const nda = G.fronts.NDA.members.filter(p => G.parties[p].seats > 0);
    Gov.form("BJP", nda, {});
    G.gov.approval = 50; G.mode = "campaign";
    REAL_PARTIES.forEach(pid => Parties.autoWarRoom(pid));
    Parties.captureBaselines();
    this.resetElection();
    Campaign.project(true);
    Object.values(G.fronts).forEach(f => Fronts.allocate(f));
    Campaign.project(true);
    AI.pickArms();
    Pols.all().forEach(p => { if (p.top) p.salary = Pols.fairSalary(p); });
    Evt.draw();
    Game.log("Campaign begins. " + PARTIES[G.player].name + " enters the battle for Uttar Pradesh.", "good");
    Game.news("rally", { party: Game.pname(G.player), leader: (Parties.role(G.player, "cmface") || { name: "Party leaders" }).name, district: "Lucknow" }, { party: G.player });
    return G;
  },
  resetElection() { G.election = { polled: {}, sealed: {}, agg: {}, phasesDone: [], result: null }; G.tickets = {}; G.rebels = []; }
};

const Turn = {
  /* what must the player settle before time can move? */
  blockers() {
    const out = [];
    if (G.pendingEvents.length) out.push({ type: "events", n: G.pendingEvents.length, text: "Resolve " + plural(G.pendingEvents.length, "dilemma") + " first." });
    const listed = (G.bills || []).filter(b => b.stage === "listed" && !b.playerChoice && G.parties[G.player].seats > 0);
    if (listed.length) out.push({ type: "house", n: listed.length, text: "Decide your party's line on " + plural(listed.length, "bill") + " before the House." });
    if (G.mode === "formation") out.push({ type: "formation", text: "Government formation is under way." });
    if (G.mode === "results") out.push({ type: "results", text: "Review the results first." });
    return out;
  },
  end() {
    const bl = this.blockers(); if (bl.length) return { ok: false, blockers: bl };
    G.stats.turns++;
    if (G.mode === "campaign") this.campaignWeek();
    else if (G.mode === "govern") this.governMonth();
    if (Settings.autosave) Game.save("auto");
    Learn.sync();
    Bus.emit("turn");
    return { ok: true };
  },

  /* ---------------- campaign week ---------------- */
  campaignWeek() {
    const wk = G.week;
    Campaign.project(true);
    REAL_PARTIES.forEach(pid => { if (pid !== G.player) AI.campaignTurn(pid); });
    if (wk === DEADLINES.alliance) {
      Object.values(G.fronts).forEach(f => Fronts.allocate(f));
      Game.log("Seat-sharing is now locked. Alliances fight with the seats they have.", "info");
      G.inbox = G.inbox.filter(i => i.type !== "ally_offer");
    }
    if (wk === DEADLINES.leaderSeats - 1) REAL_PARTIES.forEach(pid => { if (pid !== G.player) Campaign.autoLeaderSeats(pid); });
    if (wk === DEADLINES.leaderSeats) { Campaign.autoLeaderSeats(G.player); Game.log("Top leaders' constituencies are final.", "info"); }
    if (wk === DEADLINES.tickets - 1) REAL_PARTIES.forEach(pid => { if (pid !== G.player) Campaign.autoTickets(pid, "win"); });
    if (wk === DEADLINES.tickets) { Campaign.finaliseTickets(); Game.log("Nominations closed. " + (G.rebels || []).length + " rebels in the fray.", "warn"); }
    if (wk >= DEADLINES.tickets - 2) Poach.aspirantsTurn();
    Fronts.tick();
    PARTY_IDS.forEach(pid => Parties.economyTick(pid, 1));
    Pols.all().forEach(p => Pols.tickMood(p, 1));
    this.expireInbox();
    Evt.aiShocks(1);
    Parties.decay(1);
    if (wk % 2 === 0 || wk >= 8) Campaign.publishPoll(false);
    G.dirty = true;
    const ph = PHASES.find(p => p.week === wk);
    if (ph) { if (wk === PHASES[0].week && !G.ticketsDone) { Campaign.finaliseTickets(); } Election.pollPhase(ph); }
    G.week++; G.day += 7;
    Pols.all().forEach(p => { if (p.pos.wr) p.exp.wr += .25; });
    if (G.week > CAMPAIGN_WEEKS) {
      Election.count();
      G.electionDay = G.day;
      return;
    }
    Campaign.project(true);
    Evt.draw();
  },
  /* after the results screen */
  toFormation() {
    G.cycle = G.cycle;
    const r = Gov.startFormation();
    if (r.formed) this.afterFormation();
    return r;
  },
  afterFormation() {
    G.mode = "govern"; G.month = 0;
    const d = Game.date(); G.day = Math.round((Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) - EPOCH) / 86400000);
    G.termStart = G.day;
    /* new term: manifestos are judged, positions reset */
    REAL_PARTIES.forEach(pid => { const P = G.parties[pid]; P.prevManifesto = P.manifesto.slice(); });
    Pols.all().forEach(p => { if (p.promise && p.party === G.gov.lead) { if (p.promise.dycm && !G.gov.dycm.includes(p.id) && G.gov.dycm.length < 3) { p.pos.gov = "dycm"; G.gov.dycm.push(p.id); } } });
    Campaign.project(true);
    Game.log("The " + (G.cycle) + (["st", "nd", "rd"][G.cycle - 1] || "th") + " Vidhan Sabha of this game is constituted.", "info");
    Evt.draw();
  },

  /* ---------------- governance month ---------------- */
  governMonth() {
    G.month++;
    const m = Game.month();
    const inSession = !!Game.session();
    if (inSession && !G.sessionOpen) { G.sessionOpen = true; G.sessionStart = G.day; }
    if (!inSession) { G.sessionOpen = false; G.specialSession = false; }
    G.slotsBurned = 0;
    /* the House: AI business listed last month is decided now */
    House.resolveListed();
    Leg.monthTick();
    if (G.gov && G.gov.formed) {
      if (G.gov.lead !== G.player && G.budgetDue && (inSession || m === 4 || G.month === 2)) { const b = Fin.aiBudget(); Fin.present(b); }
    }
    if (G.mode !== "govern") return;          /* the government may have fallen */
    Fin.monthTick();
    Gov.tick();
    if (G.mode !== "govern") return;
    REAL_PARTIES.forEach(pid => { if (pid !== G.player) AI.governTurn(pid); });
    if (G.mode !== "govern") return;
    /* by-elections & Council */
    Election.dueByElections().forEach(s => Election.byElection(s.i));
    Election.councilElections();
    this.lifeEvents();
    PARTY_IDS.forEach(pid => Parties.economyTick(pid, 4.33));
    Pols.all().forEach(p => Pols.tickMood(p, 4));
    Parties.decay(4);
    Evt.aiShocks(3);
    Poach.aspirantsTurn();
    this.expireInbox();
    if (G.month % 3 === 0) Campaign.publishPoll(false);
    /* next month */
    const d = Game.date(); G.day = Math.round((Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) - EPOCH) / 86400000);
    if (Game.session()) { House.aiSessionBusiness(); }
    if (G.month >= TERM_MONTHS - 4) { this.startCampaign(CAMPAIGN_WEEKS); return; }
    Campaign.project(true);
    Evt.draw();
  },
  lifeEvents() {
    /* Lok Sabha 2029 changes who sits in Delhi, and pulls some MLAs to Parliament */
    const y = Game.year(), m = Game.month();
    if (y === 2029 && m === 6 && !G.ls2029) {
      G.ls2029 = true;
      const bjpMood = (PROJ ? PROJ.share.BJP : .4);
      G.centre = RNG.chance(clamp(.35 + bjpMood, .2, .85)) ? "BJP" : "INC";
      Game.news("govt_formed", { cm: "New Union Government", party: G.centre }, { text: "Lok Sabha 2029: " + (G.centre === "BJP" ? "NDA retains power at the Centre." : "INDIA bloc forms the Union Government."), big: true });
      if (G.fin) G.fin.centre = this.centreRel();
      RNG.shuffle(G.seats.filter(s => s.mla)).slice(0, RNG.int(2, 5)).forEach(s => Election.vacate(s.i, "elected to the Lok Sabha"));
    }
    G.seats.forEach(s => { const p = s.mla && G.pols[s.mla]; if (p && Pols.age(p) > 74 && RNG.chance(.0015)) { p.alive = false; Election.vacate(s.i, "passed away"); } });
  },
  centreRel() { return G.gov && G.gov.lead && Leg.centreFriendly(G.gov.lead) ? 72 : 38; },
  expireInbox() {
    G.inbox = G.inbox.filter(i => {
      if (i.expires > G.day) return true;
      if (i.type === "retain") Poach.resolveRetain(i, false);
      return false;
    });
  },

  /* ---------------- a new election ---------------- */
  startCampaign(weeks) {
    G.mode = "campaign";
    G.week = CAMPAIGN_WEEKS - weeks + 1;
    G.cycle++;
    Setup.resetElection();
    /* manifesto accountability for whoever governed */
    REAL_PARTIES.forEach(pid => {
      const P = G.parties[pid];
      if (Game.isRuling(pid)) { const broken = P.manifesto.filter(x => !P.kept.includes(x)); P.broken = P.broken.concat(broken); if (broken.length) Parties.shift(pid, { all: -.8 * broken.length }); }
      P.manifesto = []; P.contestN = null;
    });
    Pols.all().forEach(p => { p.contest = null; p.noContest = false; p.denied = false; p.rebel = false; p.tourDay = null; });
    G.inbox = [];
    Campaign.project(true);
    Object.values(G.fronts).forEach(f => Fronts.allocate(f));
    AI.pickArms();
    Game.log("The Election Commission announces the schedule for the " + Game.year() + " Vidhan Sabha election. " + weeks + " weeks to go.", "warn");
    Game.news("poll", { party: "UP", n: weeks }, { text: "Election Commission announces UP Assembly polls in four phases.", big: true });
    Evt.draw();
  }
};

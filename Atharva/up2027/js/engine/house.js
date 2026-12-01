/* ============================================================================
   HOUSE — what happens on the floor during a sitting. The UI walks the
   player through these steps for their own bills; bills moved by AI
   governments run through `auto()` using the player's chosen stance.
   ============================================================================ */
const FLOOR_DEALS = [
  { id: "amend", name: "Accept their amendment", desc: "Adopt the change they moved. Costs nothing, changes the bill.", value: .9 },
  { id: "berth", name: "Ministerial berth", desc: "Promise a minister's post to their party (government only).", value: .8, cost: { capital: 8 }, gov: true },
  { id: "funds", name: "Constituency development funds", desc: "₹1,500 Cr of works in their MLAs' seats from the state budget.", value: .6, exchequer: 1500, gov: true },
  { id: "cash", name: "Party-to-party 'support'", desc: "₹ from your party fund. Effective — and a scandal if it leaks.", value: .7, fund: 12, risk: .2 }
];

const House = {
  start(b) {
    b.stage = "house"; b.sittingDay = G.day; b.deals = b.deals || {}; b.amend = b.amend || [];
    Leg.chooseTactics(b);
    const e = Leg.eff(b);
    /* protests happen outside regardless of what the House does */
    b.tactics.filter(t => t.t === "protest").forEach(t => {
      G.unrest = clamp((G.unrest || 20) + e.controversy / 15, 0, 100);
      Parties.shift(t.party, { all: .6 });
      Parties.shift(b.sponsor, { all: -.5 });
      Game.news("protest", { group: Game.pname(t.party) + " workers", district: "Lucknow" }, { party: t.party, tone: "warn" });
    });
    return b.tactics;
  },
  disruptors(b) { return [...new Set((b.tactics || []).filter(t => t.t === "disrupt").map(t => t.party))]; },
  /* response to din in the House */
  disruption(b, how) {
    const d = this.disruptors(b);
    if (!d.length) return { ok: true };
    if (how === "suspend") {
      if (!Parties.spend(b.sponsor, { capital: 5 })) return { ok: false, msg: "Need 5 political capital." };
      b.suspended = d; if (G.gov) G.gov.approval = clamp(G.gov.approval - 1.5, 0, 100);
      d.forEach(p => Parties.shift(p, { all: .8 }));
      Game.log("The Speaker suspended " + d.map(Game.pname).join(", ") + " members for the day.", "warn");
      return { ok: true, msg: "Members marshalled out. Business resumes." };
    }
    if (how === "adjourn") { b.stage = "queued"; G.slotsBurned = (G.slotsBurned || 0) + 1; Game.news("bill_walkout", { bill: Leg.def(b.id).short }, { tone: "warn" }); return { ok: true, adjourned: true, msg: "House adjourned. The bill goes back to the list." }; }
    if (how === "push") {
      b.amend.push({ id: seqId("a"), by: "chaos", text: "Passed amid din (voice vote)", mod: { controversy: 10, courtRisk: 5 }, status: "passed" });
      b.walkouts = (b.walkouts || []).concat(d);
      return { ok: true, msg: "You press on amid the din. Disruptors walk out; critics cry foul." };
    }
    return { ok: false };
  },
  /* motion to refer the bill to a select committee */
  selectMotion(b, accept) {
    if (accept) {
      b.stage = "committee"; b.committeeUntil = G.day + 60;
      Game.news("bill_select_committee", { bill: Leg.def(b.id).short }, { tone: "info" });
      return { referred: true, msg: "Referred to a select committee. It returns in about two months, moderated." };
    }
    let aye = 0, no = 0;
    REAL_PARTIES.concat("IND").forEach(pid => {
      const n = Election.sabhaStrength(pid); if (!n) return;
      if (pid === b.sponsor) { no += n; return; }
      if (pid === "IND") { aye += Math.round(n / 2); no += n - Math.round(n / 2); return; }
      const st = Leg.stance(pid, b, { exact: true });
      if (st.score < 0 || (Game.isRuling(pid) && (G.gov.sat[pid] || 60) < 40)) aye += n; else no += n;
    });
    if (aye > no) { b.stage = "committee"; b.committeeUntil = G.day + 60; Game.news("bill_select_committee", { bill: Leg.def(b.id).short }, { tone: "warn" }); return { referred: true, aye, no, msg: "The House forced the bill into a select committee (" + aye + "–" + no + ")." }; }
    return { referred: false, aye, no, msg: "Motion for a select committee defeated (" + aye + "–" + no + ")." };
  },
  /* floor management: make a party an offer for its votes */
  offer(b, pid, dealId) {
    const D = FLOOR_DEALS.find(x => x.id === dealId); if (!D) return { ok: false };
    if (D.gov && !Game.playerRuling()) return { ok: false, msg: "Only the government can offer that." };
    if (D.cost && !Parties.spend(G.player, D.cost)) return { ok: false, msg: "Not enough political capital." };
    if (D.fund && !Parties.spend(G.player, { fund: D.fund })) return { ok: false, msg: "Not enough party funds." };
    if (D.exchequer) Fin.spendExtra(D.exchequer);
    if (dealId === "amend") {
      const a = (b.amend || []).find(x => x.by === pid && x.status === "pending");
      if (!a) return { ok: false, msg: Game.pname(pid) + " has no amendment pending." };
      if (a.clause) b.sel[a.clause] = a.option; a.status = "passed";
    }
    if (dealId === "berth") { const best = maxBy(Pols.top(pid).concat(Pols.mlas(pid)), x => x.clout); if (best) { best.promise = best.promise || {}; best.promise.minister = true; } }
    b.deals[pid] = (b.deals[pid] || 0) + D.value;
    if (D.risk && RNG.chance(D.risk)) { Game.news("scandal", { party: Game.pname(G.player), leader: "floor managers" }, { tone: "bad" }); Parties.shift(G.player, { all: -2.5, groups: { middle: -2 } }); return { ok: true, leaked: true, msg: "The deal leaked to the press! It still holds, but the middle class is disgusted." }; }
    return { ok: true, msg: Game.pname(pid) + " is listening." };
  },
  /* buy individual MLAs (cross-voting) */
  bidMLA(b, polId, amt) {
    if (!Parties.spend(G.player, { fund: amt })) return { ok: false, msg: "Not enough funds." };
    b.mlaBids = b.mlaBids || {}; b.mlaBids[polId] = (b.mlaBids[polId] || 0) + amt / 40;
    if (RNG.chance(.08)) { Parties.shift(G.player, { all: -2 }); return { ok: true, leaked: true, msg: "An MLA recorded the approach and went to the media!" }; }
    return { ok: true, msg: "Approach made." };
  },

  /* ---------- fully automatic sitting (AI bills; also "let the whips handle it") ---------- */
  auto(b, choice = {}) {
    const report = [];
    this.start(b);
    const me = G.player;
    /* the player's own tactics, if any */
    if (choice.tactics) choice.tactics.forEach(t => {
      if (t === "walkout") { b.walkouts = (b.walkouts || []).concat(me); }
      if (t === "protest") { G.unrest = clamp((G.unrest || 20) + 3, 0, 100); Parties.shift(me, { all: .5 }); if (b.sponsor !== me) Parties.shift(b.sponsor, { all: -.6 }); }
      if (t === "court") b.tactics.push({ party: me, t: "court" });
      if (t === "governor") b.tactics.push({ party: me, t: "governor" });
      if (t === "select") b.tactics.push({ party: me, t: "select" });
      if (t === "disrupt") b.tactics.push({ party: me, t: "disrupt" });
    });
    if (choice.amend) b.amend.push(Object.assign({ id: seqId("a"), by: me, status: "pending" }, choice.amend));
    /* disruption: AI governments push through or adjourn */
    if (this.disruptors(b).length) {
      const how = b.sponsor === me ? (choice.disruption || "suspend") : (RNG.chance(.6) ? "suspend" : "push");
      const r = this.disruption(b, how); report.push(r.msg);
      if (r.adjourned) return { report, stage: b.stage };
    }
    /* select committee */
    if (b.tactics.some(t => t.t === "select")) {
      const r = this.selectMotion(b, false); report.push(r.msg);
      if (r.referred) return { report, stage: "committee" };
    }
    /* amendments: the sponsor accepts those that cost it little */
    b.amend.filter(a => a.status === "pending").forEach(a => {
      let pos;
      if (b.sponsor === me && choice.amendResponses) pos = choice.amendResponses[a.id] || "oppose";
      else { const trial = Object.assign({}, b, a.clause ? { sel: Object.assign({}, b.sel, { [a.clause]: a.option }) } : { amend: b.amend.concat([Object.assign({}, a, { status: "passed" })]) }); pos = Leg.stance(b.sponsor, trial, { exact: true }).score >= Leg.stance(b.sponsor, b, { exact: true }).score - .15 ? "accept" : "oppose"; }
      const r = Leg.voteAmendment(b, a, pos);
      report.push("Amendment by " + Game.pname(a.by) + " (" + a.text + "): " + (r.passed ? "adopted" : "negatived") + " " + r.aye + "–" + r.no + ".");
    });
    const div = Leg.division(b, "sabha", { playerVote: choice.vote, suspended: b.suspended });
    report.push("Division: Ayes " + div.aye + ", Noes " + div.no + (div.absent ? ", " + div.absent + " absent/walked out" : "") + ".");
    const after = Leg.afterSabha(b, div);
    if (b.stage === "council") { const c = Leg.councilVote(b); report.push("Vidhan Parishad: " + (c.r ? (c.r.passed ? "passed" : "returned it") : "passed") + "."); }
    report.push("Outcome: " + ({ act: "became law", failed: "fell", returned: "returned", president: "reserved for the President", ordinance: "in force as ordinance" }[b.stage] || b.stage) + ".");
    b.report = report;
    return { report, stage: b.stage, div };
  },

  /* bills AI governments and AI members bring to each session */
  aiSessionBusiness() {
    if (!G.gov || !G.gov.formed) return;
    const lead = G.gov.lead;
    if (lead !== G.player) {
      const n = RNG.chance(.6) ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const b = Leg.aiDraft(lead); if (!b) break;
        if (G.gov.parties.length > 1) { const cc = Leg.councilConsensus.call(Leg, Object.assign(b, {})); (b.councilDemands || []).slice(0, 1).forEach((d, i) => Leg.acceptDemand(b, i)); G.parties[lead].capital += 2; }
        b.stage = "listed"; b.gov = true; G.bills.push(b);
        Game.news("bill_introduced", { bill: Leg.def(b.id).short }, { party: lead });
      }
    }
    /* an opposition private member's bill now and then */
    const opp = REAL_PARTIES.filter(p => !Game.isRuling(p) && p !== G.player && G.parties[p].seats >= 5);
    if (opp.length && RNG.chance(.3)) {
      const p = RNG.pick(opp), b = Leg.aiDraft(p);
      if (b) { b.gov = false; b.private = true; b.stage = "listed"; G.bills.push(b); }
    }
  },
  /* end of a session month: run every listed bill */
  resolveListed() {
    const done = [];
    (G.bills || []).filter(b => b.stage === "listed").forEach(b => {
      const ch = b.playerChoice || {};
      if (!ch.vote && G.parties[G.player].seats > 0) ch.vote = Leg.stance(G.player, b, { exact: true }).vote.replace("walkout", "no");
      const r = this.auto(b, ch);
      done.push({ b, r });
    });
    if (done.length) G.houseReports = done.map(x => ({ uid: x.b.uid, id: x.b.id, sponsor: x.b.sponsor, stage: x.b.stage, report: x.r.report, day: G.day })).concat(G.houseReports || []).slice(0, 40);
    return done;
  }
};

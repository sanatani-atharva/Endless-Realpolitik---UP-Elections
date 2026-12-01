/* ============================================================================
   LEGISLATURE — the life of a bill.

   draft → consultations (Law, Finance, stakeholders, Coalition Council,
   Cabinet) → introduced in a session (or promulgated as an ordinance) →
   opposition tactics (disruption, select-committee motion, amendments,
   walkouts, street protests) → division in the Vidhan Sabha (party whips,
   personal cross-votes, anti-defection) → Vidhan Parishad (can only delay,
   Art. 197) → Governor (assent / return / reserve for President, Art. 200)
   → Act → court challenges → effects on every community.

   Every party decides by OPPORTUNITY COST: its ideology, what its own vote
   bank thinks, whether it sits in government, whether the bill is the
   ruling side's core promise (oppositions do not hand those over), deals
   on offer, and how close the next election is.
   ============================================================================ */
const BILL_BY_ID = {};
const SLOTS_PER_SESSION_MONTH = 3;
const GENERIC_AMENDMENTS = [
  { kind: "sunset", text: "Add a 5-year sunset clause", mod: { controversy: -8, courtRisk: -6 } },
  { kind: "oversight", text: "Add judicial oversight of executive powers", mod: { controversy: -6, courtRisk: -10, axes: { lawOrder: -.2 } } },
  { kind: "quota", text: "Reserve 50% of benefits for SC/ST/OBC", mod: { controversy: 6, axes: { socialJustice: .3 }, jati: { jatav: 1, pasi: 1, other_sc: 1, yadav: .5, kurmi: .5, maurya: .5, brahmin: -1, thakur: -1 } } },
  { kind: "phase", text: "Phase implementation over 3 years", mod: { cost: -.35, controversy: -4 }, scaleCost: true },
  { kind: "double", text: "Double the allocation", mod: { cost: 1, axes: { welfare: .25 } }, scaleCost: true },
  { kind: "minority", text: "Explicit protection for minority institutions", mod: { controversy: 4, axes: { hindutva: -.3 }, jati: { pasmanda: 1, ashraf: 1, brahmin: -.5, thakur: -.5 } } },
  { kind: "farmers", text: "Exempt small & marginal farmers", mod: { cost: .2, groups: { farmers: 1 } } }
];

const Leg = {
  index() { if (Object.keys(BILL_BY_ID).length) return; (typeof BILLS !== "undefined" ? BILLS : []).forEach(b => BILL_BY_ID[b.id] = b); },
  def(id) { this.index(); return BILL_BY_ID[id]; },
  acts() { return (G.bills || []).filter(b => b.stage === "act" || b.stage === "ordinance"); },
  catalog() { this.index(); return Object.values(BILL_BY_ID); },
  status(id) { /* is this bill already law, in progress, or free to draft */
    if (this.acts().some(a => a.id === id && a.stage === "act")) return "act";
    if ((G.bills || []).some(a => a.id === id && !["failed", "lapsed", "struck", "withdrawn"].includes(a.stage))) return "active";
    return "free";
  },

  /* ---------- drafts ---------- */
  newDraft(id, sponsor) {
    const d = this.def(id); if (!d) return null;
    const sel = {}; d.clauses.forEach(c => { const o = c.options.find(x => x.default) || c.options[0]; sel[c.id] = o.id; });
    const b = { uid: seqId("b"), id, sponsor, gov: Game.isRuling(sponsor) && G.gov.lead === sponsor, sel, amend: [], stage: "draft", route: "bill",
      consult: { law: false, finance: false, stake: [], council: null, cabinet: null }, councilDemands: [], created: G.day, votes: {}, tactics: [], notes: [], councilReturns: 0, governorReturned: false, court: null };
    return b;
  },
  option(b, cid) { const c = this.def(b.id).clauses.find(x => x.id === cid); return c ? c.options.find(o => o.id === b.sel[cid]) : null; },
  eff(b) {
    const d = this.def(b.id);
    const e = { controversy: d.controversy, courtRisk: d.courtRisk, presidentRisk: d.presidentRisk || 0, cost: d.cost || 0, oneTime: d.oneTime || 0, axes: Object.assign({}, d.axes), jati: Object.assign({}, d.jati), groups: Object.assign({}, d.groups), regions: Object.assign({}, d.regions || {}) };
    const add = m => {
      if (!m) return;
      ["controversy", "courtRisk", "presidentRisk", "cost", "oneTime"].forEach(k => { if (m[k]) e[k] += m[k]; });
      addInto(e.axes, m.axes); addInto(e.jati, m.jati); addInto(e.groups, m.groups); addInto(e.regions, m.regions);
    };
    d.clauses.forEach(c => add((c.options.find(o => o.id === b.sel[c.id]) || {}).mod));
    (b.amend || []).filter(a => a.status === "passed" && a.mod).forEach(a => add(a.mod));
    if (b.consult.law) e.courtRisk -= 6;
    e.controversy -= 5 * (b.consult.stake || []).length;
    if (b.route === "ordinance") e.controversy += 8;
    e.controversy = clamp(e.controversy, 0, 100); e.courtRisk = clamp(e.courtRisk, 0, 100); e.presidentRisk = clamp(e.presidentRisk, 0, 100);
    for (const k in e.axes) e.axes[k] = clamp(e.axes[k], -1.5, 1.5);
    return e;
  },
  /* public mood: population-weighted reaction (−5..+5) */
  popularity(e) {
    const j = sum(JATIS, x => (e.jati[x.id] || 0) * x.share / 100);
    const g = sum(GROUPS, x => (e.groups[x.id] || 0) * x.share / 100);
    return j + g;
  },
  isCore(b) { /* is this the ruling side's promise? */
    const d = this.def(b.id); if (!G.gov || !G.gov.lead) return false;
    const promised = new Set([...(G.parties[G.gov.lead].manifesto || []), ...(G.gov.cmp || [])]);
    return (d.planks || []).some(p => promised.has(p)) || (d.tags || []).includes("flagship");
  },
  voteBank(pid) { /* where a party's votes come from */
    const pr = PROJ || Campaign.project();
    const pi = PIDX[pid], tot = pr.res.total[pi] || 1;
    const vj = {}, vg = {};
    JATI_IDS.forEach((j, k) => vj[j] = pr.res.byJati[k * NP + pi] / tot);
    GROUP_IDS.forEach((g, k) => vg[g] = pr.res.byGroup[k * NP + pi] / tot);
    return { vj, vg };
  },

  /* ---------- how a party will vote ---------- */
  stance(pid, b, opts = {}) {
    const e = this.eff(b), I = PARTIES[pid].ideology, reasons = [];
    let axW = 0, ideo = 0;
    for (const k in e.axes) { ideo += (I[k] || 0) * e.axes[k]; axW += Math.abs(e.axes[k]); }
    ideo = axW ? ideo / axW : 0;
    const vb = this.voteBank(pid);
    let app = 0; for (const j in e.jati) app += (vb.vj[j] || 0) * e.jati[j] / 5; for (const g in e.groups) app += (vb.vg[g] || 0) * e.groups[g] / 5;
    app *= 2.2;
    let s = 1.25 * ideo + 1.4 * app;
    if (Math.abs(ideo) > .25) reasons.push((ideo > 0 ? "Fits" : "Clashes with") + " its ideology");
    if (Math.abs(app) > .12) reasons.push((app > 0 ? "Popular" : "Unpopular") + " with its voters");
    const sponsor = b.sponsor === pid;
    const inGov = Game.isRuling(pid);
    if (sponsor) { s += 2.5; reasons.push("Sponsor"); }
    else if (inGov && b.gov) {
      s += .7;
      const c = b.consult.council;
      if (c === "agreed") { s += .6; reasons.push("Agreed in Coalition Council"); }
      else if (c === "objected") { s -= .6; reasons.push("Objections ignored"); }
      else if (G.gov.parties.length > 1 && c !== "agreed") { s -= .35 + e.controversy / 250; reasons.push("Not consulted"); }
      s += ((G.gov.sat[pid] || 60) - 50) / 80;
    } else if (b.gov && !inGov) {
      const core = this.isCore(b);
      const nearPoll = G.month ? clamp((G.month - 36) / 24, 0, 1) : 0;
      const ob = (.45 + (core ? .7 : 0) + .2 * e.controversy / 100) * (1 + .5 * nearPoll);
      s -= ob; reasons.push(core ? "Won't hand the government its core promise" : "Opposition benches");
    } else if (!b.gov && !sponsor) {
      if (inGov) { s -= .5; reasons.push("Treasury benches resist private bills"); }
    }
    const deal = ((b.deals || {})[pid]) || 0; if (deal) { s += deal; reasons.push("Deal on offer"); }
    if ((b.lobbied || {})[pid]) s -= b.lobbied[pid];
    s *= 1 + e.controversy / 200;
    if (!opts.exact) s += RNG.normal(0, .08);
    let vote = s > .25 ? "aye" : s < -.25 ? "no" : "abstain";
    if (vote === "no" && (b.walkouts || []).includes(pid)) vote = "walkout";
    return { score: round2(s), vote, reasons };
  },
  predict(b) {
    const out = { aye: 0, no: 0, abstain: 0, parties: {} };
    REAL_PARTIES.concat("IND").forEach(pid => {
      const n = Election.sabhaStrength(pid); if (!n) return;
      const st = pid === "IND" ? { score: 0, vote: "abstain" } : this.stance(pid, b, { exact: true });
      if (pid === "IND") { out.aye += Math.round(n * .45); out.no += n - Math.round(n * .45); }
      else out[st.vote === "walkout" ? "abstain" : st.vote] += n;
      out.parties[pid] = Object.assign({ n }, st);
    });
    return out;
  },

  /* ---------- consultations (the player's drafting table) ---------- */
  consult(b, kind, arg) {
    const P = G.parties[b.sponsor];
    const e = this.eff(b);
    if (kind === "law") {
      if (!Parties.spend(b.sponsor, { capital: 3 })) return { ok: false, msg: "Need 3 political capital." };
      b.consult.law = true;
      const worst = this.def(b.id).clauses.map(c => { const o = this.option(b, c.id); return { c, o, r: (o.mod || {}).courtRisk || 0 }; }).sort((a, z) => z.r - a.r)[0];
      return { ok: true, msg: "Law Department: litigation risk is " + Math.round(this.eff(b).courtRisk) + "%." + (worst && worst.r > 0 ? " The riskiest choice is “" + worst.o.label + "” (" + worst.c.name + ")." : " The draft looks defensible.") };
    }
    if (kind === "finance") {
      if (!Parties.spend(b.sponsor, { capital: 2 })) return { ok: false, msg: "Need 2 political capital." };
      b.consult.finance = true;
      const space = Fin.space();
      return { ok: true, msg: "Finance Department: recurring cost " + lakhCrore(e.cost * 1000) + "/yr" + (e.oneTime ? " + one-time " + lakhCrore(e.oneTime * 1000) : "") + ". Fiscal room this year: " + lakhCrore(space) + "." + (e.cost * 1000 > space ? " This will push borrowing past the FRBM ceiling." : "") };
    }
    if (kind === "stake") {
      if (b.consult.stake.includes(arg)) return { ok: false, msg: "Already consulted." };
      if (!Parties.spend(b.sponsor, { capital: 3, fund: 1 })) return { ok: false, msg: "Need 3 capital and ₹1 Cr." };
      b.consult.stake.push(arg);
      const grp = GROUPS.find(g => g.id === arg), jt = JATIS.find(j => j.id === arg);
      Parties.shift(b.sponsor, grp ? { groups: { [arg]: .8 } } : { jati: { [arg]: .8 } });
      return { ok: true, msg: "Consulted " + (grp ? grp.name : jt ? jt.name + " community leaders" : arg) + ". Controversy eases; they feel heard." };
    }
    if (kind === "cabinet") {
      const objectors = Object.values(G.gov.ministers).map(id => G.pols[id]).filter(m => m && (e.jati[m.jati] || 0) <= -3);
      b.consult.cabinet = objectors.length ? "dissent" : "approved";
      objectors.forEach(m => { m.happy -= 6; });
      return { ok: true, msg: objectors.length ? "Cabinet approves, but " + objectors.map(m => m.name).join(", ") + " recorded dissent — the bill hurts their community." : "Cabinet approves the draft unanimously." };
    }
    return { ok: false, msg: "?" };
  },
  /* Coalition Council: every partner's members react; partners may demand changes */
  councilConsensus(b) {
    const g = G.gov; if (!g || g.parties.length < 2) return { ok: false, msg: "No coalition council in a single-party government." };
    if (!Parties.spend(b.sponsor, { capital: 2 })) return { ok: false, msg: "Need 2 political capital." };
    const members = g.council.map(id => G.pols[id]).filter(Boolean);
    const views = members.map(m => {
      const st = m.party === b.sponsor ? { score: 2 } : this.stance(m.party, Object.assign({}, b, { consult: Object.assign({}, b.consult, { council: "agreed" }) }), { exact: true });
      const personal = (this.eff(b).jati[m.jati] || 0) / 5;
      const v = st.score + personal * .6;
      return { id: m.id, party: m.party, v: round2(v), view: v > .3 ? "agree" : v < -.3 ? "object" : "conditional" };
    });
    const objecting = [...new Set(views.filter(x => x.view !== "agree" && x.party !== b.sponsor).map(x => x.party))];
    b.councilDemands = objecting.map(p => {
      const d = this.def(b.id);
      let best = null;
      d.clauses.forEach(c => c.options.forEach(o => {
        if (o.id === b.sel[c.id]) return;
        const trial = Object.assign({}, b, { sel: Object.assign({}, b.sel, { [c.id]: o.id }) });
        const gain = this.stance(p, trial, { exact: true }).score - this.stance(p, b, { exact: true }).score;
        if (!best || gain > best.gain) best = { party: p, clause: c.id, option: o.id, gain, text: c.name + " → " + o.label };
      }));
      return best;
    }).filter(x => x && x.gain > .05);
    b.consult.council = objecting.length ? "objected" : "agreed";
    b.councilViews = views;
    return { ok: true, views, demands: b.councilDemands, msg: objecting.length ? "Partners object: " + objecting.map(Game.pname).join(", ") + ". They propose changes." : "The Coalition Council backs the bill." };
  },
  acceptDemand(b, k) {
    const dm = b.councilDemands[k]; if (!dm) return;
    b.sel[dm.clause] = dm.option; b.councilDemands.splice(k, 1);
    if (!b.councilDemands.length) b.consult.council = "agreed";
    if (G.gov.sat[dm.party] != null) G.gov.sat[dm.party] = clamp(G.gov.sat[dm.party] + 5, 0, 100);
  },

  /* ---------- into the House ---------- */
  submit(b, route = "bill") {
    b.route = route;
    G.bills.push(b);
    if (route === "ordinance") {
      if (Game.session()) return { ok: false, msg: "The House is in session — introduce it as a bill." };
      b.stage = "ordinance"; b.ordinanceDay = G.day;
      this.enact(b, { ordinance: true });
      Game.log("Ordinance promulgated: " + this.def(b.id).short + ". It must be passed within six weeks of the next session or it lapses.", "warn");
      return { ok: true, msg: "Ordinance promulgated." };
    }
    b.stage = "queued";
    Game.news("bill_introduced", { bill: this.def(b.id).short }, { party: b.sponsor });
    return { ok: true, msg: Game.session() ? "Listed for this session's business." : "Queued for the next session." };
  },
  slotsLeft() { const used = (G.bills || []).filter(b => b.sittingDay === G.day).length; return Math.max(0, SLOTS_PER_SESSION_MONTH + (Gov.ministerSkill("parl") > .7 ? 1 : 0) - used - (G.slotsBurned || 0)); },

  /* opposition (and unhappy allies) choose their tactics */
  chooseTactics(b) {
    const e = this.eff(b);
    b.tactics = []; b.walkouts = []; b.amend = b.amend || [];
    REAL_PARTIES.forEach(pid => {
      if (pid === b.sponsor || Election.sabhaStrength(pid) < 1) return;
      if (pid === G.player && b.sponsor !== G.player) return;       /* the player chooses in the UI */
      const st = this.stance(pid, b, { exact: true });
      const seats = Election.sabhaStrength(pid);
      const aggr = (G.parties[pid].ai.aggr || 1) * DIFFICULTY[G.difficulty].aiTempo;
      if (st.score < -.4) {
        if (e.controversy > 55 && seats >= 12 && RNG.chance(.35 * aggr)) b.tactics.push({ party: pid, t: "disrupt" });
        if (e.controversy > 45 && RNG.chance(.55 * aggr)) b.tactics.push({ party: pid, t: "select" });
        if (RNG.chance(.75)) { const am = this.makeAmendment(b, pid); if (am) b.amend.push(am); }
        if (e.controversy > 70 && RNG.chance(.3)) { b.tactics.push({ party: pid, t: "walkout" }); b.walkouts.push(pid); }
        if (st.score < -.8 && e.controversy > 55 && RNG.chance(.5 * aggr)) b.tactics.push({ party: pid, t: "protest" });
        if (e.courtRisk > 30) b.tactics.push({ party: pid, t: "court" });
        if (e.presidentRisk > 20 && RNG.chance(.5)) b.tactics.push({ party: pid, t: "governor" });
        if (G.gov && G.gov.parties.length > 1 && !Game.isRuling(pid) && RNG.chance(.4 * aggr)) {
          const partner = RNG.pick(G.gov.parties.filter(p => p !== b.sponsor) || []);
          if (partner) { b.lobbied = b.lobbied || {}; b.lobbied[partner] = (b.lobbied[partner] || 0) + .25; b.tactics.push({ party: pid, t: "lobby", target: partner }); }
        }
      } else if (st.score > .6 && !Game.isRuling(pid)) b.tactics.push({ party: pid, t: "support" });
    });
    return b.tactics;
  },
  /* an amendment that moves the bill towards the mover */
  makeAmendment(b, pid) {
    const d = this.def(b.id);
    let best = null;
    d.clauses.forEach(c => c.options.forEach(o => {
      if (o.id === b.sel[c.id]) return;
      const trial = Object.assign({}, b, { sel: Object.assign({}, b.sel, { [c.id]: o.id }) });
      const gain = this.stance(pid, trial, { exact: true }).score - this.stance(pid, b, { exact: true }).score;
      if (!best || gain > best.gain) best = { gain, clause: c.id, option: o.id, text: c.name + ": " + o.label };
    }));
    GENERIC_AMENDMENTS.forEach(ga => {
      const mod = clone(ga.mod); if (ga.scaleCost) mod.cost = (mod.cost || 0) * Math.abs(this.def(b.id).cost || 0);
      const trial = Object.assign({}, b, { amend: (b.amend || []).concat([{ status: "passed", mod }]) });
      const gain = this.stance(pid, trial, { exact: true }).score - this.stance(pid, b, { exact: true }).score + RNG.normal(0, .02);
      if (!best || gain > best.gain) best = { gain, generic: ga.kind, mod, text: ga.text };
    });
    if (!best || best.gain < .04) return null;
    return { id: seqId("a"), by: pid, clause: best.clause || null, option: best.option || null, mod: best.mod || null, text: best.text, status: "pending" };
  },
  /* vote on an amendment: supported by those it pleases */
  voteAmendment(b, a, govPosition) {
    const trial = Object.assign({}, b, a.clause ? { sel: Object.assign({}, b.sel, { [a.clause]: a.option }) } : { amend: (b.amend || []).concat([Object.assign({}, a, { status: "passed" })]) });
    let aye = 0, no = 0;
    REAL_PARTIES.concat("IND").forEach(pid => {
      const n = Election.sabhaStrength(pid); if (!n) return;
      let v;
      if (pid === b.sponsor) v = govPosition === "accept" ? 1 : -1;
      else if (pid === "IND") v = RNG.chance(.5) ? 1 : -1;
      else if (pid === a.by) v = 1;
      else {
        const gain = this.stance(pid, trial, { exact: true }).score - this.stance(pid, b, { exact: true }).score;
        const loyalty = Game.isRuling(pid) && Game.isRuling(b.sponsor) ? (govPosition === "accept" ? .3 : -.3) : 0;
        v = gain + loyalty > 0 ? 1 : -1;
      }
      if (v > 0) aye += n; else no += n;
    });
    const passed = aye > no;
    if (passed) { if (a.clause) b.sel[a.clause] = a.option; a.status = "passed"; } else a.status = "failed";
    return { passed, aye, no };
  },

  /* ---------- the division ---------- */
  division(b, house = "sabha", opts = {}) {
    const e = this.eff(b);
    const members = house === "sabha" ? G.seats.filter(s => s.mla).map(s => G.pols[s.mla]) : G.council.filter(c => c.mlc).map(c => G.pols[c.mlc]);
    const speaker = G.gov && G.gov.speaker;
    const partyVote = {};
    REAL_PARTIES.forEach(pid => { partyVote[pid] = pid === G.player && opts.playerVote ? { vote: opts.playerVote, score: opts.playerVote === "aye" ? 1 : -1 } : this.stance(pid, b); });
    const res = { aye: 0, no: 0, abstain: 0, absent: 0, byParty: {}, defiers: [], house };
    members.forEach(m => {
      if (!m || m.id === speaker) return;
      let v;
      if (m.party === "IND") {
        const origin = m.prev[m.prev.length - 1];
        const sc = origin && partyVote[origin] ? partyVote[origin].score * .6 : 0;
        const bid = (b.indBids || {})[m.id] || 0;
        v = sc + bid + RNG.normal(0, .5) > 0 ? "aye" : "no";
      } else {
        const pv = partyVote[m.party]; v = pv.vote;
        if (opts.suspended && opts.suspended.includes(m.party) && RNG.chance(.6)) v = "absent";
        if ((v === "aye" || v === "no") && house === "sabha") {
          const ac = Electorate.acs[m.seat];
          let pers = 0; if (ac) for (const j in e.jati) pers += ac.comp[JIDX[j]] * e.jati[j] / 5;
          const against = v === "aye" ? -pers : pers;
          const bribe = ((b.mlaBids || {})[m.id] || 0);
          let pd = .004 + .09 * (e.controversy / 100) * Math.max(0, against) * 3 + (100 - m.loyal) / 1500 + bribe;
          if (b.whip && m.party === b.sponsor) pd *= .5;
          if (m.top) pd *= .2;
          if (RNG.chance(clamp(pd, 0, .45))) { v = v === "aye" ? "no" : "aye"; res.defiers.push(m.id); }
        }
      }
      if (v === "walkout" || v === "absent") res.absent++; else res[v]++;
      const bp = res.byParty[m.party] = res.byParty[m.party] || { aye: 0, no: 0, abstain: 0, absent: 0, line: (partyVote[m.party] || { vote: "free" }).vote };
      bp[v === "walkout" ? "absent" : v]++;
    });
    if (res.aye === res.no && speaker) res.aye++;          /* Speaker's casting vote with the government */
    res.passed = res.aye > res.no;
    return res;
  },

  /* ---------- after the Assembly ---------- */
  afterSabha(b, r) {
    b.votes.sabha = r;
    if (!r.passed) return this.fail(b, "defeated in the Vidhan Sabha (" + r.aye + "–" + r.no + ")");
    b.passedSabha = G.day;
    this.handleDefiers(b, r);
    const d = this.def(b.id);
    if (d.money) { b.stage = "governor"; return this.governor(b); }
    b.stage = "council";
    return { stage: "council" };
  },
  handleDefiers(b, r) {
    r.defiers.forEach(id => {
      const m = G.pols[id]; if (!m || m.party === "IND") return;
      m.loyal = clamp(m.loyal - 15, 10, 99);
      /* parties petition the Speaker under the Tenth Schedule when the whip was issued */
      if (b.whip && m.party === b.sponsor && RNG.chance(.5)) { G.pendingDisq = G.pendingDisq || []; G.pendingDisq.push({ id, party: m.party, day: G.day + 60 }); }
    });
    if (r.defiers.length) Game.log(r.defiers.length + " MLA(s) defied their party whip on " + this.def(b.id).short + ".", "warn");
  },
  councilVote(b) {
    const r = this.division(b, "council");
    b.votes.council = r;
    if (r.passed || b.councilReturns >= 1) {
      if (!r.passed) Game.log("The Vidhan Parishad rejected " + this.def(b.id).short + " again, but under Article 197 it is deemed passed after the Assembly re-passed it.", "info");
      b.stage = "governor"; return this.governor(b);
    }
    b.councilReturns++;
    b.stage = "returned";
    b.returnedDay = G.day;
    Game.news("bill_governor_returned", { bill: this.def(b.id).short }, { text: "Vidhan Parishad rejects " + this.def(b.id).short + "; bill goes back to the Assembly.", tone: "warn" });
    return { stage: "returned", r };
  },
  governor(b) {
    const e = this.eff(b);
    const friendly = this.centreFriendly(G.gov ? G.gov.lead : b.sponsor);
    const pRes = e.presidentRisk / 100 * (friendly ? .35 : .85);
    const pRet = (e.presidentRisk / 100 * .6 + e.controversy / 400) * (friendly ? .35 : 1.2) + (b.tactics || []).filter(t => t.t === "governor").length * .05;
    if (!b.governorReturned && RNG.chance(clamp(pRes, 0, .8))) {
      b.stage = "president"; b.presidentDay = G.day + 90 + RNG.int(0, 120);
      Game.log("The Governor reserved " + this.def(b.id).short + " for the President's consideration.", "warn");
      return { stage: "president" };
    }
    if (!b.governorReturned && RNG.chance(clamp(pRet, 0, .7))) {
      b.governorReturned = true; b.stage = "returned"; b.returnedDay = G.day;
      Game.news("bill_governor_returned", { bill: this.def(b.id).short }, { tone: "warn" });
      return { stage: "gov_returned" };
    }
    return this.enact(b);
  },
  centreFriendly(pid) { const c = G.centre || "BJP"; return pid === c || Fronts.allied(pid, c); },

  /* ---------- law of the land ---------- */
  enact(b, opts = {}) {
    const d = this.def(b.id), e = this.eff(b);
    const wasOrdinance = b.stage === "ordinance" || opts.ordinance;
    b.stage = opts.ordinance ? "ordinance" : "act"; b.assent = G.day;
    if (!opts.ordinance && b.ordinanceApplied) return { stage: "act" };
    b.ordinanceApplied = !!opts.ordinance;
    this.applyEffects(b, e, true);
    if (G.gov && Game.isRuling(b.sponsor)) Fin.commit(b, e);
    /* manifesto & CMP planks */
    (d.planks || []).forEach(pl => {
      REAL_PARTIES.forEach(pid => { const P = G.parties[pid]; if (P.manifesto.includes(pl) && !P.kept.includes(pl) && (Game.isRuling(pid) || pid === b.sponsor)) { P.kept.push(pl); if (G.gov && G.gov.sat[pid] != null) G.gov.sat[pid] = clamp(G.gov.sat[pid] + 6, 0, 100); } });
    });
    if (!opts.ordinance) {
      Game.news("bill_passed", { bill: d.short }, { party: b.sponsor, tone: b.sponsor === G.player ? "good" : "info" });
      Game.log("ACT: " + d.name + " received assent.", "good");
    }
    /* courts */
    const e2 = this.eff(b);
    const challenged = (b.tactics || []).some(t => t.t === "court") || RNG.chance(clamp(e2.courtRisk / 100 * .6 + e2.controversy / 300, 0, .9));
    if (challenged && e2.courtRisk > 8) b.court = { filed: G.day + 30, stayDay: G.day + RNG.int(60, 200), verdictDay: G.day + RNG.int(200, 700), stay: false };
    Learn.bill(b, true);
    return { stage: b.stage };
  },
  applyEffects(b, e, passed, sign = 1) {
    const votes = (b.votes.sabha || {}).byParty || {};
    REAL_PARTIES.forEach(pid => {
      let k;
      const line = votes[pid] ? votes[pid].line : null;
      if (pid === b.sponsor) k = passed ? 1 : .35;
      else if (line === "aye") k = passed ? .4 : .15;
      else if (line === "no") k = passed ? -.6 : -.5;
      else if (line === "walkout") k = -.45;
      else if (line === "abstain") k = -.1;
      else if (Game.isRuling(pid) && Game.isRuling(b.sponsor)) k = passed ? .3 : .1;
      else return;
      k *= sign * .9;
      const eff = { jati: {}, groups: {}, regions: {} };
      for (const j in e.jati) eff.jati[j] = e.jati[j] * k;
      for (const g in e.groups) eff.groups[g] = e.groups[g] * k;
      for (const r in e.regions) eff.regions[r] = e.regions[r] * k;
      Parties.shift(pid, eff, passed ? .6 : .3, "base");
      Parties.shift(pid, eff, .4, "sent");
    });
    if (G.gov && G.gov.formed && passed) {
      const pop = this.popularity(e);
      G.gov.approval = clamp(G.gov.approval + sign * (1.6 * pop - e.controversy / 55 + 1), 0, 100);
      G.unrest = clamp((G.unrest || 20) + sign * Math.max(0, e.controversy - 30) / 22, 0, 100);
      const cat = this.def(b.id).cat;
      const idx = { education: "education", health: "health", law: "lawOrder", agri: "agriculture", infra: "infrastructure", welfare: "welfare", youth: "jobs", economy: "jobs", urban: "urban", governance: "governance", women: "welfare", labour: "jobs", environment: "health" }[cat];
      if (idx) Fin.idx(idx, sign * clamp(2 + Math.abs(e.cost) / 4, 1, 6));
    }
  },
  fail(b, why) {
    const d = this.def(b.id), e = this.eff(b);
    b.stage = "failed"; b.failWhy = why;
    this.applyEffects(b, e, false);
    if (b.gov && G.gov && G.gov.formed) {
      G.gov.approval = clamp(G.gov.approval - 2.5, 0, 100);
      G.gov.parties.forEach(p => { if (p !== b.sponsor && G.gov.sat[p] != null) G.gov.sat[p] -= 2; });
      if (d.money) { Game.log("A money bill was defeated — the government has lost the confidence of the House.", "bad"); Gov.fall("defeat of a money bill"); }
    }
    Game.news("bill_defeated", { bill: d.short }, { party: b.sponsor, tone: b.sponsor === G.player ? "bad" : "info" });
    Game.log("Bill fell: " + d.short + " — " + why + ".", "bad");
    Learn.bill(b, false);
    return { stage: "failed" };
  },

  /* ---------- monthly housekeeping ---------- */
  monthTick() {
    const out = [];
    (G.bills || []).forEach(b => {
      if (b.stage === "committee" && G.day >= b.committeeUntil) {
        /* the select committee moderates the bill */
        const d = this.def(b.id);
        d.clauses.forEach(c => { const cur = this.option(b, c.id); const milder = minBy(c.options, o => ((o.mod || {}).controversy || 0)); if (milder && ((milder.mod || {}).controversy || 0) < ((cur.mod || {}).controversy || 0) && RNG.chance(.5)) b.sel[c.id] = milder.id; });
        b.stage = "queued"; out.push({ type: "committee_back", b });
        Game.log("Select committee report tabled on " + d.short + ". The bill returns, moderated.", "info");
      }
      if (b.stage === "president" && G.day >= b.presidentDay) {
        const centre = G.centre || "BJP";
        const st = this.stance(centre, b, { exact: true });
        if (st.score > -.2 || this.centreFriendly(b.sponsor)) this.enact(b);
        else { this.fail(b, "assent withheld by the President"); }
      }
      if (b.court && b.stage === "act") {
        const e = this.eff(b);
        if (!b.court.stay && G.day >= b.court.stayDay && RNG.chance(e.courtRisk / 160)) { b.court.stay = true; Game.log("High Court stays key provisions of " + this.def(b.id).short + ".", "warn"); out.push({ type: "stay", b }); }
        if (G.day >= b.court.verdictDay) {
          if (RNG.chance(e.courtRisk / 100 * (b.court.stay ? 1.3 : .8))) {
            b.stage = "struck"; this.applyEffects(b, e, true, -.6);
            Game.news("bill_struck_down", { bill: this.def(b.id).short }, { party: b.sponsor, tone: "bad" });
            (this.def(b.id).planks || []).forEach(pl => { const P = G.parties[b.sponsor]; P.kept = P.kept.filter(x => x !== pl); });
            out.push({ type: "struck", b });
          } else { Game.log("Courts uphold " + this.def(b.id).short + ".", "good"); }
          b.court = null;
        }
      }
      if (b.stage === "ordinance" && Game.session() && b.ordinanceDay < G.day - 20) { b.stage = "queued"; b.ratify = true; }
      if (b.stage === "queued" && b.ratify && G.day - (G.sessionStart || G.day) > 45) { b.stage = "lapsed"; this.applyEffects(b, this.eff(b), true, -.5); Game.log("Ordinance lapsed: " + this.def(b.id).short + ".", "bad"); }
    });
    (G.pendingDisq || []).filter(x => x.day <= G.day).forEach(x => {
      const m = G.pols[x.id]; if (!m || m.seat == null) return;
      const spk = G.gov && G.gov.speaker ? G.pols[G.gov.speaker] : null;
      if (!spk || spk.party !== m.party ? RNG.chance(.6) : RNG.chance(.9)) { Election.vacate(m.seat, "disqualified under the Tenth Schedule"); m.happy = 0; }
    });
    G.pendingDisq = (G.pendingDisq || []).filter(x => x.day > G.day);
    return out;
  },

  /* ---------- AI governments and AI members legislate too ---------- */
  aiDraft(pid) {
    const P = G.parties[pid];
    const wants = new Set([...P.manifesto.filter(x => !P.kept.includes(x)), ...((G.gov && G.gov.lead === pid) ? G.gov.cmp.filter(x => !P.kept.includes(x)) : [])]);
    const pool = this.catalog().filter(d => this.status(d.id) === "free");
    const scored = pool.map(d => {
      const b = this.newDraft(d.id, pid);
      /* choose clause options that suit the party */
      d.clauses.forEach(c => { let best = null, bs = -1e9; c.options.forEach(o => { const t = Object.assign({}, b, { sel: Object.assign({}, b.sel, { [c.id]: o.id }) }); const s = this.stance(pid, Object.assign(t, { sponsor: "__none" }), { exact: true }).score; if (s > bs) { bs = s; best = o.id; } }); b.sel[c.id] = best; });
      b.sponsor = pid;
      const base = this.stance(pid, Object.assign({}, b, { sponsor: "__none" }), { exact: true }).score;
      const want = (d.planks || []).some(p => wants.has(p)) ? 1.2 : 0;
      const e0 = this.eff(b), room = G.fin ? Fin.space() : 50000;
      const fiscal = Math.max(0, e0.cost * 1000 + (e0.oneTime || 0) * 300 - room) / 8000 + Math.max(0, e0.cost) / 25;
      const champ = (d.champions || []).includes(pid) ? .5 : 0;
      return { b, s: base + want + champ - fiscal + RNG.normal(0, .25) };
    }).sort((x, y) => y.s - x.s);
    return scored.length && scored[0].s > .3 ? scored[0].b : null;
  }
};

/* ============================================================================
   FINANCE — the State Exchequer (₹ crore). Completely separate from party
   funds. The government presents a budget (an Appropriation Bill that must
   pass the House — losing it brings the government down), collects revenue
   month by month, pays for every scheme and Act it has committed to, and
   lives with the deficit, the debt, the interest bill and the rating.
   Spending drives outcome indices; indices drive how groups feel.
   ============================================================================ */
const RATINGS = ["AAA", "AA+", "AA", "AA-", "A+", "A", "A-", "BBB+", "BBB", "BB"];

const Fin = {
  init() {
    const B = FISCAL_BASE;
    G.fin = {
      fy: Game.fiscalYear(), gsdp: B.gsdp, realGrowth: B.realGrowth, inflation: B.inflation, debt: B.debt, rate: B.interestRate,
      centre: 70, rating: "A", committed: [], extraFY: 0, ytd: { rev: 0, exp: 0, m: 0 },
      budget: this.defaultBudget(), nextBudget: null, history: [],
      idx: Object.fromEntries(INDICES.map(i => [i.id, 50])), budgetsPresented: 0
    };
  },
  defaultBudget() {
    const heads = {}; EXPENSE_HEADS.forEach(h => heads[h.id] = h.base);
    const taxes = {}; TAX_LEVERS.forEach(t => taxes[t.id] = t.def);
    return { heads, taxes, fy: Game.fiscalYear(), passed: true, by: "previous government" };
  },
  F() { return G.fin; },
  nominalGrowth() { return (G.fin.realGrowth + G.fin.inflation) / 100; },
  growthFactor() { return G.fin.gsdp / FISCAL_BASE.gsdp; },

  /* ---------- the numbers for a budget draft ---------- */
  revenue(bud) {
    bud = bud || G.fin.budget;
    const gf = this.growthFactor(), out = {};
    REVENUE_HEADS.forEach(h => {
      let v = h.base * Math.pow(gf, h.elastic);
      if (h.lever) {
        const L = TAX_LEVERS.find(t => t.id === h.lever), val = bud.taxes[h.lever];
        v *= 1 + (val - L.def) * L.revPerUnit * (1 - .25 * Math.abs(val - L.def) / (L.max - L.min));
      }
      if (h.centre) v *= .85 + .3 * G.fin.centre / 100;
      if (h.id === "excise" && this.hasAct(/prohibition/)) v *= .25;
      out[h.id] = Math.round(v);
    });
    return out;
  },
  committedCost() { return sum(G.fin.committed, c => c.cost); },
  expenditure(bud) {
    bud = bud || G.fin.budget;
    const out = {};
    EXPENSE_HEADS.forEach(h => {
      if (h.id === "interest") out[h.id] = Math.round(G.fin.debt * G.fin.rate / 100);
      else if (h.id === "pensions") out[h.id] = Math.round(h.base * Math.pow(1.07, this.yearsIn()));
      else out[h.id] = Math.round(bud.heads[h.id] != null ? bud.heads[h.id] : h.base);
    });
    out.schemes = Math.round(this.committedCost());
    out.extra = Math.round(G.fin.extraFY || 0);
    return out;
  },
  yearsIn() { return Math.max(0, G.fin.history.length); },
  summary(bud) {
    const rev = this.revenue(bud), exp = this.expenditure(bud);
    const R = sum(Object.values(rev)) + FISCAL_BASE.capReceipts, E = sum(Object.values(exp));
    const fd = E - R, gsdp = G.fin.gsdp;
    const ceiling = (FISCAL_BASE.frbm + (this.hasAct(/discom|power_sector|prepaid_meter/) ? FISCAL_BASE.frbmBonus : 0)) / 100 * gsdp;
    return { rev, exp, R, E, fd, fdPct: fd / gsdp * 100, ceiling, ceilingPct: ceiling / gsdp * 100, debtPct: G.fin.debt / gsdp * 100, interestShare: exp.interest / R * 100 };
  },
  space() { const s = this.summary(); return Math.max(0, s.ceiling - s.fd); },
  hasAct(re) { return Leg.acts().some(a => a.stage === "act" && re.test(a.id)); },

  /* ---------- commitments from Acts and schemes ---------- */
  commit(b, e) {
    const d = Leg.def(b.id);
    if (e.cost) G.fin.committed.push({ uid: b.uid, name: d.short, cost: Math.round(e.cost * 1000), since: G.day });
    if (e.oneTime) G.fin.extraFY += Math.round(e.oneTime * 1000);
  },
  addScheme(name, cost, eff) { G.fin.committed.push({ uid: seqId("s"), name, cost: Math.round(cost), since: G.day, eff }); },
  spendExtra(amt) { G.fin.extraFY += amt; },
  cutScheme(uid) {
    const c = G.fin.committed.find(x => x.uid === uid); if (!c) return;
    G.fin.committed = G.fin.committed.filter(x => x !== c);
    const b = Leg.acts().find(a => a.uid === uid);
    if (b) { const e = Leg.eff(b); Game.ruling().forEach(p => Parties.shift(p, { jati: e.jati, groups: e.groups }, -.5, "base")); }
    Game.log("Funding withdrawn: " + c.name + ". Beneficiaries are angry.", "warn");
  },
  idx(id, d) { if (G.fin && G.fin.idx[id] != null) G.fin.idx[id] = clamp(G.fin.idx[id] + d, 0, 100); },

  /* ---------- presenting the budget ---------- */
  draft() { const b = clone(G.fin.budget); b.fy = this.nextFY(); b.passed = false; return b; },
  /* Jan–Mar: the budget is for the year starting in April; otherwise it (re)writes the current year */
  nextFY() { const y = Game.year(), m = Game.month(); return m <= 3 ? y + "-" + String((y + 1) % 100).padStart(2, "0") : Game.fiscalYear(); },
  /* the Appropriation Bill vote. Partners follow if reasonably content. */
  vote(bud) {
    const s = this.summary(bud);
    let aye = 0, no = 0;
    const lines = {};
    REAL_PARTIES.concat("IND").forEach(pid => {
      const n = Election.sabhaStrength(pid); if (!n) return;
      let v;
      if (pid === "IND") { aye += Math.round(n * .5); no += n - Math.round(n * .5); return; }
      if (G.gov.lead === pid) v = "aye";
      else if (Game.isRuling(pid)) v = (G.gov.sat[pid] || 60) > 28 ? "aye" : "no";
      else v = "no";
      if (pid === G.player && G.playerBudgetVote) v = G.playerBudgetVote;
      lines[pid] = v; if (v === "aye") aye += n; else no += n;
    });
    return { passed: aye > no, aye, no, lines, s };
  },
  present(bud) {
    const r = this.vote(bud);
    G.fin.budgetsPresented++;
    G.budgetDue = false;
    if (!r.passed) { Game.log("The Appropriation Bill was defeated (" + r.aye + "–" + r.no + ").", "bad"); Gov.fall("defeat of the budget"); return r; }
    bud.passed = true; bud.by = G.gov.cm ? G.pols[G.gov.cm].name : Game.pname(G.gov.lead);
    /* a budget passed in Feb/Mar applies from April; otherwise immediately */
    if ([2, 3].includes(Game.month())) G.fin.nextBudget = bud; else G.fin.budget = bud;
    /* public reaction to tax changes and allocations */
    this.reaction(bud);
    Game.news("budget_presented", { cm: bud.by, deficit: r.s.fdPct.toFixed(1) + "%" }, { tone: "info", big: true });
    Game.log("Budget passed (" + r.aye + "–" + r.no + "). Fiscal deficit " + r.s.fdPct.toFixed(2) + "% of GSDP.", r.s.fd > r.s.ceiling ? "warn" : "good");
    Learn.count("budget", G.gov.lead + ":" + (r.s.fdPct > 3 ? "loose" : "tight"));
    return r;
  },
  reaction(bud) {
    const eff = { groups: {} };
    TAX_LEVERS.forEach(L => { const dv = (bud.taxes[L.id] - L.def) / (L.max - L.min) * 10; for (const g in L.groups) eff.groups[g] = (eff.groups[g] || 0) + dv * L.groups[g] * .5; });
    EXPENSE_HEADS.forEach(h => { if (h.rigid || h.auto) return; const r = (bud.heads[h.id] / h.base) - 1; for (const g in h.groups) eff.groups[g] = (eff.groups[g] || 0) + r * 10 * h.groups[g] * .5; });
    Game.ruling().forEach(p => Parties.shift(p, eff, p === G.gov.lead ? 1 : .5));
  },

  /* ---------- the monthly clock ---------- */
  monthTick() {
    const F = G.fin;
    if (!F) return;
    const s = this.summary();
    F.ytd.rev += s.R / 12; F.ytd.exp += s.E / 12; F.ytd.m++;
    /* indices drift toward what spending (and the minister in charge) can buy */
    EXPENSE_HEADS.forEach(h => {
      if (!h.index) return;
      const ratio = (F.budget.heads[h.id] || h.base) / (h.base * Math.pow(this.growthFactor(), .8));
      const port = PORTFOLIOS.find(p => p.index === h.index);
      const skill = port ? Gov.ministerSkill(port.id) : .5;
      const target = 50 + 30 * Math.log(ratio) / Math.log(1.5) + 12 * (skill - .5);
      F.idx[h.index] = clamp(F.idx[h.index] + (target - F.idx[h.index]) * .04, 0, 100);
    });
    F.idx.lawOrder = clamp(F.idx.lawOrder - Math.max(0, (G.unrest || 20) - 25) / 300, 0, 100);
    /* how people feel about delivery — credited to whoever governs */
    if (G.gov && G.gov.formed) {
      const eff = { groups: {} };
      for (const id in INDEX_GROUP_CARE) { const d = (F.idx[id] - 50) / 10; for (const g in INDEX_GROUP_CARE[id]) eff.groups[g] = (eff.groups[g] || 0) + d * INDEX_GROUP_CARE[id][g] * .35; }
      TAX_LEVERS.forEach(L => { const dv = (F.budget.taxes[L.id] - L.def) / (L.max - L.min) * 10; for (const g in L.groups) eff.groups[g] = (eff.groups[g] || 0) + dv * L.groups[g] * .08; });
      G.gov.parties.forEach(p => Parties.shift(p, eff, p === G.gov.lead ? 1 : .4, "base"));
      const avgIdx = avg(INDICES, i => F.idx[i.id]) - 50;
      const honey = G.day - G.gov.since < 180 ? 8 : 0;
      const target = 52 + .5 * avgIdx + 2 * (F.realGrowth - 6.5) - 1.2 * Math.max(0, F.inflation - 5) - Math.max(0, (G.unrest || 20) - 18) / 6 + honey;
      G.gov.approval = clamp(G.gov.approval + (target - G.gov.approval) * .12, 0, 100);
    }
    G.unrest = clamp(18 + ((G.unrest || 20) - 18) * .88 + (50 - F.idx.lawOrder) * .08, 0, 100);
    /* the economy */
    const capRatio = (F.budget.heads.infra || 65000) / (65000 * this.growthFactor());
    const target = 6.8 + 1.6 * (capRatio - 1) + .04 * (F.idx.lawOrder - 50) + .03 * (F.idx.infrastructure - 50) + .02 * (F.idx.power - 50) - .5 * Math.max(0, s.fdPct - 3.5) - Math.max(0, (G.unrest || 20) - 20) / 40;
    F.realGrowth = clamp(F.realGrowth + (target - F.realGrowth) * .08 + RNG.normal(0, .05), 1, 11);
    const fuelDev = (F.budget.taxes.fuel - 19.4) / 10;
    F.inflation = clamp(F.inflation + (4.5 + fuelDev + Math.max(0, s.fdPct - 3) * .3 - F.inflation) * .1 + RNG.normal(0, .05), 1, 10);
    if (Game.month() === 4) this.yearEnd();
  },
  yearEnd() {
    const F = G.fin, s = this.summary();
    const fd = s.fd;
    F.history.push({ fy: F.fy, rev: Math.round(s.R), exp: Math.round(s.E), fd: Math.round(fd), fdPct: round2(s.fdPct), debtPct: round2(s.debtPct), growth: round2(F.realGrowth), infl: round2(F.inflation), rating: F.rating });
    F.debt += fd;
    F.gsdp *= 1 + this.nominalGrowth();
    const dp = F.debt / F.gsdp * 100, fp = s.fdPct;
    let r = 4 + Math.round((dp - 28) / 3) + Math.round(Math.max(0, fp - 3) * 1.5);
    F.rating = RATINGS[clamp(r, 0, RATINGS.length - 1)];
    F.rate = clamp(6.4 + .25 * clamp(r, 0, 9), 6, 9.5);
    F.extraFY = 0; F.ytd = { rev: 0, exp: 0, m: 0 };
    F.fy = Game.fiscalYear();
    if (F.nextBudget) { F.budget = F.nextBudget; F.nextBudget = null; }
    else { /* vote on account: last year's allocations rolled forward */ const b = clone(F.budget); EXPENSE_HEADS.forEach(h => { if (!h.rigid) b.heads[h.id] = Math.round(b.heads[h.id] * (1 + this.nominalGrowth() * .6)); }); b.fy = F.fy; b.by = "vote on account"; F.budget = b; }
    Game.log("Financial year " + F.history[F.history.length - 1].fy + " closed: deficit " + fp.toFixed(2) + "% of GSDP, debt " + dp.toFixed(1) + "%, rating " + F.rating + ".", fp > 3.5 ? "warn" : "info");
    if (G.gov && G.gov.formed) G.budgetDue = true;
  },
  /* an AI government writes its own budget */
  aiBudget() {
    const lead = G.gov.lead, I = PARTIES[lead].ideology, b = this.draft();
    EXPENSE_HEADS.forEach(h => {
      if (h.rigid || h.auto) return;
      let m = 1 + this.nominalGrowth() * .7;
      if (["social", "women", "food", "rural"].includes(h.id)) m += .05 * I.welfare;
      if (["infra", "industry"].includes(h.id)) m += .05 * I.market;
      if (h.id === "police") m += .05 * I.lawOrder;
      if (["agri", "irrigation"].includes(h.id)) m += .05 * I.farmer;
      b.heads[h.id] = Math.round(h.base * this.growthFactor() * m);
    });
    let tries = 0;
    while (this.summary(b).fd > this.summary(b).ceiling * 1.05 && tries++ < 20) EXPENSE_HEADS.forEach(h => { if (!h.rigid && !h.auto) b.heads[h.id] = Math.round(b.heads[h.id] * .985); });
    return b;
  }
};

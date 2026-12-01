/* ============================================================================
   BUDGET — the State Exchequer. Draft and present the budget if you lead the
   government; otherwise watch (and attack) the government's numbers.
   ============================================================================ */
const BudUI = { draft: null };
SCREENS.budget = {
  render() {
    const F = G.fin, lead = Game.playerLeadsGov();
    if (!F) return `<div class="empty">No state finances yet.</div>`;
    const s = Fin.summary();
    const top = `<div class="grid g4 mb">
      ${C.stat("GSDP " + F.fy, lakhCrore(F.gsdp), "real growth " + F.realGrowth.toFixed(1) + "% · inflation " + F.inflation.toFixed(1) + "%")}
      ${C.stat("Fiscal deficit", `<span class="${s.fd > s.ceiling ? "bad" : "good"}">${s.fdPct.toFixed(2)}%</span>`, "FRBM ceiling " + s.ceilingPct.toFixed(1) + "% · room " + lakhCrore(Math.max(0, s.ceiling - s.fd)))}
      ${C.stat("Debt", s.debtPct.toFixed(1) + "% of GSDP", lakhCrore(F.debt) + " · rating " + F.rating)}
      ${C.stat("Interest bill", s.interestShare.toFixed(1) + "% of receipts", lakhCrore(s.exp.interest) + " · borrowing at " + F.rate.toFixed(2) + "%")}</div>`;
    const idx = `<div class="card tight"><h4 class="mb">Outcome indices <span class="tiny dim">(50 = where UP started)</span></h4>${INDICES.map(i => C.meter(i.icon + " " + i.name, F.idx[i.id], 100)).join("")}<div class="tiny dim mt">Spending, the minister's skill and the laws you pass move these. Each index shapes how the groups that care about it feel about the government.</div></div>`;
    const hist = F.history.length ? `<div class="card tight"><h4 class="mb">Past years</h4><table class="tbl"><tr><th>FY</th><th class="r">Receipts</th><th class="r">Spending</th><th class="r">Deficit</th><th class="r">Debt</th><th class="r">Growth</th><th>Rating</th></tr>${F.history.slice().reverse().map(h => `<tr><td>${h.fy}</td><td class="r">${lakhCrore(h.rev)}</td><td class="r">${lakhCrore(h.exp)}</td><td class="r ${h.fdPct > 3.5 ? "bad" : ""}">${h.fdPct}%</td><td class="r">${h.debtPct}%</td><td class="r">${h.growth}%</td><td>${h.rating}</td></tr>`).join("")}</table></div>` : "";
    if (!lead) return `${C.sec("State Finances", "The " + (G.gov && G.gov.lead ? esc(Game.pname(G.gov.lead)) + "-led government's" : "state's") + " budget · " + esc(F.budget.by || ""))}${top}
      <div class="grid g2"><div class="col">${this.tables(F.budget, false)}</div><div class="col">${idx}${!Game.playerRuling() && G.gov && G.gov.formed ? `<div class="card tight"><h4 class="mb">Opposition</h4><button class="btn" data-a="attackBudget" ${G.attackedBudget === F.fy ? "disabled" : ""}>📣 Tear into the budget (5 ⚡)</button><div class="tiny dim mt">Highlights the deficit, the debt and the groups the budget ignored.</div></div>` : ""}${hist}</div></div>`;
    if (!BudUI.draft || BudUI.draft.fy !== Fin.nextFY()) BudUI.draft = Fin.draft();
    const b = BudUI.draft, ds = Fin.summary(b);
    const can = G.budgetDue;
    return `${C.sec("Budget " + b.fy, can ? "Your government must present a budget" : "In force: " + esc(F.budget.by || "") + ". You can prepare next year's.")}${top}
      <div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)">
        <div class="col">${this.tables(b, true)}</div>
        <div class="col">
          <div class="card hl"><h3 class="mb">Your draft</h3>
            <div class="kv"><span class="k">Receipts</span><span>${lakhCrore(ds.R)}</span><span class="k">Spending</span><span>${lakhCrore(ds.E)}</span><span class="k">Fiscal deficit</span><span class="${ds.fd > ds.ceiling ? "bad" : "good"}"><b>${lakhCrore(ds.fd)} · ${ds.fdPct.toFixed(2)}%</b></span><span class="k">FRBM ceiling</span><span>${ds.ceilingPct.toFixed(1)}%${Fin.hasAct(/discom|power_sector|prepaid_meter/) ? " (incl. power-reform bonus)" : ""}</span></div>
            ${C.bar(ds.fdPct, 6, ds.fd > ds.ceiling ? "var(--bad)" : "var(--good)", "lg")}
            ${ds.fd > ds.ceiling ? `<div class="notice bad small mt">Above the FRBM limit: the rating will slip, interest costs will rise and the Centre may cap borrowing.</div>` : ""}
            <div class="row wrap mt"><button class="btn sm" data-a="budAuto" data-v="grow">Grow all lines with GSDP</button><button class="btn sm" data-a="budAuto" data-v="tight">Trim to the FRBM ceiling</button><button class="btn sm ghost" data-a="budAuto" data-v="reset">Reset</button></div>
            <hr class="sep">
            ${can ? `<button class="btn pri block lg" data-a="budPresent">Present the budget in the House ▸</button><div class="tiny dim mt">An Appropriation Bill. If the House rejects it, the government falls. Partners need to be content enough to vote for it.</div>` : `<div class="small muted">Your next budget is due before the new financial year (present it in the Budget Session, Feb–Mar).</div>`}
          </div>
          ${idx}${hist}
        </div>
      </div>`;
  },
  tables(b, edit) {
    const rev = Fin.revenue(b), exp = Fin.expenditure(b), gf = Fin.growthFactor();
    return `<div class="card tight"><h4 class="mb">💰 Receipts</h4><table class="tbl">${REVENUE_HEADS.map(h => `<tr><td class="small">${h.icon} ${esc(h.name)}</td><td class="r small">${lakhCrore(rev[h.id])}</td></tr>`).join("")}<tr><td><b>Total (incl. capital receipts)</b></td><td class="r"><b>${lakhCrore(sum(Object.values(rev)) + FISCAL_BASE.capReceipts)}</b></td></tr></table>
      <h4 class="mt mb">Tax rates</h4>${TAX_LEVERS.map(L => `<div class="small" data-tip="${esc(L.note)}">${esc(L.name)}: <b>${b.taxes[L.id]}${L.unit === "%" ? "%" : ""}</b> <span class="dim">(default ${L.def})</span></div>${edit ? `<input type="range" min="${L.min}" max="${L.max}" step="${L.step}" value="${b.taxes[L.id]}" data-in="budTax" data-k="${L.id}">` : ""}`).join("")}</div>
      <div class="card tight"><h4 class="mb">🧾 Spending</h4><table class="tbl">${EXPENSE_HEADS.map(h => { const base = h.base * Math.pow(gf, .8); const r = exp[h.id] / base; return `<tr><td class="small">${h.icon} ${esc(h.name)}${h.rigid ? ` <span class="badge">committed</span>` : ""}</td><td style="width:42%">${edit && !h.rigid && !h.auto ? `<input type="range" min="${Math.round(base * .7)}" max="${Math.round(base * 1.5)}" step="500" value="${exp[h.id]}" data-in="budHead" data-k="${h.id}">` : C.bar(r, 1.5, "var(--blue)")}</td><td class="r small">${lakhCrore(exp[h.id])}<div class="tiny ${r >= 1 ? "good" : "bad"}">${pp((r - 1) * 100, 0)}%</div></td></tr>`; }).join("")}
        <tr><td class="small">🤝 Schemes & Acts (${G.fin.committed.length})</td><td></td><td class="r small">${lakhCrore(exp.schemes)}</td></tr><tr><td class="small">➕ Supplementary this year</td><td></td><td class="r small">${lakhCrore(exp.extra)}</td></tr>
        <tr><td><b>Total</b></td><td></td><td class="r"><b>${lakhCrore(sum(Object.values(exp)))}</b></td></tr></table>
        ${G.fin.committed.length ? `<details class="mt"><summary class="small" style="cursor:pointer">Committed schemes (${G.fin.committed.length})</summary>${G.fin.committed.map(c => `<div class="row small" style="padding:3px 0"><span class="grow">${esc(c.name)}</span><span>${lakhCrore(c.cost)}/yr</span>${edit ? `<button class="btn xs ghost" data-a="budCut" data-u="${c.uid}">Defund</button>` : ""}</div>`).join("")}</details>` : ""}</div>`;
  }
};
ACT.budTax = (d, el) => { BudUI.draft.taxes[d.k] = +el.value; clearTimeout(BudUI.t); BudUI.t = setTimeout(() => UI.render(), 120); };
ACT.budHead = (d, el) => { BudUI.draft.heads[d.k] = +el.value; clearTimeout(BudUI.t); BudUI.t = setTimeout(() => UI.render(), 120); };
ACT.budAuto = d => {
  const b = BudUI.draft, gf = Fin.growthFactor();
  if (d.v === "reset") BudUI.draft = Fin.draft();
  if (d.v === "grow") EXPENSE_HEADS.forEach(h => { if (!h.rigid && !h.auto) b.heads[h.id] = Math.round(h.base * gf); });
  if (d.v === "tight") { let k = 0; while (Fin.summary(b).fd > Fin.summary(b).ceiling && k++ < 40) EXPENSE_HEADS.forEach(h => { if (!h.rigid && !h.auto) b.heads[h.id] = Math.round(b.heads[h.id] * .985); }); }
  UI.render();
};
ACT.budCut = d => UI.confirm("Defund this scheme? Its beneficiaries will turn on you.", () => { Fin.cutScheme(d.u); UI.render(); }, { danger: true });
ACT.budPresent = () => {
  const b = BudUI.draft, s = Fin.summary(b);
  UI.confirm(`Present a budget with a fiscal deficit of <b>${s.fdPct.toFixed(2)}%</b> (${lakhCrore(s.fd)})?`, () => {
    if (!Game.session()) { G.specialSession = true; G.sessionStart = G.day; }
    const r = Fin.present(b);
    BudUI.draft = null;
    if (r.passed) { Sound.play("gavel"); UI.toast("🏦 Budget passed " + r.aye + "–" + r.no + ".", "good", 6000); UI.render(); }
    else { UI.toast("💥 The budget was defeated. The government has fallen!", "bad", 8000); UI.go("govt"); }
  });
};
ACT.attackBudget = () => {
  if (!Parties.spend(G.player, { capital: 5 })) { UI.toast("Need 5 political capital.", "bad"); return; }
  const s = Fin.summary(); G.attackedBudget = G.fin.fy;
  const hit = clamp((s.fdPct - 2.5) + (s.debtPct - 30) / 5, .3, 3);
  Game.ruling().forEach(p => Parties.shift(p, { all: -hit * .6, groups: { middle: -hit * .5 } }));
  Parties.shift(G.player, { all: hit * .4 });
  UI.toast("Your critique lands: the budget's deficit and debt are in the headlines.", "good"); UI.render();
};

/* ======================= ROSTER ======================= */
const RosterUI = { tab: "mla", q: "", party: "", region: "", jati: "", sort: "seat", page: 0 };
SCREENS.roster = {
  render() {
    const R = RosterUI;
    let rows = [];
    if (R.tab === "mla") rows = G.seats.map(s => ({ s, p: s.mla ? G.pols[s.mla] : null }));
    else if (R.tab === "mlc") rows = G.council.map(c => ({ c, p: c.mlc ? G.pols[c.mlc] : null }));
    else rows = Pols.all().filter(p => p.alive && p.top).map(p => ({ p }));
    if (R.party) rows = rows.filter(r => r.p && r.p.party === R.party);
    if (R.region) rows = rows.filter(r => (r.s ? SEATS[r.s.i][4] : r.p && r.p.region) === R.region);
    if (R.jati) rows = rows.filter(r => r.p && r.p.jati === R.jati);
    if (R.q) { const q = R.q.toLowerCase(); rows = rows.filter(r => (r.p && r.p.name.toLowerCase().includes(q)) || (r.s && (SEATS[r.s.i][1] + " " + SEATS[r.s.i][2]).toLowerCase().includes(q))); }
    const key = { seat: r => r.s ? r.s.i : r.c ? r.c.i : 0, name: r => r.p ? r.p.name : "~", clout: r => r.p ? -r.p.clout : 0, party: r => r.p ? r.p.party : "~", wins: r => r.p ? -Pols.wins(r.p) : 0 }[R.sort];
    rows = sortBy(rows, r => typeof key(r) === "string" ? 0 : key(r));
    if (["name", "party"].includes(R.sort)) rows.sort((a, b) => String(key(a)).localeCompare(String(key(b))));
    const per = 60, pages = Math.max(1, Math.ceil(rows.length / per)); R.page = Math.min(R.page, pages - 1);
    const view = rows.slice(R.page * per, R.page * per + per);
    const hist = i => ["2012", "2017", "2022"].map(y => { const h = SEAT_HISTORY[y][i]; return `<span class="dot" style="background:${Game.color(h[1])}" data-tip="${y}: ${esc(h[0])} (${esc(h[1])})"></span>`; }).join("") + (G.seats[i].hist || []).map(h => `<span class="dot" style="background:${Game.color(h.wp)};outline:1px solid #fff" data-tip="${h.y}${h.by ? " bye" : ""}: ${esc(h.w)} (${esc(h.wp)})"></span>`).join("");
    return `${C.sec("Roster", R.tab === "mla" ? "All 403 Vidhan Sabha seats and who holds them today" : R.tab === "mlc" ? "The 100 members of the Vidhan Parishad" : "Every party's top leadership")}
      ${C.tabs([["mla", "MLAs (403)"], ["mlc", "MLCs (100)"], ["top", "Top leaders"]], R.tab, "rosTab")}
      <div class="row wrap mb"><input type="search" placeholder="Name, seat or district…" value="${esc(R.q)}" data-in="rosQ" style="width:220px">
        <select data-ch="rosF" data-k="party"><option value="">All parties</option>${PARTY_IDS.map(p => `<option value="${p}" ${R.party === p ? "selected" : ""}>${esc(Game.pname(p))}</option>`).join("")}</select>
        <select data-ch="rosF" data-k="region"><option value="">All regions</option>${REGIONS.map(r => `<option value="${r.id}" ${R.region === r.id ? "selected" : ""}>${r.name}</option>`).join("")}</select>
        <select data-ch="rosF" data-k="jati"><option value="">All communities</option>${JATIS.map(j => `<option value="${j.id}" ${R.jati === j.id ? "selected" : ""}>${esc(j.name)}</option>`).join("")}</select>
        <select data-ch="rosF" data-k="sort">${[["seat", "Sort: seat"], ["name", "Name"], ["party", "Party"], ["clout", "Clout"], ["wins", "Wins"]].map(([k, n]) => `<option value="${k}" ${R.sort === k ? "selected" : ""}>${n}</option>`).join("")}</select>
        <span class="right small dim">${rows.length} shown</span></div>
      <div class="card pad0 scroll"><table class="tbl"><tr>${R.tab === "mla" ? "<th>#</th><th>Constituency</th>" : R.tab === "mlc" ? "<th>Category</th>" : ""}<th>Member</th><th>Party</th><th>Community</th><th class="r">Clout</th><th class="r">Wins</th>${R.tab === "mla" ? "<th>History</th>" : "<th>Positions</th>"}</tr>
        ${view.map(r => { const p = r.p; return `<tr class="click" ${r.s ? `data-a="seat" data-i="${r.s.i}"` : p ? `data-a="pol" data-id="${p.id}"` : ""}>${r.s ? `<td class="dim">${SEATS[r.s.i][0]}</td><td class="small"><b>${esc(SEATS[r.s.i][1])}</b><div class="tiny dim">${esc(SEATS[r.s.i][2])}${SEATS[r.s.i][5] !== "GEN" ? " · " + SEATS[r.s.i][5] : ""}</div></td>` : r.c ? `<td class="small">${esc(r.c.cat)}</td>` : ""}<td>${p ? `<div class="row">${Art.avatar(p, 28)}<span class="small">${esc(p.name)}</span></div>` : `<span class="warn small">Vacant${r.s && r.s.byDue ? " · bye " + Game.dateLabel(r.s.byDue) : ""}</span>`}</td><td>${p ? C.pill(p.party) : ""}</td><td class="small">${p ? esc(jname(p.jati)) : ""}</td><td class="r">${p ? p.clout : ""}</td><td class="r">${p ? Pols.wins(p) : ""}</td><td>${r.s ? hist(r.s.i) : p ? `<span class="tiny dim">${esc(Pols.posList(p).slice(0, 2).join(" · "))}</span>` : ""}</td></tr>`; }).join("")}</table></div>
      ${pages > 1 ? `<div class="row center mt"><button class="btn sm" data-a="rosPage" data-v="-1" ${R.page ? "" : "disabled"}>‹ Prev</button><span class="small">Page ${R.page + 1} / ${pages}</span><button class="btn sm" data-a="rosPage" data-v="1" ${R.page < pages - 1 ? "" : "disabled"}>Next ›</button></div>` : ""}`;
  },
  after(el) { Art.loadPhotos(el); }
};
ACT.rosTab = d => { RosterUI.tab = d.v; RosterUI.page = 0; UI.render(); };
ACT.rosQ = (d, el) => { RosterUI.q = el.value; RosterUI.page = 0; clearTimeout(RosterUI.t); RosterUI.t = setTimeout(() => { UI.render(); const i = $("input[type=search]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); };
ACT.rosF = (d, el) => { RosterUI[d.k] = el.value; RosterUI.page = 0; UI.render(); };
ACT.rosPage = d => { RosterUI.page += +d.v; UI.render(); };

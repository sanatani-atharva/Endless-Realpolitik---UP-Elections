/* ============================================================================
   THE HOUSE — Sadan (Vidhan Sabha), Bills (drafting table), the sitting,
   and the Vidhan Parishad.
   ============================================================================ */
const BillUI = { q: "", cat: "all", sort: "demand", mine: false, draft: null, sit: null };
const STAGE_NAMES = { draft: "Draft", queued: "Listed for session", listed: "Before the House", house: "On the floor", committee: "Select committee", council: "Vidhan Parishad", returned: "Returned", governor: "With the Governor", president: "Reserved for President", act: "Act", ordinance: "Ordinance in force", failed: "Defeated", lapsed: "Lapsed", struck: "Struck down", withdrawn: "Withdrawn" };
const TACTIC_NAMES = { disrupt: "🔊 Disruption", select: "📋 Select-committee demand", walkout: "🚶 Walkout", protest: "✊ Street protest", court: "⚖️ Court challenge", governor: "🏛️ Petition to Governor", lobby: "🤫 Lobbying partners", support: "👍 Support" };

/* ======================= SADAN ======================= */
SCREENS.house = {
  render() {
    const t = {}; G.seats.forEach(s => { const p = s.mla && G.pols[s.mla]; const k = p ? p.party : "VAC"; t[k] = (t[k] || 0) + 1; });
    const gp = G.gov && G.gov.formed ? G.gov.parties : [];
    const order = gp.map(p => ({ party: p, n: t[p] || 0 })).concat(Object.keys(t).filter(p => !gp.includes(p) && p !== "VAC").sort((a, b) => t[b] - t[a]).map(p => ({ party: p, n: t[p] }))).concat(t.VAC ? [{ party: "VAC", n: t.VAC, c: "#111827" }] : []);
    const listed = (G.bills || []).filter(b => b.stage === "listed");
    const vac = G.seats.filter(s => !s.mla);
    const sess = Game.session();
    return `${C.sec("Vidhan Sabha · Sadan", (sess || "In recess") + " · " + Election.effectiveStrength() + " sitting members · " + vac.length + " vacant")}
      <div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)">
        <div class="card">${C.hemicycle(order.filter(o => o.n > 0), 403, { center: gp.length ? Gov.govSeats() : "—", sub: gp.length ? "Treasury benches · majority " + Gov.majority() : "No government" })}
          <div class="row wrap mt">${order.filter(o => o.n > 0).map(o => `<span class="small">${C.dot(o.c || Game.color(o.party))} ${o.party === "VAC" ? "Vacant" : esc(Game.pname(o.party))} <b>${o.n}</b>${gp.includes(o.party) ? " 🏛️" : ""}</span>`).join(" ")}</div>
          <div class="tiny dim mt">Always counted live from the 403 seats, so every disqualification, death, resignation and by-election shows immediately.</div></div>
        <div class="col">
          <div class="card tight"><h4 class="mb">Vacancies & by-elections</h4>${vac.length ? vac.map(s => `<div class="row small" style="padding:3px 0;cursor:pointer" data-a="seat" data-i="${s.i}"><span class="grow">${esc(SEATS[s.i][1])} <span class="dim">· ${esc(s.byReason || "")}</span></span><span class="badge">by ${Game.dateLabel(s.byDue)}</span></div>`).join("") : `<div class="dim small">No vacancies.</div>`}
            ${this.recentByes()}</div>
          <div class="card tight"><h4 class="mb">Session calendar</h4><div class="small muted">Budget session: Feb–Mar · Monsoon: Jul–Aug · Winter: Nov–Dec. ${SLOTS_PER_SESSION_MONTH} government bills per sitting month. Outside sessions the government can issue ordinances, which must be passed within six weeks of the next sitting.</div>${Game.playerLeadsGov() && !sess ? `<button class="btn sm mt" data-a="specialSession" ${G.specialSession ? "disabled" : ""}>Summon a special session (15 ⚡)</button>` : ""}</div>
        </div>
      </div>
      ${listed.length ? `<div class="sec-title mt2"><h2>Business before the House</h2><span class="sub">Set your party's line. Votes happen when the month ends.</span></div><div class="grid g2">${listed.map(b => this.listedCard(b)).join("")}</div>` : ""}
      <div class="sec-title mt2"><h2>Legislative pipeline</h2><span class="sub">${Leg.acts().filter(a => a.stage === "act").length} Acts in force · click any bill</span>${Game.playerLeadsGov() || Election.sabhaStrength(G.player) ? `<button class="btn sm pri right" data-a="go" data-s="bills">📜 Draft a bill</button>` : ""}</div>
      ${this.kanban()}
      ${(G.houseReports || []).length ? `<div class="card mt"><h4 class="mb">Recent sittings</h4>${G.houseReports.slice(0, 8).map(h => `<details class="small" style="padding:5px 0;border-bottom:1px solid var(--line)"><summary style="cursor:pointer">${Leg.def(h.id).icon} <b>${esc(Leg.def(h.id).short)}</b> · ${esc(Game.pname(h.sponsor))} · <span class="${h.stage === "act" ? "good" : h.stage === "failed" ? "bad" : "warn"}">${esc(STAGE_NAMES[h.stage] || h.stage)}</span> <span class="dim">${Game.dateLabel(h.day)}</span></summary>${h.report.map(r => `<div class="tiny dim" style="padding-left:14px">• ${esc(r)}</div>`).join("")}</details>`).join("")}</div>` : ""}`;
  },
  recentByes() {
    const list = []; G.seats.forEach(s => (s.hist || []).filter(h => h.by).forEach(h => list.push(Object.assign({ i: s.i }, h))));
    if (!list.length) return "";
    return `<hr class="sep"><div class="tiny dim mb">Recent by-elections</div>` + list.slice(-5).reverse().map(h => `<div class="row small">${C.dot(Game.color(h.wp))}<span class="grow">${esc(SEATS[h.i][1])}: ${esc(h.w)}</span><span class="dim">${esc(Game.pname(h.wp))} +${h.m}%</span></div>`).join("");
  },
  listedCard(b) {
    const d = Leg.def(b.id), e = Leg.eff(b), pred = Leg.predict(b), st = Leg.stance(G.player, b, { exact: true });
    const ch = b.playerChoice || {};
    const myVote = ch.vote || null;
    return `<div class="card ${myVote ? "" : "hl"}"><div class="row"><span style="font-size:26px">${d.icon}</span><div class="grow"><b>${esc(d.short)}</b><div class="tiny dim">${b.private ? "Private member's bill" : "Government bill"} · moved by ${esc(Game.pname(b.sponsor))}</div></div>${C.contro(e.controversy)}</div>
      <p class="small muted">${esc(d.summary)}</p>
      <div class="row wrap tiny">${d.clauses.map(c => `<span class="badge">${esc(c.name)}: ${esc((Leg.option(b, c.id) || {}).label || "")}</span>`).join("")}</div>
      <div class="row mt small"><span class="grow">Projected: <b class="good">${pred.aye}</b> aye · <b class="bad">${pred.no}</b> no · ${pred.abstain} abstain</span><button class="btn xs" data-a="billInfo" data-u="${b.uid}">Details</button></div>
      <div class="notice info small mt">Your whips suggest <b>${st.vote.toUpperCase()}</b>: ${esc(st.reasons.join("; ") || "balanced")}</div>
      <div class="row wrap mt">${["aye", "no", "abstain", "walkout"].map(v => `<span class="chip ${myVote === v ? "on" : ""}" data-a="lineVote" data-u="${b.uid}" data-v="${v}">${{ aye: "👍 Aye", no: "👎 No", abstain: "🤐 Abstain", walkout: "🚶 Walk out" }[v]}</span>`).join("")}</div>
      ${G.gov && b.sponsor !== G.player && !Game.isRuling(G.player) || b.private ? `<div class="row wrap mt">${["select", "disrupt", "protest", "court", "governor"].map(t => `<span class="chip ${(ch.tactics || []).includes(t) ? "on" : ""}" data-a="lineTactic" data-u="${b.uid}" data-v="${t}">${TACTIC_NAMES[t]}</span>`).join("")}</div>
        <div class="row mt"><select data-ch="lineAmend" data-u="${b.uid}" style="width:100%"><option value="">Move an amendment… (optional)</option>${d.clauses.flatMap(c => c.options.filter(o => o.id !== b.sel[c.id]).map(o => `<option value="${c.id}|${o.id}" ${ch.amend && ch.amend.clause === c.id && ch.amend.option === o.id ? "selected" : ""}>${esc(c.name)} → ${esc(o.label)}</option>`)).join("")}</select></div>` : ""}
    </div>`;
  },
  kanban() {
    const cols = [["Drafting & listed", ["queued", "listed", "house"]], ["Select committee", ["committee"]], ["Council / returned", ["council", "returned"]], ["Governor / President", ["governor", "president"]], ["Acts & ordinances", ["act", "ordinance"]], ["Fell / struck / lapsed", ["failed", "struck", "lapsed"]]];
    const all = (G.bills || []).slice().reverse();
    return `<div class="kanban">${cols.map(([n, st]) => { const bs = all.filter(b => st.includes(b.stage)); return `<div class="kcol"><h4>${n} <span class="badge">${bs.length}</span></h4>${bs.slice(0, 14).map(b => { const d = Leg.def(b.id); return `<div class="bcard" data-a="billInfo" data-u="${b.uid}"><div class="row"><span>${d.icon}</span><b class="grow ellip">${esc(d.short)}</b>${C.dot(Game.color(b.sponsor))}</div><div class="tiny dim">${esc(STAGE_NAMES[b.stage] || b.stage)}${b.court && b.court.stay ? " · ⚖️ stayed" : b.court ? " · ⚖️ in court" : ""}</div></div>`; }).join("") || `<div class="tiny dim">—</div>`}</div>`; }).join("")}</div>`;
  }
};
ACT.lineVote = d => { const b = G.bills.find(x => x.uid === d.u); b.playerChoice = b.playerChoice || {}; b.playerChoice.vote = d.v === "walkout" ? "no" : d.v; if (d.v === "walkout") { b.playerChoice.tactics = [...new Set((b.playerChoice.tactics || []).concat("walkout"))]; } UI.render(); };
ACT.lineTactic = d => { const b = G.bills.find(x => x.uid === d.u); const c = b.playerChoice = b.playerChoice || {}; c.tactics = c.tactics || []; c.tactics = c.tactics.includes(d.v) ? c.tactics.filter(x => x !== d.v) : c.tactics.concat(d.v); if (!c.vote) c.vote = Leg.stance(G.player, b, { exact: true }).vote.replace("walkout", "no"); UI.render(); };
ACT.lineAmend = (d, el) => { const b = G.bills.find(x => x.uid === d.u); const c = b.playerChoice = b.playerChoice || {}; if (!el.value) { delete c.amend; } else { const [cl, op] = el.value.split("|"); const dc = Leg.def(b.id).clauses.find(x => x.id === cl); c.amend = { clause: cl, option: op, text: dc.name + ": " + dc.options.find(o => o.id === op).label }; } if (!c.vote) c.vote = "no"; UI.render(); };
ACT.specialSession = () => { if (!Parties.spend(G.player, { capital: 15 })) { UI.toast("Need 15 political capital.", "bad"); return; } G.specialSession = true; G.sessionStart = G.day; UI.toast("Special session summoned for this month.", "good"); UI.render(); };
ACT.billInfo = d => { const b = (G.bills || []).find(x => x.uid === d.u); if (b) UI.modal(() => billDetail(b), { title: Leg.def(b.id).icon + " " + esc(Leg.def(b.id).short), size: "wide" }); };
function billDetail(b) {
  const d = Leg.def(b.id), e = Leg.eff(b);
  const vt = (v, nm) => v ? `<h4 class="mt mb">${nm}: ${v.passed ? `<span class="good">passed</span>` : `<span class="bad">rejected</span>`} ${v.aye}–${v.no}${v.absent ? " (" + v.absent + " absent)" : ""}</h4><table class="tbl"><tr><th>Party</th><th>Line</th><th class="r">Aye</th><th class="r">No</th><th class="r">Abst.</th><th class="r">Absent</th></tr>${Object.entries(v.byParty).sort((a, z) => (z[1].aye + z[1].no) - (a[1].aye + a[1].no)).map(([p, x]) => `<tr><td>${C.pill(p)}</td><td class="small">${esc(x.line)}</td><td class="r">${x.aye}</td><td class="r">${x.no}</td><td class="r">${x.abstain}</td><td class="r">${x.absent}</td></tr>`).join("")}</table>${v.defiers && v.defiers.length ? `<div class="tiny warn">Cross-voted: ${v.defiers.slice(0, 8).map(id => esc((G.pols[id] || {}).name || "?")).join(", ")}</div>` : ""}` : "";
  return `<div class="row wrap mb"><span class="badge saff">${esc(STAGE_NAMES[b.stage] || b.stage)}</span>${C.pill(b.sponsor)}<span class="badge">${esc(BILL_CATS[d.cat].name)}</span>${b.route === "ordinance" ? `<span class="badge warn">ordinance route</span>` : ""}</div>
    <div class="small muted">${esc(d.name)}</div><p class="small">${esc(d.summary)}</p>${d.real ? `<div class="tiny dim mb">Basis: ${esc(d.real)}</div>` : ""}
    <div class="grid g2"><div>${d.clauses.map(c => `<div class="small" style="padding:3px 0"><b>${esc(c.name)}:</b> ${esc((Leg.option(b, c.id) || {}).label || "")}</div>`).join("")}
      ${(b.amend || []).length ? `<h4 class="mt mb">Amendments</h4>${b.amend.map(a => `<div class="small">• ${esc(Game.pname(a.by) || a.by)}: ${esc(a.text)} — <span class="${a.status === "passed" ? "good" : a.status === "failed" ? "bad" : ""}">${a.status}</span></div>`).join("")}` : ""}
      ${(b.tactics || []).length ? `<h4 class="mt mb">Opposition tactics</h4><div class="row wrap">${b.tactics.map(t => `<span class="badge">${esc(Game.pname(t.party))}: ${TACTIC_NAMES[t.t] || t.t}</span>`).join("")}</div>` : ""}</div>
      <div>${C.meter("Controversy", e.controversy, 100, "var(--bad)")}${C.meter("Court risk", e.courtRisk, 100, "var(--warn)")}${C.meter("President risk", e.presidentRisk, 100, "var(--violet)")}<div class="small mt">Cost: <b>${lakhCrore(e.cost * 1000)}/yr</b>${e.oneTime ? " + " + lakhCrore(e.oneTime * 1000) + " once" : ""}</div>${b.court ? `<div class="notice warn mt small">⚖️ ${b.court.stay ? "Stayed by the High Court." : "Challenged in court."} Verdict expected ${Game.dateLabel(b.court.verdictDay)}.</div>` : ""}${b.failWhy ? `<div class="notice bad mt small">${esc(b.failWhy)}</div>` : ""}</div></div>
    ${vt(b.votes.sabha, "Vidhan Sabha")}${vt(b.votes.council, "Vidhan Parishad")}
    ${b.report ? `<h4 class="mt mb">Sitting report</h4>${b.report.map(r => `<div class="tiny dim">• ${esc(r)}</div>`).join("")}` : ""}
    ${b.stage === "returned" && b.sponsor === G.player && Game.session() ? `<button class="btn pri mt" data-a="repass" data-u="${b.uid}">Pass it again (Article 197 / 200)</button>` : ""}
    ${b.stage === "queued" && b.sponsor === G.player && Game.session() ? `<button class="btn pri mt" data-a="sitStart" data-u="${b.uid}">Take it up now</button>` : ""}`;
}
ACT.repass = d => { const b = G.bills.find(x => x.uid === d.u); b.stage = "queued"; b.repass = true; UI.closeAll(); startSitting(b); };

/* ======================= BILLS: catalog + drafting table ======================= */
SCREENS.bills = {
  render() {
    const me = G.player, lead = Game.playerLeadsGov();
    const canDraft = lead || Election.sabhaStrength(me) > 0;
    const wants = new Set([...(Game.me().manifesto || []), ...(G.gov && lead ? G.gov.cmp : [])]);
    let list = Leg.catalog();
    if (BillUI.cat !== "all") list = list.filter(b => b.cat === BillUI.cat);
    if (BillUI.q) { const q = BillUI.q.toLowerCase(); list = list.filter(b => (b.name + b.short + b.summary + (b.tags || []).join(" ")).toLowerCase().includes(q)); }
    if (BillUI.mine) list = list.filter(b => (b.planks || []).some(p => wants.has(p)));
    const demand = b => this.demand(b);
    const srt = { demand: b => -demand(b), controversy: b => -b.controversy, cost: b => -b.cost, fit: b => -Leg.stance(me, Leg.newDraft(b.id, "__x"), { exact: true }).score, pass: b => -((Learn.billPassRate(b.id) || { rate: 0 }).rate) }[BillUI.sort];
    list = sortBy(list, srt);
    const queued = (G.bills || []).filter(b => b.sponsor === me && ["queued", "committee", "returned"].includes(b.stage));
    return `${C.sec("Bills & Drafting Table", Leg.catalog().length + " bills · " + Leg.catalog().filter(b => b.controversy >= 60).length + " controversial · " + (lead ? "you lead the government" : canDraft ? "private member's bills only (rarely pass, but send a signal)" : "you have no MLAs"))}
      ${queued.length && Game.session() && lead ? `<div class="notice good mb row"><span class="grow">${queued.length} of your bill(s) are ready for the floor this session. Slots left this month: <b>${Leg.slotsLeft()}</b>.</span>${queued.map(b => `<button class="btn sm pri" data-a="sitStart" data-u="${b.uid}">${Leg.def(b.id).icon} ${esc(Leg.def(b.id).short)}</button>`).join("")}</div>` : queued.length ? `<div class="notice info mb">${queued.length} bill(s) queued for the next session: ${queued.map(b => esc(Leg.def(b.id).short)).join(", ")}.</div>` : ""}
      <div class="row wrap mb"><input type="search" placeholder="Search bills…" value="${esc(BillUI.q)}" data-in="billQ" style="width:220px"><span class="chip ${BillUI.cat === "all" ? "on" : ""}" data-a="billCat" data-v="all">All</span>${Object.entries(BILL_CATS).map(([k, c]) => `<span class="chip ${BillUI.cat === k ? "on" : ""}" data-a="billCat" data-v="${k}">${c.icon} ${c.name}</span>`).join("")}</div>
      <div class="row wrap mb small">Sort: ${[["demand", "Public demand"], ["fit", "Fits your party"], ["controversy", "Most controversial"], ["cost", "Most expensive"], ["pass", "Pass rate (all players)"]].map(([k, n]) => `<span class="chip ${BillUI.sort === k ? "on" : ""}" data-a="billSort" data-v="${k}">${n}</span>`).join("")}<label class="check right"><input type="checkbox" data-ch="billMine" ${BillUI.mine ? "checked" : ""}> Only my promises${lead ? " & CMP" : ""}</label></div>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${list.map(b => this.card(b, wants)).join("") || `<div class="empty">No bills match.</div>`}</div>`;
  },
  demand(b) { /* what the public is asking for: helps communities where you (or the govt) are weak */
    const me = G.player; let s = 0;
    for (const j in b.jati || {}) s += b.jati[j] * (JATIS.find(x => x.id === j).share / 10) * (Parties.mood(me, "jati", j) < 0 ? 1.3 : 1);
    for (const g in b.groups || {}) s += b.groups[g] * (GROUPS.find(x => x.id === g).share / 10);
    return s - b.controversy / 30;
  },
  card(b, wants) {
    const st = Leg.status(b.id), pr = Learn.billPassRate(b.id), promise = (b.planks || []).some(p => wants.has(p));
    return `<div class="billcard" data-a="draftOpen" data-id="${b.id}"><div class="row"><span style="font-size:24px">${b.icon}</span><div class="grow"><div class="bt">${esc(b.short)}</div><div class="tiny dim">${BILL_CATS[b.cat].icon} ${esc(BILL_CATS[b.cat].name)}</div></div>${C.contro(b.controversy)}</div>
      <div class="bs">${esc(b.summary)}</div>
      <div class="row wrap tiny">${promise ? `<span class="badge saff">★ your promise</span>` : ""}${st === "act" ? `<span class="badge good">law</span>` : st === "active" ? `<span class="badge info">in progress</span>` : ""}${b.cost ? `<span class="badge">${lakhCrore(b.cost * 1000)}/yr</span>` : ""}${b.money ? `<span class="badge warn">money bill</span>` : ""}${pr ? `<span class="badge" data-tip="Across ${pr.n} attempts by players">${Math.round(pr.rate * 100)}% pass</span>` : ""}</div></div>`;
  }
};
ACT.billQ = (d, el) => { BillUI.q = el.value; clearTimeout(BillUI._t); BillUI._t = setTimeout(() => { UI.render(); const i = $("input[type=search]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); };
ACT.billCat = d => { BillUI.cat = d.v; UI.render(); };
ACT.billSort = d => { BillUI.sort = d.v; UI.render(); };
ACT.billMine = (d, el) => { BillUI.mine = el.checked; UI.render(); };
ACT.draftOpen = d => {
  const st = Leg.status(d.id);
  if (st !== "free") { const b = (G.bills || []).filter(x => x.id === d.id).pop(); if (b) { ACT.billInfo({ u: b.uid }); return; } }
  BillUI.draft = Leg.newDraft(d.id, G.player);
  UI.modal(() => draftWindow(), { title: () => Leg.def(BillUI.draft.id).icon + " Drafting: " + esc(Leg.def(BillUI.draft.id).short), size: "xwide" });
};
function draftWindow() {
  const b = BillUI.draft; if (!b) return null;
  const d = Leg.def(b.id), e = Leg.eff(b), pred = Leg.predict(b), me = G.player, lead = Game.playerLeadsGov();
  const pop = Leg.popularity(e);
  const reac = Object.entries(e.jati).map(([j, v]) => [jname(j), v]).concat(Object.entries(e.groups).map(([g, v]) => [GROUPS.find(x => x.id === g).name, v])).sort((a, z) => z[1] - a[1]);
  const coal = G.gov && G.gov.parties.length > 1 && lead;
  const sess = Game.session();
  const slots = Leg.slotsLeft();
  const space = Game.playerRuling() ? Fin.space() : null;
  return `<div class="grid" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)">
    <div><div class="small muted">${esc(d.name)}</div><p class="small">${esc(d.summary)}</p>${d.real ? `<div class="tiny dim mb">Basis: ${esc(d.real)}</div>` : ""}
      ${d.clauses.map(c => `<div class="mb"><div class="small" style="font-weight:700;margin-bottom:6px">§ ${esc(c.name)}</div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px">${c.options.map(o => { const m = o.mod || {}; const rate = Learn.clauseRate(b.id, c.id, o.id); const tags = [m.controversy ? (m.controversy > 0 ? "🔥+" : "🔥") + m.controversy : "", m.cost ? "₹" + (m.cost > 0 ? "+" : "") + lakhCrore(m.cost * 1000) : "", m.courtRisk ? "⚖️" + signed(m.courtRisk) : ""].filter(Boolean); return `<div class="opt ${b.sel[c.id] === o.id ? "on" : ""}" data-a="draftOpt" data-c="${c.id}" data-o="${o.id}"><div class="ol">${esc(o.label)}</div><div class="od">${esc(o.desc || "")}</div>${tags.length || rate != null ? `<div class="tiny mt" style="color:var(--gold)">${tags.join(" · ")}${rate != null ? ` <span class="dim">· passed ${Math.round(rate * 100)}% when chosen</span>` : ""}</div>` : ""}</div>`; }).join("")}</div></div>`).join("")}
    </div>
    <div class="col">
      <div class="card tight">${C.meter("Controversy", e.controversy, 100, "var(--bad)")}${C.meter("Court risk", e.courtRisk, 100, "var(--warn)", b.consult.law ? "Law Dept assessed" : "Estimate: consult the Law Department")}${C.meter("Reserve risk", e.presidentRisk, 100, "var(--violet)", "Chance the Governor reserves it for the President")}
        <div class="row small mt"><span class="grow">Cost <b>${lakhCrore(e.cost * 1000)}/yr</b>${e.oneTime ? " + " + lakhCrore(e.oneTime * 1000) + " once" : ""}</span>${space != null ? `<span class="${e.cost * 1000 > space ? "bad" : "good"}">room ${lakhCrore(space)}</span>` : ""}</div>
        <div class="small">Public mood: <b class="${pop >= 0 ? "good" : "bad"}">${pop >= 0 ? "popular" : "unpopular"} (${pp(pop, 2)})</b></div></div>
      <div class="card tight"><h4 class="mb">Who gains, who is hurt</h4>${reac.slice(0, 5).concat(reac.slice(-4)).filter((x, i, a) => a.indexOf(x) === i && Math.abs(x[1]) > .2).map(([n, v]) => `<div class="meter"><span class="ellip">${esc(n)}</span>${C.diverge(v, 6)}<span class="v ${v >= 0 ? "good" : "bad"}">${pp(v)}</span></div>`).join("")}</div>
      <div class="card tight"><div class="row"><h4 class="grow">Vote forecast</h4><span class="badge ${pred.aye > pred.no ? "good" : "bad"}">${pred.aye} – ${pred.no}</span></div>
        ${Object.entries(pred.parties).sort((a, z) => z[1].n - a[1].n).map(([p, x]) => `<div class="row small" style="padding:2px 0" data-tip="${esc((x.reasons || []).join("; "))}">${C.pill(p)}<span class="grow"></span><span class="badge ${x.vote === "aye" ? "good" : x.vote === "no" || x.vote === "walkout" ? "bad" : ""}">${x.vote}</span><b class="num" style="width:34px;text-align:right">${x.n}</b></div>`).join("")}
        <div class="tiny dim mt">Opposition parties won't hand you your core promises. Cross-voting and walkouts can still surprise you.</div></div>
      <div class="card tight"><h4 class="mb">Consultations</h4><div class="row wrap">
        <button class="btn xs" data-a="consult" data-k="law" ${b.consult.law ? "disabled" : ""}>⚖️ Law Dept (3⚡)</button>
        ${Game.playerRuling() ? `<button class="btn xs" data-a="consult" data-k="finance" ${b.consult.finance ? "disabled" : ""}>💰 Finance (2⚡)</button>` : ""}
        <select data-ch="consultStake" style="font-size:12px;padding:4px"><option value="">🤝 Consult stakeholders (3⚡, ₹1 Cr)…</option>${GROUPS.map(g => `<option value="${g.id}">${g.icon} ${g.name}</option>`).join("")}${JATIS.filter(j => Math.abs(e.jati[j.id] || 0) >= 1.5).map(j => `<option value="${j.id}">${esc(j.name)} leaders</option>`).join("")}</select>
        ${coal ? `<button class="btn xs ${b.consult.council ? "" : "pri"}" data-a="consult" data-k="council">🤝 Coalition Council (2⚡)</button>` : ""}
        ${lead ? `<button class="btn xs" data-a="consult" data-k="cabinet" ${b.consult.cabinet ? "disabled" : ""}>🏛️ Cabinet</button>` : ""}</div>
        ${b.consult.stake.length ? `<div class="tiny good mt">Consulted: ${b.consult.stake.map(s => esc((GROUPS.find(g => g.id === s) || JATIS.find(j => j.id === s) || { name: s }).name)).join(", ")}</div>` : ""}
        ${coal ? `<div class="tiny mt ${b.consult.council === "agreed" ? "good" : b.consult.council === "objected" ? "bad" : "warn"}">Coalition Council: ${b.consult.council || "not consulted (optional, but partners may vote against)"}</div>` : ""}
        ${(b.councilDemands || []).map((dm, k) => `<div class="notice warn small mt row"><span class="grow">${esc(Game.pname(dm.party))} wants: ${esc(dm.text)}</span><button class="btn xs" data-a="acceptDemand" data-k="${k}">Accept</button></div>`).join("")}
        ${b.consultMsg ? `<div class="tiny mt muted">${esc(b.consultMsg)}</div>` : ""}</div>
      <div class="card tight"><h4 class="mb">Introduce</h4>
        ${lead ? (sess ? `<button class="btn pri block" data-a="draftSubmit" data-r="now" ${slots ? "" : "disabled"}>Move it in the House now (${slots} slot${slots === 1 ? "" : "s"} left)</button><button class="btn block mt" data-a="draftSubmit" data-r="queue">List for later this session</button>` : `<button class="btn pri block" data-a="draftSubmit" data-r="queue">Queue for the next session</button><button class="btn block mt" data-a="draftSubmit" data-r="ordinance" data-tip="Takes effect now. Must be passed within six weeks of the next session or it lapses.">⚡ Promulgate as Ordinance</button>`) + `<button class="btn ghost block mt" data-a="draftSubmit" data-r="committee" data-tip="Slower, but the committee builds consensus">📋 Send to a select committee first</button>` : Election.sabhaStrength(me) ? `<button class="btn pri block" data-a="draftSubmit" data-r="private">Introduce as a Private Member's Bill</button><div class="tiny dim mt">Rarely passes, but makes your stand clear to voters.</div>` : `<div class="dim small">You need MLAs to move a bill.</div>`}
      </div>
    </div></div>`;
}
ACT.draftOpt = d => { BillUI.draft.sel[d.c] = d.o; if (BillUI.draft.consult.council === "agreed") BillUI.draft.consult.council = null; UI.rerenderModals(); };
ACT.consult = d => { const b = BillUI.draft; const r = d.k === "council" ? Leg.councilConsensus(b) : Leg.consult(b, d.k); if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; } b.consultMsg = r.msg; UI.toast(esc(r.msg), "info", 6000); UI.rerenderModals(); UI.refresh(); };
ACT.consultStake = (d, el) => { if (!el.value) return; const r = Leg.consult(BillUI.draft, "stake", el.value); if (!r.ok) UI.toast(esc(r.msg), "bad"); else BillUI.draft.consultMsg = r.msg; UI.rerenderModals(); UI.refresh(); };
ACT.acceptDemand = d => { Leg.acceptDemand(BillUI.draft, +d.k); UI.rerenderModals(); };
ACT.draftSubmit = d => {
  const b = BillUI.draft;
  if (d.r === "private") { b.gov = false; b.private = true; Leg.submit(b); b.stage = "listed"; b.playerChoice = { vote: "aye" }; UI.closeAll(); UI.toast("Listed as a private member's bill. It comes up at the end of the month.", "info"); UI.go("house"); return; }
  if (d.r === "committee") { Leg.submit(b); b.stage = "committee"; b.committeeUntil = G.day + 60; Parties.shift(G.player, { all: .3 }); UI.closeAll(); UI.toast("Referred to a select committee. Back in about two months.", "info"); UI.go("house"); return; }
  if (d.r === "ordinance") { const r = Leg.submit(b, "ordinance"); UI.closeAll(); UI.toast(esc(r.msg), r.ok ? "warn" : "bad"); UI.go("house"); return; }
  Leg.submit(b);
  UI.closeAll();
  if (d.r === "now") startSitting(b); else { UI.toast("Listed. Take it up from the Sadan or Bills screen.", "info"); UI.go("house"); }
};
ACT.sitStart = d => { const b = G.bills.find(x => x.uid === d.u); if (!b) return; if (!Leg.slotsLeft() && !b.repass) { UI.toast("No House time left this month.", "bad"); return; } UI.closeAll(); startSitting(b); };

/* ======================= THE SITTING (interactive) ======================= */
function startSitting(b) {
  b.sittingDay = G.day;
  House.start(b);
  BillUI.sit = { uid: b.uid, step: House.disruptors(b).length ? "disrupt" : (b.tactics.some(t => t.t === "select") ? "select" : "amend"), log: [] };
  Sound.play("gavel");
  UI.modal(() => sittingWindow(), { title: () => "🏛️ Sadan: " + esc(Leg.def(b.id).short), size: "wide", locked: true });
}
function sittingWindow() {
  const S = BillUI.sit; if (!S) return null; const b = G.bills.find(x => x.uid === S.uid); if (!b) return null;
  const d = Leg.def(b.id), e = Leg.eff(b);
  const steps = [["disrupt", "Order"], ["select", "Committee"], ["amend", "Amendments"], ["floor", "Floor"], ["vote", "Division"], ["done", "Result"]];
  const head = `<div class="timeline mb">${steps.map(([k, n], i) => `<div class="st ${k === S.step ? "now" : steps.findIndex(x => x[0] === S.step) > i ? "done" : ""}"><b>${i + 1}</b>${n}</div>`).join("")}</div>
    <div class="row wrap mb">${(b.tactics || []).map(t => `<span class="badge ${t.t === "support" ? "good" : "warn"}">${esc(Game.pname(t.party))}: ${TACTIC_NAMES[t.t] || t.t}</span>`).join("") || `<span class="badge good">No organised opposition</span>`}</div>
    ${S.log.map(l => `<div class="small" style="padding:3px 0">• ${l}</div>`).join("")}`;
  let body = "";
  if (S.step === "disrupt") body = `<div class="notice warn mt">🔊 ${House.disruptors(b).map(Game.pname).join(", ")} members storm the Well of the House. Slogans drown out the Minister.</div><div class="row wrap mt"><button class="btn" data-a="sitDisrupt" data-v="suspend">Ask the Speaker to suspend them (5 ⚡)</button><button class="btn" data-a="sitDisrupt" data-v="push">Push through the din</button><button class="btn ghost" data-a="sitDisrupt" data-v="adjourn">Adjourn & negotiate (lose the slot)</button></div>`;
  if (S.step === "select") body = `<div class="notice info mt">📋 The opposition moves that the bill be referred to a select committee.</div><div class="row wrap mt"><button class="btn" data-a="sitSelect" data-v="accept">Accept: refer it (delay ~2 months, softer bill)</button><button class="btn pri" data-a="sitSelect" data-v="oppose">Oppose the motion (division)</button></div>`;
  if (S.step === "amend") {
    const pend = (b.amend || []).filter(a => a.status === "pending");
    body = pend.length ? `<h4 class="mt mb">Amendments moved</h4>${pend.map(a => `<div class="opt mb"><div class="row"><span class="grow"><b>${esc(Game.pname(a.by))}</b>: ${esc(a.text)}</span><button class="btn xs" data-a="sitAmend" data-id="${a.id}" data-v="accept">Accept</button><button class="btn xs red" data-a="sitAmend" data-id="${a.id}" data-v="oppose">Oppose</button></div></div>`).join("")}` : `<div class="notice good mt">No amendments pending.</div><button class="btn pri mt" data-a="sitNext" data-v="floor">To floor management ▸</button>`;
  }
  if (S.step === "floor") {
    const pred = Leg.predict(b);
    const swing = Object.entries(pred.parties).filter(([p, x]) => p !== b.sponsor && p !== "IND" && x.vote !== "aye").sort((a, z) => z[1].n - a[1].n);
    body = `<div class="row mt"><h4 class="grow">Expected: <span class="good">${pred.aye} aye</span> · <span class="bad">${pred.no} no</span> · ${pred.abstain} abstain</h4><label class="check small"><input type="checkbox" data-ch="sitWhip" ${b.whip ? "checked" : ""}> Issue a three-line whip</label></div>
      <table class="tbl mt"><tr><th>Party</th><th class="r">MLAs</th><th>Leaning</th><th>Deals</th></tr>${swing.map(([p, x]) => `<tr><td>${C.pill(p)}</td><td class="r">${x.n}</td><td class="small" data-tip="${esc((x.reasons || []).join("; "))}">${x.vote} (${x.score})</td><td>${FLOOR_DEALS.filter(D => !D.gov || Game.playerRuling()).map(D => `<button class="btn xs" data-a="sitDeal" data-p="${p}" data-v="${D.id}" data-tip="${esc(D.desc)}">${esc(D.name)}</button>`).join(" ")}</td></tr>`).join("") || `<tr><td colspan="4" class="dim">Everyone is with you.</td></tr>`}</table>
      <button class="btn pri lg mt" data-a="sitNext" data-v="vote">Call the division ▸</button>`;
  }
  if (S.step === "vote" || S.step === "done") {
    const v = b.votes.sabha;
    body = v ? `<div class="grid g2 mt"><div>${C.hemicycle([{ party: "aye", n: v.aye, c: "#22c55e" }, { party: "abs", n: v.abstain + v.absent, c: "#475569" }, { party: "no", n: v.no, c: "#ef4444" }], v.aye + v.no + v.abstain + v.absent, { center: v.aye + "–" + v.no, sub: v.passed ? "AYES HAVE IT" : "NOES HAVE IT" })}</div><div>${Object.entries(v.byParty).sort((a, z) => (z[1].aye + z[1].no) - (a[1].aye + a[1].no)).map(([p, x]) => `<div class="row small">${C.pill(p)}<span class="grow"></span><span class="good">${x.aye}</span>/<span class="bad">${x.no}</span>/<span class="dim">${x.abstain + x.absent}</span></div>`).join("")}${v.defiers.length ? `<div class="tiny warn mt">${v.defiers.length} defied the whip.</div>` : ""}</div></div>` : "";
    if (S.step === "done") body += `<div class="notice ${b.stage === "act" ? "good" : b.stage === "failed" ? "bad" : "info"} mt"><b>${esc(STAGE_NAMES[b.stage] || b.stage)}.</b> ${b.stage === "act" ? "It is now law." : b.stage === "returned" ? "Returned. You can pass it again in a later sitting." : b.stage === "president" ? "The Governor has reserved it for the President." : b.stage === "committee" ? "Sent to a select committee." : b.stage === "queued" ? "Back on the list." : b.failWhy || ""}</div><button class="btn pri mt" data-a="sitClose">Close</button>`;
  }
  return head + body;
}
ACT.sitDisrupt = d => {
  const b = G.bills.find(x => x.uid === BillUI.sit.uid); const r = House.disruption(b, d.v);
  if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; }
  BillUI.sit.log.push(esc(r.msg));
  BillUI.sit.step = r.adjourned ? "done" : (b.tactics.some(t => t.t === "select") ? "select" : "amend");
  UI.rerenderModals();
};
ACT.sitSelect = d => {
  const b = G.bills.find(x => x.uid === BillUI.sit.uid); const r = House.selectMotion(b, d.v === "accept");
  BillUI.sit.log.push(esc(r.msg));
  BillUI.sit.step = r.referred ? "done" : "amend"; UI.rerenderModals();
};
ACT.sitAmend = d => {
  const b = G.bills.find(x => x.uid === BillUI.sit.uid); const a = b.amend.find(x => x.id === d.id);
  const r = Leg.voteAmendment(b, a, d.v);
  BillUI.sit.log.push(`Amendment by ${esc(Game.pname(a.by))} (${esc(a.text)}): ${r.passed ? "<span class='good'>adopted</span>" : "<span class='bad'>negatived</span>"} ${r.aye}–${r.no}`);
  if (!b.amend.some(x => x.status === "pending")) BillUI.sit.step = "floor";
  UI.rerenderModals();
};
ACT.sitWhip = (d, el) => { const b = G.bills.find(x => x.uid === BillUI.sit.uid); b.whip = el.checked; };
ACT.sitDeal = d => { const b = G.bills.find(x => x.uid === BillUI.sit.uid); const r = House.offer(b, d.p, d.v); if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; } BillUI.sit.log.push(esc(r.msg)); UI.rerenderModals(); UI.refresh(); };
ACT.sitNext = d => {
  const b = G.bills.find(x => x.uid === BillUI.sit.uid);
  if (d.v === "vote") {
    const div = Leg.division(b, "sabha", { playerVote: "aye", suspended: b.suspended });
    Leg.afterSabha(b, div);
    BillUI.sit.log.push(`Division: Ayes ${div.aye}, Noes ${div.no}.`);
    if (b.stage === "council") { const c = Leg.councilVote(b); BillUI.sit.log.push("Vidhan Parishad: " + (c.r ? (c.r.passed ? "passed " + c.r.aye + "–" + c.r.no : "rejected " + c.r.aye + "–" + c.r.no) : "passed") + "."); }
    if (b.stage === "act") { Sound.play("win"); confetti(); } else if (b.stage === "failed") Sound.play("bad");
    BillUI.sit.step = "done";
  } else BillUI.sit.step = d.v;
  UI.rerenderModals();
};
ACT.sitClose = () => { BillUI.sit = null; UI.closeAll(); UI.render(); };

/* ======================= VIDHAN PARISHAD ======================= */
SCREENS.parishad = {
  render() {
    const t = {}; G.council.forEach(c => { const p = c.mlc && G.pols[c.mlc]; const k = p ? p.party : "VAC"; t[k] = (t[k] || 0) + 1; });
    const order = Object.keys(t).filter(k => k !== "VAC").sort((a, b) => t[b] - t[a]).map(p => ({ party: p, n: t[p] })).concat(t.VAC ? [{ party: "VAC", n: t.VAC, c: "#111827" }] : []);
    const cats = { mla: "Elected by MLAs", local: "Local authorities", graduates: "Graduates", teachers: "Teachers", nominated: "Nominated by Governor" };
    const next = sortBy(G.council.filter(c => c.termEnd > G.day), c => c.termEnd)[0];
    const myLosers = Pols.top(G.player).filter(p => p.seat == null && p.mlc == null);
    return `${C.sec("Vidhan Parishad", "Legislative Council · 100 members · can delay but not kill a bill (Article 197); no say over money bills")}
      <div class="grid g2"><div class="card">${C.hemicycle(order, 100, { rows: 5, dot: 9, center: t[G.player] || 0, sub: esc(Game.pname(G.player)) + " MLCs · majority 51" })}<div class="row wrap mt">${order.map(o => `<span class="small">${C.dot(o.c || Game.color(o.party))} ${o.party === "VAC" ? "Vacant" : esc(Game.pname(o.party))} <b>${o.n}</b></span>`).join(" ")}</div></div>
      <div class="col"><div class="card tight"><h4 class="mb">Composition by category</h4><table class="tbl"><tr><th>Category</th><th class="r">Seats</th><th>Parties</th></tr>${Object.entries(cats).map(([k, n]) => { const cs = G.council.filter(c => c.cat === k); const by = countBy(cs, c => c.mlc && G.pols[c.mlc] ? G.pols[c.mlc].party : "VAC"); return `<tr><td class="small">${n}</td><td class="r">${cs.length}</td><td class="small">${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([p, n]) => esc(p === "VAC" ? "vacant" : Game.pname(p)) + " " + n).join(", ")}</td></tr>`; }).join("")}</table>
        <div class="tiny dim mt">Biennial elections: one-third retire every two years. Next retirements: ${next ? Game.dateLabel(next.termEnd) : "—"}.</div></div>
      <div class="card tight"><h4 class="mb">Your nominees for the next Council election</h4><div class="small muted mb">Leaders who lost or did not contest can be sent to the Council. Your picks get first claim on seats your party wins.</div>${myLosers.length ? myLosers.map(p => `<label class="check small" style="display:flex;padding:3px 0"><input type="checkbox" data-ch="councilPick" data-id="${p.id}" ${(G.councilPick || []).includes(p.id) ? "checked" : ""}> ${esc(p.name)} <span class="dim">· ${esc(jname(p.jati))}</span></label>`).join("") : `<div class="dim small">All your top leaders hold seats.</div>`}</div></div></div>
      <div class="card mt pad0"><div style="padding:14px 16px 4px"><h3>Members</h3></div><div class="scroll-y" style="max-height:420px"><table class="tbl"><tr><th>Member</th><th>Party</th><th>Category</th><th>Community</th><th>Term ends</th></tr>${sortBy(G.council, c => c.termEnd).map(c => { const p = c.mlc && G.pols[c.mlc]; return `<tr class="click" ${p ? `data-a="pol" data-id="${p.id}"` : ""}><td>${p ? esc(p.name) : "<i class='dim'>vacant</i>"}</td><td>${p ? C.pill(p.party) : ""}</td><td class="small">${cats[c.cat]}</td><td class="small">${p ? esc(jname(p.jati)) : ""}</td><td class="small">${Game.dateLabel(c.termEnd)}</td></tr>`; }).join("")}</table></div></div>`;
  }
};
ACT.councilPick = (d, el) => { G.councilPick = G.councilPick || []; if (el.checked) G.councilPick.push(d.id); else G.councilPick = G.councilPick.filter(x => x !== d.id); };

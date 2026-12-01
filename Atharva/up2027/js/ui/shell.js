/* ============================================================================
   SHELL — HUD, navigation, the Top Leadership dock (always visible) and the
   news ticker. Also the End Turn flow.
   ============================================================================ */
const NAV = [
  { g: "Command" },
  { id: "hq", i: "🏠", n: "HQ" }, { id: "map", i: "🗺️", n: "Map" }, { id: "news", i: "📰", n: "News" },
  { g: "Party" },
  { id: "warroom", i: "🎯", n: "War Room" }, { id: "leaders", i: "👥", n: "Leaders" }, { id: "talent", i: "🧲", n: "Talent" }, { id: "treasury", i: "💰", n: "Treasury" },
  { g: "Election" },
  { id: "alliances", i: "🤝", n: "Alliances" }, { id: "campaign", i: "📢", n: "Campaign" }, { id: "tickets", i: "🎟️", n: "Seats" },
  { g: "Power" },
  { id: "govt", i: "👑", n: "Govt" }, { id: "house", i: "🏛️", n: "Sadan" }, { id: "bills", i: "📜", n: "Bills" }, { id: "budget", i: "🏦", n: "Budget" }, { id: "parishad", i: "🏯", n: "Parishad" },
  { g: "Records" },
  { id: "roster", i: "📇", n: "Roster" }, { id: "insights", i: "🧠", n: "Insights" }, { id: "settings", i: "⚙️", n: "Settings" }
];

const Shell = {
  built: false, last: {},
  build() {
    $("#app").innerHTML = `<div class="shell"><header class="hud"></header><nav class="nav"></nav><main class="main"></main><aside class="dock"></aside><footer class="ticker"><span class="lbl">LIVE</span><div class="grow" style="overflow:hidden"><div class="tr"></div></div></footer></div>`;
    this.built = true;
  },
  render() {
    if (!this.built || !$(".hud")) this.build();
    this.hud(); this.nav(); this.dock(); this.ticker();
  },
  badges() {
    const b = {};
    b.hq = G.pendingEvents.length + G.inbox.length;
    b.house = (G.bills || []).filter(x => x.stage === "listed" && !x.playerChoice).length;
    b.talent = G.inbox.filter(i => i.type === "aspirant").length;
    b.leaders = G.inbox.filter(i => i.type === "retain").length;
    b.alliances = G.inbox.filter(i => i.type === "ally_offer").length;
    b.budget = Game.playerLeadsGov() && G.budgetDue ? 1 : 0;
    return b;
  },
  hud() {
    const me = Game.me(), P = PARTIES[G.player];
    const pr = PROJ || Campaign.project();
    const seatsLabel = G.mode === "campaign" ? "Projected" : "Assembly";
    const mySeats = G.mode === "campaign" ? pr.seats[G.player] : me.seats;
    const f = Fronts.of(G.player);
    const frontSeats = f ? (G.mode === "campaign" ? pr.fronts[f.id] || 0 : sum(f.members, m => G.parties[m].seats)) : mySeats;
    const appr = G.gov && G.gov.formed ? Math.round(G.gov.approval) : null;
    const share = pr.share[G.player] * 100;
    const pend = Turn.blockers().filter(x => x.n).reduce((a, x) => a + x.n, 0);
    const space = Game.playerRuling() && G.fin ? Fin.space() : null;
    $(".hud").innerHTML = `
      <div class="hud-party">${Art.emblem(G.player)}<div class="hide-sm"><div class="hud-name">${esc(P.short)} <span class="dim" style="font-size:12px;font-weight:600">· ${esc(G.chiefName)}</span></div><div class="hud-sub">${Game.dateLabel()} · ${Game.phaseLabel()}</div></div></div>
      <div class="hud-res">
        <div class="res" id="r-fund" data-tip="Party fund (₹ crore). Income: donations, power, treasurer, crowdfunding. Spent on campaigns, salaries, poaching."><span class="ri">💰</span><div><div class="rv">${crore(me.fund, 0)}</div><div class="rl">Party fund</div></div></div>
        <div class="res" id="r-cap" data-tip="Political capital: your time, favours and attention. Refills every turn (+${Parties.capitalIncome(G.player)})."><span class="ri">⚡</span><div><div class="rv">${Math.floor(me.capital)}</div><div class="rl">Capital</div></div></div>
        <div class="res" data-tip="${seatsLabel} seats: ${esc(P.short)} ${mySeats}${f ? " · " + esc(f.name) + " " + frontSeats : ""}. Majority 202."><span class="ri">🏛️</span><div><div class="rv">${mySeats}${f ? `<span class="dim" style="font-size:13px"> / ${frontSeats}</span>` : ""}</div><div class="rl">${seatsLabel}</div></div></div>
        <div class="res opt" data-tip="Projected vote share"><span class="ri">🗳️</span><div><div class="rv">${share.toFixed(1)}%</div><div class="rl">Vote</div></div></div>
        ${appr != null ? `<div class="res opt" data-tip="Approval of the ${esc(Game.pname(G.gov.lead))}-led government"><span class="ri">👍</span><div><div class="rv ${appr >= 50 ? "good" : appr >= 35 ? "warn" : "bad"}">${appr}</div><div class="rl">Govt approval</div></div></div>` : ""}
        ${space != null ? `<div class="res opt" data-tip="State exchequer: borrowing room left under the FRBM ceiling this year"><span class="ri">🏦</span><div><div class="rv">${lakhCrore(space)}</div><div class="rl">Fiscal room</div></div></div>` : ""}
        <button class="btn icon-btn mobile-only" data-a="toggleDock" data-tip="Top leadership">👥</button>
        <button class="btn pri endturn" data-a="endTurn">${G.mode === "campaign" ? "End Week" : G.mode === "govern" ? "End Month" : "Continue"} ▸${pend ? `<span class="n">${pend}</span>` : ""}</button>
      </div>`;
  },
  nav() {
    const b = this.badges();
    $(".nav").innerHTML = NAV.map(n => n.g ? `<div class="grp">${n.g}</div>` : `<a class="${UI.cur === n.id ? "on" : ""}" data-a="go" data-s="${n.id}"><span class="i">${n.i}</span>${n.n}${b[n.id] ? `<span class="nb">${b[n.id]}</span>` : ""}</a>`).join("");
  },
  dock() {
    const top = Pols.top(G.player);
    const roleOf = p => p.pos.gov === "cm" ? "Chief Minister" : p.pos.gov === "dycm" ? "Deputy CM" : p.pos.wr ? (WAR_ROOM_ROLES.find(r => r.id === p.pos.wr) || {}).name : p.pos.portfolio ? (PORTFOLIOS.find(x => x.id === p.pos.portfolio) || {}).name : p.pos.wrMember ? "War Room" : (p.role || "Leader");
    const order = sortBy(top, p => (p.pos.gov === "cm" ? 0 : p.pos.wr === "cmface" ? 1 : p.pos.wr === "president" ? 2 : p.pos.gov === "dycm" ? 3 : p.pos.wr ? 4 : p.pos.wrMember ? 5 : 6) * 100 - p.clout);
    const payroll = Parties.salaries(G.player);
    $(".dock").innerHTML = `<h4>👥 Top Leadership <span class="right badge">${top.length}</span></h4>
      <div class="tiny dim" style="padding:2px 8px 8px">Payroll ${crore(payroll, 2)}/week · click to talk</div>
      ${order.map(p => `<div class="dl" data-a="leader" data-id="${p.id}">${Art.avatar(p, 36, { tip: false })}<div class="grow"><div class="nm ellip">${esc(p.name)}</div><div class="ps ellip">${esc(roleOf(p))}</div></div><span class="mood" style="background:${C.moodColor(p.happy)}" data-tip="Mood ${Math.round(p.happy)} · Loyalty ${Math.round(p.loyal)}"></span></div>`).join("")}
      ${G.inbox.length ? `<h4 class="mt">📥 Inbox <span class="right badge warn">${G.inbox.length}</span></h4>${G.inbox.slice(0, 6).map(i => this.inboxLine(i)).join("")}` : ""}`;
    Art.loadPhotos($(".dock"));
  },
  inboxLine(i) {
    const p = i.pol ? G.pols[i.pol] : null;
    const t = { retain: "⚠️ Being courted by " + Game.pname(i.by), aspirant: "🚪 Wants to join you", ally_offer: "🤝 Alliance offer" }[i.type] || i.type;
    return `<div class="dl" data-a="inbox" data-id="${i.id}">${p ? Art.avatar(p, 30, { tip: false }) : `<span style="font-size:22px">${Art.symbol(i.by || "IND", 26)}</span>`}<div class="grow"><div class="nm ellip">${p ? esc(p.name) : esc(Game.pname(i.by))}</div><div class="ps ellip">${t}</div></div></div>`;
  },
  ticker() {
    const items = G.news.slice(0, 14);
    const html = items.map(n => `<span><b>${Game.dateLabel(n.day).replace(/ \d{4}$/, "")}</b>${esc(n.text)}</span>`).join("");
    const tr = $(".ticker .tr"); if (tr && tr.dataset.h !== String(items.length) + (items[0] || {}).text) { tr.innerHTML = html || "<span>Welcome to Uttar Pradesh politics.</span>"; tr.dataset.h = String(items.length) + (items[0] || {}).text; }
  }
};
ACT.toggleDock = () => $(".dock").classList.toggle("open");

/* ---------- End Turn ---------- */
ACT.endTurn = () => {
  if (G.mode === "results") { UI.go("results"); return; }
  if (G.mode === "formation") { UI.go("govt"); return; }
  const bl = Turn.blockers();
  if (bl.length) {
    UI.modal(`<p class="muted" style="margin-top:0">Time can't move until you decide:</p>${bl.map(b => `<div class="notice warn mb row"><span class="grow">${b.text}</span>${b.type === "events" ? `<button class="btn sm pri" data-a="openEvent">Decide now</button>` : b.type === "house" ? `<button class="btn sm pri" data-a="go" data-s="house">Go to the Sadan</button>` : ""}</div>`).join("")}`, { title: "Decisions pending", icon: "⏳", size: "narrow" });
    return;
  }
  const before = snapshotForReport();
  const wasMode = G.mode;
  const r = Turn.end();
  if (!r.ok) return;
  Sound.play("turn");
  if (G.mode === "results" && wasMode === "campaign") { UI.closeAll(); UI.go("count"); return; }
  if (wasMode === "govern" && G.mode === "campaign") { UI.toast("🗳️ Elections are here! The campaign begins.", "warn", 6000); }
  if (G.mode === "formation") { UI.go("govt"); return; }
  UI.render();
  showTurnReport(before);
  if (G.pendingEvents.length && Settings.tutorial !== "never") setTimeout(() => ACT.openEvent(), 350);
};
function snapshotForReport() {
  const pr = PROJ || Campaign.project();
  return { seats: Object.assign({}, pr.seats), share: Object.assign({}, pr.share), news: G.news.length, fund: Game.me().fund, gseats: G.parties[G.player].seats, appr: G.gov && G.gov.approval, log: G.log.length, label: Game.phaseLabel() };
}
function showTurnReport(b) {
  const pr = Campaign.project();
  const me = G.player;
  const ds = (G.mode === "campaign" ? pr.seats[me] : G.parties[me].seats) - (G.mode === "campaign" ? b.seats[me] : b.gseats);
  const dv = (pr.share[me] - b.share[me]) * 100;
  const fresh = G.news.slice(0, Math.max(0, G.news.length - b.news)).slice(0, 8);
  const logs = G.log.slice(0, Math.max(0, G.log.length - b.log)).slice(0, 10);
  const movers = REAL_PARTIES.map(p => [p, (pr.seats[p] || 0) - (b.seats[p] || 0)]).filter(x => x[1]).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 6);
  UI.modal(`
    <div class="grid g3 mb">${C.stat(G.mode === "campaign" ? "Projected seats" : "Your MLAs", (G.mode === "campaign" ? pr.seats[me] : G.parties[me].seats) + ` <span class="${ds >= 0 ? "good" : "bad"}" style="font-size:16px">${signed(ds)}</span>`)}${C.stat("Vote share", (pr.share[me] * 100).toFixed(1) + `% <span class="${dv >= 0 ? "good" : "bad"}" style="font-size:16px">${pp(dv)}</span>`)}${C.stat("Party fund", crore(Game.me().fund, 0), `${pp(Game.me().fund - b.fund, 1)} Cr this turn`)}</div>
    ${movers.length ? `<h4 class="mb">Seat movement (projection)</h4><div class="row wrap mb">${movers.map(([p, d]) => `<span class="badge ${d > 0 ? "good" : "bad"}">${esc(Game.pname(p))} ${signed(d)}</span>`).join("")}</div>` : ""}
    <h4 class="mb">Headlines</h4>${fresh.length ? fresh.map(n => `<div class="small" style="padding:5px 0;border-bottom:1px solid var(--line)">📰 ${esc(n.text)}</div>`).join("") : `<div class="dim small">A quiet ${G.mode === "campaign" ? "week" : "month"}.</div>`}
    ${logs.length ? `<details class="mt"><summary class="small muted" style="cursor:pointer">Full log (${logs.length})</summary>${logs.map(l => `<div class="tiny ${l.tone}" style="padding:3px 0">• ${esc(l.text)}</div>`).join("")}</details>` : ""}`,
    { title: Game.phaseLabel(), icon: "🗞️", foot: `<button class="btn pri" data-a="closeModal">Continue</button>` });
}

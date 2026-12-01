/* ============================================================================
   HQ — the dashboard: what needs deciding, where you stand, what's next.
   ============================================================================ */
SCREENS.hq = {
  render() {
    const me = G.player, P = PARTIES[me], pr = Campaign.project();
    const f = Fronts.of(me);
    return `
      ${C.sec("Party Headquarters", Game.dateLabel() + " · " + Game.phaseLabel())}
      ${this.pending()}
      <div class="grid" style="grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)">
        <div class="card">${this.projection(pr)}</div>
        <div class="col">${this.clock()}${this.inbox()}${this.quick(pr)}</div>
      </div>
      <div class="sec-title mt2"><h2>Regions</h2><span class="sub">Projected seats and your standing · in-charge competence drives every action there</span></div>
      <div class="grid g3" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${REGIONS.map(r => this.region(r, pr)).join("")}</div>
      <div class="grid g2 mt2">
        <div class="card"><div class="card-h"><span class="ico">📰</span><h3>Latest</h3><button class="btn sm ghost" data-a="go" data-s="news">All news ▸</button></div>${G.news.slice(0, 7).map(n => `<div class="small" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="dim">${Game.dateLabel(n.day)}</span> · ${esc(n.text)}</div>`).join("") || `<div class="empty">No news yet.</div>`}</div>
        <div class="card"><div class="card-h"><span class="ico">🧭</span><h3>What to do now</h3></div>${this.advice(pr).map(a => `<div class="row small" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${a[0]}</span><span class="grow">${a[1]}</span>${a[2] ? `<button class="btn xs" data-a="go" data-s="${a[2]}">Open</button>` : ""}</div>`).join("")}</div>
      </div>`;
  },
  after(el) { Art.loadPhotos(el); },
  pending() {
    if (!G.pendingEvents.length) return "";
    return `<div class="grid ${G.pendingEvents.length > 1 ? "g2" : ""} mb">${G.pendingEvents.map(ev => eventCard(ev)).join("")}</div>`;
  },
  projection(pr) {
    const fronts = Object.values(G.fronts);
    const order = [];
    const seen = new Set();
    sortBy(fronts, fr => -(pr.fronts[fr.id] || 0)).forEach(fr => fr.members.forEach(m => { seen.add(m); order.push({ party: m, n: pr.seats[m] }); }));
    REAL_PARTIES.concat("IND").forEach(p => { if (!seen.has(p)) order.push({ party: p, n: pr.seats[p] }); });
    const label = G.mode === "campaign" ? "Seat projection" : "Popular mood (if polls were held today)";
    return `<div class="card-h"><span class="ico">📊</span><h3>${label}</h3><span class="badge ${pr.close > 60 ? "warn" : ""}" data-tip="Seats decided by less than 3%">${pr.close} toss-ups</span></div>
      ${C.hemicycle(order.filter(o => o.n > 0), 403, { center: pr.seats[G.player], sub: esc(Game.pname(G.player)) + " · majority 202" })}
      <div class="grid g2 mt">${fronts.map(fr => `<div class="stat"><div class="k">${esc(fr.name)}</div><div class="v ${(pr.fronts[fr.id] || 0) >= 202 ? "good" : ""}">${pr.fronts[fr.id] || 0}</div><div class="s">${fr.members.map(m => esc(Game.pname(m)) + " " + pr.seats[m]).join(" · ")}</div></div>`).join("")}</div>
      <div class="mt">${C.partyRows(Object.fromEntries(REAL_PARTIES.concat("IND").map(p => [p, pr.seats[p]])), { max: 250 })}</div>
      <div class="row wrap tiny dim mt">Vote share: ${sortBy(REAL_PARTIES, p => -pr.share[p]).slice(0, 7).map(p => `<span>${C.dot(Game.color(p))} ${esc(Game.pname(p))} ${(pr.share[p] * 100).toFixed(1)}%</span>`).join(" ")}</div>`;
  },
  clock() {
    if (G.mode === "campaign") {
      const steps = [];
      for (let w = 1; w <= CAMPAIGN_WEEKS; w++) {
        const ph = PHASES.find(p => p.week === w);
        const tag = w === DEADLINES.alliance ? "Alliances lock" : w === DEADLINES.leaderSeats ? "Leader seats" : w === DEADLINES.tickets ? "Tickets close" : w === DEADLINES.mcc ? "Code of conduct" : ph ? "Phase " + ph.id + " poll" : "";
        steps.push(`<div class="st ${w < G.week ? "done" : w === G.week ? "now" : ""}"><b>W${w}</b>${tag}</div>`);
      }
      return `<div class="card tight"><div class="card-h"><span class="ico">🗓️</span><h3>Election calendar</h3><span class="badge saff">Week ${G.week}</span></div><div class="timeline">${steps.join("")}</div></div>`;
    }
    const s = Game.session();
    return `<div class="card tight"><div class="card-h"><span class="ico">🗓️</span><h3>${Game.monthLabel()}</h3><span class="badge ${s ? "good" : ""}">${s || "House in recess"}</span></div>
      <div class="small muted">Term month ${G.month} of ${TERM_MONTHS}. Next election campaign in ${Math.max(0, TERM_MONTHS - 4 - G.month)} months. ${s ? "The House is sitting: bills can be moved." : "No sitting this month; the government can still issue ordinances."}</div>
      ${G.gov && G.gov.formed ? `<div class="row mt small">${Art.avatar(G.pols[G.gov.cm], 34)}<div><b>${esc((G.pols[G.gov.cm] || {}).name || "—")}</b><div class="tiny dim">Chief Minister · ${G.gov.parties.map(p => esc(Game.pname(p))).join(" + ")}</div></div></div>` : `<div class="notice bad mt">President's Rule.</div>`}</div>`;
  },
  inbox() {
    if (!G.inbox.length) return "";
    return `<div class="card tight"><div class="card-h"><span class="ico">📥</span><h3>Inbox</h3><span class="badge warn">${G.inbox.length}</span></div>${G.inbox.slice(0, 5).map(i => Shell.inboxLine(i)).join("")}</div>`;
  },
  quick(pr) {
    const me = Game.me();
    const g = G.gov && G.gov.formed ? G.gov : null;
    return `<div class="card tight"><div class="grid g2">
      ${C.stat("Momentum", (me.momentum >= 0 ? "+" : "") + me.momentum.toFixed(1), "news cycle")}
      ${C.stat("Credibility", Math.round(Campaign.credibility(G.player) * 100) + "%", me.kept.length + " promises kept")}
      ${g ? C.stat("Govt stability", Math.round(g.stability), g.parties.length > 1 ? "coalition" : "single party") : C.stat("Unrest", Math.round(G.unrest || 0), "street mood")}
      ${C.stat("Economy", G.fin ? G.fin.realGrowth.toFixed(1) + "%" : "—", "real growth")}
    </div></div>`;
  },
  region(r, pr) {
    const me = G.player, acs = Electorate.acs.filter(a => a.region === r.id);
    const tally = {}; acs.forEach(a => { const s = pr.res.seats[a.i]; if (s) { const c = pr.cands[a.i][s.win]; tally[c.party] = (tally[c.party] || 0) + 1; } });
    const ic = Parties.role(me, "in_" + r.id);
    const mood = Parties.mood(me, "region", r.id);
    const polled = G.election && G.election.polled[r.id];
    const top3 = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return `<div class="card tight">
      <div class="row"><span style="font-size:24px">${r.icon}</span><div class="grow"><b>${r.name}</b><div class="tiny dim">${acs.length} seats · ${r.hindi}</div></div>${polled ? `<span class="badge info">Voted</span>` : ""}</div>
      ${C.stack(Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([p, n]) => ({ v: n, c: Game.color(p), l: Game.pname(p) })))}
      <div class="row wrap tiny mt">${top3.map(([p, n]) => `<span>${C.dot(Game.color(p))} ${esc(Game.pname(p))} <b>${n}</b></span>`).join(" ")}</div>
      <div class="row mt small">${ic ? Art.avatar(ic, 26) + `<span class="grow ellip">${esc(ic.name)} <span class="dim">· ${Pols.competence(ic).regions[r.id]}</span></span>` : `<span class="grow warn">No in-charge</span>`}<span class="${mood >= 0 ? "good" : "bad"}" data-tip="Your sentiment in this region">${pp(mood)}</span></div>
    </div>`;
  },
  advice(pr) {
    const a = [], me = G.player, P = Game.me();
    if (G.pendingEvents.length) a.push(["⚠️", "Resolve this turn's dilemmas.", null]);
    if (G.mode === "campaign") {
      const wr = P.wr;
      if (wr.members.length < WR_SIZE || REGIONS.some(r => !wr.roles["in_" + r.id])) a.push(["🎯", "Complete your War Room: every empty in-charge post costs votes in that region.", "warroom"]);
      if (G.week <= DEADLINES.alliance && !Fronts.of(me)) a.push(["🤝", "You are fighting alone. Alliances lock in week " + DEADLINES.alliance + ".", "alliances"]);
      if (G.week <= DEADLINES.leaderSeats) a.push(["🎟️", "Decide where your top leaders contest before week " + DEADLINES.leaderSeats + ".", "tickets"]);
      if (P.manifesto.length < 5 && G.week < 8) a.push(["📜", "Your manifesto has only " + P.manifesto.length + " promises.", "campaign"]);
      if (P.capital >= 6) a.push(["⚡", "You have " + Math.floor(P.capital) + " political capital to spend on campaigning.", "campaign"]);
      const unhappy = Pols.top(me).filter(p => p.happy < 35);
      if (unhappy.length) a.push(["😠", unhappy.length + " top leader(s) are unhappy and could be poached.", "leaders"]);
    } else if (G.mode === "govern") {
      if (Game.playerLeadsGov() && G.budgetDue) a.push(["🏦", "A budget is due. Present it in the next session.", "budget"]);
      if (Game.session() && Game.playerLeadsGov()) a.push(["📜", "The House is sitting. Draft and move bills.", "bills"]);
      if ((G.bills || []).some(b => b.stage === "listed" && !b.playerChoice)) a.push(["🏛️", "Bills are before the House: set your party's line.", "house"]);
      if (!Game.playerRuling()) a.push(["✊", "In opposition: oppose, amend, protest, poach. Bring the government down if you can.", "campaign"]);
    }
    if (!a.length) a.push(["✅", "All caught up. End the turn when ready (Shift+Enter).", null]);
    return a;
  }
};

/* ---------- event cards (used on HQ and in a modal) ---------- */
function eventCard(inst) {
  const e = Evt.def(inst.id); if (!e) return "";
  const shares = Learn.eventShares(e.id);
  return `<div class="event-card">
    <div class="eh"><div class="ei">${e.icon}</div><div class="grow"><div class="row"><h3>${esc(fill(e.title, inst.vars))}</h3><span class="badge ${e.severity === "crisis" ? "bad" : e.severity === "major" ? "warn" : ""}">${e.severity}</span></div><div class="tiny dim">${e.region ? REGIONS.find(r => r.id === e.region).name + " · " : ""}${inst.vars.district}</div></div></div>
    <p class="small" style="margin:10px 0 12px">${esc(fill(e.text, inst.vars))}</p>
    <div class="col">${e.choices.map((c, k) => {
      const cost = c.cost || {}; const ok = Evt.canAfford(cost) || !e.choices.some(x => Evt.canAfford(x.cost));
      const cs = [cost.fund ? crore(cost.fund, 0) : "", cost.capital ? cost.capital + " ⚡" : "", cost.exchequer && Game.playerRuling() ? lakhCrore(cost.exchequer * 1000) + " state funds" : ""].filter(Boolean).join(" · ");
      return `<button class="choice" data-a="eventChoice" data-u="${inst.uid}" data-k="${k}" ${ok ? "" : "disabled"}><div class="cl">${esc(c.label)}</div><div class="cd">${esc(c.desc || "")}</div>${cs ? `<div class="cc">Cost: ${cs}</div>` : ""}${shares ? `<div class="tiny dim">${Math.round(shares[k] * 100)}% of players chose this</div><div class="share-bar"><i style="width:${shares[k] * 100}%;background:var(--violet)"></i></div>` : ""}</button>`;
    }).join("")}</div></div>`;
}
ACT.eventChoice = d => {
  const r = Evt.resolve(d.u, +d.k);
  if (!r) return;
  if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; }
  G.dirty = true;
  if (r.risk) UI.toast("⚠️ " + esc(r.risk), "warn", 6000); else UI.toast("Decision made.", "good", 1800);
  UI.closeAll();
  UI.render();
  if (G.pendingEvents.length && UI.cur !== "hq") ACT.openEvent();
};
ACT.openEvent = () => { const ev = G.pendingEvents[0]; if (!ev) return; UI.closeAll(); UI.modal(() => G.pendingEvents.find(x => x.uid === ev.uid) ? eventCard(ev) : null, { title: "Dilemma", icon: "⚖️" }); };

/* ---------- inbox items ---------- */
ACT.inbox = d => {
  const i = G.inbox.find(x => x.id === d.id); if (!i) return;
  const p = i.pol ? G.pols[i.pol] : null;
  if (i.type === "retain") {
    const fair = Pols.fairSalary(p);
    UI.modal(`<div class="row mb">${Art.avatar(p, 64)}<div><h3>${esc(p.name)}</h3><div class="small muted">${esc(JATIS.find(j => j.id === p.jati).name)} · ${esc(p.home)} · clout ${p.clout} · loyalty ${Math.round(p.loyal)}</div></div></div>
      <div class="notice warn mb"><b>${esc(Game.pname(i.by))}</b> is courting ${esc(p.name)} with about ${crore(i.offerMoney || 10, 0)} and a better post. To keep them happy they want a stipend of <b>${crore(i.demand.salary, 2)}/week</b>${i.demand.post ? " and a War Room role" : ""}.</div>
      <div class="kv mb"><span class="k">Current stipend</span><span>${crore(p.salary, 2)}/week (fair: ${crore(fair, 2)})</span><span class="k">Mood</span><span>${Math.round(p.happy)}/100</span><span class="k">Decision due</span><span>${Game.dateLabel(i.expires)}</span></div>`,
      { title: "Retention alert", icon: "⚠️", foot: `<button class="btn" data-a="retain" data-id="${i.id}" data-how="ignore">Let it play out</button>${i.demand.post ? `<button class="btn" data-a="retain" data-id="${i.id}" data-how="role">Give a War Room role</button>` : ""}<button class="btn pri" data-a="retain" data-id="${i.id}" data-how="pay">Raise to ${crore(i.demand.salary, 2)}/wk</button>` });
  } else if (i.type === "aspirant") {
    const st = i.ask.seat != null ? SEATS[i.ask.seat] : null;
    UI.modal(`<div class="row mb">${Art.avatar(p, 64)}<div><h3>${esc(p.name)} ${C.pill(p.party)}</h3><div class="small muted">${esc(JATIS.find(j => j.id === p.jati).name)} · ${esc(p.home)} · clout ${p.clout}${p.seat != null ? " · sitting MLA, " + esc(SEATS[p.seat][1]) : ""}</div></div></div>
      <p class="small">${esc(Poach.line("aspirant_pitch", p, G.player, { seat: i.ask.seat }))}</p>
      <div class="kv mb"><span class="k">Asks for</span><span>${st ? "Ticket from <b>" + esc(st[1]) + "</b> (" + esc(st[2]) + ")" : "A Vidhan Parishad seat later"}${i.ask.money ? " + " + crore(i.ask.money, 0) + " campaign support" : ""}</span>
      <span class="k">Brings</span><span>${esc(JATIS.find(j => j.id === p.jati).name)} support in ${esc(REGIONS.find(r => r.id === p.region).name)}</span></div>`,
      { title: "A leader knocks on your door", icon: "🚪", foot: `<button class="btn" data-a="aspirant" data-id="${i.id}" data-how="no">Decline</button><button class="btn" data-a="aspirant" data-id="${i.id}" data-how="talk">Negotiate</button><button class="btn pri" data-a="aspirant" data-id="${i.id}" data-how="yes">Welcome them</button>` });
  } else if (i.type === "ally_offer") {
    const f = G.fronts[i.front];
    UI.modal(`<div class="row mb">${Art.emblem(i.by, 56)}<div><h3>${esc(Game.pname(i.by))} invites you into the ${esc(f ? f.name : "alliance")}</h3><div class="small muted">${f ? f.members.map(m => esc(Game.pname(m))).join(" + ") : ""}</div></div></div>
      <div class="kv mb"><span class="k">Seats offered to you</span><span><b>${i.offer.seats}</b></span><span class="k">Ministries if you win</span><span>${i.offer.ministries || 0}</span><span class="k">Your demand (fair share)</span><span>${f ? Fronts.demand(G.player, f.leader, f.members) : "?"} seats</span></div>
      <p class="small muted">${esc(fill(RNG.pick(LINES.ai_offer_to_player), { name: G.chiefName, party: Game.pname(G.player), other: Game.pname(i.by), amount: i.offer.seats }))}</p>`,
      { title: "Alliance offer", icon: "🤝", foot: `<button class="btn" data-a="allyOffer" data-id="${i.id}" data-how="no">Decline</button><button class="btn" data-a="go" data-s="alliances">Negotiate in Alliances</button><button class="btn pri" data-a="allyOffer" data-id="${i.id}" data-how="yes">Accept</button>` });
  }
};
ACT.retain = d => {
  const i = G.inbox.find(x => x.id === d.id); if (!i) return; const p = G.pols[i.pol];
  if (d.how === "pay") { p.salary = i.demand.salary; Poach.resolveRetain(i, true); }
  else if (d.how === "role") { UI.closeAll(); G.inbox = G.inbox.filter(x => x !== i); Poach.resolveRetain(i, true); UI.go("warroom"); UI.toast("Give " + esc(p.name) + " a role in your War Room.", "info"); return; }
  else { /* resolves at expiry */ UI.close(); return; }
  G.inbox = G.inbox.filter(x => x !== i); UI.closeAll(); UI.render();
};
ACT.aspirant = d => {
  const i = G.inbox.find(x => x.id === d.id); if (!i) return; const p = G.pols[i.pol];
  if (d.how === "no") { G.inbox = G.inbox.filter(x => x !== i); UI.closeAll(); UI.render(); return; }
  if (d.how === "talk") { G.inbox = G.inbox.filter(x => x !== i); UI.closeAll(); openPoach(p.id); return; }
  if (i.ask.money && !Parties.canAfford(G.player, { fund: i.ask.money })) { UI.toast("Not enough party funds.", "bad"); return; }
  const offer = { money: i.ask.money || 0, posts: i.ask.mlc ? ["mlc"] : [], seat: i.ask.seat };
  Poach.execute({ pol: p.id, from: p.party, to: G.player }, offer);
  G.inbox = G.inbox.filter(x => x !== i); UI.closeAll(); UI.render();
};
ACT.allyOffer = d => {
  const i = G.inbox.find(x => x.id === d.id); if (!i) return;
  if (d.how === "yes" && G.fronts[i.front]) { Fronts.join(G.player, i.front, i.offer); UI.toast("You joined the " + esc(G.fronts[i.front].name) + ".", "good"); }
  G.inbox = G.inbox.filter(x => x !== i); UI.closeAll(); UI.render();
};

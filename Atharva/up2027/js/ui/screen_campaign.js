/* ============================================================================
   ELECTION SCREENS — Alliances, Campaign, Seats & Tickets.
   ============================================================================ */
const CampUI = { act: "rally", region: "west", jati: "yadav", group: "farmers", party: null, tier: 2, leader: "", plank: null, view: "jati", treg: "west" };
const allianceOpen = () => (G.mode === "campaign" && G.week <= DEADLINES.alliance) || (G.mode === "govern" && G.month >= 44);

/* ======================= ALLIANCES ======================= */
SCREENS.alliances = {
  render() {
    const me = G.player, f = Fronts.of(me), pr = Campaign.project();
    const rows = sortBy(REAL_PARTIES, p => -Fronts.power(p).bp);
    const open = allianceOpen();
    return `${C.sec("Alliances & Seat-sharing", open ? (G.mode === "campaign" ? "Seat-sharing locks at the end of week " + DEADLINES.alliance : "Building fronts for the next election") : "Alliances are locked for now")}
      ${!open ? `<div class="notice warn mb">Seat-sharing is closed until the run-up to the next election (term month 44). You can still see where everyone stands.</div>` : ""}
      <div class="grid g2">
        <div class="col">${f ? this.myFront(f, pr) : `<div class="card hl"><h3>You are fighting solo</h3><p class="small muted">Alone you keep every ticket, but split votes cost seats under first-past-the-post. Invite a partner or join a bigger front.</p></div>`}
          ${Object.values(G.fronts).filter(x => x !== f).map(x => `<div class="card tight"><div class="row"><h4 class="grow">${esc(x.name)}</h4><span class="badge">${pr.fronts[x.id] || 0} projected</span></div><div class="row wrap mt">${x.members.map(m => `<span class="chip" data-a="allyTalk" data-p="${m}">${C.dot(Game.color(m))} ${esc(Game.pname(m))} · ${m === x.leader ? "leader" : Fronts.seatsOf(x, m) + " seats"}${m !== x.leader ? ` · ${Math.round(x.sat[m] || 0)}😊` : ""}</span>`).join("")}</div></div>`).join("")}
        </div>
        <div class="card pad0"><div style="padding:14px 16px 6px"><h3>Bargaining power</h3><div class="tiny dim">Vote share 55% · seat strength 25% · captive caste vote banks 20% · momentum. Decides who gets how many seats.</div></div>
          <div class="scroll"><table class="tbl"><tr><th>Party</th><th class="r">Power</th><th class="r">Vote</th><th class="r">Seats</th><th class="r" data-tip="Share of the electorate in communities where this party wins >20%">Captive</th><th class="r" data-tip="Seats where it is strong on its own">Strong</th><th>Front</th><th></th></tr>
          ${rows.map(p => { const w = Fronts.power(p); const fr = Fronts.of(p); return `<tr><td>${C.pill(p)}</td><td class="r num">${w.bp.toFixed(1)}</td><td class="r">${(w.share * 100).toFixed(1)}%</td><td class="r">${w.seats}</td><td class="r">${(w.captive * 100).toFixed(1)}%</td><td class="r">${w.strongholds}</td><td class="small">${fr ? esc(fr.name) : "<span class='dim'>solo</span>"}</td><td>${p !== me && open ? `<button class="btn xs" data-a="allyTalk" data-p="${p}">Talk</button>` : ""}</td></tr>`; }).join("")}</table></div></div>
      </div>`;
  },
  myFront(f, pr) {
    const me = G.player, lead = f.leader === me;
    return `<div class="card hl"><div class="card-h"><span class="ico">🤝</span><h3>${esc(f.name)}</h3><span class="badge ${(pr.fronts[f.id] || 0) >= 202 ? "good" : "warn"}">${pr.fronts[f.id] || 0} projected</span></div>
      <table class="tbl"><tr><th>Party</th><th class="r">Seats to fight</th><th class="r">Fair demand</th><th class="r">Projected wins</th><th class="r">Mood</th><th></th></tr>
      ${f.members.map(m => { const n = Fronts.seatsOf(f, m), need = m === f.leader ? "—" : Fronts.demand(m, f.leader, f.members); return `<tr><td>${C.pill(m)} ${m === f.leader ? `<span class="badge saff">leader</span>` : ""}</td><td class="r"><b>${n}</b>${lead && m !== me && allianceOpen() ? ` <button class="btn xs" data-a="allySeats" data-p="${m}" data-v="-5">−5</button><button class="btn xs" data-a="allySeats" data-p="${m}" data-v="5">+5</button>` : ""}</td><td class="r dim">${need}</td><td class="r">${pr.seats[m]}</td><td class="r">${m === f.leader ? "" : `<span style="color:${C.moodColor(f.sat[m])}">${Math.round(f.sat[m] || 0)}</span>`}</td><td>${m !== me && lead && allianceOpen() ? `<button class="btn xs ghost" data-a="allyDrop" data-p="${m}">Drop</button>` : ""}</td></tr>`; }).join("")}</table>
      <div class="row mt wrap">${allianceOpen() ? `<button class="btn sm red" data-a="allyLeave">Leave the ${esc(f.name)}</button>` : ""}<button class="btn sm" data-a="go" data-s="tickets">See seat list ▸</button></div>
      <div class="tiny dim mt">Partners fight their strongest seats. Short-change them and they sulk, campaign half-heartedly, and may walk out. Over-give and your own cadre rebels.</div></div>`;
  }
};
ACT.allySeats = d => {
  const f = Fronts.of(G.player); if (!f) return;
  f.alloc[d.p] = clamp((f.alloc[d.p] || Fronts.seatsOf(f, d.p)) + (+d.v), 1, 300);
  f.manual = {}; Fronts.allocate(f); f.sat[d.p] = clamp((f.sat[d.p] || 60) + (+d.v) * .8, 0, 100);
  UI.render();
};
ACT.allyDrop = d => { UI.confirm("Drop " + esc(Game.pname(d.p)) + " from your alliance? They will remember it.", () => { G.parties[d.p].ai.mem["burned_" + G.player] = (G.parties[d.p].ai.mem["burned_" + G.player] || 0) + 1; Fronts.leave(d.p, "dropped by " + Game.pname(G.player)); UI.render(); }, { danger: true }); };
ACT.allyLeave = () => { UI.confirm("Leave your alliance and fight alone?", () => { Fronts.leave(G.player, "decided to go solo"); UI.render(); }, { danger: true }); };
ACT.allyTalk = d => {
  if (!allianceOpen()) { UI.toast("Alliances are locked right now.", "warn"); return; }
  const q = d.p, me = G.player; if (q === me) return;
  const myF = Fronts.of(me), qF = Fronts.of(q);
  const iLead = !myF || myF.leader === me;
  const bigger = Fronts.power(q).bp > Fronts.power(me).bp * 1.1;
  CampUI.ally = { q, mode: bigger && qF && qF.leader === q ? "join" : bigger && !qF ? "join" : "invite", seats: 0, dycm: false, ministries: 1, council: 1, funds: 0, planks: [] };
  const A = CampUI.ally;
  A.seats = A.mode === "invite" ? Fronts.demand(q, me, myF ? myF.members : [me]) : Fronts.demand(me, q, qF ? qF.members : [q]);
  UI.modal(() => allyWindow(), { title: "Talks with " + esc(Game.pname(q)), icon: "🤝", size: "wide" });
};
function allyWindow() {
  const A = CampUI.ally, me = G.player, q = A.q, myF = Fronts.of(me), qF = Fronts.of(q);
  let ev, need;
  if (A.mode === "invite") { ev = Fronts.evaluate(q, me, A, myF ? myF.members : [me]); need = ev.need; }
  else { need = Fronts.demand(me, q, qF ? qF.members : [q]); const okAsk = A.seats <= need * 1.15; const c = Fronts.compat(q, me); ev = { ok: okAsk && c > -.25 && !Fronts.never(q, me) && q !== "BSP", reasons: [] }; if (!okAsk) ev.reasons.push(Game.pname(q) + " thinks you deserve about " + need + " seats."); if (c <= -.25) ev.reasons.push("Too far apart ideologically."); if (Fronts.never(q, me)) ev.reasons.push("They will never ally with you."); if (q === "BSP") ev.reasons.push("The BSP fights alone."); }
  const w = Fronts.power(q), wm = Fronts.power(me);
  return `<div class="grid g2"><div>
      <div class="row mb">${Art.emblem(q, 54)}<div><h3>${esc(PARTIES[q].name)}</h3><div class="tiny dim">Power ${w.bp.toFixed(1)} vs your ${wm.bp.toFixed(1)} · ${w.strongholds} strongholds · ${qF ? "in " + esc(qF.name) : "solo"}</div></div></div>
      ${C.tabs([["invite", "Invite them into " + (myF ? esc(myF.name) : "a new front")], ["join", "Join " + (qF ? esc(qF.name) : "them")]], A.mode, "allyMode")}
      <div class="small">${A.mode === "invite" ? "Seats you give them" : "Seats you ask for"}: <b>${A.seats}</b> <span class="dim">(their benchmark: ${need})</span></div>
      <input type="range" min="1" max="250" value="${A.seats}" data-in="allyNum">
      ${A.mode === "invite" ? `<div class="col mt" style="gap:6px"><label class="check small"><input type="checkbox" data-ch="allyFlag" data-k="dycm" ${A.dycm ? "checked" : ""}> Deputy CM post if we win</label>
        <div class="small">Ministries: <b>${A.ministries}</b></div><input type="range" min="0" max="8" value="${A.ministries}" data-in="allyNumK" data-k="ministries">
        <div class="small">Coalition Council seats: <b>${A.council}</b></div><input type="range" min="0" max="4" value="${A.council}" data-in="allyNumK" data-k="council">
        <div class="small">Campaign support: <b>${crore(A.funds, 0)}</b></div><input type="range" min="0" max="${Math.max(1, Math.floor(Math.min(80, Game.me().fund)))}" value="${A.funds}" data-in="allyNumK" data-k="funds">
        <div class="small mt">Adopt their promises</div><div class="row wrap">${(G.parties[q].manifesto.length ? G.parties[q].manifesto : PLANKS.filter(p => Fronts.plankDist(q, p) < .3).slice(0, 5).map(p => p.id)).map(id => { const P = PLANKS.find(x => x.id === id); return P ? `<span class="chip ${A.planks.includes(id) ? "on" : ""}" data-a="allyPlank" data-v="${id}">${P.icon} ${esc(P.name)}</span>` : ""; }).join("")}</div></div>` : ""}
    </div><div>
      <div class="card tight"><h4 class="mb">Their reading of the deal</h4>
        <div class="bigcount ${ev.ok ? "good" : "bad"}" style="font-size:34px">${ev.ok ? "Likely YES" : "Likely NO"}</div>
        ${(ev.reasons || []).map(r => `<div class="small">• ${esc(r)}</div>`).join("") || `<div class="small muted">The numbers work for them.</div>`}
        <hr class="sep"><div class="small">${esc(fill(RNG.pick(LINES[ev.ok ? "ally_accept" : "ally_demand_seats"]), { name: G.chiefName, party: Game.pname(me), other: Game.pname(q), amount: need }))}</div></div>
      <button class="btn pri block mt" data-a="allySend">Propose</button>
    </div></div>`;
}
ACT.allyMode = d => { const A = CampUI.ally; A.mode = d.v; const me = G.player, q = A.q; A.seats = A.mode === "invite" ? Fronts.demand(q, me, (Fronts.of(me) || { members: [me] }).members) : Fronts.demand(me, q, (Fronts.of(q) || { members: [q] }).members); UI.rerenderModals(); };
ACT.allyNum = (d, el) => { CampUI.ally.seats = +el.value; UI.rerenderModals(); };
ACT.allyNumK = (d, el) => { CampUI.ally[d.k] = +el.value; UI.rerenderModals(); };
ACT.allyFlag = (d, el) => { CampUI.ally[d.k] = el.checked; UI.rerenderModals(); };
ACT.allyPlank = d => { const A = CampUI.ally; A.planks = A.planks.includes(d.v) ? A.planks.filter(x => x !== d.v) : A.planks.concat(d.v); UI.rerenderModals(); };
ACT.allySend = () => {
  const A = CampUI.ally, me = G.player, q = A.q;
  if (A.funds && !Parties.canAfford(me, { fund: A.funds })) { UI.toast("Not enough funds.", "bad"); return; }
  if (!Parties.spend(me, { capital: 3 })) { UI.toast("Talks need 3 political capital.", "bad"); return; }
  let ok;
  if (A.mode === "invite") {
    ok = Fronts.evaluate(q, me, A, (Fronts.of(me) || { members: [me] }).members).ok;
    if (ok) { Parties.spend(me, { fund: A.funds }); A.planks.forEach(pl => { if (!Game.me().manifesto.includes(pl) && Game.me().manifesto.length < 10) Game.me().manifesto.push(pl); }); const terms = { seats: A.seats, dycm: A.dycm, ministries: A.ministries, council: A.council }; if (Fronts.of(me)) Fronts.join(q, Fronts.of(me).id, terms); else Fronts.pact(me, q, terms); const f = Fronts.of(me); if (f) { f.alloc[q] = A.seats; Fronts.allocate(f); } }
  } else {
    const qF = Fronts.of(q), need = Fronts.demand(me, q, qF ? qF.members : [q]);
    ok = A.seats <= need * 1.15 && Fronts.compat(q, me) > -.25 && !Fronts.never(q, me) && q !== "BSP";
    if (ok) { if (qF) Fronts.join(me, qF.id, { seats: A.seats }); else Fronts.pact(q, me, { seats: A.seats }); const f = Fronts.of(me); if (f) { f.alloc[me] = A.seats; Fronts.allocate(f); } }
  }
  if (ok) { UI.toast("🤝 Deal! " + esc(Game.pname(q)) + " and " + esc(Game.pname(me)) + " will fight together.", "good"); Sound.play("win"); UI.closeAll(); }
  else { UI.toast(esc(Game.pname(q)) + " turned the offer down.", "bad"); G.parties[q].momentum += .5; }
  UI.render();
};

/* ======================= CAMPAIGN ======================= */
SCREENS.campaign = {
  render() {
    const me = G.player, P = Game.me();
    const acts = ACTIONS.filter(a => (a.when === "both" || a.when === (G.mode === "campaign" ? "campaign" : "govern")) && !(a.oppOnly && Game.isRuling(me)) && !(a.govOnly && !Game.playerLeadsGov()));
    if (!acts.some(a => a.id === CampUI.act)) CampUI.act = acts[0].id;
    const A = ACTIONS.find(a => a.id === CampUI.act);
    return `${C.sec(G.mode === "campaign" ? "Campaign Board" : "Between Elections", "⚡ " + Math.floor(P.capital) + " capital · " + crore(P.fund, 0) + " · actions get weaker if repeated in the same place in one turn")}
      <div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)">
        <div class="col">
          ${G.mode === "campaign" ? `<div class="notice info row"><span class="grow small">Short on time? Your war room can spend this week's capital where the seat maths says it matters most.</span><button class="btn sm" data-a="autoCampaign" ${Game.me().capital >= 2 ? "" : "disabled"}>🤖 Auto-campaign</button></div>` : ""}
          <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${acts.map(a => `<div class="opt ${a.id === CampUI.act ? "on" : ""}" data-a="campAct" data-v="${a.id}"><div class="ol">${a.icon} ${a.name}</div><div class="od">${this.costLine(a.id)}</div></div>`).join("")}</div>
          <div class="card hl">${this.config(A)}</div>
        </div>
        <div class="col">${this.voteBank()}${G.mode === "campaign" ? this.manifesto() : ""}${this.polls()}${this.contestSize()}</div>
      </div>`;
  },
  after(el) { Art.loadPhotos(el); },
  opts() { return { region: CampUI.region, jati: CampUI.jati, group: CampUI.group, party: CampUI.party, tier: CampUI.tier, leader: CampUI.leader || null, plank: CampUI.plank }; },
  costLine(a) { const c = Campaign.actionCost(G.player, a, this.opts()); return [c.capital ? c.capital + " ⚡" : "", c.fund ? crore(c.fund, 1) : "", c.exchequer ? lakhCrore(c.exchequer) + " state" : ""].filter(Boolean).join(" · "); },
  config(A) {
    const me = G.player, t = A.target;
    const openRegions = REGIONS.filter(r => !(G.election && G.election.polled[r.id]));
    let ui = `<div class="row"><span style="font-size:30px">${A.icon}</span><div class="grow"><h3>${A.name}</h3><div class="small muted">${A.desc}</div></div></div><hr class="sep">`;
    if (t === "region" || t === "leader_region") ui += `<div class="small mb">Region</div><div class="row wrap mb">${openRegions.map(r => `<span class="chip ${CampUI.region === r.id ? "on" : ""}" data-a="campSet" data-k="region" data-v="${r.id}">${r.icon} ${r.short} <span class="dim">${pp(Parties.mood(me, "region", r.id))}</span></span>`).join("")}</div>`;
    if (t === "jati") ui += `<div class="small mb">Community</div><select data-ch="campSel" data-k="jati" style="width:100%" class="mb">${JATIS.map(j => `<option value="${j.id}" ${CampUI.jati === j.id ? "selected" : ""}>${esc(j.name)} · mood ${pp(Parties.mood(me, "jati", j.id))}</option>`).join("")}</select>`;
    if (t === "group") ui += `<div class="small mb">Group</div><div class="row wrap mb">${GROUPS.map(g => `<span class="chip ${CampUI.group === g.id ? "on" : ""}" data-a="campSet" data-k="group" data-v="${g.id}">${g.icon} ${esc(g.name)} <span class="dim">${pp(Parties.mood(me, "group", g.id))}</span></span>`).join("")}</div>`;
    if (t === "party") ui += `<div class="small mb">Target</div><div class="row wrap mb">${REAL_PARTIES.filter(p => p !== me && !Fronts.allied(p, me)).map(p => `<span class="chip ${CampUI.party === p ? "on" : ""}" data-a="campSet" data-k="party" data-v="${p}">${C.dot(Game.color(p))} ${esc(Game.pname(p))}</span>`).join("")}</div>`;
    if (A.id === "rally") ui += `<div class="small mb">Scale</div><div class="row wrap mb">${A.tiers.map((n, k) => `<span class="chip ${CampUI.tier === k + 1 ? "on" : ""}" data-a="campSet" data-k="tier" data-v="${k + 1}">${n}</span>`).join("")}</div>`;
    if (["rally", "sammelan", "tour"].includes(A.id)) {
      const ls = Pols.top(me);
      const score = p => A.id === "sammelan" ? Pols.competence(p).jatis[CampUI.jati] : Pols.competence(p).regions[CampUI.region] + p.orat / 3;
      ui += `<div class="small mb">${A.id === "tour" ? "Leader to send" : "Lead speaker (optional)"}</div><select data-ch="campSel" data-k="leader" style="width:100%" class="mb">${A.id !== "tour" ? `<option value="">— best available —</option>` : ""}${sortBy(ls, p => -score(p)).map(p => `<option value="${p.id}" ${CampUI.leader === p.id ? "selected" : ""} ${A.id === "tour" && p.tourDay === G.day ? "disabled" : ""}>${esc(p.name)} · ${A.id === "sammelan" ? "community skill" : "region skill"} ${Math.round(score(p))}${p.tourDay === G.day ? " (busy)" : ""}</option>`).join("")}</select>`;
    }
    if (t === "plank") {
      const P = Game.me(); const fit = pl => (1 - Fronts.plankDist(me, pl) * 2);
      ui += `<div class="small mb">Choose a promise <span class="dim">(${P.manifesto.length}/10 used)</span></div><div class="col scroll-y" style="max-height:260px;gap:6px">${sortBy(PLANKS.filter(p => !P.manifesto.includes(p.id)), p => -fit(p)).map(p => `<div class="opt ${CampUI.plank === p.id ? "on" : ""}" data-a="campSet" data-k="plank" data-v="${p.id}"><div class="row"><span>${p.icon}</span><span class="ol grow">${esc(p.name)}</span><span class="badge ${fit(p) > .3 ? "good" : fit(p) < -.2 ? "bad" : ""}">${fit(p) > .3 ? "on-brand" : fit(p) < -.2 ? "off-brand" : "neutral"}</span></div><div class="od">${p.cost ? "~" + lakhCrore(p.cost * 1000) + "/yr if delivered · " : ""}${appealText(p)}</div></div>`).join("")}</div>`;
    }
    if (t === "leader_region" && !Pols.top(me).length) ui += `<div class="notice warn">No leaders.</div>`;
    const cost = Campaign.actionCost(me, A.id, this.opts());
    const afford = Parties.canAfford(me, cost);
    ui += `<div class="row mt"><span class="grow small">Cost: <b>${this.costLine(A.id) || "free"}</b>${A.target === "region" || A.target === "leader_region" ? ` · in-charge multiplier ×${Campaign.inChargeMult(me, CampUI.region).toFixed(2)}` : ""}</span><button class="btn pri" data-a="campGo" ${afford ? "" : "disabled"}>${afford ? "Do it" : "Can't afford"}</button></div>`;
    return ui;
  },
  voteBank() {
    const pr = Campaign.project(), me = G.player, pi = PIDX[me];
    const v = CampUI.view;
    const dim = v === "jati" ? "byJati" : v === "group" ? "byGroup" : "byRegion";
    const items = v === "jati" ? JATIS.map((j, k) => [j.name, k]) : v === "group" ? GROUPS.map((g, k) => [g.icon + " " + g.name, k]) : REGIONS.map((r, k) => [r.name, k]);
    const N = v === "jati" ? NJ : v === "group" ? NG : NR;
    const tot = pr.res.total[pi] || 1;
    const rows = items.map(([n, k]) => { const all = Electorate.votesBy(pr.res, dim, k); const mine = pr.res[dim][k * NP + pi]; return { n, share: all ? mine / all : 0, of: mine / tot, mood: v === "jati" ? Parties.mood(me, "jati", JATI_IDS[k]) : v === "group" ? Parties.mood(me, "group", GROUP_IDS[k]) : Parties.mood(me, "region", REGION_IDS[k]) }; }).sort((a, b) => b.of - a.of);
    const check = sum(items, ([n, k]) => pr.res[dim][k * NP + pi]) / sum(Array.from({ length: N }, (_, k) => Electorate.votesBy(pr.res, dim, k)));
    return `<div class="card tight"><div class="row"><h4 class="grow">Your vote bank</h4>${["jati", "group", "region"].map(x => `<span class="chip ${v === x ? "on" : ""}" data-a="campView" data-v="${x}">${{ jati: "Caste", group: "Group", region: "Region" }[x]}</span>`).join("")}</div>
      <div class="tiny dim mb">Statewide: <b>${(check * 100).toFixed(2)}%</b>. The same total whichever way you slice it.</div>
      <table class="tbl"><tr><th>${{ jati: "Community", group: "Group", region: "Region" }[v]}</th><th class="r">Your share</th><th class="r">of your votes</th><th class="r">Mood</th></tr>${rows.slice(0, v === "jati" ? 12 : 8).map(r => `<tr><td class="small">${esc(r.n)}</td><td class="r">${(r.share * 100).toFixed(1)}%</td><td class="r">${(r.of * 100).toFixed(1)}%</td><td class="r ${r.mood >= 0 ? "good" : "bad"}">${pp(r.mood)}</td></tr>`).join("")}</table></div>`;
  },
  manifesto() {
    const P = Game.me(); const cost = sum(P.manifesto, id => (PLANKS.find(x => x.id === id) || { cost: 0 }).cost);
    return `<div class="card tight"><div class="row"><h4 class="grow">📜 Manifesto (${P.manifesto.length}/10)</h4><span class="badge ${Campaign.credibility(G.player) > .8 ? "good" : "warn"}">Credibility ${Math.round(Campaign.credibility(G.player) * 100)}%</span></div>
      ${P.manifesto.map(id => { const p = PLANKS.find(x => x.id === id); return p ? `<div class="small" style="padding:3px 0">${p.icon} ${esc(p.name)}</div>` : ""; }).join("") || `<div class="small dim">No promises yet. Use "Manifesto Promise".</div>`}
      <div class="tiny dim mt">If delivered: ~${lakhCrore(cost * 1000)}/year. Big promises lose credibility; broken ones cost you at the next election.</div></div>`;
  },
  polls() {
    const ps = G.polls.slice(0, 8);
    const me = G.player;
    const series = G.polls.slice(0, 12).reverse().map(p => p.share[me] * 100);
    return `<div class="card tight"><div class="row"><h4 class="grow">📊 Opinion polls</h4><button class="btn xs" data-a="privatePoll">Commission survey (${crore(3, 0)})</button></div>
      ${series.length > 1 ? C.sparkline(series, 320, 46) : ""}
      ${ps.length ? `<table class="tbl"><tr><th>Agency</th><th>Date</th><th class="r">${esc(Game.pname(me))}</th><th class="r">Leader</th></tr>${ps.map(p => { const l = maxBy(REAL_PARTIES, x => p.seats[x]); return `<tr><td class="small">${esc(p.agency)}</td><td class="small dim">${Game.dateLabel(p.day).slice(0, -5)}</td><td class="r">${p.seats[me]} <span class="dim tiny">${(p.share[me] * 100).toFixed(1)}%</span></td><td class="r small">${esc(Game.pname(l))} ${p.seats[l]}</td></tr>`; }).join("")}</table>` : `<div class="small dim">No polls yet.</div>`}</div>`;
  },
  contestSize() {
    const me = G.player, P = Game.me();
    if (G.mode !== "campaign" || Fronts.of(me) || ["BJP", "SP", "BSP", "INC"].includes(me)) return "";
    const n = P.contestN != null ? P.contestN : DEFAULT_CONTEST_N[me];
    return `<div class="card tight"><h4>How many seats to fight?</h4><div class="small">Contesting <b>${n}</b> of 403. Fewer seats = more money and leaders per seat.</div><input type="range" min="10" max="403" value="${n}" data-ch="contestN"></div>`;
  }
};
function appealText(p) {
  const parts = [];
  for (const g in p.appeal.groups || {}) parts.push((p.appeal.groups[g] > 0 ? "+" : "−") + GROUPS.find(x => x.id === g).name.split(" ")[0]);
  for (const j in p.appeal.jati || {}) parts.push((p.appeal.jati[j] > 0 ? "+" : "−") + jname(j).split(/[ ,\/]/)[0]);
  return parts.slice(0, 6).join(" ");
}
ACT.campAct = d => { CampUI.act = d.v; if (d.v === "tour" && !CampUI.leader) CampUI.leader = (Pols.top(G.player)[0] || {}).id; UI.render(); };
ACT.campSet = d => { CampUI[d.k] = d.k === "tier" ? +d.v : d.v; UI.render(); };
ACT.campSel = (d, el) => { CampUI[d.k] = el.value; UI.render(); };
ACT.campView = d => { CampUI.view = d.v; UI.render(); };
ACT.campGo = () => {
  const o = SCREENS.campaign.opts();
  if (CampUI.act === "tour" && !o.leader) { UI.toast("Pick a leader to send.", "warn"); return; }
  if (CampUI.act === "promise" && !o.plank) { UI.toast("Pick a promise first.", "warn"); return; }
  if (CampUI.act === "attack" && !o.party) { UI.toast("Pick a rival.", "warn"); return; }
  const r = Campaign.act(G.player, CampUI.act, o);
  if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; }
  const eff = r.eff || {};
  const bits = [];
  if (eff.all) bits.push("statewide " + pp(eff.all));
  for (const k of ["regions", "jati", "groups"]) for (const x in eff[k] || {}) if (Math.abs(eff[k][x]) > .05) bits.push((k === "regions" ? rname(x) : k === "jati" ? jname(x).split(" ")[0] : x) + " " + pp(eff[k][x]));
  UI.toast("✅ " + esc(r.msg) + (bits.length ? "<br><span class='tiny'>" + esc(bits.slice(0, 5).join(" · ")) + "</span>" : ""), "good");
  if (CampUI.act === "promise") CampUI.plank = null;
  Sound.play("coin"); UI.render();
};
ACT.privatePoll = () => { if (!Parties.spend(G.player, { fund: 3 })) { UI.toast("Need ₹3 Cr.", "bad"); return; } const p = Campaign.publishPoll(true); UI.toast("Survey: " + esc(Game.pname(G.player)) + " " + p.seats[G.player] + " seats, " + (p.share[G.player] * 100).toFixed(1) + "%.", "info"); UI.render(); };
ACT.contestN = (d, el) => { Game.me().contestN = +el.value; Game.me()._contestCache = null; G.dirty = true; UI.render(); };

/* ======================= SEATS & TICKETS ======================= */
SCREENS.tickets = {
  render(params) {
    if (params && params.seat != null) { const s = params.seat; UI.params = {}; setTimeout(() => openTicket(s), 30); }
    const me = G.player, campaign = G.mode === "campaign", open = campaign && G.week <= DEADLINES.tickets;
    if (!campaign) return `${C.sec("Seats & Tickets", "Tickets are given during an election campaign")}<div class="card empty">The next distribution of tickets begins with the election campaign.<br><br><button class="btn" data-a="go" data-s="roster">See the current House in the Roster</button></div>`;
    const pr = Campaign.project();
    const mine = Electorate.acs.filter(ac => Campaign.contests(me, ac.i));
    const given = mine.filter(ac => G.tickets[me] && G.tickets[me][ac.i]).length;
    const tix = Object.values(G.tickets[me] || {}).map(id => G.pols[id]).filter(Boolean);
    const blocT = countBy(tix, p => JATIS.find(j => j.id === p.jati).bloc);
    return `${C.sec("Seats & Tickets", open ? "Tickets close at the end of week " + DEADLINES.tickets + " · leaders' seats lock in week " + DEADLINES.leaderSeats : "Nominations are closed")}
      <div class="grid g2">
        <div class="card"><div class="card-h"><span class="ico">⭐</span><h3>Where your top leaders contest</h3>${G.week <= DEADLINES.leaderSeats ? `<button class="btn sm" data-a="autoSeats">Auto: safe seats</button>` : ""}</div>
          <table class="tbl"><tr><th>Leader</th><th>Seat</th><th class="r">Projected</th></tr>${Pols.top(me).map(p => this.leaderRow(p, pr)).join("")}</table>
          <div class="tiny dim mt">Parties usually give top leaders safe seats. Put a heavyweight in a tough seat to take on a rival directly: they lift the neighbouring seats too, but could lose.</div></div>
        <div class="card"><div class="card-h"><span class="ico">⚔️</span><h3>Rival heavyweights</h3></div>
          <div class="scroll-y" style="max-height:420px"><table class="tbl"><tr><th>Leader</th><th>Seat</th><th class="r">Projected</th></tr>${Pols.all().filter(p => p.alive && p.top && p.party !== me && p.tier <= 2).sort((a, b) => b.clout - a.clout).map(p => `<tr class="click" ${p.contest != null ? `data-a="seat" data-i="${p.contest}"` : `data-a="pol" data-id="${p.id}"`}><td><div class="row">${Art.avatar(p, 28)}<div><b class="small">${esc(p.name)}</b><div class="tiny">${C.pill(p.party)}</div></div></div></td><td class="small">${p.contest != null ? esc(SEATS[p.contest][1]) : `<span class="dim">${p.noContest ? "not contesting" : "undecided"}</span>`}</td><td class="r small">${p.contest != null ? marginText(p.contest, p.party, pr) : ""}</td></tr>`).join("")}</table></div></div>
      </div>
      <div class="card mt"><div class="card-h"><span class="ico">🎟️</span><h3>Ticket distribution</h3><span class="badge">${given}/${mine.length} given</span>
        ${open ? `<button class="btn sm" data-a="autoTix" data-v="win">Auto: winnability</button><button class="btn sm" data-a="autoTix" data-v="balance">Auto: caste balance</button><button class="btn sm" data-a="autoTix" data-v="loyal">Auto: loyalists</button>` : ""}</div>
        <div class="grid g2"><div><div class="small mb">Tickets by community vs. the electorate</div>${BLOCS.map(b => { const n = blocT[b.id] || 0, pc = tix.length ? n / tix.length * 100 : 0, pop = sum(JATIS.filter(j => j.bloc === b.id), j => j.share); return `<div class="meter"><span>${b.name}</span><div>${C.bar(pc, 60, b.color)}<div class="bar sm" style="margin-top:2px"><i style="width:${pop / 60 * 100}%;background:rgba(255,255,255,.25)"></i></div></div><span class="v">${Math.round(pc)}%</span></div>`; }).join("")}<div class="tiny dim">Coloured: your tickets · grey: share of voters. Communities reward representation.</div></div>
        <div><div class="small mb">Region</div><div class="row wrap mb">${REGIONS.map(r => `<span class="chip ${CampUI.treg === r.id ? "on" : ""}" data-a="campSet" data-k="treg" data-v="${r.id}">${r.short} (${mine.filter(ac => ac.region === r.id).length})</span>`).join("")}</div>
          <div class="scroll-y" style="max-height:330px"><table class="tbl"><tr><th>Seat</th><th>Candidate</th><th class="r">Margin</th></tr>${mine.filter(ac => ac.region === CampUI.treg).map(ac => { const c = Campaign.candidate(me, ac.i); return `<tr class="click" data-a="ticketOpen" data-i="${ac.i}"><td class="small"><b>${ac.no}</b> ${esc(ac.name)}${ac.res !== "GEN" ? ` <span class="badge info">${ac.res}</span>` : ""}</td><td class="small">${c ? esc(c.name) + ` <span class="dim">${esc(jname(c.jati).split(" ")[0])}</span>` + (c.top ? " ⭐" : "") : `<span class="warn">— none —</span>`}</td><td class="r small">${marginText(ac.i, me, pr)}</td></tr>`; }).join("")}</table></div></div></div>
        ${(G.rebels || []).filter(r => r.of === me).length ? `<div class="notice warn mt">⚠️ ${(G.rebels || []).filter(r => r.of === me).length} of your denied MLAs are contesting as rebels.</div>` : ""}
      </div>`;
  },
  after(el) { Art.loadPhotos(el); },
  leaderRow(p, pr) {
    const me = G.player, canEdit = G.week <= DEADLINES.leaderSeats;
    const cur = p.contest != null ? esc(SEATS[p.contest][1]) : `<span class="dim">${p.noContest ? "not contesting" : "undecided"}</span>`;
    const opts = canEdit ? `<button class="btn xs" data-a="seatPicker" data-id="${p.id}">${cur} ✎</button>` : cur;
    return `<tr><td><div class="row">${Art.avatar(p, 28)}<span class="small"><b>${esc(p.name)}</b></span></div></td><td>${opts}</td><td class="r small">${p.contest != null ? marginText(p.contest, me, pr) : ""}</td></tr>`;
  }
};
function marginText(i, party, pr) {
  const s = pr.res.seats[i]; if (!s) return "";
  const ci = pr.cands[i].findIndex(c => c.party === party); if (ci < 0) return `<span class="dim">ally</span>`;
  const m = (s.votes[ci] - Math.max(...s.votes.filter((v, k) => k !== ci))) / s.total * 100;
  return `<span class="${m >= 5 ? "good" : m >= 0 ? "warn" : "bad"}">${m >= 0 ? "+" : ""}${m.toFixed(1)}%</span>`;
}
ACT.autoSeats = () => { Campaign.autoLeaderSeats(G.player, false); G.dirty = true; UI.render(); UI.toast("Top leaders placed in safe seats.", "good"); };
ACT.leaderSeat = (d, el) => { const p = G.pols[d.id]; Campaign.assignLeaderSeat(p, el.value === "" ? null : +el.value); G.dirty = true; UI.render(); };
ACT.autoTix = d => { Campaign.autoTickets(G.player, d.v, false); G.dirty = true; UI.render(); UI.toast("Tickets distributed (" + d.v + ").", "good"); };
ACT.ticketOpen = d => openTicket(+d.i);
function openTicket(i) {
  const me = G.player;
  if (!(G.mode === "campaign" && G.week <= DEADLINES.tickets)) { openSeat(i); return; }
  Campaign.ensureAspirants(me, i, 3);
  UI.modal(() => {
    const ac = Electorate.acs[i], cur = Campaign.candidate(me, i);
    const cl = sortBy(Campaign.claimants(me, i), p => -Campaign.ticketScore(p, i, "win", me));
    return `<div class="small muted mb">${esc(ac.district)} · ${ac.res !== "GEN" ? ac.res + " reserved · " : ""}top communities: ${JATIS.map((j, k) => [j, ac.comp[k]]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([j, v]) => esc(j.name.split(" ")[0]) + " " + Math.round(v * 100) + "%").join(", ")}</div>
      <table class="tbl"><tr><th>Aspirant</th><th>Community</th><th class="r">Clout</th><th class="r">Money</th><th class="r">Loyalty</th><th class="r">Score</th><th></th></tr>${cl.map(p => `<tr><td><div class="row">${Art.avatar(p, 30)}<div><b class="small">${esc(p.name)}</b><div class="tiny dim">${p.seat === i ? "sitting MLA" : Pols.wins(p) ? Pols.wins(p) + " past win(s)" : p.top ? "top leader" : "newcomer"}</div></div></div></td><td class="small">${esc(jname(p.jati))}</td><td class="r">${p.clout}</td><td class="r">${crore(p.money, 0)}</td><td class="r">${Math.round(p.loyal)}</td><td class="r num">${Math.round(Campaign.ticketScore(p, i, "win", me))}</td><td>${cur && cur.id === p.id ? `<span class="badge good">Chosen</span>` : `<button class="btn xs pri" data-a="giveTicket" data-i="${i}" data-id="${p.id}">Give ticket</button>`}</td></tr>`).join("")}</table>
      <div class="row mt"><button class="btn sm" data-a="moreAspirants" data-i="${i}">Find another aspirant</button><span class="tiny dim grow">Denied sitting MLAs may rebel or knock on rivals' doors.</span></div>`;
  }, { title: () => "Ticket: " + esc(Electorate.acs[i].name), icon: "🎟️", size: "wide", after: h => Art.loadPhotos(h) });
}
ACT.giveTicket = d => { Campaign.giveTicket(G.player, +d.i, d.id); G.dirty = true; UI.rerenderModals(); UI.refresh(); };
ACT.moreAspirants = d => { Pols.aspirant(G.player, +d.i); UI.rerenderModals(); };

/* searchable seat picker for a top leader */
ACT.seatPicker = d => {
  const p = G.pols[d.id]; CampUI.spq = "";
  UI.modal(() => {
    const me = G.player, pr = Campaign.project(), q = (CampUI.spq || "").toLowerCase();
    const sc = JATIS.find(j => j.id === p.jati).bloc === "sc";
    let list = Electorate.acs.filter(ac => Campaign.contests(me, ac.i) && (ac.res === "GEN" || sc));
    if (q) list = list.filter(ac => (ac.name + " " + ac.district).toLowerCase().includes(q));
    const marg = ac => { const s = pr.res.seats[ac.i]; if (!s) return 0; const ci = pr.cands[ac.i].findIndex(c => c.party === me); return ci < 0 ? -1 : (s.votes[ci] - Math.max(...s.votes.filter((v, k) => k !== ci))) / s.total; };
    list = sortBy(list, ac => -(marg(ac) + (ac.i === p.nat ? .2 : 0) + (ac.district === p.home ? .05 : 0))).slice(0, 80);
    const taken = i => { const id = G.tickets[me] && G.tickets[me][i]; const o = id && G.pols[id]; return o && o.top && o.id !== p.id ? o.name : null; };
    return `<div class="row mb"><input type="search" placeholder="Search seat or district…" value="${esc(CampUI.spq)}" data-in="spq" class="grow"><button class="btn sm" data-a="spSet" data-id="${p.id}" data-i="">Not contesting</button><button class="btn sm" data-a="spSet" data-id="${p.id}" data-i="auto">Auto safe seat</button></div>
      <table class="tbl"><tr><th>Seat</th><th>District</th><th class="r">Projected margin</th><th class="r">${esc(jname(p.jati).split(" ")[0])} share</th><th></th></tr>${list.map(ac => { const m = marg(ac) * 100, t = taken(ac.i); return `<tr><td><b>${ac.no}. ${esc(ac.name)}</b>${ac.i === p.nat ? " ★" : ""}${ac.res !== "GEN" ? ` <span class="badge info">${ac.res}</span>` : ""}</td><td class="small">${esc(ac.district)}</td><td class="r ${m >= 5 ? "good" : m >= 0 ? "warn" : "bad"}">${m >= 0 ? "+" : ""}${m.toFixed(1)}%</td><td class="r">${Math.round(ac.comp[JIDX[p.jati]] * 100)}%</td><td>${t ? `<span class="tiny dim">${esc(t)}</span>` : p.contest === ac.i ? `<span class="badge good">chosen</span>` : `<button class="btn xs pri" data-a="spSet" data-id="${p.id}" data-i="${ac.i}">Contest here</button>`}</td></tr>`; }).join("")}</table><div class="tiny dim mt">Sorted from safest. ★ = their own seat. Contesting a heavyweight's seat creates a star fight and lifts neighbouring seats.</div>`;
  }, { title: "Where should " + esc(p.name) + " contest?", size: "wide" });
};
ACT.spq = (d, el) => { CampUI.spq = el.value; clearTimeout(CampUI.spt); CampUI.spt = setTimeout(() => { UI.rerenderModals(); const i = document.querySelector(".modal input[type=search]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 200); };
ACT.spSet = d => { const p = G.pols[d.id]; if (d.i === "auto") { p.noContest = false; p.contest = null; const s = Campaign.safeSeatFor(p); if (s != null) Campaign.assignLeaderSeat(p, s); } else Campaign.assignLeaderSeat(p, d.i === "" ? null : +d.i); G.dirty = true; UI.closeAll(); UI.render(); };

ACT.autoCampaign = () => {
  const P = Game.me(); P.ai.arm = P.ai.arm || "expand";
  const done = AI.spend(G.player).filter(Boolean);
  UI.toast(done.length ? "🤖 War room did: " + done.slice(0, 6).map(esc).join(" · ") : "Nothing affordable right now.", done.length ? "good" : "warn", 6000);
  UI.render();
};

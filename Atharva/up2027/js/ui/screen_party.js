/* ============================================================================
   PARTY — War Room, Leaders, Talent (poaching), Treasury, and the leader
   profile / chat / negotiation windows.
   ============================================================================ */
const PartyUI = { wrParty: null, leadParty: null, talentKind: "jati", talentKey: "yadav", chats: {} };
const jname = id => (JATIS.find(j => j.id === id) || { name: id }).name;
const rname = id => (REGIONS.find(r => r.id === id) || { name: id }).name;
const roleScore = (p, role) => {
  const c = Pols.competence(p);
  if (role === "cmface") return p.clout * 1.4 + p.orat * .4;
  if (role === "president") return p.org * 1.3 + p.clout * .5;
  if (role === "campaign") return p.org + p.orat;
  if (role === "treasurer") return p.org + p.clout * .6;
  if (role === "media") return p.orat * 1.5;
  if (role.startsWith("in_")) return c.regions[role.slice(3)] * 1.5 + p.org * .3;
  return p.clout;
};
const roleKey = (p, role) => {
  const c = Pols.competence(p);
  if (role.startsWith("in_")) return "Region skill " + c.regions[role.slice(3)];
  if (role === "president") return "Organisation " + p.org;
  if (role === "media") return "Oratory " + p.orat;
  if (role === "campaign") return "Org " + p.org + " · Oratory " + p.orat;
  return "Clout " + p.clout;
};

/* ======================= WAR ROOM ======================= */
SCREENS.warroom = {
  render() {
    const pid = PartyUI.wrParty || G.player, mine = pid === G.player, P = G.parties[pid];
    const W = P.wr, mem = W.members.map(id => G.pols[id]).filter(Boolean);
    const S = Parties.structEffects(pid), SB = G.structBase[pid];
    const sig = JATIS.map((j, k) => ({ j, d: (S.J[k] - SB.J[k]) / SENT_K })).sort((a, b) => b.d - a.d);
    const blocs = countBy(mem, p => JATIS.find(j => j.id === p.jati).bloc);
    return `${C.sec("Party War Room", mine ? "Ten seats at the table. Who sits here, and who they are, decides your campaign." : "Rival war room (read-only)", `<select data-ch="wrParty">${REAL_PARTIES.map(p => `<option value="${p}" ${p === pid ? "selected" : ""}>${esc(Game.pname(p))}${p === G.player ? " (you)" : ""}</option>`).join("")}</select>`)}
      <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)">
        <div>
          <div class="grid g2 mb">${["cmface", "president"].map(r => this.slot(pid, r, true)).join("")}</div>
          <div class="grid g3 mb">${["campaign", "treasurer", "media"].map(r => this.slot(pid, r)).join("")}</div>
          <h4 class="mb">Regional in-charges</h4>
          <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${REGIONS.map(r => this.slot(pid, "in_" + r.id)).join("")}</div>
          <div class="card tight mt"><div class="row wrap"><h4 class="grow">Members (${mem.length}/${WR_SIZE})</h4>${mine ? `<button class="btn sm" data-a="wrAdd">+ Add member</button><button class="btn sm" data-a="wrAuto">⚙️ Auto-pick best team</button>${P.cmFaceless ? `<button class="btn sm" data-a="wrFace" data-v="1">Name a CM face</button>` : `<button class="btn sm ghost" data-a="wrFace" data-v="0" data-tip="Go without a CM face (collective leadership)">No CM face</button>`}` : ""}</div>
            <div class="row wrap mt">${mem.map(p => `<span class="chip" data-a="leader" data-id="${p.id}">${Art.avatar(p, 22, { tip: false })} ${esc(p.name)} <span class="dim">${esc(jname(p.jati).split(" ")[0])}</span>${mine ? `<b data-a="wrRemove" data-id="${p.id}" style="margin-left:4px;color:var(--bad)">×</b>` : ""}</span>`).join("") || `<span class="dim small">Empty</span>`}</div></div>
        </div>
        <div class="col">
          <div class="card tight"><h4 class="mb">Caste make-up of the table</h4>${C.stack(BLOCS.map(b => ({ v: blocs[b.id] || 0, c: b.color, l: b.name })))}
            <div class="row wrap tiny mt">${BLOCS.map(b => `<span>${C.dot(b.color)} ${b.name} ${blocs[b.id] || 0}</span>`).join(" ")}</div>
            <div class="tiny dim mt">Communities notice who sits at the top table. Concentrating on one jati wins it over but irritates the rest. Leaving a whole bloc out costs you with that bloc.</div></div>
          <div class="card tight"><h4 class="mb">Signal to communities <span class="dim tiny">(vs. start of game)</span></h4>
            ${sig.filter(x => Math.abs(x.d) > .05).slice(0, 7).concat(sig.filter(x => x.d < -.05).slice(-4)).filter((x, i, a) => a.indexOf(x) === i).map(x => `<div class="meter"><span class="ellip">${esc(x.j.name)}</span>${C.diverge(x.d, 6)}<span class="v ${x.d >= 0 ? "good" : "bad"}">${pp(x.d)}</span></div>`).join("") || `<div class="dim small">No change yet.</div>`}
            <div class="tiny dim mt">Points of sentiment (≈0.4 pp of that community's vote each), from leaders, the CM face, in-charges and the table's make-up.</div></div>
          <div class="card tight"><h4 class="mb">Rival war rooms at a glance</h4>${REAL_PARTIES.filter(p => p !== pid && G.parties[p].wr.members.length).slice(0, 6).map(p => { const cm = Parties.role(p, "cmface"); const bb = countBy(G.parties[p].wr.members.map(id => G.pols[id]).filter(Boolean), x => JATIS.find(j => j.id === x.jati).bloc); return `<div class="row small" style="padding:4px 0;cursor:pointer" data-a="wrView" data-p="${p}">${C.pill(p)}<span class="grow ellip">${cm ? "Face: " + esc(cm.name) : "No CM face"}</span><span style="width:90px">${C.stack(BLOCS.map(b => ({ v: bb[b.id] || 0, c: b.color, l: b.name })))}</span></div>`; }).join("")}</div>
        </div>
      </div>`;
  },
  after(el) { Art.loadPhotos(el); },
  slot(pid, role, big) {
    const R = WAR_ROOM_ROLES.find(r => r.id === role), h = Parties.role(pid, role), mine = pid === G.player;
    if (!h) return `<div class="slot" ${mine ? `data-a="wrPick" data-r="${role}"` : ""} style="${big ? "min-height:110px" : ""}"><span style="font-size:26px">${R.icon}</span><div><div class="rn">${R.name}</div><div class="small dim">${mine ? "Click to appoint" : "Vacant"}</div>${R.region ? `<div class="tiny bad">Vacant in-charge: weaker campaigning in ${esc(rname(R.region))}</div>` : ""}</div></div>`;
    const c = Pols.competence(h);
    return `<div class="slot filled" ${mine ? `data-a="wrPick" data-r="${role}"` : `data-a="pol" data-id="${h.id}"`} style="${big ? "min-height:110px" : ""}">${Art.avatar(h, big ? 64 : 44)}<div class="grow" style="min-width:0"><div class="rn">${R.icon} ${R.name}</div><div class="ellip" style="font-weight:700">${esc(h.name)}</div><div class="tiny dim ellip">${esc(jname(h.jati))} · ${esc(h.home)}</div><div class="tiny ${R.region ? (c.regions[R.region] >= 60 ? "good" : c.regions[R.region] >= 45 ? "warn" : "bad") : "muted"}">${roleKey(h, role)}${R.region && h.region !== R.region ? " · outsider (from " + esc(rname(h.region)) + ")" : ""}</div></div></div>`;
  }
};
ACT.wrParty = (d, el) => { PartyUI.wrParty = el.value === G.player ? null : el.value; UI.render(); };
ACT.wrView = d => { PartyUI.wrParty = d.p; UI.render(); };
ACT.wrAuto = () => { Parties.autoWarRoom(G.player); UI.toast("War Room filled with the best available team.", "good"); UI.render(); };
ACT.wrFace = d => { const P = Game.me(); if (d.v === "0") { Parties.setRole(G.player, "cmface", null); P.cmFaceless = true; UI.toast("Collective leadership: no CM face.", "info"); } else { P.cmFaceless = false; ACT.wrPick({ r: "cmface" }); return; } UI.render(); };
ACT.wrRemove = (d, el, e) => { e.stopPropagation(); Parties.removeFromWarRoom(G.player, d.id); const p = G.pols[d.id]; if (p) { p.happy -= 12; } UI.render(); };
ACT.wrAdd = () => ACT.wrPick({ r: "_member" });
ACT.wrPick = d => {
  const role = d.r, pid = G.player;
  const pool = Pols.top(pid).concat(Pols.mlas(pid).filter(p => !p.top)).concat(G.council.map(c => G.pols[c.mlc]).filter(p => p && p.party === pid && !p.top));
  const uniq = [...new Map(pool.map(p => [p.id, p])).values()];
  const list = sortBy(uniq, p => -roleScore(p, role === "_member" ? "cmface" : role)).slice(0, 40);
  const R = WAR_ROOM_ROLES.find(r => r.id === role);
  UI.modal(`<p class="small muted" style="margin-top:0">${R ? esc(R.desc || ("Runs the campaign in " + rname(R.region) + ". Competence is highest for leaders from the region and from its big communities.")) : "Add a member to the War Room (max " + WR_SIZE + ")."}</p>
    <table class="tbl"><tr><th>Leader</th><th>Community</th><th>Home</th><th class="r">Fit</th><th></th></tr>${list.map(p => `<tr class="click" data-a="wrAssign" data-r="${role}" data-id="${p.id}"><td><div class="row">${Art.avatar(p, 30)}<div><b>${esc(p.name)}</b><div class="tiny dim">${esc(Pols.posList(p).slice(0, 2).join(" · ") || p.role || "Party member")}</div></div></div></td><td class="small">${esc(jname(p.jati))}</td><td class="small">${esc(p.home)}</td><td class="r"><b class="num">${Math.round(roleScore(p, role === "_member" ? "cmface" : role) / (role.startsWith("in_") ? 1.8 : 1.8))}</b><div class="tiny dim">${roleKey(p, role === "_member" ? "cmface" : role)}</div></td><td>${p.pos.wr ? `<span class="badge">${esc((WAR_ROOM_ROLES.find(r => r.id === p.pos.wr) || {}).name)}</span>` : p.pos.wrMember ? `<span class="badge">member</span>` : ""}</td></tr>`).join("")}</table>`,
    { title: R ? R.icon + " Appoint: " + R.name : "Add War Room member", size: "wide", after: h => Art.loadPhotos(h) });
};
ACT.wrAssign = d => {
  const P = Game.me(), p = G.pols[d.id];
  if (d.r === "_member") { if (!Parties.addToWarRoom(G.player, d.id)) { UI.toast("War Room is full (10). Remove someone first.", "bad"); return; } }
  else {
    if (!P.wr.members.includes(d.id) && P.wr.members.length >= WR_SIZE) { UI.toast("War Room is full (10). Remove a member first.", "bad"); return; }
    Parties.setRole(G.player, d.r, d.id);
  }
  p.happy = clamp(p.happy + 10, 0, 100);
  if (p.promise && p.promise.warroom) delete p.promise.warroom;
  UI.closeAll(); UI.render(); Sound.play("good");
};

/* ======================= LEADERS ======================= */
SCREENS.leaders = {
  render() {
    const pid = PartyUI.leadParty || G.player, mine = pid === G.player;
    const top = Pols.top(pid);
    return `${C.sec(mine ? "Your Top Leadership" : esc(Game.pname(pid)) + " leadership", mine ? top.length + " leaders · payroll " + crore(Parties.salaries(pid), 2) + "/week" : "Who could you poach?", `<select data-ch="leadParty">${REAL_PARTIES.map(p => `<option value="${p}" ${p === pid ? "selected" : ""}>${esc(Game.pname(p))}${p === G.player ? " (you)" : ""}</option>`).join("")}</select>${mine ? ` <button class="btn sm" data-a="elevatePick">⬆ Elevate a leader</button>` : ""}`)}
      <div class="grid gauto">${top.map(p => this.card(p, mine)).join("")}</div>`;
  },
  after(el) { Art.loadPhotos(el); },
  card(p, mine) {
    const fair = Pols.fairSalary(p);
    return `<div class="card tight">
      <div class="row">${Art.avatar(p, 58)}<div class="grow" style="min-width:0"><div style="font-weight:700" class="ellip">${esc(p.name)}</div><div class="tiny dim ellip">${esc(Pols.posList(p).slice(0, 2).join(" · ") || p.role)}</div><div class="tiny">${esc(jname(p.jati))} · ${esc(p.home)} · ${Pols.age(p)}y</div></div>${p.owner ? `<span class="badge saff" data-tip="Party owner: cannot be poached">Supremo</span>` : ""}</div>
      <div class="mt">${C.meter("Clout", p.clout, 100, "var(--saffron)")}${C.meter("Oratory", p.orat, 100, "var(--blue)")}${C.meter("Organisation", p.org, 100, "var(--violet)")}${mine || p.party === G.player ? C.meter("Loyalty", p.loyal) + C.meter("Mood", p.happy) : ""}</div>
      ${mine && !p.owner ? `<div class="row mt small"><span class="grow">Stipend <b>${crore(p.salary, 2)}</b>/wk <span class="dim">(fair ${crore(fair, 2)})</span></span><button class="btn xs" data-a="pay" data-id="${p.id}" data-v="-1">−</button><button class="btn xs" data-a="pay" data-id="${p.id}" data-v="1">+</button><button class="btn xs" data-a="pay" data-id="${p.id}" data-v="fair">Fair</button></div>` : ""}
      ${p.offers.filter(o => G.day - o.day < 60 && o.p !== p.party).length ? `<div class="tiny warn mt">Courted by ${[...new Set(p.offers.filter(o => G.day - o.day < 60).map(o => Game.pname(o.p)))].join(", ")}</div>` : ""}
      <div class="row mt">${mine ? `<button class="btn sm pri" data-a="leader" data-id="${p.id}">💬 Talk</button>` : `<button class="btn sm pri" data-a="poach" data-id="${p.id}" ${p.owner ? "disabled" : ""}>🧲 Open talks</button>`}<button class="btn sm" data-a="pol" data-id="${p.id}">Profile</button>${mine && !p.owner ? `<button class="btn sm ghost" data-a="expel" data-id="${p.id}">Expel</button>` : ""}</div>
    </div>`;
  }
};
ACT.leadParty = (d, el) => { PartyUI.leadParty = el.value === G.player ? null : el.value; UI.render(); };
ACT.pay = d => {
  const p = G.pols[d.id]; const f = Pols.fairSalary(p);
  if (d.v === "fair") p.salary = f; else p.salary = Math.max(0, round2(p.salary + (+d.v) * Math.max(.02, f * .1)));
  UI.render();
};
ACT.expel = d => {
  const p = G.pols[d.id];
  UI.confirm(`Expel <b>${esc(p.name)}</b> from the party? Their community (${esc(jname(p.jati))}) will notice, and rivals will snap them up.`, () => {
    const to = maxBy(REAL_PARTIES.filter(x => x !== G.player && !Fronts.never(x, G.player)), x => (PROJ.share[x] || 0) - Fronts.ideoDist(x, G.player) * .2);
    Parties.shift(G.player, { jati: { [p.jati]: -(p.clout - 30) / 25 } });
    p.top = false; Pols.changeParty(p, "IND", "expelled");
    if (to && RNG.chance(.6)) Pols.changeParty(p, to, "joined after expulsion");
    UI.toast(esc(p.name) + " expelled.", "warn"); UI.render();
  }, { danger: true, yes: "Expel" });
};
ACT.elevatePick = () => {
  const pool = sortBy(Pols.ofParty(G.player).filter(p => !p.top && (p.seat != null || p.mlc != null || p.clout >= 45)), p => -Pols.influence(p)).slice(0, 40);
  UI.modal(`<p class="small muted" style="margin-top:0">Make an MLA, MLC or rising candidate a top leader. They get a stipend, become eligible for War Room roles, and their community feels recognised.</p><table class="tbl"><tr><th>Leader</th><th>Community</th><th>Seat</th><th class="r">Clout</th><th></th></tr>${pool.map(p => `<tr><td><div class="row">${Art.avatar(p, 28)}<b>${esc(p.name)}</b></div></td><td class="small">${esc(jname(p.jati))}</td><td class="small">${p.seat != null ? esc(SEATS[p.seat][1]) : p.mlc != null ? "MLC" : "—"}</td><td class="r">${p.clout}</td><td><button class="btn xs pri" data-a="elevate" data-id="${p.id}">Elevate</button></td></tr>`).join("")}</table>`, { title: "Elevate a leader", size: "wide", after: h => Art.loadPhotos(h) });
};
ACT.elevate = d => {
  const p = G.pols[d.id]; p.top = true; p.tier = 3; p.clout = clamp(p.clout + 5, 0, 99); p.happy = 85; p.salary = Pols.fairSalary(p);
  Parties.shift(G.player, { jati: { [p.jati]: .8 } });
  UI.toast(esc(p.name) + " joins the top leadership.", "good"); UI.closeAll(); UI.render();
};

/* ======================= LEADER WINDOW: profile + chat ======================= */
ACT.leader = d => openLeader(d.id, "talk");
ACT.pol = d => openLeader(d.id, "profile");
function openLeader(id, tab) {
  PartyUI.ltab = tab;
  UI.modal(() => leaderWindow(id), { title: () => esc(G.pols[id].name), size: "wide", after: h => { Art.loadPhotos(h); const c = $(".chat", h); if (c) c.scrollTop = c.scrollHeight; } });
}
function leaderWindow(id) {
  const p = G.pols[id]; if (!p) return null;
  const mine = p.party === G.player, c = Pols.competence(p), tab = PartyUI.ltab || "profile";
  const head = `<div class="row mb">${Art.avatar(p, 84, { sq: true })}<div class="grow"><div class="row wrap">${C.pill(p.party)}${p.top ? `<span class="badge saff">Top leader · tier ${p.tier}</span>` : ""}${p.owner ? `<span class="badge">Party supremo</span>` : ""}${p.fict ? `<span class="badge" data-tip="Fictional character used where real data was thin">fictional</span>` : ""}</div>
    <div class="small mt">${esc(jname(p.jati))} · ${esc(p.home)} (${esc(rname(p.region))}) · ${Pols.age(p)} years · ${p.f ? "she/her" : "he/him"}</div><div class="tiny dim">${esc(p.bio || p.role || "")}</div><div class="tiny muted">${esc(Pols.posList(p).join(" · ") || "No post")}</div></div>
    <div class="col" style="align-items:flex-end">${mine ? "" : `<button class="btn sm pri" data-a="poach" data-id="${p.id}" ${p.owner ? "disabled" : ""}>🧲 Open talks</button>`}${mine && !p.top ? `<button class="btn sm" data-a="elevate" data-id="${p.id}">⬆ Elevate</button>` : ""}</div></div>`;
  const tabs = C.tabs([["talk", "💬 Talk"], ["profile", "Profile"], ["comp", "Competence"], ["rec", "Record"]].filter(t => mine || t[0] !== "talk"), mine ? tab : (tab === "talk" ? "profile" : tab), "ltab");
  let body = "";
  const t = mine ? tab : (tab === "talk" ? "profile" : tab);
  if (t === "talk") body = leaderChat(p);
  if (t === "profile") body = `<div class="grid g2"><div>${C.meter("Clout", p.clout, 100, "var(--saffron)")}${C.meter("Oratory", p.orat, 100, "var(--blue)")}${C.meter("Organisation", p.org, 100, "var(--violet)")}${C.meter("Ambition", p.amb, 100, "var(--gold)")}${C.meter("Ideologue", p.ideo, 100, "var(--pink)", "How ideological: high = hard to lure to a distant party")}${mine ? C.meter("Loyalty", p.loyal) + C.meter("Mood", p.happy) : ""}</div>
    <div class="kv">${p.top && mine ? `<span class="k">Stipend</span><span>${crore(p.salary, 2)}/wk (fair ${crore(Pols.fairSalary(p), 2)})</span>` : ""}<span class="k">Influence</span><span>${Pols.influence(p)}</span><span class="k">Wins on record</span><span>${Pols.wins(p)}</span><span class="k">Experience</span><span>${Math.round(Pols.expTotal(p))} months in office/war room</span>${p.prev.length ? `<span class="k">Previous parties</span><span>${p.prev.map(x => esc(Game.pname(x))).join(" → ")}</span>` : ""}${p.contest != null ? `<span class="k">Contesting</span><span>${esc(SEATS[p.contest][1])}</span>` : ""}${p.promise && Object.keys(p.promise).length ? `<span class="k">Promised</span><span>${Object.keys(p.promise).map(k => esc((POACH_POSTS.find(x => x.id === k) || { name: k }).name)).join(", ")}</span>` : ""}${!mine ? `<span class="k">Would join you?</span><span>${poachHint(p)}</span>` : ""}</div></div>`;
  if (t === "comp") body = `<div class="grid g3"><div><h4 class="mb">Regions</h4>${REGIONS.map(r => C.meter(r.short, c.regions[r.id])).join("")}</div><div><h4 class="mb">Communities (top 8)</h4>${sortBy(JATIS, j => -c.jatis[j.id]).slice(0, 8).map(j => C.meter(j.name.split(" ")[0], c.jatis[j.id])).join("")}</div><div><h4 class="mb">Groups</h4>${GROUPS.map(g => C.meter(g.icon + " " + g.name.split(" ")[0], c.groups[g.id])).join("")}</div></div><div class="tiny dim mt">Competence grows with clout, home turf, community, and months served in war rooms, cabinet and the coalition council. Use it to pick regional in-charges and sammelan leaders.</div>`;
  if (t === "rec") body = p.rec.length ? `<table class="tbl"><tr><th>Year</th><th>Seat</th><th>Party</th><th>Result</th><th class="r">Votes</th></tr>${sortBy(p.rec, r => -r.y).map(r => `<tr><td>${r.y}${r.by ? " (bye)" : ""}</td><td>${esc(SEATS[r.ac][1])}</td><td>${esc(Game.pname(r.p))}</td><td><span class="badge ${r.r === "W" ? "good" : "bad"}">${r.r === "W" ? "Won" : "Lost"}</span></td><td class="r">${r.v ? inr(r.v) : ""}</td></tr>`).join("")}</table>` : `<div class="empty">No electoral record in UP Assembly elections.</div>`;
  return head + tabs + body;
}
ACT.ltab = d => { PartyUI.ltab = d.v; UI.rerenderModals(); };
function poachHint(p) {
  if (p.owner) return `<span class="bad">Never — it's their party</span>`;
  const R = Poach.resistance(p, G.player);
  return R >= 9999 ? `<span class="bad">Ideologically impossible</span>` : R > 140 ? `<span class="bad">Very unlikely</span>` : R > 90 ? `<span class="warn">Hard — needs a big offer</span>` : R > 55 ? `<span class="info">Possible</span>` : `<span class="good">Ripe for picking</span>`;
}
function leaderChat(p) {
  const log = PartyUI.chats[p.id] = PartyUI.chats[p.id] || [{ who: "them", text: fill(RNG.pick(LINES[p.happy > 65 ? "greet_happy" : p.happy > 40 ? "greet_neutral" : "greet_upset"]), { name: G.chiefName, party: Game.pname(p.party) }) }];
  const regions = REGION_IDS.filter(r => !(G.election && G.election.polled[r]));
  return `<div class="chat">${log.map(m => `<div class="msg ${m.who}">${esc(m.text)}${m.ai ? `<span class="ai">✨ AI</span>` : ""}</div>`).join("")}</div>
    <div class="row wrap mt">
      <button class="btn sm" data-a="talk" data-id="${p.id}" data-k="praise">👏 Praise</button>
      <button class="btn sm" data-a="talk" data-id="${p.id}" data-k="report">📋 Ask for a report</button>
      <button class="btn sm" data-a="talk" data-id="${p.id}" data-k="salary">💰 Discuss stipend</button>
      ${G.mode === "campaign" && regions.length ? `<select id="tourR">${regions.map(r => `<option value="${r}" ${r === p.region ? "selected" : ""}>${esc(rname(r))}</option>`).join("")}</select><button class="btn sm" data-a="talk" data-id="${p.id}" data-k="tour" ${p.tourDay === G.day ? "disabled" : ""}>🚁 Send on tour</button>` : ""}
      <button class="btn sm" data-a="talk" data-id="${p.id}" data-k="scold">😤 Warn</button>
    </div>
    <div class="row mt"><input type="text" id="chatIn" class="grow" placeholder="Say something to ${esc(p.name.split(" ")[0])}…" maxlength="200" onkeydown="if(event.key==='Enter'){ACT.talk({id:'${p.id}',k:'free'})}"><button class="btn pri" data-a="talk" data-id="${p.id}" data-k="free">Send</button></div>
    <div class="tiny dim mt">${Settings.narrator !== "off" ? "Free-text replies use a free AI voice when available; actions always use the game's rules." : "AI voices are off (Settings)."}</div>`;
}
ACT.talk = async d => {
  const p = G.pols[d.id], log = PartyUI.chats[p.id], me = G.player;
  const say = (who, text, ai) => { log.push({ who, text, ai }); if (log.length > 40) log.shift(); UI.rerenderModals(); };
  const L = k => fill(RNG.pick(LINES[k] || ["…"]), { name: G.chiefName, party: Game.pname(me), other: Game.pname(AI.mainRival(me) || "SP"), amount: crore(Pols.fairSalary(p), 2), post: "a bigger role", seat: p.nat != null ? SEATS[p.nat][1] : "my seat" });
  p.talkDay = p.talkDay || {};
  if (d.k === "praise") { say("us", "You are doing great work. The party is proud of you."); const fresh = p.talkDay.praise !== G.day; p.talkDay.praise = G.day; if (fresh) p.happy = clamp(p.happy + 5, 0, 100); say("them", L("praise_reply")); }
  else if (d.k === "scold") { say("us", "I expect more discipline. No more statements to the press without clearance."); p.happy = clamp(p.happy - 7, 0, 100); p.loyal = clamp(p.loyal + 1.5, 0, 99); say("them", L("scold_reply")); }
  else if (d.k === "salary") {
    const f = Pols.fairSalary(p); say("us", "Let's talk about your stipend.");
    if (p.salary >= f * .98) say("them", L("thanks_raise") + " (Currently " + crore(p.salary, 2) + "/wk — they're content.)");
    else { say("them", L("ask_raise") + " (They expect " + crore(f, 2) + "/wk; you pay " + crore(p.salary, 2) + ".)"); log.push({ who: "info", text: "Use + / Fair on the Leaders screen, or click again to match now." }); p.salary = f; p.happy = clamp(p.happy + 6, 0, 100); say("them", L("thanks_raise")); }
  }
  else if (d.k === "report") {
    say("us", "Give me your honest assessment of the ground.");
    const pr = Campaign.project(), c = Pols.competence(p);
    const best = maxBy(REGION_IDS, r => c.regions[r]);
    const mood = Parties.mood(me, "region", best), jm = Parties.mood(me, "jati", p.jati);
    say("them", L(mood + jm >= 0 ? "campaign_report_good" : "campaign_report_bad") + ` In ${rname(best)} our mood is ${pp(mood)}; among ${jname(p.jati)} voters it is ${pp(jm)}. We project ${pr.seats[me]} seats.`);
  }
  else if (d.k === "tour") {
    const r = ($("#tourR") || {}).value || p.region;
    const res = Campaign.act(me, "tour", { leader: p.id, region: r });
    say("us", "Tour " + rname(r) + " this week.");
    say(res.ok ? "them" : "info", res.ok ? L("task_accept") : res.msg);
    if (res.ok) { UI.render(); }
  }
  else if (d.k === "free") {
    const inp = $("#chatIn"); const msg = (inp && inp.value || "").trim(); if (!msg) return;
    inp.value = "";
    say("us", msg);
    const positive = /(thank|great|well done|proud|trust|shabash|badhai|good)/i.test(msg), negative = /(useless|fail|traitor|shut up|fire|expel|bad job)/i.test(msg);
    if (positive && p.talkDay.free !== G.day) { p.happy = clamp(p.happy + 2, 0, 100); p.talkDay.free = G.day; }
    if (negative) p.happy = clamp(p.happy - 5, 0, 100);
    const mood = p.happy > 65 ? "happy and loyal" : p.happy > 40 ? "neutral, a bit guarded" : "unhappy, feels sidelined";
    const fallback = L(p.happy > 65 ? "greet_happy" : p.happy > 40 ? "greet_neutral" : "warn_unhappy");
    log.push({ who: "them", text: "…" }); UI.rerenderModals();
    const ai = await Narrator.leaderReply(p, msg, mood);
    log.pop(); say("them", ai || fallback, !!ai);
  }
  UI.refresh();
};

/* ======================= TALENT / POACHING ======================= */
SCREENS.talent = {
  render() {
    const k = PartyUI.talentKind, key = PartyUI.talentKey;
    const keys = k === "jati" ? JATIS.map(j => [j.id, j.name]) : k === "region" ? REGIONS.map(r => [r.id, r.name]) : GROUPS.map(g => [g.id, g.icon + " " + g.name]);
    const list = Pols.rankBy(k, keys.some(x => x[0] === key) ? key : keys[0][0], 10);
    const asp = G.inbox.filter(i => i.type === "aspirant");
    return `${C.sec("Talent & Power Index", "The top leaders of every community, region and group, and who you can lure across")}
      ${asp.length ? `<div class="card hl mb"><div class="card-h"><span class="ico">🚪</span><h3>Knocking on your door</h3></div><div class="grid gauto">${asp.map(i => Shell.inboxLine(i)).join("")}</div></div>` : ""}
      ${C.tabs([["jati", "By community"], ["region", "By region"], ["group", "By group"]], k, "talKind")}
      <div class="row wrap mb">${keys.map(([id, n]) => `<span class="chip ${id === key ? "on" : ""}" data-a="talKey" data-v="${id}">${esc(n)}</span>`).join("")}</div>
      <div class="card pad0 scroll"><table class="tbl"><tr><th>#</th><th>Leader</th><th>Party</th><th>Position</th><th>Community · home</th><th class="r">Influence</th><th class="r">Competence</th><th></th></tr>
      ${list.map((p, n) => { const c = Pols.competence(p); const cv = k === "jati" ? c.jatis[key] : k === "region" ? c.regions[key] : c.groups[key]; return `<tr><td class="dim">${n + 1}</td><td><div class="row" style="cursor:pointer" data-a="pol" data-id="${p.id}">${Art.avatar(p, 34)}<b>${esc(p.name)}</b></div></td><td>${C.pill(p.party)}</td><td class="small">${esc(Pols.posList(p).slice(0, 2).join(" · ") || p.role || "—")}</td><td class="small">${esc(jname(p.jati))} · ${esc(p.home)}</td><td class="r num">${Pols.influence(p)}</td><td class="r num">${cv}</td><td>${p.party === G.player ? `<span class="badge good">Yours</span>` : `<button class="btn xs pri" data-a="poach" data-id="${p.id}" ${p.owner ? "disabled" : ""}>Open talks</button>`}</td></tr>`; }).join("")}</table></div>
      <div class="tiny dim mt">Influence = clout × offices held × electoral record. Poaching a big name moves part of their community with them; the party they leave will promote a replacement from the same community.</div>`;
  },
  after(el) { Art.loadPhotos(el); }
};
ACT.talKind = d => { PartyUI.talentKind = d.v; PartyUI.talentKey = d.v === "jati" ? "yadav" : d.v === "region" ? "west" : "farmers"; UI.render(); };
ACT.talKey = d => { PartyUI.talentKey = d.v; UI.render(); };

/* ---------- the negotiation table ---------- */
ACT.poach = d => openPoach(d.id);
function openPoach(id) {
  const p = G.pols[id];
  if (p.party === G.player) return;
  const neg = Poach.open(id, G.player);
  PartyUI.neg = neg;
  const dm = neg.demand || { money: 0, posts: [], seat: null };
  PartyUI.offer = { money: Math.min(dm.money || 0, Math.floor(Game.me().fund)), posts: (dm.posts || []).slice(), seat: dm.seat != null && Campaign.contests(G.player, dm.seat) ? dm.seat : null, salary: dm.salary || Pols.fairSalary(p) };
  UI.modal(() => poachWindow(), { title: "Negotiation: " + esc(p.name), icon: "🧲", size: "wide", after: h => { Art.loadPhotos(h); const c = $(".chat", h); if (c) c.scrollTop = c.scrollHeight; } });
}
function poachWindow() {
  const neg = PartyUI.neg, p = G.pols[neg.pol], o = PartyUI.offer;
  if (!p) return null;
  const v = Poach.value(p, G.player, o), R = neg.R;
  const odds = R >= 9999 ? 0 : clamp((v - R * .85) / (R * .3), 0, 1);
  const done = neg.status !== "open";
  const seats = G.mode === "campaign" && G.week <= DEADLINES.tickets ? Electorate.acs.filter(ac => Campaign.contests(G.player, ac.i)) : [];
  const fund = Game.me().fund;
  return `<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
    <div><div class="row mb">${Art.avatar(p, 60)}<div><b>${esc(p.name)}</b> ${C.pill(p.party)}<div class="tiny dim">${esc(jname(p.jati))} · ${esc(p.home)} · clout ${p.clout} · ${esc(Pols.posList(p).slice(0, 2).join(", ") || "no post")}</div><div class="tiny">${poachHint(p)}</div></div></div>
      <div class="chat" style="max-height:300px">${neg.log.map(m => `<div class="msg ${m.who}">${esc(m.text)}</div>`).join("")}</div>
      ${neg.status === "accepted" ? `<div class="notice good mt">🎉 Deal done. ${esc(p.name)} joins ${esc(Game.pname(G.player))}.</div>` : neg.status === "walked" ? `<div class="notice bad mt">Talks collapsed. ${esc(p.name)} walked away.</div>` : neg.status === "refused" ? `<div class="notice bad mt">They will not even meet you.</div>` : `<div class="tiny dim mt">Patience left: ${"●".repeat(Math.max(0, neg.patience))}${"○".repeat(Math.max(0, 4 - neg.patience))}</div>`}
    </div>
    <div class="${done ? "hide" : ""}"><h4 class="mb">Your offer</h4>
      <div class="small">Campaign money: <b>${crore(o.money, 0)}</b> <span class="dim">(you have ${crore(fund, 0)})</span></div>
      <input type="range" min="0" max="${Math.max(1, Math.floor(Math.min(fund, 200)))}" value="${o.money}" data-in="poMoney">
      <div class="small mt">Posts</div><div class="col" style="gap:4px">${POACH_POSTS.map(x => `<label class="check small"><input type="checkbox" data-ch="poPost" data-v="${x.id}" ${o.posts.includes(x.id) ? "checked" : ""}> ${esc(x.name)} <span class="dim">(${x.v})</span></label>`).join("")}</div>
      ${seats.length ? `<div class="small mt">Ticket</div><select data-ch="poSeat" style="width:100%"><option value="">— no ticket promised —</option>${seats.map(ac => `<option value="${ac.i}" ${o.seat === ac.i ? "selected" : ""}>${ac.no}. ${esc(ac.name)} (${esc(ac.district)})${ac.i === p.nat ? " ★ their seat" : ""}</option>`).join("")}</select>` : `<div class="tiny dim mt">Tickets can only be promised during the campaign.</div>`}
      <div class="small mt">Weekly stipend: <b>${crore(o.salary, 2)}</b></div><input type="range" min="0" max="${Math.max(.5, Pols.fairSalary(p) * 2.5).toFixed(2)}" step="0.01" value="${o.salary}" data-in="poSalary">
      <div class="mt"><div class="small">Chance they accept</div>${C.bar(odds * 100, 100, odds > .66 ? "var(--good)" : odds > .33 ? "var(--warn)" : "var(--bad)", "lg")}<div class="tiny dim">Estimate only: loyalty, ideology, mood and your prospects all matter.</div></div>
      <button class="btn pri block mt" data-a="poSend">Make the offer</button></div>
  </div>`;
}
ACT.poMoney = (d, el) => { PartyUI.offer.money = +el.value; UI.rerenderModals(); };
ACT.poSalary = (d, el) => { PartyUI.offer.salary = round2(+el.value); UI.rerenderModals(); };
ACT.poPost = (d, el) => { const o = PartyUI.offer; o.posts = el.checked ? [...new Set(o.posts.concat(d.v))] : o.posts.filter(x => x !== d.v); UI.rerenderModals(); };
ACT.poSeat = (d, el) => { PartyUI.offer.seat = el.value === "" ? null : +el.value; UI.rerenderModals(); };
ACT.poSend = () => {
  const r = Poach.respond(PartyUI.neg, clone(PartyUI.offer));
  if (r.result === "error") { UI.toast(esc(r.text), "bad"); return; }
  if (r.result === "accept") { Sound.play("win"); confetti([Game.color(G.player), "#fff"]); }
  if (r.result === "counter" && r.counter) PartyUI.offer.money = Math.min(r.counter.money, Math.floor(Game.me().fund));
  UI.render();
};

/* ======================= TREASURY ======================= */
SCREENS.treasury = {
  render() {
    const me = G.player, P = Game.me(), inc = Parties.income(me), sal = Parties.salaries(me), up = Parties.upkeep(me);
    const net = sum(Object.values(inc)) - sal - up;
    const L = P.ledger.slice(-30);
    let bal = P.fund; const series = []; for (let k = L.length - 1; k >= 0; k--) { series.unshift(bal); bal -= L[k].a; }
    return `${C.sec("Party Treasury", "Your party's own money: separate from the state exchequer")}
      <div class="grid g4 mb">${C.stat("Balance", crore(P.fund, 1))}${C.stat("Income / week", crore(sum(Object.values(inc)), 2))}${C.stat("Payroll / week", crore(sal, 2), Pols.top(me).length + " leaders")}${C.stat("Net / week", `<span class="${net >= 0 ? "good" : "bad"}">${crore(net, 2)}</span>`, "before campaigning")}</div>
      <div class="grid g2">
        <div class="card"><h3 class="mb">Where money comes from</h3>${Object.entries(inc).map(([k, v]) => `<div class="meter"><span>${{ donations: "Donations", power: "Being in power", treasurer: "Treasurer's network", crowdfunding: "Crowdfunding" }[k] || k}</span>${C.bar(v, Math.max(...Object.values(inc)), "var(--good)")}<span class="v">${v.toFixed(1)}</span></div>`).join("")}
          <hr class="sep"><h4 class="mb">Raise money</h4><div class="row wrap"><button class="btn sm" data-a="raise" data-k="dinner">🍽️ Fundraising dinner (4 ⚡)</button><button class="btn sm" data-a="raise" data-k="members">🪪 Membership drive (6 ⚡)</button>${Game.isRuling(me) ? `<button class="btn sm" data-a="raise" data-k="corporate" data-tip="Big money, real risk of scandal">🏢 Corporate donors (5 ⚡)</button>` : ""}</div></div>
        <div class="card"><h3 class="mb">Balance trend</h3>${C.sparkline(series.length ? series : [P.fund], 520, 90)}<div class="scroll-y" style="max-height:220px">${L.slice().reverse().slice(0, 18).map(e => `<div class="row small" style="padding:3px 0;border-bottom:1px solid var(--line)"><span class="dim" style="width:80px">${Game.dateLabel(e.d).slice(0, -5)}</span><span class="grow">${esc({ income: "Income", salaries: "Leader stipends", upkeep: "Organisation upkeep", spend: "Campaign & deals", poaching: "Poaching" }[e.k] || e.k)}</span><b class="${e.a >= 0 ? "good" : "bad"}">${pp(e.a, 1)}</b></div>`).join("")}</div></div>
      </div>
      <div class="card mt"><div class="card-h"><span class="ico">👥</span><h3>Payroll</h3><button class="btn sm" data-a="payAllFair">Pay everyone fairly</button></div><table class="tbl"><tr><th>Leader</th><th>Post</th><th class="r">Stipend</th><th class="r">Fair</th><th class="r">Mood</th><th></th></tr>${Pols.top(me).map(p => `<tr><td><div class="row">${Art.avatar(p, 26)}${esc(p.name)}</div></td><td class="small dim">${esc(Pols.posList(p).slice(0, 1).join("") || "—")}</td><td class="r">${crore(p.salary, 2)}</td><td class="r dim">${crore(Pols.fairSalary(p), 2)}</td><td class="r"><span class="mood" style="display:inline-block;background:${C.moodColor(p.happy)}"></span> ${Math.round(p.happy)}</td><td>${p.owner ? "" : `<button class="btn xs" data-a="pay" data-id="${p.id}" data-v="-1">−</button> <button class="btn xs" data-a="pay" data-id="${p.id}" data-v="1">+</button>`}</td></tr>`).join("")}</table></div>`;
  },
  after(el) { Art.loadPhotos(el); }
};
ACT.payAllFair = () => { Pols.top(G.player).forEach(p => p.salary = Pols.fairSalary(p)); UI.render(); };
ACT.raise = d => {
  const me = G.player, sc = Pols.partyScale(me);
  const cost = { dinner: 4, members: 6, corporate: 5 }[d.k];
  if (!Parties.spend(me, { capital: cost })) { UI.toast("Not enough political capital.", "bad"); return; }
  let amt = 0;
  if (d.k === "dinner") { amt = round1(4 + 14 * sc); Parties.shift(me, { groups: { traders: .3 } }); }
  if (d.k === "members") { amt = round1(2 + 8 * sc); REGION_IDS.forEach(r => Game.me().ground[r] += 2); }
  if (d.k === "corporate") { amt = round1(10 + 30 * sc); if (RNG.chance(.2)) { Parties.shift(me, { all: -2.5, groups: { middle: -2 } }); Game.news("scandal", { party: Game.pname(me), leader: "party treasurer" }, { party: me, tone: "bad" }); UI.toast("📰 A donor scandal breaks!", "bad"); } }
  Game.me().fund += amt; Parties.book(me, "income", amt);
  UI.toast("Raised " + crore(amt, 1) + ".", "good"); Sound.play("coin"); UI.render();
};

/* ============================================================================
   COUNTING DAY, RESULTS, GOVERNMENT FORMATION and the GOVERNMENT screen.
   ============================================================================ */
SCREENS.count = {
  render() {
    return `<div style="text-align:center"><span class="badge saff pulse">🔴 LIVE · Counting Day · ${Game.dateLabel()}</span><h1 class="mt">The verdict of Uttar Pradesh</h1><p class="muted" id="cntMsg">EVM strongrooms are opening across 75 districts…</p></div>
      <div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)"><div class="card" id="cntHemi">${C.hemicycle([], 403, { center: 0, sub: "seats declared" })}</div><div class="card" id="cntRows"></div></div>
      <div class="card mt" id="cntFeed" style="min-height:120px"></div>
      <div class="row center mt2"><button class="btn" data-a="cntSkip" id="cntSkip">Skip ▸▸</button><button class="btn pri lg hide" data-a="go" data-s="results" id="cntDone">See full results ▸</button></div>`;
  },
  after() {
    const sealed = G.election.sealed, order = [];
    PHASES.forEach(ph => Electorate.acs.filter(ac => ph.regions.includes(ac.region)).forEach(ac => order.push(ac.i)));
    const shuffled = RNG.shuffle(order);
    const tally = {}, frontOf = p => (Fronts.of(p) || { id: p }).id;
    let k = 0;
    const stars = new Set(Pols.all().filter(p => p.top && p.tier <= 2).map(p => p.id));
    const feed = [];
    const paint = () => {
      const ordered = []; const seen = new Set();
      Object.values(G.fronts).forEach(f => f.members.forEach(m => { seen.add(m); if (tally[m]) ordered.push({ party: m, n: tally[m] }); }));
      Object.keys(tally).forEach(p => { if (!seen.has(p)) ordered.push({ party: p, n: tally[p] }); });
      const h = $("#cntHemi"); if (h) h.innerHTML = C.hemicycle(ordered, 403, { center: k, sub: "of 403 declared" });
      const r = $("#cntRows"); if (r) r.innerHTML = `<h4 class="mb">Leads + wins</h4>` + C.partyRows(tally, { max: 260 }) + `<div class="tiny dim mt">Majority: 202</div>`;
      const fd = $("#cntFeed"); if (fd) fd.innerHTML = feed.slice(0, 6).map(t => `<div class="small" style="padding:4px 0;border-bottom:1px solid var(--line)">${t}</div>`).join("");
    };
    const step = n => {
      for (let x = 0; x < n && k < shuffled.length; x++, k++) {
        const i = shuffled[k], s = sealed[i]; if (!s) continue;
        const w = s.cands[s.win]; tally[w.party] = (tally[w.party] || 0) + 1;
        s.cands.forEach((c, ci) => { if (c.pol && stars.has(c.pol)) { const p = G.pols[c.pol]; feed.unshift((ci === s.win ? "✅ " : "❌ ") + `<b>${esc(p.name)}</b> (${esc(Game.pname(c.party))}) ${ci === s.win ? "wins" : "loses"} ${esc(SEATS[i][1])}`); } });
      }
      paint();
      const m = $("#cntMsg"); if (m) m.textContent = k < 403 ? `Counting… ${k} of 403 seats declared` : "All 403 seats declared.";
    };
    this.timer && clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (UI.cur !== "count") { clearInterval(this.timer); return; }
      step(9);
      if (k >= shuffled.length) { clearInterval(this.timer); this.finish(); }
    }, Settings.reducedMotion ? 10 : 140);
    this._skip = () => { clearInterval(this.timer); step(500); this.finish(); };
  },
  finish() {
    $("#cntSkip") && $("#cntSkip").classList.add("hide"); $("#cntDone") && $("#cntDone").classList.remove("hide");
    const R = G.election.result, me = G.player, f = Fronts.of(me);
    const mine = f ? R.fronts[f.id].seats : R.tally[me];
    Sound.play(mine >= 202 ? "win" : "gavel");
    if (mine >= 202 || (R.tally[me] > 0 && R.tally[me] === Math.max(...Object.values(R.tally)))) confetti();
  }
};
ACT.cntSkip = () => SCREENS.count._skip && SCREENS.count._skip();

SCREENS.results = {
  render() {
    const R = G.election.result; if (!R) return `<div class="empty">No election result yet.</div>`;
    const me = G.player, f = Fronts.of(me);
    const winner = maxBy(Object.keys(R.tally), p => R.tally[p]);
    const fronts = Object.values(R.fronts).sort((a, b) => b.seats - a.seats);
    const agg = R.agg; const tot = sum(agg.total);
    const table = (dim, items, n) => `<table class="tbl"><tr><th></th>${["BJP", "SP", "BSP", "INC"].concat(REAL_PARTIES.filter(p => !["BJP", "SP", "BSP", "INC"].includes(p) && R.share[p] > .008)).map(p => `<th class="r">${esc(Game.pname(p))}</th>`).join("")}<th class="r">Votes</th></tr>${items.map(([name, k]) => { let t = 0; for (let p = 0; p < NP; p++) t += agg[dim][k * NP + p]; return `<tr><td class="small">${esc(name)}</td>${["BJP", "SP", "BSP", "INC"].concat(REAL_PARTIES.filter(p => !["BJP", "SP", "BSP", "INC"].includes(p) && R.share[p] > .008)).map(p => `<td class="r small">${(agg[dim][k * NP + PIDX[p]] / (t || 1) * 100).toFixed(1)}</td>`).join("")}<td class="r small dim">${(t / 1e6).toFixed(2)}M</td></tr>`; }).join("")}<tr><td class="small"><b>Total</b></td>${["BJP", "SP", "BSP", "INC"].concat(REAL_PARTIES.filter(p => !["BJP", "SP", "BSP", "INC"].includes(p) && R.share[p] > .008)).map(p => `<td class="r small"><b>${(R.share[p] * 100).toFixed(1)}</b></td>`).join("")}<td class="r small"><b>${(tot / 1e6).toFixed(2)}M</b></td></tr></table>`;
    const stars = Pols.all().filter(p => p.top && p.rec.some(r => r.y === R.year && !r.by)).map(p => ({ p, r: p.rec.find(r => r.y === R.year && !r.by) })).sort((a, b) => b.p.clout - a.p.clout).slice(0, 16);
    return `${C.sec("Results " + R.year, "Uttar Pradesh Vidhan Sabha · 403 seats · majority 202")}
      <div class="grid g2"><div class="card">${C.hemicycle(sortBy(Object.keys(R.tally).filter(p => R.tally[p] > 0), p => fronts.findIndex(x => x.members.includes(p)) * 100 - R.tally[p]).map(p => ({ party: p, n: R.tally[p] })), 403, { center: R.tally[me], sub: esc(Game.pname(me)) + " seats" })}
        <div class="grid g2 mt">${fronts.map(x => `<div class="stat"><div class="k">${esc(x.name)}</div><div class="v ${x.seats >= 202 ? "good" : ""}">${x.seats}</div><div class="s">${x.members.map(m => esc(Game.pname(m)) + " " + R.tally[m]).join(" · ")}</div></div>`).join("")}</div></div>
        <div class="card"><h3 class="mb">Seats & votes</h3>${Object.keys(R.tally).filter(p => R.tally[p] > 0 || R.share[p] > .005).sort((a, b) => R.tally[b] - R.tally[a]).map(p => `<div class="count-row">${C.pill(p)}${C.bar(R.tally[p], 260, Game.color(p), "lg")}<span class="num" style="text-align:right;font-size:18px">${R.tally[p]} <span class="dim" style="font-size:12px">${(R.share[p] * 100).toFixed(1)}%</span></span></div>`).join("")}
          <div class="row center mt2">${G.mode === "results" ? `<button class="btn pri lg" data-a="toFormation">Proceed to government formation ▸</button>` : `<span class="badge">Government formed</span>`}</div></div></div>
      <div class="card mt"><h3 class="mb">Star contests</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${stars.map(({ p, r }) => `<div class="row small" data-a="pol" data-id="${p.id}" style="cursor:pointer">${Art.avatar(p, 34)}<div class="grow"><b>${esc(p.name)}</b><div class="tiny dim">${esc(SEATS[r.ac][1])}</div></div><span class="badge ${r.r === "W" ? "good" : "bad"}">${r.r === "W" ? "Won" : "Lost"}</span></div>`).join("")}</div></div>
      <div class="card mt"><div class="card-h"><span class="ico">🧮</span><h3>Who voted for whom</h3><span class="tiny dim">Vote % within each slice. Every view adds up to the same state total.</span></div>
        ${C.tabs([["jati", "By community"], ["group", "By group"], ["region", "By region"]], SCREENS.results.tab || "jati", "resTab")}
        <div class="scroll">${(SCREENS.results.tab || "jati") === "jati" ? table("byJati", JATIS.map((j, k) => [j.name, k]), NJ) : (SCREENS.results.tab === "group" ? table("byGroup", GROUPS.map((g, k) => [g.name, k]), NG) : table("byRegion", REGIONS.map((r, k) => [r.name, k]), NR))}</div></div>`;
  },
  after(el) { Art.loadPhotos(el); }
};
ACT.resTab = d => { SCREENS.results.tab = d.v; UI.render(); };
ACT.toFormation = () => {
  const r = Turn.toFormation();
  if (r.formed) { Turn.afterFormation(); celebrateGov(); UI.go("govt"); }
  else UI.go("govt");
};
function celebrateGov() {
  const g = G.gov; if (!g || !g.formed) return;
  if (Game.playerRuling()) { confetti(); Sound.play("win"); UI.toast("🎉 " + esc(Game.pname(G.player)) + " is in government!", "good", 6000); }
  else UI.toast("The " + esc(Game.pname(g.lead)) + "-led government is sworn in. You sit in opposition.", "info", 6000);
}

/* ======================= GOVERNMENT ======================= */
SCREENS.govt = {
  render() {
    if (G.mode === "formation") return this.formation();
    const g = G.gov;
    if (!g || !g.formed) return `${C.sec("Government", "")}<div class="card notice bad">${g && g.presidentRule ? "President's Rule: the Governor runs the state until fresh elections." : "No government in office."}</div>`;
    const lead = Game.playerLeadsGov(), mine = Game.playerRuling();
    const cm = G.pols[g.cm];
    return `${C.sec("Government of Uttar Pradesh", g.parties.map(p => esc(Game.pname(p))).join(" + ") + " · " + Gov.govSeats() + " MLAs of " + Election.effectiveStrength())}
      <div class="grid g4 mb">${C.stat("Approval", Math.round(g.approval), "", "")}${C.stat("Stability", Math.round(g.stability), g.parties.length > 1 ? "coalition mood" : "single party")}${C.stat("Majority", Gov.govSeats() + " / " + Gov.majority(), Gov.govSeats() >= Gov.majority() ? "secure" : "<span class='bad'>in danger</span>")}${C.stat("Unrest", Math.round(G.unrest || 0), "street mood")}</div>
      <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.4fr)">
        <div class="col">
          <div class="card"><div class="row">${Art.avatar(cm, 86, { sq: true })}<div class="grow"><div class="rn small saff">CHIEF MINISTER</div><h2>${esc(cm ? cm.name : "—")}</h2><div class="small muted">${cm ? esc(Game.pname(cm.party)) + " · " + esc(jname(cm.jati)) + " · " + esc(cm.home) : ""}</div></div></div>
            <div class="row wrap mt">${g.dycm.map(id => G.pols[id]).filter(Boolean).map(p => `<span class="chip" data-a="pol" data-id="${p.id}">${Art.avatar(p, 22, { tip: false })} ${esc(p.name)} <span class="dim">Dy CM</span></span>`).join("")}</div>
            <div class="kv mt"><span class="k">Speaker</span><span>${g.speaker ? esc(G.pols[g.speaker].name) + " (" + esc(Game.pname(G.pols[g.speaker].party)) + ")" : "—"}</span><span class="k">Leader of Opposition</span><span>${g.lop && G.pols[g.lop] ? esc(G.pols[g.lop].name) + " (" + esc(Game.pname(G.pols[g.lop].party)) + ")" : "None (no party has 10%)"}</span><span class="k">Centre</span><span>${esc(Game.pname(G.centre || "BJP"))}-led Union Government · relations ${G.fin ? Math.round(G.fin.centre) : "—"}/100</span></div></div>
          ${g.parties.length > 1 ? this.council(g, lead) : ""}
          <div class="card"><h4 class="mb">📕 Common Minimum Programme</h4>${g.cmp.map(id => { const p = PLANKS.find(x => x.id === id); const done = G.parties[g.lead].kept.includes(id); return p ? `<div class="row small" style="padding:3px 0"><span>${p.icon}</span><span class="grow">${esc(p.name)}</span><span class="badge ${done ? "good" : ""}">${done ? "delivered" : "pending"}</span></div>` : ""; }).join("") || `<div class="dim small">No programme agreed.</div>`}<div class="tiny dim mt">Deliver these through bills. Partners judge you on them.</div></div>
          ${this.actions(g, lead, mine)}
        </div>
        <div class="card pad0"><div style="padding:14px 16px 4px" class="row"><h3 class="grow">Council of Ministers</h3>${lead ? `<span class="tiny dim">Click a portfolio to reassign</span>` : ""}</div>
          <table class="tbl"><tr><th>Portfolio</th><th>Minister</th><th>Party</th><th class="r">Skill</th></tr>${PORTFOLIOS.map(port => { const m = Gov.minister(port.id); return `<tr class="${lead ? "click" : ""}" ${lead ? `data-a="portPick" data-p="${port.id}"` : ""}><td class="small">${port.icon} ${esc(port.name)}</td><td>${m ? `<div class="row">${Art.avatar(m, 24)}<span class="small">${esc(m.name)}</span></div>` : `<span class="warn small">vacant</span>`}</td><td>${m ? C.pill(m.party) : ""}</td><td class="r small">${m ? Math.round((m.org + m.clout) / 2) : ""}</td></tr>`; }).join("")}</table></div>
      </div>`;
  },
  after(el) { Art.loadPhotos(el); },
  council(g, lead) {
    return `<div class="card"><div class="row mb"><h4 class="grow">🤝 Coalition Council (${g.council.length}/${COUNCIL_SIZE})</h4>${lead ? `<button class="btn xs" data-a="councilEdit">Edit</button>` : ""}</div>
      <div class="row wrap">${g.council.map(id => G.pols[id]).filter(Boolean).map(p => `<span class="chip" data-a="pol" data-id="${p.id}">${Art.avatar(p, 22, { tip: false })} ${esc(p.name)} ${C.dot(Game.color(p.party))}</span>`).join("")}</div>
      <div class="mt">${g.parties.filter(p => p !== g.lead).map(p => `<div class="meter"><span>${esc(Game.pname(p))} mood</span>${C.bar(g.sat[p] || 0, 100, C.moodColor(g.sat[p] || 0))}<span class="v">${Math.round(g.sat[p] || 0)}</span></div>`).join("")}</div>
      <div class="tiny dim mt">An informal council of 10 with at least one member from every partner. Consulting it before a bill is optional, but partners who are ignored may vote the bill down.</div></div>`;
  },
  actions(g, lead, mine) {
    const me = G.player;
    if (lead) return `<div class="card"><h4 class="mb">Run the government</h4><div class="row wrap"><button class="btn sm" data-a="go" data-s="bills">📜 Draft a bill</button><button class="btn sm" data-a="go" data-s="budget">🏦 Budget</button><button class="btn sm" data-a="reshuffle">🔄 Auto-reshuffle cabinet</button></div></div>`;
    if (mine) return `<div class="card"><h4 class="mb">Junior partner</h4><div class="small muted mb">Your satisfaction: ${Math.round(g.sat[me] || 0)}/100. Ministers from your party: ${Object.values(g.ministers).filter(id => G.pols[id] && G.pols[id].party === me).length}.</div><div class="row wrap"><button class="btn sm" data-a="demandBerth">Demand another berth (8 ⚡)</button><button class="btn sm red" data-a="withdraw">Withdraw support</button></div></div>`;
    return `<div class="card"><h4 class="mb">In opposition</h4><div class="small muted mb">The government has ${Gov.govSeats()} MLAs; it needs ${Gov.majority()}. Its partners' mood is the weak point.</div><div class="row wrap"><button class="btn sm red" data-a="noConf" ${Election.sabhaStrength(me) >= 1 ? "" : "disabled"}>Move a no-confidence motion (15 ⚡)</button>${g.parties.filter(p => p !== g.lead).map(p => `<button class="btn sm" data-a="wooPartner" data-p="${p}">Woo ${esc(Game.pname(p))} (10 ⚡)</button>`).join("")}</div></div>`;
  },

  /* ---------- hung assembly ---------- */
  formation() {
    const F = G.formation, me = G.player, maj = Gov.majority();
    const fms = Gov.formateurs();
    const iAmFormateur = fms.some(f => f.lead === me) || (Game.me().seats >= 20 && !F.committed[me]) || F.committed[me] === me;
    const offersToMe = Object.entries((F.offers || {})[me] || {}).filter(([l]) => l !== me);
    const parties = REAL_PARTIES.filter(p => G.parties[p].seats > 0).sort((a, b) => G.parties[b].seats - G.parties[a].seats);
    const indN = Election.sabhaStrength("IND");
    return `${C.sec(F.midterm ? "The government has fallen" : "Hung Assembly", "Round " + Math.min(F.round, F.maxRounds) + " of " + F.maxRounds + " · " + maj + " needed · the Governor is watching")}
      ${F.log.length ? `<div class="notice info mb small">${F.log.slice(-4).map(esc).join(" · ")}</div>` : ""}
      <div class="grid g2"><div class="card"><h3 class="mb">Who backs whom</h3>${fms.map(f => `<div class="count-row">${C.pill(f.lead)}${C.bar(f.seats, 260, Game.color(f.lead), "lg")}<span class="num" style="text-align:right;font-size:18px">${f.seats}</span></div>`).join("")}<div class="tiny dim mt">Majority line: ${maj}. Independents: ${indN}.</div>
        ${offersToMe.length ? `<hr class="sep"><h4 class="mb">Offers to you</h4>${offersToMe.map(([l, o]) => `<div class="opt mb"><div class="row"><b class="grow">${esc(Game.pname(l))}-led government</b><button class="btn xs pri" data-a="backFormateur" data-p="${l}">Back them</button></div><div class="od">${o.dycm ? "Deputy CM · " : ""}${o.ministries} ministries · ${o.council} Council seat(s)${o.planks && o.planks.length ? " · adopts " + o.planks.length + " of your promises" : ""}</div></div>`).join("")}` : ""}
        ${F.committed[me] && F.committed[me] !== me ? `<div class="notice good mt">You are backing the ${esc(Game.pname(F.committed[me]))}-led bid.</div>` : ""}</div>
      <div class="card"><h3 class="mb">${iAmFormateur ? "Your offers" : "The parties"}</h3>
        <table class="tbl"><tr><th>Party</th><th class="r">MLAs</th><th>Backing</th>${iAmFormateur ? "<th>Your offer</th>" : ""}</tr>${parties.filter(p => p !== me).map(p => { const o = ((F.offers[p] || {})[me]) || null; return `<tr><td>${C.pill(p)}</td><td class="r">${G.parties[p].seats}</td><td class="small">${esc(Game.pname(F.committed[p] || p))}</td>${iAmFormateur ? `<td><button class="btn xs" data-a="formOffer" data-p="${p}">${o ? "Revise" : "Make offer"}</button>${o ? ` <span class="tiny dim">${o.dycm ? "DyCM·" : ""}${o.ministries}m</span>` : ""}</td>` : ""}</tr>`; }).join("")}</table>
        ${iAmFormateur && indN ? `<div class="mt small">Independents (${indN}): offer each <b>${crore(F.indBid || 0, 0)}</b> for support</div><input type="range" min="0" max="25" value="${F.indBid || 0}" data-in="indBid">` : ""}
      </div></div>
      <div class="row center mt2"><button class="btn pri lg" data-a="formRound">${F.round > F.maxRounds ? "Governor decides ▸" : "Next round of talks ▸"}</button></div>`;
  }
};
ACT.backFormateur = d => { Gov.playerCommit(d.p); UI.toast("You back the " + esc(Game.pname(d.p)) + "-led bid.", "info"); UI.render(); };
ACT.indBid = (d, el) => { G.formation.indBid = +el.value; };
ACT.formOffer = d => {
  const q = d.p; const cur = ((G.formation.offers[q] || {})[G.player]) || { dycm: false, ministries: 2, council: 1, planks: [], funds: 0 };
  CampUI.fo = Object.assign({ q }, clone(cur));
  UI.modal(() => {
    const o = CampUI.fo, u = Gov.partyUtility(q, G.player, o), best = Math.max(...Object.entries(G.formation.offers[q] || {}).filter(([l]) => l !== G.player).map(([l, x]) => Gov.partyUtility(q, l, x)), -50);
    return `<div class="row mb">${Art.emblem(q, 48)}<div><h3>${esc(PARTIES[q].name)}</h3><div class="tiny dim">${G.parties[q].seats} MLAs</div></div></div>
      <label class="check small"><input type="checkbox" data-ch="foFlag" ${o.dycm ? "checked" : ""}> Deputy CM post</label>
      <div class="small mt">Ministries: <b>${o.ministries}</b></div><input type="range" min="0" max="10" value="${o.ministries}" data-in="foNum" data-k="ministries">
      <div class="small">Coalition Council seats: <b>${o.council}</b></div><input type="range" min="0" max="4" value="${o.council}" data-in="foNum" data-k="council">
      <div class="small">Party funds: <b>${crore(o.funds, 0)}</b></div><input type="range" min="0" max="${Math.floor(Math.min(150, Game.me().fund))}" value="${o.funds}" data-in="foNum" data-k="funds">
      <div class="small mt">Adopt their promises into the CMP</div><div class="row wrap">${G.parties[q].manifesto.map(id => { const p = PLANKS.find(x => x.id === id); return p ? `<span class="chip ${o.planks.includes(id) ? "on" : ""}" data-a="foPlank" data-v="${id}">${p.icon} ${esc(p.name)}</span>` : ""; }).join("") || "<span class='dim small'>none</span>"}</div>
      <div class="notice ${u > best ? "good" : "warn"} mt">Your offer scores <b>${Math.round(u)}</b> with them; the best rival offer scores <b>${Math.round(best)}</b>.</div>`;
  }, { title: "Offer to " + esc(Game.pname(q)), size: "narrow", foot: `<button class="btn pri" data-a="foSend">Send offer</button>` });
};
ACT.foFlag = (d, el) => { CampUI.fo.dycm = el.checked; UI.rerenderModals(); };
ACT.foNum = (d, el) => { CampUI.fo[d.k] = +el.value; UI.rerenderModals(); };
ACT.foPlank = d => { const o = CampUI.fo; o.planks = o.planks.includes(d.v) ? o.planks.filter(x => x !== d.v) : o.planks.concat(d.v); UI.rerenderModals(); };
ACT.foSend = () => { const o = CampUI.fo; const q = o.q; const offer = { dycm: o.dycm, ministries: o.ministries, council: o.council, funds: o.funds, planks: o.planks }; Gov.playerOffer(q, offer); if (!G.formation.committed[G.player]) G.formation.committed[G.player] = G.player; UI.closeAll(); UI.render(); };
ACT.formRound = () => {
  /* pay promised funds to parties that end up backing us */
  const r = Gov.formationRound();
  if (r.done) {
    if (G.mode === "govern") {
      if (G.gov && G.gov.formed && G.gov.lead === G.player) Object.entries(G.gov.deals || {}).forEach(([p, o]) => { if (o && o.funds) { Parties.spend(G.player, { fund: Math.min(o.funds, Game.me().fund) }); G.parties[p].fund += o.funds; } });
      Turn.afterFormation(); celebrateGov(); UI.go("govt");
    } else if (G.mode === "campaign") { UI.toast("President's Rule. Fresh elections!", "bad", 6000); UI.go("hq"); }
  } else UI.render();
};
ACT.portPick = d => {
  const port = PORTFOLIOS.find(p => p.id === d.p);
  const pool = sortBy(G.gov.parties.flatMap(p => Pols.top(p).concat(Pols.mlas(p))).filter((x, i, a) => a.indexOf(x) === i && !x.pos.spk), x => -(x.org + x.clout));
  UI.modal(`<p class="small muted" style="margin-top:0">Partners expect their share of berths. Removing a minister upsets them.</p><table class="tbl"><tr><th>Leader</th><th>Party</th><th>Now</th><th class="r">Skill</th><th></th></tr>${pool.slice(0, 50).map(p => `<tr><td><div class="row">${Art.avatar(p, 26)}<span class="small">${esc(p.name)}</span></div></td><td>${C.pill(p.party)}</td><td class="tiny dim">${p.pos.portfolio ? esc((PORTFOLIOS.find(x => x.id === p.pos.portfolio) || {}).name) : p.pos.gov || ""}</td><td class="r">${Math.round((p.org + p.clout) / 2)}</td><td><button class="btn xs pri" data-a="portSet" data-p="${port.id}" data-id="${p.id}">Appoint</button></td></tr>`).join("")}</table>`, { title: port.icon + " " + port.name, size: "wide", after: h => Art.loadPhotos(h) });
};
ACT.portSet = d => { Gov.assignPortfolio(d.p, d.id); UI.closeAll(); UI.render(); };
ACT.reshuffle = () => { Gov.autoCabinet(); Gov.partnerShareCheck(); UI.toast("Cabinet reshuffled.", "info"); UI.render(); };
ACT.councilEdit = () => {
  const g = G.gov;
  CampUI.cc = g.council.slice();
  UI.modal(() => {
    const pool = g.parties.flatMap(p => Pols.top(p));
    return `<div class="small muted mb">Pick up to ${COUNCIL_SIZE}, with at least one from every partner. Selected: ${CampUI.cc.length}.</div>${g.parties.map(p => `<h4 class="mt mb">${C.pill(p)}</h4><div class="row wrap">${pool.filter(x => x.party === p).map(x => `<span class="chip ${CampUI.cc.includes(x.id) ? "on" : ""}" data-a="ccToggle" data-id="${x.id}">${esc(x.name)}</span>`).join("")}</div>`).join("")}`;
  }, { title: "Coalition Council", foot: `<button class="btn pri" data-a="ccSave">Save council</button>` });
};
ACT.ccToggle = d => { const c = CampUI.cc; if (c.includes(d.id)) CampUI.cc = c.filter(x => x !== d.id); else if (c.length < COUNCIL_SIZE) c.push(d.id); UI.rerenderModals(); };
ACT.ccSave = () => { if (!G.gov.parties.every(p => CampUI.cc.some(id => G.pols[id].party === p))) { UI.toast("Every partner needs at least one member.", "bad"); return; } Gov.setCouncil(CampUI.cc); UI.closeAll(); UI.render(); };
ACT.noConf = () => UI.confirm("Move a no-confidence motion? If it fails, you look weak.", () => { const r = Gov.noConfidence(G.player); if (!r.ok) { UI.toast(esc(r.msg), "bad"); return; } UI.toast(r.pass ? "The government survived (" + r.aye + "–" + r.no + ")." : "🔥 The government has fallen!", r.pass ? "warn" : "good", 6000); UI.go(G.mode === "formation" ? "govt" : "govt"); });
ACT.wooPartner = d => { if (!Parties.spend(G.player, { capital: 10 })) { UI.toast("Need 10 political capital.", "bad"); return; } const g = G.gov; g.sat[d.p] = clamp((g.sat[d.p] || 60) - RNG.range(4, 12), 0, 100); G.parties[d.p].ai.mem["wooed_" + G.player] = (G.parties[d.p].ai.mem["wooed_" + G.player] || 0) + 1; UI.toast(esc(Game.pname(d.p)) + " is listening. Its mood in government dips.", "info"); UI.render(); };
ACT.demandBerth = () => { if (!Parties.spend(G.player, { capital: 8 })) { UI.toast("Need 8 political capital.", "bad"); return; } const g = G.gov; if (RNG.chance(.5)) { const port = PORTFOLIOS.slice().reverse().find(p => { const m = Gov.minister(p.id); return m && m.party === g.lead; }); const best = maxBy(Pols.top(G.player).concat(Pols.mlas(G.player)).filter(x => !x.pos.gov), x => x.clout); if (port && best) { Gov.assignPortfolio(port.id, best.id); UI.toast("You get " + esc(port.name) + " for " + esc(best.name) + ".", "good"); } } else { g.sat[G.player] = clamp((g.sat[G.player] || 60) - 5, 0, 100); UI.toast("The CM refused.", "bad"); } UI.render(); };
ACT.withdraw = () => UI.confirm("Withdraw support from the government? It may fall, and you will be blamed or praised.", () => { Gov.partnerExit(G.player, "your decision"); UI.go(G.mode === "formation" ? "govt" : "govt"); }, { danger: true, yes: "Withdraw" });

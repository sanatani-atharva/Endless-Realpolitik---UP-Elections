/* ============================================================================
   MAP — 403 real constituencies. Colour by projection, current MLAs, past
   elections, your margin, a community's share, reserved seats or region.
   Click any seat for its full history and current contest.
   ============================================================================ */
const MapUI = { mode: "proj", jati: "yadav", z: 1, x: 0, y: 0, W: 1000, H: 760, sel: null };
const MAP_MODES = [["proj", "Projection"], ["mla", "Sitting MLAs"], ["margin", "Your margin"], ["y2022", "2022"], ["y2017", "2017"], ["y2012", "2012"], ["jati", "Community"], ["res", "Reserved"], ["region", "Regions"]];

SCREENS.map = {
  render() {
    const pr = Campaign.project();
    const paths = Geo.paths(MapUI.W, MapUI.H);
    const fills = this.fills(pr);
    return `${C.sec("Uttar Pradesh · 403 constituencies", "Real boundaries · hover for detail, click for history")}
      <div class="row wrap mb">${MAP_MODES.map(([k, l]) => `<span class="chip ${MapUI.mode === k ? "on" : ""}" data-a="mapMode" data-v="${k}">${l}</span>`).join("")}
        ${MapUI.mode === "jati" ? `<select data-ch="mapJati">${JATIS.map(j => `<option value="${j.id}" ${MapUI.jati === j.id ? "selected" : ""}>${esc(j.name)}</option>`).join("")}</select>` : ""}
        <input type="search" placeholder="Find a seat…" data-in="mapFind" style="margin-left:auto;width:200px">
      </div>
      <div class="grid" style="grid-template-columns:minmax(0,1fr) 270px">
        <div class="mapwrap" id="mapwrap"><svg viewBox="0 0 ${MapUI.W} ${MapUI.H}" id="upmap"><g id="mapg" transform="translate(${MapUI.x} ${MapUI.y}) scale(${MapUI.z})">${Electorate.acs.map(ac => `<path class="ac ${MapUI.sel === ac.i ? "sel" : ""}" d="${paths[ac.no]}" fill="${fills[ac.i].c}" fill-opacity="${fills[ac.i].o}" data-i="${ac.i}" data-tip="${esc(this.tip(ac, pr))}"></path>`).join("")}</g></svg>
          <div class="map-tools"><button class="btn" data-a="mapZoom" data-v="1.4">＋</button><button class="btn" data-a="mapZoom" data-v="0.7">－</button><button class="btn" data-a="mapZoom" data-v="0">⟲</button></div></div>
        <div class="card tight">${this.legend(pr)}</div>
      </div>`;
  },
  after(el) {
    const svg = $("#upmap", el), g = $("#mapg", el); if (!svg) return;
    let drag = null, moved = false;
    const pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * MapUI.W / r.width, (e.clientY - r.top) * MapUI.H / r.height]; };
    const apply = () => g.setAttribute("transform", `translate(${MapUI.x} ${MapUI.y}) scale(${MapUI.z})`);
    svg.addEventListener("wheel", e => { e.preventDefault(); const [mx, my] = pt(e); const f = e.deltaY < 0 ? 1.15 : 1 / 1.15; const nz = clamp(MapUI.z * f, 1, 9); MapUI.x = mx - (mx - MapUI.x) * nz / MapUI.z; MapUI.y = my - (my - MapUI.y) * nz / MapUI.z; MapUI.z = nz; apply(); }, { passive: false });
    svg.addEventListener("pointerdown", e => { drag = { p: pt(e), x: MapUI.x, y: MapUI.y }; moved = false; });
    window.onpointermove = e => { if (!drag) return; const [mx, my] = pt(e); if (Math.abs(mx - drag.p[0]) + Math.abs(my - drag.p[1]) > 4) moved = true; MapUI.x = drag.x + mx - drag.p[0]; MapUI.y = drag.y + my - drag.p[1]; apply(); };
    window.onpointerup = e => { if (drag && !moved) { const t = e.target.closest && e.target.closest("path.ac"); if (t) openSeat(+t.dataset.i); } drag = null; };
  },
  fills(pr) {
    const out = [];
    const mode = MapUI.mode, me = G.player;
    const regionColor = Object.fromEntries(REGIONS.map(r => [r.id, r.color]));
    const yr = { y2022: "2022", y2017: "2017", y2012: "2012" }[mode];
    const jk = JIDX[MapUI.jati]; let jmax = 0;
    if (mode === "jati") Electorate.acs.forEach(ac => jmax = Math.max(jmax, ac.comp[jk]));
    Electorate.acs.forEach(ac => {
      const i = ac.i, s = pr.res.seats[i];
      let c = "#334155", o = .9;
      if (mode === "proj" && s) { c = Game.color(pr.cands[i][s.win].party); o = .45 + Math.min(.55, s.margin * 4); }
      else if (mode === "mla") { const m = G.seats[i].mla && G.pols[G.seats[i].mla]; c = m ? Game.color(m.party) : "#111827"; o = m ? .9 : .6; }
      else if (mode === "margin" && s) {
        const ci = pr.cands[i].findIndex(x => x.party === me || (Fronts.allied(x.party, me)));
        if (ci < 0) { c = "#1e293b"; o = .6; }
        else { const m = (s.votes[ci] - Math.max(...s.votes.filter((v, k) => k !== ci))) / s.total; c = m >= 0 ? "#22c55e" : "#ef4444"; o = .25 + Math.min(.75, Math.abs(m) * 5); }
      }
      else if (yr) { c = Game.color(SEAT_HISTORY[yr][i][1]); o = .85; }
      else if (mode === "jati") { c = "#f59e0b"; o = .08 + .92 * ac.comp[jk] / (jmax || 1); }
      else if (mode === "res") { c = ac.res === "SC" ? "#3b82f6" : ac.res === "ST" ? "#22c55e" : "#334155"; o = ac.res === "GEN" ? .5 : .95; }
      else if (mode === "region") { c = regionColor[ac.region]; o = .8; }
      out[i] = { c, o: o.toFixed(2) };
    });
    return out;
  },
  tip(ac, pr) {
    const i = ac.i, m = G.seats[i].mla && G.pols[G.seats[i].mla], s = pr.res.seats[i];
    let t = `<b>${ac.no}. ${esc(ac.name)}</b>${ac.res !== "GEN" ? " (" + ac.res + ")" : ""}<br><span class="dim">${esc(ac.district)} · ${esc(REGIONS.find(r => r.id === ac.region).name)}</span><br>`;
    t += m ? `MLA: ${esc(m.name)} (${esc(Game.pname(m.party))})` : `<span class="warn">Vacant — by-election due</span>`;
    if (s) { const w = pr.cands[i][s.win]; t += `<br>Projected: <b>${esc(Game.pname(w.party))}</b> by ${(s.margin * 100).toFixed(1)}%`; }
    if (MapUI.mode === "jati") t += `<br>${esc(JATIS[JIDX[MapUI.jati]].name)}: ${(ac.comp[JIDX[MapUI.jati]] * 100).toFixed(1)}%`;
    const yr = { y2022: "2022", y2017: "2017", y2012: "2012" }[MapUI.mode];
    if (yr) { const h = SEAT_HISTORY[yr][i]; t += `<br>${yr}: ${esc(h[0])} (${esc(h[1])})`; }
    return t;
  },
  legend(pr) {
    const mode = MapUI.mode;
    if (mode === "proj" || mode === "mla" || mode.startsWith("y")) {
      const yr = { y2022: "2022", y2017: "2017", y2012: "2012" }[mode];
      const cnt = {};
      Electorate.acs.forEach(ac => { let p; if (mode === "proj") { const s = pr.res.seats[ac.i]; p = s ? pr.cands[ac.i][s.win].party : null; } else if (mode === "mla") { const m = G.seats[ac.i].mla && G.pols[G.seats[ac.i].mla]; p = m ? m.party : "Vacant"; } else p = SEAT_HISTORY[yr][ac.i][1]; if (p) cnt[p] = (cnt[p] || 0) + 1; });
      return `<h4 class="mb">${MAP_MODES.find(m => m[0] === mode)[1]}</h4>${Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([p, n]) => `<div class="row small" style="padding:3px 0">${C.dot(p === "Vacant" ? "#111827" : Game.color(p))}<span class="grow">${esc(p === "Vacant" ? "Vacant" : (PARTIES[p] ? PARTIES[p].short : (HISTORIC_PARTIES[p] || {}).name || p))}</span><b class="num">${n}</b></div>`).join("")}${mode === "mla" ? `<div class="tiny dim mt">Always the current House: updated after every by-election, defection and disqualification.</div>` : ""}`;
    }
    if (mode === "margin") return `<h4 class="mb">Your margin</h4><div class="small"><span class="good">Green</span>: you (or an ally) lead · <span class="bad">Red</span>: you trail. Stronger colour = bigger margin.</div>`;
    if (mode === "jati") { const j = JATIS[JIDX[MapUI.jati]]; const top = sortBy(Electorate.acs, ac => -ac.comp[JIDX[j.id]]).slice(0, 10); return `<h4>${esc(j.name)}</h4><div class="tiny dim mb">~${j.share}% of UP · densest seats</div>${top.map(ac => `<div class="row small" style="padding:2px 0;cursor:pointer" data-a="seat" data-i="${ac.i}"><span class="grow ellip">${esc(ac.name)}</span><b>${(ac.comp[JIDX[j.id]] * 100).toFixed(0)}%</b></div>`).join("")}`; }
    if (mode === "res") return `<h4 class="mb">Reserved seats</h4><div class="small">${C.dot("#3b82f6")} SC reserved: 84 · ${C.dot("#22c55e")} ST reserved: 2. Only SC/ST candidates may stand.</div>`;
    return `<h4 class="mb">Regions</h4>${REGIONS.map(r => `<div class="row small">${C.dot(r.color)}<span class="grow">${r.name}</span><b>${Electorate.acs.filter(a => a.region === r.id).length}</b></div>`).join("")}`;
  }
};
ACT.mapMode = d => { MapUI.mode = d.v; UI.render(); };
ACT.mapJati = (d, el) => { MapUI.jati = el.value; UI.render(); };
ACT.mapZoom = d => { const v = +d.v; if (!v) { MapUI.z = 1; MapUI.x = 0; MapUI.y = 0; } else { const nz = clamp(MapUI.z * v, 1, 9); MapUI.x = MapUI.W / 2 - (MapUI.W / 2 - MapUI.x) * nz / MapUI.z; MapUI.y = MapUI.H / 2 - (MapUI.H / 2 - MapUI.y) * nz / MapUI.z; MapUI.z = nz; } const g = $("#mapg"); if (g) g.setAttribute("transform", `translate(${MapUI.x} ${MapUI.y}) scale(${MapUI.z})`); };
ACT.mapFind = (d, el) => {
  const q = el.value.trim().toLowerCase(); if (q.length < 3) return;
  const ac = Electorate.acs.find(a => a.name.toLowerCase().startsWith(q)) || Electorate.acs.find(a => a.name.toLowerCase().includes(q) || a.district.toLowerCase().includes(q));
  if (!ac) return;
  MapUI.sel = ac.i;
  const c = Geo.point(ac.no, MapUI.W, MapUI.H); MapUI.z = 4; MapUI.x = MapUI.W / 2 - c[0] * 4; MapUI.y = MapUI.H / 2 - c[1] * 4;
  const g = $("#mapg"); if (g) g.setAttribute("transform", `translate(${MapUI.x} ${MapUI.y}) scale(${MapUI.z})`);
  $$("path.ac").forEach(p => p.classList.toggle("sel", +p.dataset.i === ac.i));
};
ACT.seat = d => openSeat(+d.i);

/* ---------- the seat panel ---------- */
function openSeat(i) {
  UI.modal(() => seatPanel(i), { title: () => { const ac = Electorate.acs[i]; return `${ac.no}. ${esc(ac.name)} <span class="dim" style="font-size:14px">· ${esc(ac.district)}${ac.res !== "GEN" ? " · " + ac.res : ""}</span>`; }, size: "wide", icon: "📍", after: h => Art.loadPhotos(h) });
}
function seatPanel(i) {
  const ac = Electorate.acs[i], pr = Campaign.project(), s = pr.res.seats[i], cands = pr.cands[i];
  const m = G.seats[i].mla && G.pols[G.seats[i].mla];
  const me = G.player;
  const comp = JATIS.map((j, k) => [j, ac.comp[k]]).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const hist = ["2012", "2017", "2022"].map(y => { const h = SEAT_HISTORY[y][i]; return { y, w: h[0], wp: h[1], wv: h[2], r: h[3], rp: h[4], rv: h[5], real: true }; }).concat((G.seats[i].hist || []).map(h => ({ y: h.y + (h.by ? " (bye)" : ""), w: h.w, wp: h.wp, wv: h.wv, r: h.r, rp: h.rp, rv: h.rv })));
  const stars = Pols.all().filter(p => p.alive && p.top && p.contest === i);
  const nb = Geo.neighbours(ac.no).map(n => Electorate.acs[n - 1]).filter(Boolean);
  const myUnit = cands.find(c => c.party === me);
  return `<div class="grid g2">
    <div class="col">
      <div class="card tight"><div class="row">${m ? Art.avatar(m, 52) : `<div class="av" style="width:52px;height:52px"></div>`}<div class="grow">${m ? `<b>${esc(m.name)}</b> ${C.pill(m.party)}<div class="tiny dim">Sitting MLA · ${esc(JATIS.find(j => j.id === m.jati).name)} · ${Pols.wins(m)} win(s) on record</div>` : `<b class="warn">Seat vacant</b><div class="tiny dim">${esc(G.seats[i].byReason || "")}${G.seats[i].byDue ? " · by-election by " + Game.dateLabel(G.seats[i].byDue) : ""}</div>`}</div>${m ? `<button class="btn sm" data-a="pol" data-id="${m.id}">Profile</button>` : ""}</div></div>
      <div class="card tight"><h4 class="mb">${G.mode === "campaign" ? "The contest (projection)" : "If an election were held today"}</h4>
        ${s ? cands.map((c, k) => { const p = c.pol ? G.pols[c.pol] : null; const v = s.votes[k] / s.total; return `<div class="row small" style="padding:4px 0">${p ? Art.avatar(p, 26) : `<span style="width:26px">${c.others ? "…" : ""}</span>`}<span class="grow ellip">${p ? esc(p.name) : c.others ? "Others" : "<i class='dim'>no candidate yet</i>"} ${c.rebelOf ? `<span class="badge warn">rebel</span>` : ""}</span>${C.pill(c.party)}<span style="width:90px">${C.bar(v, .6, Game.color(c.party))}</span><b class="num" style="width:44px;text-align:right">${(v * 100).toFixed(1)}%</b></div>`; }).join("") : ""}
        ${s ? `<div class="tiny dim mt">Margin ${(s.margin * 100).toFixed(1)}% · ${inr(Math.round(ac.electors))} electors · turnout ~${Math.round(ac.turnout * 100)}%</div>` : ""}
        ${stars.length ? `<div class="notice info mt small">⭐ Star contest: ${stars.map(p => esc(p.name) + " (" + esc(Game.pname(p.party)) + ")").join(" vs ")}</div>` : ""}
        ${G.mode === "campaign" && myUnit && G.week <= DEADLINES.tickets ? `<div class="row mt"><button class="btn sm pri" data-a="ticketSeat" data-i="${i}">Choose ${esc(Game.pname(me))} candidate</button></div>` : ""}
        ${G.mode === "campaign" && !myUnit ? `<div class="tiny dim mt">${esc(Game.pname(me))} is not contesting here${Fronts.of(me) ? " (seat belongs to an ally)" : ""}.</div>` : ""}
      </div>
      <div class="card tight"><h4 class="mb">Who lives here</h4>${comp.map(([j, v]) => `<div class="meter"><span class="ellip">${esc(j.name)}</span>${C.bar(v, comp[0][1], BLOCS.find(b => b.id === j.bloc).color)}<span class="v">${(v * 100).toFixed(0)}%</span></div>`).join("")}<div class="tiny dim mt">Urbanisation ${Math.round(ac.urban * 100)}% · Lok Sabha: ${esc(ac.pc)}</div></div>
    </div>
    <div class="col">
      <div class="card tight"><h4 class="mb">Election history</h4><div class="scroll"><table class="tbl"><tr><th>Year</th><th>Winner</th><th>Runner-up</th><th class="r">Margin</th></tr>
        ${hist.slice().reverse().map(h => `<tr><td><b>${h.y}</b></td><td>${C.dot(Game.color(h.wp))} ${esc(h.w)} <span class="dim">${esc(Game.pname(h.wp))}</span></td><td class="dim">${esc(h.r)} ${esc(Game.pname(h.rp))}</td><td class="r">${h.wv && h.rv ? inr(h.wv - h.rv) : "—"}</td></tr>`).join("")}</table></div>
        <div class="tiny dim mt">2012–2022: Election Commission results. Later rows: elections and by-elections in this game.</div></div>
      <div class="card tight"><h4 class="mb">Neighbouring seats</h4><div class="row wrap">${nb.map(n => { const ss = pr.res.seats[n.i]; const w = ss ? pr.cands[n.i][ss.win].party : "IND"; return `<span class="chip" data-a="seatSwap" data-i="${n.i}">${C.dot(Game.color(w))} ${esc(n.name)}</span>`; }).join("")}</div><div class="tiny dim mt">A heavyweight contesting here lifts their party in these seats too.</div></div>
    </div></div>`;
}
ACT.seatSwap = d => { UI.close(); openSeat(+d.i); };
ACT.ticketSeat = d => { UI.closeAll(); UI.go("tickets", { seat: +d.i }); };

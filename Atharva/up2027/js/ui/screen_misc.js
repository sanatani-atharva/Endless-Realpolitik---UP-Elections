/* ============================================================================
   NEWS, INSIGHTS (what the game has learned) and SETTINGS.
   ============================================================================ */
SCREENS.news = {
  render() {
    const f = SCREENS.news.f || "all";
    const items = G.news.filter(n => f === "all" || (f === "mine" && n.party === G.player) || (f === "big" && n.big));
    return `${C.sec("News & Chronicle", G.news.length + " headlines · " + G.log.length + " log entries")}
      <div class="grid g2"><div class="card"><div class="row mb"><h3 class="grow">📰 Headlines</h3>${[["all", "All"], ["mine", "About you"], ["big", "Big stories"]].map(([k, n]) => `<span class="chip ${f === k ? "on" : ""}" data-a="newsF" data-v="${k}">${n}</span>`).join("")}<button class="btn xs" data-a="aiHeadline" data-tip="Rewrite the top story with the free AI narrator">✨</button></div>
        <div class="scroll-y" style="max-height:70vh">${items.slice(0, 120).map(n => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="tiny dim">${Game.dateLabel(n.day)}${n.party ? " · " + esc(Game.pname(n.party)) : ""}</div><div class="${n.big ? "" : "small"}" style="${n.big ? "font-weight:700" : ""}">${esc(n.text)}</div></div>`).join("") || `<div class="empty">Nothing yet.</div>`}</div></div>
      <div class="card"><h3 class="mb">📒 Chronicle</h3><div class="scroll-y" style="max-height:70vh">${G.log.slice(0, 200).map(l => `<div class="small ${l.tone}" style="padding:5px 0;border-bottom:1px solid var(--line)"><span class="dim tiny">${Game.dateLabel(l.day)}</span> ${esc(l.text)}</div>`).join("")}</div></div></div>`;
  }
};
ACT.newsF = d => { SCREENS.news.f = d.v; UI.render(); };
ACT.aiHeadline = async () => {
  const n = G.news[0]; if (!n) return;
  UI.toast("Asking the AI newsroom…", "info", 1500);
  const t = await Narrator.headline(n.text);
  if (t) { G.news.unshift({ day: G.day, type: "ai", text: "✨ " + t, tone: "info", party: n.party, big: false }); UI.render(); } else UI.toast("AI narrator unavailable right now — the game works fine without it.", "warn");
};

SCREENS.insights = {
  render() {
    const L = Learn.d, comm = Learn.community;
    const arms = Object.keys(AI_ARMS);
    const billsTop = Object.entries(Object.assign({}, comm && comm.bills || {}, {})).length || Object.keys(L.bills).length;
    const billRows = Leg.catalog().map(b => ({ b, r: Learn.billPassRate(b.id) })).filter(x => x.r).sort((a, z) => z.r.n - a.r.n).slice(0, 12);
    const wr = Learn.winRate();
    const configured = typeof COMMUNITY_URL !== "undefined" && !!COMMUNITY_URL;
    return `${C.sec("Insights · How the game learns", "Every game played makes the AI sharper and the numbers more honest")}
      <div class="grid g4 mb">${C.stat("Games in this browser", L.games || 0)}${C.stat("Your win rate", wr ? Math.round(wr.rate * 100) + "%" : "—", wr ? wr.g + " games" : "")}${C.stat("Community games", comm && comm.games ? comm.games : "—", configured ? (Settings.community ? "sync on" : "sync off") : "not configured")}${C.stat("AI narrator", Settings.narrator === "off" ? "Off" : Narrator.failures >= 4 ? "Offline" : "Ready", Settings.narrator)}</div>
      <div class="grid g2">
        <div class="card"><h3 class="mb">🧠 AI strategy memory</h3><div class="tiny dim mb">Each rival party chooses a campaign strategy with Thompson sampling: a bandit algorithm that tries what has beaten players before, while still exploring. Success = beating its own pre-campaign projection.</div>
          <div class="scroll"><table class="tbl"><tr><th>Party</th>${arms.map(a => `<th class="r" data-tip="${esc(AI_ARMS[a].name)}">${a}</th>`).join("")}</tr>${REAL_PARTIES.map(p => `<tr><td>${C.pill(p)}</td>${arms.map(a => { const [s, f] = Learn.armStats(p, a); const n = s + f; return `<td class="r small">${n ? `<span class="${s / n > .5 ? "good" : "bad"}">${Math.round(s / n * 100)}%</span><div class="tiny dim">${Math.round(n)}</div>` : "<span class='dim'>·</span>"}</td>`; }).join("")}</tr>`).join("")}</table></div>
          ${G.parties ? `<div class="tiny mt">This campaign: ${REAL_PARTIES.filter(p => p !== G.player && G.parties[p].ai.arm).map(p => esc(Game.pname(p)) + " → " + esc(AI_ARMS[G.parties[p].ai.arm].name)).join(" · ")}</div>` : ""}</div>
        <div class="card"><h3 class="mb">📜 Bills: what passes</h3>${billRows.length ? `<table class="tbl"><tr><th>Bill</th><th class="r">Attempts</th><th class="r">Passed</th></tr>${billRows.map(x => `<tr><td class="small">${x.b.icon} ${esc(x.b.short)}</td><td class="r">${Math.round(x.r.n)}</td><td class="r">${Math.round(x.r.rate * 100)}%</td></tr>`).join("")}</table>` : `<div class="empty">No bills recorded yet. Pass some laws!</div>`}<div class="tiny dim mt">The drafting table shows how often each clause choice survived the House.</div></div>
      </div>
      <div class="card mt"><h3 class="mb">🌐 Free community learning</h3>
        ${configured ? `<div class="notice ${Settings.community ? "good" : "warn"}">Community sync is ${Settings.community ? "on" : "off"}. Anonymous counts only: bill outcomes, dilemma choices, which AI strategies won. No names, no personal data.</div>` : `<div class="notice info">Learning currently stays in this browser. To pool learning across every player for free, deploy <b>community/apps-script.gs</b> as a Google Apps Script web app and paste its URL into <b>js/config.js</b>. See README.md.</div>`}
        <div class="row wrap mt"><button class="btn sm" data-a="learnExport">⬇ Export learning data</button><label class="btn sm">⬆ Import learning data<input type="file" accept=".json" data-ch="learnImport" hidden></label>${configured ? `<button class="btn sm" data-a="learnSync">↻ Sync now</button>` : ""}</div></div>`;
  }
};
ACT.learnExport = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(Learn.d)], { type: "application/json" })); a.download = "up2027-learning.json"; a.click(); };
ACT.learnImport = (d, el) => {
  const f = el.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const x = JSON.parse(r.result); const D = Learn.d; ["arms", "bills", "clauses", "events", "wins"].forEach(k => { for (const key in x[k] || {}) { if (k === "arms") { D.arms[key] = D.arms[key] || {}; for (const a in x.arms[key]) { const v = D.arms[key][a] || [0, 0]; D.arms[key][a] = [v[0] + x.arms[key][a][0], v[1] + x.arms[key][a][1]]; } } else { const v = D[k][key] || []; D[k][key] = (x[k][key] || []).map((n, i) => (v[i] || 0) + n); } } }); D.games += x.games || 0; Learn.save(); UI.toast("Learning data merged.", "good"); UI.render(); } catch (e) { UI.toast("Not a valid learning file.", "bad"); } };
  r.readAsText(f);
};
ACT.learnSync = () => { Learn.sync(); Learn.fetchCommunity(true); UI.toast("Syncing with the community…", "info"); };

SCREENS.settings = {
  render() {
    const slots = Game.slots();
    return `${C.sec("Settings", "UP 2027 v" + (typeof GAME_VERSION !== "undefined" ? GAME_VERSION : ""))}
      <div class="grid g2"><div class="card"><h3 class="mb">Game</h3><div class="col">
        <label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="sound" ${Settings.sound ? "checked" : ""}> Sound effects</label>
        <label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="photos" ${Settings.photos ? "checked" : ""}> Real leader photos from Wikipedia</label>
        <label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="autosave" ${Settings.autosave ? "checked" : ""}> Autosave every turn</label>
        <label class="check"><input type="checkbox" data-ch="toggleMotion" ${Settings.reducedMotion ? "checked" : ""}> Reduce motion</label>
        <label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="community" ${Settings.community ? "checked" : ""}> Share anonymous statistics so the game improves for everyone</label>
        <div><div class="small mb">Free AI voices (leaders' replies, headlines)</div><select data-ch="narrMode">${[["auto", "Auto: on-device first, then free cloud"], ["builtin", "On-device only (Chrome built-in AI)"], ["cloud", "Free cloud only (Pollinations)"], ["off", "Off"]].map(([k, n]) => `<option value="${k}" ${Settings.narrator === k ? "selected" : ""}>${n}</option>`).join("")}</select> <button class="btn xs" data-a="narrTest">Test</button></div>
      </div></div>
      <div class="card"><h3 class="mb">Saves</h3>${slots.map(s => `<div class="row small" style="padding:5px 0;border-bottom:1px solid var(--line)"><b style="width:70px">${s.slot === "auto" ? "Autosave" : "Slot " + s.slot}</b><span class="grow dim">${s.meta ? esc(Game.pname(s.meta.party)) + " · " + esc(s.meta.label) + " · " + esc(s.meta.date) : "empty"}</span>${s.slot !== "auto" ? `<button class="btn xs" data-a="saveSlot" data-slot="${s.slot}">Save here</button>` : ""}${s.meta ? `<button class="btn xs" data-a="loadSlot" data-slot="${s.slot}">Load</button>` : ""}</div>`).join("")}
        <div class="row wrap mt"><button class="btn sm" data-a="exportSave">⬇ Download save file</button><label class="btn sm">⬆ Load save file<input type="file" accept=".json" data-ch="importSave" hidden></label></div>
        <hr class="sep"><div class="row wrap"><button class="btn sm" data-a="toTitle">⏏ Main menu</button><button class="btn sm red" data-a="wipeAll">Delete all saves</button></div></div></div>
      <div class="card mt"><h3 class="mb">Shortcuts & tips</h3><div class="small muted"><span class="kbd">Shift</span> + <span class="kbd">Enter</span> ends the turn · <span class="kbd">Esc</span> closes windows · Hover almost anything for an explanation. Campaign turns are weeks; governing turns are months.</div></div>`;
  }
};
ACT.toggleMotion = (d, el) => { Settings.reducedMotion = el.checked; saveSettings(); document.body.classList.toggle("reduce", el.checked); };
ACT.narrMode = (d, el) => { Settings.narrator = el.value; Narrator.failures = 0; saveSettings(); };
ACT.narrTest = async () => { UI.toast("Testing the AI narrator…", "info", 1500); const t = await Narrator.ask("Say a one-line greeting to a party chief in Lucknow, in Hinglish."); UI.toast(t ? "✨ " + esc(t) : "No AI available right now; built-in lines will be used.", t ? "good" : "warn", 6000); };
ACT.saveSlot = d => { Game.save(d.slot); setTimeout(() => UI.render(), 400); UI.toast("Saved to slot " + d.slot + ".", "good"); };
ACT.exportSave = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(Game.exportSave()); a.download = "up2027-" + G.player + "-" + Game.dateLabel().replace(/ /g, "-") + ".json"; a.click(); };
ACT.importSave = (d, el) => { const f = el.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { Game.importSave(r.result); afterLoad(); } catch (e) { UI.toast(esc(e.message), "bad"); } }; r.readAsText(f); };
ACT.toTitle = () => { if (G) Game.save("auto"); UI.closeAll(); Shell.built = false; G = null; setTimeout(() => SetupUI.render(), 300); };
ACT.wipeAll = () => UI.confirm("Delete every saved game in this browser? This cannot be undone.", () => { ["auto", "1", "2", "3"].forEach(s => Game.wipe(s)); UI.toast("All saves deleted.", "warn"); UI.render(); }, { danger: true, yes: "Delete" });

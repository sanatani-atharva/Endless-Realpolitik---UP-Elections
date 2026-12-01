/* ============================================================================
   TITLE & SETUP — choose a party, a difficulty and go.
   ============================================================================ */
const SetupUI = {
  sel: null, diff: "normal", chief: "",
  roles: { BJP: "Incumbent juggernaut", SP: "Main challenger", BSP: "Wounded giant", INC: "Rebuilding", RLD: "Western kingmaker", SBSP: "Purvanchal kingmaker", NISHAD: "Riverine bloc", ADS: "Kurmi partner", ADK: "Underdog", JDL: "Strongman's party", AIMIM: "Minority voice", ASP: "Rising challenger" },
  async render() {
    const slots = Game.slots().filter(s => s.meta);
    const wr = Learn.winRate();
    const comm = Learn.community && Learn.community.games;
    $("#app").innerHTML = `<div class="title">
      <div class="hero">
        <span class="kick">🗳️ Uttar Pradesh · Vidhan Sabha · Endless Realpolitik</span>
        <h1>UP <span class="y">2027</span></h1>
        <p>Lead a party through the toughest election in India: 403 real constituencies, real leaders and caste arithmetic. Then govern, through ${Leg.catalog().length} bills, budgets, coalitions and betrayals. The rival parties learn from every game played.</p>
        <div class="feats"><span class="badge saff">403 real seats · 2012–2022 results</span><span class="badge info">${(typeof LEADERS !== "undefined" ? LEADERS.length : 0)} real leaders</span><span class="badge good">${Leg.catalog().length} bills · ${Leg.catalog().filter(b => b.controversy >= 60).length} controversial</span><span class="badge warn">Self-learning AI</span>${comm ? `<span class="badge">${comm} community games</span>` : ""}</div>
      </div>
      ${slots.length ? `<div class="card mb" style="width:min(1240px,100%)"><div class="card-h"><span class="ico">▶</span><h3>Continue</h3></div><div class="grid gauto">${slots.map(s => `<div class="opt" data-a="loadSlot" data-slot="${s.slot}"><div class="row">${Art.symbol(s.meta.party, 30)}<div class="grow"><div class="ol">${esc(Game.pname(s.meta.party))} · ${s.slot === "auto" ? "Autosave" : "Slot " + s.slot}</div><div class="od">${esc(s.meta.label)} · ${esc(s.meta.date)}</div><div class="tiny dim">Saved ${new Date(s.meta.savedAt).toLocaleString()}</div></div><span class="btn sm">Load</span></div></div>`).join("")}</div></div>` : ""}
      <div class="row between" style="width:min(1240px,100%);margin:4px 0 12px"><h2>Choose your party</h2><span class="muted small">Big or small, every party can win, or become the kingmaker.</span></div>
      <div class="pgrid">${REAL_PARTIES.map(pid => this.card(pid)).join("")}</div>
      <div class="card mt2" style="width:min(1240px,100%)">
        <div class="grid g3">
          <div><div class="small muted mb">Difficulty</div><div class="row wrap">${Object.entries(DIFFICULTY).map(([k, d]) => `<span class="chip ${this.diff === k ? "on" : ""}" data-a="setDiff" data-v="${k}">${d.name}</span>`).join("")}</div>
            <div class="tiny dim mt">${wr ? "Players have won " + Math.round(wr.rate * 100) + "% of " + wr.g + " recorded games." : "Rival parties pick their strategies with a learning algorithm."}</div></div>
          <div><div class="small muted mb">Your title (how leaders address you)</div><input type="text" id="chiefName" placeholder="Adhyaksh ji" value="${esc(this.chief)}" maxlength="24" style="width:100%"></div>
          <div class="col"><label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="photos" ${Settings.photos ? "checked" : ""}> Real leader photos (Wikipedia)</label><label class="check"><input type="checkbox" data-ch="toggleNarr" ${Settings.narrator !== "off" ? "checked" : ""}> Free AI voices for leaders & news</label><label class="check"><input type="checkbox" data-ch="toggleSetting" data-k="sound" ${Settings.sound ? "checked" : ""}> Sound effects</label></div>
        </div>
        <div class="row center mt2"><button class="btn pri lg" data-a="startGame" ${this.sel ? "" : "disabled"}>${this.sel ? "Lead the " + esc(PARTIES[this.sel].short) + " into battle ▸" : "Pick a party to begin"}</button></div>
      </div>
      <p class="tiny dim mt2" style="max-width:900px;text-align:center">A strategy game and simulation. Results data: Election Commission of India via Wikipedia. Leader portraits: Wikipedia/Wikimedia Commons where available, otherwise illustrations. Numbers about castes, budgets and opinions are game estimates. No real-world endorsement is implied.</p>
    </div>`;
    Art.loadPhotos($("#app"));
  },
  card(pid) {
    const P = PARTIES[pid];
    const seats22 = SEAT_HISTORY["2022"].filter(r => r[1] === pid).length;
    const lead = Pols && G ? null : (typeof LEADERS !== "undefined" ? LEADERS.filter(l => l.party === pid).sort((a, b) => (a.tier - b.tier) || (b.clout - a.clout))[0] : null);
    const fakeP = lead ? { id: "t_" + lead.id, name: lead.name, party: pid, look: lead.look, wiki: lead.wiki, f: lead.gender === "F", born: lead.born || 1970, jati: lead.jati } : null;
    const hard = P.base2022 > 30 ? "Contender" : P.base2022 > 10 ? "Hard" : P.base2022 > 1.5 ? "Very hard" : "Brutal";
    return `<div class="pcard ${this.sel === pid ? "on" : ""}" style="--pc:${P.color}" data-a="pickParty" data-p="${pid}">
      <div class="top">${Art.emblem(pid, 50)}<div class="grow"><div class="nm">${esc(P.short)}</div><div class="full ellip">${esc(P.name)}</div></div>${fakeP ? `<div style="position:relative">${Art.avatar(fakeP, 46, { tip: true })}</div>` : ""}</div>
      <div class="tag">${esc(P.tagline)}</div>
      <div class="meta"><span class="badge">${seats22} seats in 2022</span><span class="badge">${P.base2022}% vote</span><span class="badge ${hard === "Contender" ? "good" : hard === "Hard" ? "warn" : "bad"}">${hard}</span></div>
      <div class="tiny dim mt">${esc(this.roles[pid] || "")}${P.front !== "SOLO" ? " · starts in " + P.front : " · starts solo"}${lead ? " · led by " + esc(lead.name) : ""}</div>
    </div>`;
  }
};
ACT.pickParty = d => { SetupUI.sel = d.p; SetupUI.chief = ($("#chiefName") || {}).value || SetupUI.chief; Sound.play("tab"); SetupUI.render(); };
ACT.setDiff = d => { SetupUI.diff = d.v; SetupUI.chief = ($("#chiefName") || {}).value || SetupUI.chief; SetupUI.render(); };
ACT.toggleSetting = (d, el) => { Settings[d.k] = el.checked; saveSettings(); };
ACT.toggleNarr = (d, el) => { Settings.narrator = el.checked ? "auto" : "off"; saveSettings(); };
ACT.startGame = () => {
  if (!SetupUI.sel) return;
  const chief = (($("#chiefName") || {}).value || "").trim() || "Adhyaksh ji";
  $("#app").innerHTML = `<div class="title"><div class="hero" style="margin-top:20vh"><div class="boot-logo">Preparing <span>UP 2027</span></div><p>Calibrating 403 constituencies, 22 communities and ${Leg.catalog().length} bills…</p><div class="boot-bar" style="margin:20px auto"><i></i></div></div></div>`;
  setTimeout(() => {
    Setup.newGame({ party: SetupUI.sel, difficulty: SetupUI.diff, chief });
    Shell.build(); UI.go("hq");
    Game.save("auto");
    showBriefing();
  }, 60);
};
ACT.loadSlot = async d => {
  try {
    const ok = await Game.loadAsync(d.slot);
    if (!ok) { UI.toast("That save could not be loaded (older version?).", "bad"); return; }
    afterLoad();
  } catch (e) { console.error(e); UI.toast("Save file is damaged.", "bad"); }
};
function afterLoad() {
  if (G.adaptive) Object.assign(DIFFICULTY.adaptive, G.adaptive);
  Electorate.build(); Geo.decode(); Leg.index(); PROJ = null;
  Campaign.project(true);
  Shell.build();
  UI.go(G.mode === "results" ? "results" : G.mode === "formation" ? "govt" : (Store.get("up27_lastscreen", "hq") || "hq"));
  UI.toast("Welcome back, " + esc(G.chiefName) + ".", "good");
}
function showBriefing() {
  const P = PARTIES[G.player], me = G.player;
  const pr = PROJ; const f = Fronts.of(me);
  UI.modal(`
    <div class="row mb">${Art.emblem(me, 60)}<div><h2>${esc(P.name)}</h2><div class="muted">${esc(P.tagline)}</div></div></div>
    <div class="grid g3 mb">${C.stat("Projected seats", pr.seats[me], f ? esc(f.name) + ": " + (pr.fronts[f.id] || 0) : "fighting solo")}${C.stat("Vote share", (pr.share[me] * 100).toFixed(1) + "%")}${C.stat("War chest", crore(Game.me().fund, 0), "+ " + Parties.capitalIncome(me) + " capital / week")}</div>
    <div class="notice info mb"><b>The road to Lucknow:</b> ${CAMPAIGN_WEEKS} weeks of campaigning. Alliances lock in week ${DEADLINES.alliance}, top leaders' seats in week ${DEADLINES.leaderSeats}, tickets in week ${DEADLINES.tickets}. Then four phases of polling (weeks 9–12) and counting day. Win 202 of 403 seats, alone or with partners.</div>
    <div class="grid g2">
      <div class="col small"><b>🎯 War Room</b><span class="muted">Pick your CM face, president and five regional in-charges. The castes around your table send a signal to every community.</span>
      <b>👥 Leaders</b><span class="muted">Pay your top leaders, give them posts, talk to them. Unhappy leaders get poached.</span>
      <b>🧲 Talent</b><span class="muted">See the top 5 leaders of every caste, region and group, then lure them across with money, posts and tickets.</span></div>
      <div class="col small"><b>🤝 Alliances</b><span class="muted">Bargaining power decides seat-sharing. Small partners must give ground; equals split close to evenly.</span>
      <b>📢 Campaign & 🎟️ Seats</b><span class="muted">Rallies, sammelans, booth work, promises. Choose your leaders' seats and distribute 403 tickets.</span>
      <b>🏛️ Govern</b><span class="muted">Draft bills clause by clause, survive the opposition, pass budgets, keep your coalition together.</span></div>
    </div>
    <div class="notice warn mt">Rival parties are active every turn: they campaign, poach your leaders, court your allies and fight your bills. ${Learn.d && Learn.d.games ? "They have learned from " + Learn.d.games + " previous game(s) in this browser." : ""}</div>`,
    { title: "Your campaign begins", icon: "🚩", size: "wide", foot: `<button class="btn" data-a="closeModal">Explore first</button><button class="btn pri" data-a="briefGo">Open the War Room ▸</button>` });
}
ACT.briefGo = () => { UI.closeAll(); UI.go("warroom"); };

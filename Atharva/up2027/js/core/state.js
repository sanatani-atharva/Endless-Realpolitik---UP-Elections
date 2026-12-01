/* ============================================================================
   STATE — the single game object `G`, the calendar, the log/news feed and
   saving. Everything the game remembers lives in G and must stay JSON-safe
   (ids, numbers, strings, arrays, plain objects — no functions, no DOM).
   ============================================================================ */
let G = null;
const SAVE_VERSION = 3;
const EPOCH = Date.UTC(2026, 11, 7);           /* Day 0 = Mon 7 Dec 2026, campaign week 1 */
const CAMPAIGN_WEEKS = 12;
const PHASES = [                               /* polling phases (campaign week they poll in) */
  { id: 1, week: 9,  regions: ["west"],          name: "Phase 1 — Paschim Pradesh" },
  { id: 2, week: 10, regions: ["rohil"],         name: "Phase 2 — Rohilkhand" },
  { id: 3, week: 11, regions: ["awadh", "bund"], name: "Phase 3 — Awadh & Bundelkhand" },
  { id: 4, week: 12, regions: ["purva"],         name: "Phase 4 — Purvanchal" }
];
const DEADLINES = { alliance: 6, leaderSeats: 7, tickets: 8, mcc: 5 };
const SESSION_MONTHS = { 2: "Budget Session", 3: "Budget Session", 7: "Monsoon Session", 8: "Monsoon Session", 11: "Winter Session", 12: "Winter Session" }; /* JS month+1 */
const TERM_MONTHS = 60;
const MAJORITY = 202;
const DIFFICULTY = {
  easy:   { name: "Easy",        aiSkill: .6,  aiTempo: .7,  playerFund: 1.4, noise: .7 },
  normal: { name: "Normal",      aiSkill: .85, aiTempo: 1,   playerFund: 1,   noise: 1 },
  hard:   { name: "Hard",        aiSkill: 1,   aiTempo: 1.25, playerFund: .85, noise: 1.15 },
  brutal: { name: "Realpolitik", aiSkill: 1.15, aiTempo: 1.5, playerFund: .7, noise: 1.3 },
  adaptive: { name: "Adaptive", aiSkill: .85, aiTempo: 1, playerFund: 1, noise: 1 }   /* tuned from recorded win rates */
};

const Settings = Object.assign({
  sound: true, narrator: "auto", photos: true, community: true, reducedMotion: false, autosave: true, tutorial: true
}, Store.get("up27_settings", {}));
function saveSettings() { Store.set("up27_settings", Settings); }

const Game = {
  /* ---------- calendar ---------- */
  date(day) { return new Date(EPOCH + (day == null ? G.day : day) * 86400000); },
  dateLabel(day) {
    const d = this.date(day);
    return d.getUTCDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getUTCMonth()] + " " + d.getUTCFullYear();
  },
  monthLabel(day) { const d = this.date(day); return ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getUTCMonth()] + " " + d.getUTCFullYear(); },
  month() { return this.date().getUTCMonth() + 1; },
  year() { return this.date().getUTCFullYear(); },
  session() { return G.mode === "govern" ? (SESSION_MONTHS[this.month()] || (G.specialSession ? "Special Session" : null)) : null; },
  fiscalYear() { const d = this.date(); const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1; const s = m >= 4 ? y : y - 1; return s + "-" + String((s + 1) % 100).padStart(2, "0"); },
  electionYear() { return this.date(G.electionDay || G.day).getUTCFullYear(); },
  phaseLabel() {
    if (G.mode === "campaign") return "Campaign · Week " + G.week + "/" + CAMPAIGN_WEEKS;
    if (G.mode === "govern") return (this.session() || "Recess") + " · Month " + G.month + "/" + TERM_MONTHS;
    return { count: "Counting Day", formation: "Government Formation", setup: "Setup", over: "Game Over" }[G.mode] || G.mode;
  },

  /* ---------- lookups ---------- */
  party(pid) { return G.parties[pid]; },
  isPlayer(pid) { return pid === G.player; },
  me() { return G.parties[G.player]; },
  pname(pid) { return (PARTIES[pid] || HISTORIC_PARTIES[pid] || { short: pid }).short || pid; },
  color(pid) { return (PARTIES[pid] || HISTORIC_PARTIES[pid] || { color: "#64748b" }).color; },
  ruling() { return G.gov && G.gov.parties ? G.gov.parties : []; },
  isRuling(pid) { return this.ruling().includes(pid); },
  playerRuling() { return this.isRuling(G.player); },
  playerLeadsGov() { return G.gov && G.gov.lead === G.player; },

  /* ---------- feed ---------- */
  log(text, tone = "info", tag) { G.log.unshift({ day: G.day, text, tone, tag }); if (G.log.length > 400) G.log.length = 400; },
  news(type, vars, opts = {}) {
    const pool = (typeof NEWS !== "undefined" && NEWS[type]) || null;
    const text = pool ? fill(RNG.pick(pool), vars || {}) : (opts.text || type);
    const item = { day: G.day, type, text: opts.text || text, tone: opts.tone || "info", party: opts.party || null, big: !!opts.big };
    G.news.unshift(item); if (G.news.length > 250) G.news.length = 250;
    Bus.emit("news", item);
    return item;
  },
  notify(text, tone = "info") { Bus.emit("toast", { text, tone }); },

  /* ---------- save / load ----------
     Saves are packed (politicians store only what differs from defaults)
     and gzip-compressed in browsers that support CompressionStream. */
  slotKey(slot) { return "up27_save_" + slot; },
  serialise() {
    G.savedAt = Date.now(); G.rng = RNG._s;
    const packed = Object.assign({}, G, { pols: Pols.pack(), dirty: true });
    /* keys starting with "_" are working caches (Sets, typed arrays) — never saved */
    return JSON.stringify(packed, (k, v) => (k && k[0] === "_") ? undefined : v);
  },
  revive(data) {
    if (!data || data.v !== SAVE_VERSION) return false;
    data.pols = Pols.unpack(data.pols);
    G = data; RNG.seed(G.rng || 7); PROJ = null;
    return true;
  },
  save(slot = "auto") {
    if (!G) return false;
    const json = this.serialise();
    const meta = this.meta();
    const write = str => { try { localStorage.setItem(this.slotKey(slot), str); Store.set("up27_meta_" + slot, meta); return true; } catch (e) { Bus.emit("toast", { text: "Could not save — browser storage is full or blocked.", tone: "bad" }); return false; } };
    if (typeof CompressionStream !== "undefined" && typeof Blob !== "undefined") {
      gzipB64(json).then(b => write("gz:" + b)).catch(() => write(json));
      return true;
    }
    return write(json);
  },
  async loadAsync(slot = "auto") {
    const raw = Store.raw(this.slotKey(slot)); if (!raw) return false;
    let json = raw;
    if (raw.startsWith("gz:")) json = await gunzipB64(raw.slice(3));
    const ok = this.revive(JSON.parse(json));
    if (ok) Bus.emit("loaded");
    return ok;
  },
  meta() { return { party: G.player, mode: G.mode, label: this.phaseLabel(), date: this.dateLabel(), cycle: G.cycle, savedAt: Date.now(), seats: (G.parties[G.player] || {}).seats || 0 }; },

  slots() { return ["auto", "1", "2", "3"].map(s => ({ slot: s, meta: Store.get("up27_meta_" + s, null) })); },
  wipe(slot) { Store.del(this.slotKey(slot)); Store.del("up27_meta_" + slot); },
  exportSave() { return new Blob([this.serialise()], { type: "application/json" }); },
  importSave(text) { if (!this.revive(JSON.parse(text))) throw new Error("This save is from a different version of the game."); Bus.emit("loaded"); }
};

/* gzip helpers (browser only) */
async function gzipB64(str) {
  const stream = new Blob([str]).stream().pipeThrough(new CompressionStream("gzip"));
  const buf = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = ""; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(bin);
}
async function gunzipB64(b64) {
  const bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return await new Response(stream).text();
}

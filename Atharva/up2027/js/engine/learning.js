/* ============================================================================
   LEARNING — how the game gets better the more it is played. No database
   and no money needed:

   1. LOCAL: every browser keeps statistics (localStorage): which AI
      strategies won seats, which bills pass and in what form, what players
      choose in every dilemma, who wins with which party.
   2. COMMUNITY (optional, free): set COMMUNITY_URL in js/config.js to a
      Google Apps Script web app (see community/apps-script.gs). Every game
      then sends anonymous counts and downloads the pooled statistics.

   What improves:
   • AI parties pick strategies by Thompson sampling (a bandit algorithm)
     over these statistics — strategies that beat human players get used more.
   • "Adaptive" difficulty tunes AI strength toward a fair ~45% player win rate.
   • Drafting shows how often each bill has passed and which clause choices
     survive the House; dilemmas show what other players chose.
   Nothing personal is ever sent: no names, no emails, no IP logging in the
   script, only game ids and counts.
   ============================================================================ */
const Learn = {
  KEY: "up27_learn_v1",
  d: null, community: null, outbox: [],
  load() {
    this.d = Store.get(this.KEY, null) || { arms: {}, bills: {}, clauses: {}, events: {}, wins: {}, counts: {}, games: 0 };
    this.install = Store.get("up27_install", null) || (Store.set("up27_install", uid("i")), Store.get("up27_install", "anon"));
    this.community = Store.get("up27_comm_cache", null);
  },
  save() { Store.set(this.KEY, this.d); },
  push(kind, data) { this.outbox.push(Object.assign({ k: kind }, data)); if (this.outbox.length > 300) this.outbox.shift(); },

  count(kind, key) {
    if (!this.d) this.load();
    const c = this.d.counts[kind] = this.d.counts[kind] || {};
    c[key] = (c[key] || 0) + 1;
  },

  /* ---------- AI strategy bandit ---------- */
  armStats(pid, arm) {
    const l = ((this.d.arms[pid] || {})[arm]) || [0, 0];
    const c = this.community && this.community.arms && this.community.arms[pid] && this.community.arms[pid][arm] || [0, 0];
    /* community counts are discounted so one browser's history still matters */
    return [l[0] + c[0] * .5, l[1] + c[1] * .5];
  },
  betaSample(a, b) { /* via two gamma draws (Marsaglia–Tsang) */
    const gamma = k => { if (k < 1) return gamma(k + 1) * Math.pow(RNG.next(), 1 / k); const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { let x, v; do { x = RNG.normal(); v = 1 + c * x; } while (v <= 0); v = v * v * v; const u = RNG.next(); if (u < 1 - .0331 * x * x * x * x) return d * v; if (Math.log(u) < .5 * x * x + d * (1 - v + Math.log(v))) return d * v; } };
    const x = gamma(a), y = gamma(b); return x / (x + y);
  },
  pickArm(pid) {
    if (!this.d) this.load();
    const arms = Object.keys(AI_ARMS);
    return maxBy(arms, a => { const [s, f] = this.armStats(pid, a); return this.betaSample(1 + s, 1 + f); });
  },

  /* ---------- outcomes ---------- */
  recordElection() {
    if (!this.d) this.load();
    const R = G.election.result; if (!R) return;
    REAL_PARTIES.forEach(pid => {
      const P = G.parties[pid]; if (pid === G.player || !P.ai.arm) return;
      const got = R.tally[pid] || 0, exp = P.ai.startSeats || 0;
      const win = got >= exp * 1.02 + 1;
      const a = (this.d.arms[pid] = this.d.arms[pid] || {});
      a[P.ai.arm] = a[P.ai.arm] || [0, 0]; a[P.ai.arm][win ? 0 : 1]++;
      this.push("arm", { p: pid, a: P.ai.arm, w: win ? 1 : 0 });
    });
    const me = G.player, myBloc = (R.fronts[(G.parties[me].front || "")] || { seats: R.tally[me] }).seats;
    const won = myBloc >= MAJORITY;
    const w = (this.d.wins[me + ":" + G.difficulty] = this.d.wins[me + ":" + G.difficulty] || [0, 0]);
    w[0]++; if (won) w[1]++;
    this.d.games++;
    this.push("game", { p: me, diff: G.difficulty, seats: R.tally[me], bloc: myBloc, won: won ? 1 : 0, cycle: G.cycle });
    this.save(); this.sync();
  },
  bill(b, passed) {
    if (!this.d) this.load();
    const s = (this.d.bills[b.id] = this.d.bills[b.id] || [0, 0]); s[0]++; if (passed) s[1]++;
    Object.entries(b.sel).forEach(([c, o]) => { const k = b.id + "." + c + "." + o; const x = (this.d.clauses[k] = this.d.clauses[k] || [0, 0]); x[0]++; if (passed) x[1]++; });
    this.push("bill", { id: b.id, p: passed ? 1 : 0, sel: b.sel, sp: b.sponsor });
    this.save();
  },
  event(id, choice) {
    if (!this.d) this.load();
    const e = (this.d.events[id] = this.d.events[id] || [0, 0, 0, 0]); e[choice] = (e[choice] || 0) + 1;
    this.push("ev", { id, c: choice });
    this.save();
  },

  /* ---------- what the UI can show ---------- */
  billPassRate(id) {
    const l = this.d.bills[id] || [0, 0], c = (this.community && this.community.bills && this.community.bills[id]) || [0, 0];
    const n = l[0] + c[0]; return n ? { n, rate: (l[1] + c[1]) / n } : null;
  },
  clauseRate(id, cl, op) {
    const k = id + "." + cl + "." + op;
    const l = this.d.clauses[k] || [0, 0], c = (this.community && this.community.clauses && this.community.clauses[k]) || [0, 0];
    const n = l[0] + c[0]; return n >= 2 ? (l[1] + c[1]) / n : null;
  },
  eventShares(id) {
    const l = this.d.events[id] || [], c = (this.community && this.community.events && this.community.events[id]) || [];
    const tot = []; for (let k = 0; k < 4; k++) tot[k] = (l[k] || 0) + (c[k] || 0);
    const n = sum(tot); return n >= 3 ? tot.map(x => x / n) : null;
  },
  winRate(pid) {
    let g = 0, w = 0;
    Object.entries(this.d.wins).forEach(([k, v]) => { if (!pid || k.startsWith(pid + ":")) { g += v[0]; w += v[1]; } });
    const c = this.community && this.community.wins || {};
    Object.entries(c).forEach(([k, v]) => { if (!pid || k.startsWith(pid + ":")) { g += v[0] * .5; w += v[1] * .5; } });
    return g ? { g: Math.round(g), rate: w / g } : null;
  },
  /* adaptive difficulty: nudge AI skill toward a ~45% player win rate */
  adaptiveSkill() {
    const r = this.winRate(); if (!r || r.g < 3) return 1;
    return clamp(1 + (r.rate - .45) * .8, .75, 1.3);
  },

  /* ---------- community sync (free Google Apps Script backend) ---------- */
  sync() {
    if (!Settings.community || typeof COMMUNITY_URL === "undefined" || !COMMUNITY_URL) return;
    const batch = this.outbox.splice(0, 200);
    if (batch.length) {
      try {
        fetch(COMMUNITY_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ v: 1, i: this.install, e: batch }) }).catch(() => { this.outbox.unshift(...batch); });
      } catch (e) { this.outbox.unshift(...batch); }
    }
    this.fetchCommunity();
  },
  fetchCommunity(force) {
    if (!Settings.community || typeof COMMUNITY_URL === "undefined" || !COMMUNITY_URL) return;
    const last = Store.get("up27_comm_time", 0);
    if (!force && Date.now() - last < 3 * 3600 * 1000 && this.community) return;
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = setTimeout(() => ctl && ctl.abort(), 6000);
    fetch(COMMUNITY_URL + (COMMUNITY_URL.includes("?") ? "&" : "?") + "action=stats", { signal: ctl ? ctl.signal : undefined })
      .then(r => r.json()).then(js => { if (js && typeof js === "object") { this.community = js; Store.set("up27_comm_cache", js); Store.set("up27_comm_time", Date.now()); Bus.emit("community"); } })
      .catch(() => { }).finally(() => clearTimeout(t));
  }
};

/* ============================================================================
   UI CORE — a tiny rendering layer. Screens return HTML strings; clicks on
   elements with data-a="action" call ACT[action](dataset, element, event).
   Inputs use data-in="action" (fires on input) or data-ch (on change).
   ============================================================================ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ACT = {};
const SCREENS = {};

const UI = {
  cur: "hq", params: {}, modals: [], _raf: 0,
  go(screen, params = {}) {
    if (!SCREENS[screen]) screen = "hq";
    this.cur = screen; this.params = params;
    try { Store.set("up27_lastscreen", screen); } catch (e) { }
    const m = $(".main"); if (m) m.scrollTop = 0;
    this.render();
    Sound.play("tab");
  },
  render() {
    if (!G) return;
    Shell.render();
    const main = $(".main"); if (!main) return;
    const S = SCREENS[this.cur];
    try { main.innerHTML = `<div class="screen" data-screen="${this.cur}">${S.render(this.params)}</div>`; S.after && S.after(main, this.params); }
    catch (e) { console.error(e); main.innerHTML = `<div class="card"><h3>Something went wrong on this screen</h3><p class="muted">${esc(e.message)}</p><button class="btn" data-a="go" data-s="hq">Back to HQ</button></div>`; }
    this.rerenderModals();
  },
  refresh() { cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(() => this.render()); },

  /* ---------- modals ---------- */
  modal(content, opts = {}) {
    const id = "m" + Math.random().toString(36).slice(2, 8);
    const m = { id, content, opts };
    this.modals.push(m);
    const host = document.createElement("div");
    host.className = "mbg"; host.id = id;
    host.addEventListener("mousedown", e => { if (e.target === host && !opts.locked) this.close(id); });
    $("#modals").appendChild(host);
    this.paintModal(m);
    Sound.play("open");
    return id;
  },
  paintModal(m) {
    const host = document.getElementById(m.id); if (!host) return;
    const c = typeof m.content === "function" ? m.content() : m.content;
    if (c == null) { this.close(m.id); return; }
    const o = m.opts;
    const scrollEl = host.querySelector(".mb"); const st = scrollEl ? scrollEl.scrollTop : 0;
    host.innerHTML = `<div class="modal ${o.size || ""}">${o.title !== undefined ? `<div class="mh">${o.icon ? `<span style="font-size:24px">${o.icon}</span>` : ""}<h2>${typeof o.title === "function" ? o.title() : o.title}</h2>${o.locked ? "" : `<button class="mx" data-a="closeModal" data-id="${m.id}">×</button>`}</div>` : ""}<div class="mb">${c}</div>${o.foot ? `<div class="mf">${typeof o.foot === "function" ? o.foot() : o.foot}</div>` : ""}</div>`;
    const sc = host.querySelector(".mb"); if (sc) sc.scrollTop = st;
    if (o.after) o.after(host);
  },
  rerenderModals() { this.modals.forEach(m => { if (typeof m.content === "function") this.paintModal(m); }); },
  close(id) {
    const i = id ? this.modals.findIndex(m => m.id === id) : this.modals.length - 1;
    if (i < 0) return;
    const m = this.modals[i]; this.modals.splice(i, 1);
    const el = document.getElementById(m.id); if (el) el.remove();
    if (m.opts.onClose) m.opts.onClose();
  },
  closeAll() { while (this.modals.length) this.close(); },
  confirm(text, yes, opts = {}) {
    const id = this.modal(`<p style="margin:0">${text}</p>`, { title: opts.title || "Are you sure?", size: "narrow", foot: `<button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn ${opts.danger ? "red" : "pri"}" data-a="confirmYes">${opts.yes || "Confirm"}</button>` });
    this._confirm = () => { this.close(id); yes(); };
  },

  /* ---------- toasts ---------- */
  toast(text, tone = "info", ms = 3800) {
    const el = document.createElement("div");
    el.className = "toast " + tone; el.innerHTML = text;
    const host = $("#toasts"); host.appendChild(el);
    while (host.children.length > 4) host.firstElementChild.remove();
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, ms);
    if (tone === "good") Sound.play("good"); else if (tone === "bad") Sound.play("bad");
  },
  flash(sel) { const el = $(sel); if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } }
};
ACT.closeModal = d => UI.close(d.id);
ACT.confirmYes = () => UI._confirm && UI._confirm();
ACT.go = d => { UI.closeAll(); UI.go(d.s, d.p ? JSON.parse(d.p) : {}); };

/* ---------- one listener for the whole app ---------- */
function bindGlobalEvents() {
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-a]"); if (!el || el.disabled || el.classList.contains("disabled")) return;
    const fn = ACT[el.dataset.a];
    if (!fn) { console.warn("no action", el.dataset.a); return; }
    e.preventDefault();
    try { fn(el.dataset, el, e); } catch (err) { console.error(err); UI.toast("Error: " + esc(err.message), "bad"); }
  });
  document.addEventListener("input", e => { const el = e.target.closest("[data-in]"); if (el && ACT[el.dataset.in]) ACT[el.dataset.in](el.dataset, el, e); });
  document.addEventListener("change", e => { const el = e.target.closest("[data-ch]"); if (el && ACT[el.dataset.ch]) ACT[el.dataset.ch](el.dataset, el, e); });
  /* tooltips */
  const tip = $("#tip");
  document.addEventListener("mouseover", e => { const el = e.target.closest("[data-tip]"); if (!el) { tip.hidden = true; return; } tip.innerHTML = el.dataset.tip; tip.hidden = false; });
  document.addEventListener("mousemove", e => { if (tip.hidden) return; const w = tip.offsetWidth, h = tip.offsetHeight; let x = e.clientX + 14, y = e.clientY + 14; if (x + w > innerWidth - 8) x = e.clientX - w - 14; if (y + h > innerHeight - 8) y = e.clientY - h - 14; tip.style.left = x + "px"; tip.style.top = y + "px"; });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && UI.modals.length && !UI.modals[UI.modals.length - 1].opts.locked) UI.close();
    if (e.target.matches("input,textarea,select")) return;
    if (e.key === "Enter" && e.shiftKey && G && !UI.modals.length) ACT.endTurn();
  });
}

/* ---------- sound: tiny synthesised blips, no audio files ---------- */
const Sound = {
  ctx: null,
  play(kind) {
    if (!Settings.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx, t = c.currentTime;
      const tone = (f, d, type = "sine", v = .05, at = 0) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); o.connect(g); g.connect(c.destination); o.start(t + at); o.stop(t + at + d); };
      ({ tab: () => tone(660, .05, "sine", .015), open: () => tone(520, .08, "triangle", .03),
        good: () => { tone(523, .12, "triangle", .05); tone(784, .18, "triangle", .05, .08); },
        bad: () => { tone(300, .18, "sawtooth", .03); tone(220, .25, "sawtooth", .03, .1); },
        coin: () => { tone(988, .06, "square", .02); tone(1319, .12, "square", .02, .05); },
        turn: () => { tone(392, .1, "triangle", .04); tone(523, .1, "triangle", .04, .07); tone(659, .16, "triangle", .04, .14); },
        gavel: () => { tone(140, .12, "square", .05); tone(110, .2, "square", .04, .12); },
        win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, "triangle", .05, i * .12)) }[kind] || (() => { }))();
    } catch (e) { }
  }
};

/* ---------- confetti for big wins ---------- */
function confetti(colors) {
  if (Settings.reducedMotion) return;
  const cv = document.createElement("canvas"); cv.className = "confetti"; document.body.appendChild(cv);
  const ctx = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = colors || ["#ff9933", "#ffffff", "#138808", "#fbbf24", "#38bdf8"];
  const P = Array.from({ length: 160 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 3, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6 }));
  let f = 0;
  (function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .1; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
    if (f++ < 150) requestAnimationFrame(loop); else cv.remove();
  })();
}

/* ---------- components ---------- */
const C = {
  bar(v, max = 100, color = "var(--saffron)", cls = "") { const w = clamp(max ? v / max * 100 : 0, 0, 100); return `<div class="bar ${cls}"><i style="width:${w}%;background:${color}"></i></div>`; },
  diverge(v, range = 10, cls = "") { const w = clamp(Math.abs(v) / range * 50, 0, 50); const pos = v >= 0; return `<div class="diverge ${cls}"><i style="${pos ? "left:50%" : "right:50%"};width:${w}%;background:${pos ? "var(--good)" : "var(--bad)"}"></i></div>`; },
  stack(parts) { const t = sum(parts, p => p.v) || 1; return `<div class="stack">${parts.map(p => `<i style="width:${p.v / t * 100}%;background:${p.c}" data-tip="${esc(p.l || "")}: ${p.lbl || Math.round(p.v)}"></i>`).join("")}</div>`; },
  meter(label, v, max = 100, color, tip) { return `<div class="meter" ${tip ? `data-tip="${esc(tip)}"` : ""}><span class="ellip">${label}</span>${this.bar(v, max, color || (v / max > .6 ? "var(--good)" : v / max > .35 ? "var(--warn)" : "var(--bad)"))}<span class="v">${Math.round(v)}</span></div>`; },
  stat(k, v, s, cls = "") { return `<div class="stat ${cls}"><div class="k">${k}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`; },
  pill(pid, extra = "") { const P = PARTIES[pid] || { short: pid, color: Game.color(pid) }; return `<span class="pill" style="background:${Game.color(pid)}">${PARTIES[pid] ? `<span class="sym">${Art.symbol(pid, 14)}</span>` : ""}${esc(P.short || pid)}${extra}</span>`; },
  dot(c) { return `<span class="dot" style="background:${c}"></span>`; },
  contro(v) { const n = Math.round(v / 20); return `<span class="contro" data-tip="Controversy ${Math.round(v)}/100">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>`; },
  moodColor(h) { return h > 65 ? "var(--good)" : h > 40 ? "var(--warn)" : "var(--bad)"; },
  tabs(items, cur, act, extra = "") { return `<div class="tabs">${items.map(([id, label]) => `<button class="${id === cur ? "on" : ""}" data-a="${act}" data-v="${id}" ${extra}>${label}</button>`).join("")}</div>`; },
  sec(title, sub, right = "") { return `<div class="sec-title"><h2>${title}</h2>${sub ? `<span class="sub">${sub}</span>` : ""}<span class="right">${right}</span></div>`; },
  sparkline(vals, w = 160, h = 40, color = "var(--saffron)") {
    if (!vals.length) return "";
    const mn = Math.min(...vals), mx = Math.max(...vals), r = mx - mn || 1;
    const pts = vals.map((v, i) => [vals.length === 1 ? w : i / (vals.length - 1) * w, h - 3 - (v - mn) / r * (h - 6)]);
    return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="M${pts.map(p => p.map(x => x.toFixed(1)).join(" ")).join("L")}" stroke="${color}"/></svg>`;
  },
  donut(parts, size = 120, thick = 18, center = "") {
    const t = sum(parts, p => p.v) || 1, r = size / 2 - thick / 2, c = 2 * Math.PI * r; let off = 0;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><g transform="rotate(-90 ${size / 2} ${size / 2})">${parts.map(p => { const l = p.v / t * c; const s = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${thick}" stroke-dasharray="${l} ${c - l}" stroke-dashoffset="${-off}"><title>${esc(p.l || "")}</title></circle>`; off += l; return s; }).join("")}</g><text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-family="Rajdhani" font-weight="700" font-size="${size / 6}">${center}</text></svg>`;
  },
  /* the 403-seat hemicycle. order: [{party, n}] left→right */
  hemicycle(order, total = 403, opts = {}) {
    const rows = opts.rows || 11, W = 600, H = 320, cx = W / 2, cy = H - 14, R0 = 92, R1 = 282;
    const seats = [];
    const radii = Array.from({ length: rows }, (_, i) => R0 + (R1 - R0) * i / (rows - 1));
    const totalLen = sum(radii);
    let counts = radii.map(r => Math.round(total * r / totalLen));
    let diff = total - sum(counts); counts[counts.length - 1] += diff;
    radii.forEach((r, ri) => { const n = counts[ri]; for (let k = 0; k < n; k++) { const a = Math.PI * (n === 1 ? .5 : k / (n - 1)); seats.push({ a, r, x: cx - r * Math.cos(a), y: cy - r * Math.sin(a) }); } });
    seats.sort((p, q) => p.a - q.a || q.r - p.r);
    const colors = []; order.forEach(o => { for (let k = 0; k < o.n; k++) colors.push(o.c || Game.color(o.party)); });
    while (colors.length < seats.length) colors.push("#2a3555");
    const dotR = opts.dot || 4.6;
    const maj = Math.floor(total / 2) + 1;
    return `<svg class="hemi" viewBox="0 0 ${W} ${H}">${seats.map((s, i) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${dotR}" fill="${colors[i]}"/>`).join("")}
      <line x1="${cx}" y1="${cy - R1 - 12}" x2="${cx}" y2="${cy - R0 + 18}" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 4"/>
      <text x="${cx}" y="${cy - 26}" text-anchor="middle" fill="#fff" font-family="Rajdhani" font-weight="700" font-size="40">${opts.center != null ? opts.center : total}</text>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#a7b3cc" font-size="12">${opts.sub || "Majority " + maj}</text></svg>`;
  },
  partyRows(tally, opts = {}) {
    const list = Object.entries(tally).filter(([p, n]) => n > 0).sort((a, b) => b[1] - a[1]);
    const mx = opts.max || Math.max(1, ...list.map(x => x[1]));
    return list.map(([p, n]) => `<div class="count-row">${this.pill(p)}${this.bar(n, mx, Game.color(p), "lg")}<span class="num" style="font-size:18px;text-align:right">${opts.fmt ? opts.fmt(n) : n}</span></div>`).join("");
  }
};

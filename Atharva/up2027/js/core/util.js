/* ============================================================================
   UTIL — small pure helpers shared by engine and UI. No game state in here.
   ============================================================================ */

/* ---------- Seeded random (so a saved game replays the same way) ---------- */
const RNG = {
  _s: 1,
  seed(n) { this._s = (n >>> 0) || 1; },
  next() { /* mulberry32 */
    let t = (this._s = (this._s + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  },
  range(a, b) { return a + (b - a) * this.next(); },
  int(a, b) { return Math.floor(this.range(a, b + 1)); },
  chance(p) { return this.next() < p; },
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; },
  normal(mu = 0, sd = 1) { /* Box–Muller */
    let u = 0, v = 0; while (u === 0) u = this.next(); while (v === 0) v = this.next();
    return mu + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  },
  weighted(items, wfn) {
    let tot = 0; const ws = items.map(it => { const w = Math.max(0, wfn(it)); tot += w; return w; });
    if (tot <= 0) return items[0];
    let r = this.next() * tot;
    for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  },
  shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
};
/* deterministic hash → [0,1) for stable per-seat noise that never changes between loads */
function hash01(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

/* ---------- Math ---------- */
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const sum = (arr, f) => arr.reduce((s, x) => s + (f ? f(x) : x), 0);
const avg = (arr, f) => arr.length ? sum(arr, f) / arr.length : 0;
const sigmoid = x => 1 / (1 + Math.exp(-x));
const round1 = x => Math.round(x * 10) / 10;
const round2 = x => Math.round(x * 100) / 100;
function maxBy(arr, f) { let best = null, bv = -Infinity; for (const x of arr) { const v = f(x); if (v > bv) { bv = v; best = x; } } return best === null && arr.length ? arr[0] : best; }
function minBy(arr, f) { return maxBy(arr, x => -f(x)); }
function sortBy(arr, f, desc) { return arr.slice().sort((a, b) => desc ? f(b) - f(a) : f(a) - f(b)); }
function groupBy(arr, f) { const o = {}; for (const x of arr) { const k = f(x); (o[k] = o[k] || []).push(x); } return o; }
function countBy(arr, f) { const o = {}; for (const x of arr) { const k = f(x); o[k] = (o[k] || 0) + 1; } return o; }
function normalizeObj(o) { const t = sum(Object.values(o)); if (t <= 0) return o; const r = {}; for (const k in o) r[k] = o[k] / t; return r; }
function addInto(target, src, mult = 1) { if (!src) return target; for (const k in src) target[k] = (target[k] || 0) + src[k] * mult; return target; }
function zeros(keys) { const o = {}; keys.forEach(k => o[k] = 0); return o; }
function clone(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
function uid(prefix = "x") { return prefix + "_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 1e6).toString(36); }
let _seq = 0; function seqId(prefix) { _seq++; return prefix + _seq.toString(36) + Math.floor(RNG.next() * 1296).toString(36); }

/* ---------- Formatting ---------- */
/* Party money is tracked in ₹ crore. State money in ₹ crore too (budget ≈ 8,00,000 Cr). */
function inr(n) { /* Indian digit grouping: 1234567 → 12,34,567 */
  const neg = n < 0; n = Math.abs(Math.round(n));
  const s = String(n); if (s.length <= 3) return (neg ? "-" : "") + s;
  const last3 = s.slice(-3); let rest = s.slice(0, -3);
  rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return (neg ? "-" : "") + rest + "," + last3;
}
function crore(n, dp = 1) { /* party funds: "₹42.5 Cr" */
  if (Math.abs(n) >= 1000) return "₹" + inr(n) + " Cr";
  return "₹" + (Math.abs(n) < 10 ? n.toFixed(dp) : n.toFixed(0)) + " Cr";
}
function lakhCrore(n) { /* state money given in ₹ crore → "₹8.12 lakh Cr" or "₹12,400 Cr" */
  if (Math.abs(n) >= 100000) return "₹" + (n / 100000).toFixed(2) + " lakh Cr";
  return "₹" + inr(n) + " Cr";
}
const pct = (x, dp = 1) => (x * 100).toFixed(dp) + "%";
const pp = (x, dp = 1) => (x >= 0 ? "+" : "") + x.toFixed(dp);
const signed = (x, dp = 0) => (x > 0 ? "+" : "") + Number(x).toFixed(dp);
function plural(n, w, ws) { return n + " " + (n === 1 ? w : (ws || w + "s")); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function fill(tpl, vars) { return String(tpl).replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m); }
function initials(name) { return name.replace(/^(Dr\.|Th\.|Pt\.|Ch\.|Er\.|Haji|Smt\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase(); }
function titleCase(s) { return s.replace(/\b\w/g, c => c.toUpperCase()); }

/* ---------- Tiny event bus (engine → UI notifications) ---------- */
const Bus = {
  h: {},
  on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); },
  emit(ev, data) { (this.h[ev] || []).forEach(fn => { try { fn(data); } catch (e) { console.error("bus", ev, e); } }); }
};

/* ---------- Safe storage (private windows / blocked storage never crash the game) ---------- */
const Store = {
  get(k, def) { try { const v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.warn("storage full/blocked", e); return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } },
  raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
};

/* ============================================================================
   ART — party symbols (hand-drawn SVG), illustrated portraits for every
   politician, and real photos of well-known leaders loaded lazily from the
   free Wikipedia API (falls back to the drawing if offline or disabled).
   ============================================================================ */
const SYMBOLS = {
  lotus: c => `<path d="M32 50c-9-2-15-9-16-19 7 1 13 5 16 12 3-7 9-11 16-12-1 10-7 17-16 19z" fill="${c}"/><path d="M32 46c-5-6-6-15-0-26 6 11 5 20 0 26z" fill="${c}" opacity=".85"/><path d="M14 52h36" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  cycle: c => `<circle cx="18" cy="40" r="10" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="46" cy="40" r="10" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M18 40l9-15h14l5 15M27 25l7 15h12M31 20h7M41 25l-2-6h5" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  elephant: c => `<path d="M12 44V30c0-8 7-13 17-13h9c9 0 14 6 14 13v5c0 4-1 7-4 9v6h-6v-6H26v6h-6v-6c-2 0-3-1-4-2l-2 8-5-1 3-10z" fill="${c}"/><path d="M50 32c4 1 5 6 3 12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="44" cy="27" r="1.8" fill="#fff"/>`,
  hand: c => `<path d="M22 54c-5-4-8-10-8-17V24a3 3 0 016 0v10V14a3 3 0 016 0v18V11a3 3 0 016 0v21V14a3 3 0 016 0v20l3-6a3 3 0 015 3l-5 13c-2 6-6 10-12 10h-7z" fill="${c}"/>`,
  handpump: c => `<rect x="26" y="20" width="10" height="30" rx="2" fill="${c}"/><path d="M36 26l16-10" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M26 30h-8v5" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="20" y="50" width="22" height="5" rx="2" fill="${c}"/><circle cx="31" cy="17" r="4" fill="${c}"/>`,
  stick: c => `<path d="M30 56V20c0-7 4-11 10-11s9 4 9 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 56h12" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  thali: c => `<ellipse cx="32" cy="38" rx="22" ry="10" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="24" cy="35" r="4" fill="${c}"/><circle cx="34" cy="33" r="4" fill="${c}" opacity=".8"/><circle cx="41" cy="38" r="3.5" fill="${c}" opacity=".6"/><path d="M14 30c4-8 12-12 18-12s14 4 18 12" stroke="${c}" stroke-width="2" fill="none" opacity=".5"/>`,
  cup: c => `<path d="M16 24h28v10c0 9-6 15-14 15s-14-6-14-15z" fill="${c}"/><path d="M44 28h4a5 5 0 010 10h-5" stroke="${c}" stroke-width="3.5" fill="none"/><path d="M10 52h40" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M26 18c-2-3 2-5 0-8M34 18c-2-3 2-5 0-8" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  jeep: c => `<path d="M8 40V30l6-10h18l4 10h18c2 0 3 1 3 3v7z" fill="${c}"/><circle cx="18" cy="42" r="6" fill="#fff" stroke="${c}" stroke-width="3"/><circle cx="46" cy="42" r="6" fill="#fff" stroke="${c}" stroke-width="3"/><rect x="16" y="22" width="12" height="7" fill="#fff" opacity=".8"/>`,
  lamp: c => `<path d="M32 10c4 6 6 10 6 13a6 6 0 01-12 0c0-3 2-7 6-13z" fill="${c}"/><path d="M14 36c0 9 8 14 18 14s18-5 18-14z" fill="${c}"/><path d="M24 54h16" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  kite: c => `<path d="M32 6l18 22-18 22-18-22z" fill="${c}"/><path d="M32 6v44M14 28h36" stroke="#fff" stroke-width="1.5" opacity=".7"/><path d="M32 50c-2 4 2 6 0 10" stroke="${c}" stroke-width="2" fill="none"/>`,
  kettle: c => `<path d="M18 30h26l3 16c0 4-3 6-6 6H21c-3 0-6-2-6-6z" fill="${c}"/><path d="M44 34l10-6-4 12" fill="${c}"/><path d="M22 30c0-7 4-11 9-11s9 4 9 11" stroke="${c}" stroke-width="3" fill="none"/><circle cx="31" cy="16" r="3" fill="${c}"/>`,
  star: c => `<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" fill="${c}"/>`
};
const HEADGEAR = { redcap: "#dc2626", whitecap: "#f8fafc", saffroncap: "#f97316", bluecap: "#2563eb", greencap: "#16a34a", yellowcap: "#facc15" };
const SKIN = ["#f1c9a5", "#e0b08a", "#cc9a6e", "#ad7b52", "#8f603d"];
const HAIRC = ["#1b1b1f", "#2b2118", "#3a3a40", "#6b7280", "#cfd4dc"];

const Art = {
  symbol(pid, size = 24, color) {
    const P = PARTIES[pid]; const key = P ? P.symbol : "star"; const c = color || (P ? P.color : "#94a3b8");
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="${esc(P ? P.short : pid)} symbol">${(SYMBOLS[key] || SYMBOLS.star)(c)}</svg>`;
  },
  emblem(pid, size = 42) {
    const P = PARTIES[pid] || PARTIES.IND;
    return `<div class="hud-emblem" style="width:${size}px;height:${size}px;background:radial-gradient(circle at 30% 30%, #fff, #e8edf7)">${this.symbol(pid, size * .72)}</div>`;
  },
  lookFor(p) {
    if (p.look) return p.look;
    const h = k => hash01(p.id + k);
    const muslim = p.jati === "pasmanda" || p.jati === "ashraf";
    const old = Pols.age(p) > 60;
    return {
      skin: Math.floor(h("s") * 5), female: p.f,
      hair: p.f ? (h("h") < .5 ? "bun" : "long") : (old ? (h("h") < .5 ? "receding" : "bald") : (h("h") < .7 ? "short" : "receding")),
      facial: p.f ? "none" : muslim ? (h("f") < .7 ? "beard" : "stubble") : (h("f") < .45 ? "moustache" : h("f") < .55 ? "thickmoustache" : "none"),
      glasses: h("g") < (old ? .6 : .3), headgear: muslim && h("c") < .35 ? "whitecap" : (p.party === "SP" && h("c") < .4 ? "redcap" : "none"),
      robe: h("r") < .55 ? "#f8fafc" : (PARTIES[p.party] || PARTIES.IND).color, tilak: !muslim && p.party === "BJP" && h("t") < .3, grey: old
    };
  },
  /* an illustrated portrait */
  portrait(p) {
    const L = this.lookFor(p), sk = SKIN[clamp(L.skin || 0, 0, 4)], col = (PARTIES[p.party] || PARTIES.IND).color;
    const hairC = L.grey || Pols.age(p) > 66 ? HAIRC[3] : HAIRC[Math.floor(hash01(p.id + "hc") * 3)];
    const robe = L.robe || "#f8fafc";
    let s = `<defs><linearGradient id="g${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".9"/><stop offset="1" stop-color="#0b1222"/></linearGradient></defs><rect width="64" height="64" fill="url(#g${p.id})"/>`;
    if (L.female && (L.hair === "long")) s += `<path d="M16 34c0-14 6-22 16-22s16 8 16 22v14H16z" fill="${hairC}"/>`;
    s += `<path d="M8 64c2-12 11-17 24-17s22 5 24 17z" fill="${robe}"/>`;
    if (robe.toLowerCase() === "#f97316" || L.mala) s += `<path d="M22 50c3 6 17 6 20 0" stroke="#7c2d12" stroke-width="2" fill="none" stroke-dasharray="1.5 2"/>`;
    s += `<rect x="27" y="38" width="10" height="10" rx="3" fill="${sk}"/><ellipse cx="32" cy="29" rx="11" ry="13" fill="${sk}"/>`;
    /* hair */
    const hr = L.hair || "short";
    if (hr === "short") s += `<path d="M21 26c0-9 5-13 11-13s11 4 11 13c-2-4-6-6-11-6s-9 2-11 6z" fill="${hairC}"/>`;
    else if (hr === "receding") s += `<path d="M21 27c0-6 2-10 5-11-1 3-2 6-2 9zM43 27c0-6-2-10-5-11 1 3 2 6 2 9z" fill="${hairC}"/>`;
    else if (hr === "bald") s += `<path d="M21 28c0-3 1-5 2-6v6zM43 28c0-3-1-5-2-6v6z" fill="${hairC}"/>`;
    else if (hr === "bob") s += `<path d="M19 33c-1-13 5-20 13-20s14 7 13 20c-2-3-3-8-4-11-4 2-11 2-18 0-1 3-2 8-4 11z" fill="${hairC}"/>`;
    else if (hr === "bun") s += `<path d="M21 25c0-8 5-12 11-12s11 4 11 12c-3-3-7-5-11-5s-8 2-11 5z" fill="${hairC}"/><circle cx="32" cy="12" r="5" fill="${hairC}"/>`;
    else if (hr === "long") s += `<path d="M21 26c0-9 5-13 11-13s11 4 11 13c-3-4-7-6-11-6s-8 2-11 6z" fill="${hairC}"/>`;
    /* face */
    s += `<circle cx="27.5" cy="29" r="1.3" fill="#1f2937"/><circle cx="36.5" cy="29" r="1.3" fill="#1f2937"/><path d="M29 36c2 1.3 4 1.3 6 0" stroke="#7c3f2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    if (L.facial === "moustache") s += `<path d="M27.5 33.5c2-1.2 7-1.2 9 0" stroke="${hairC}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (L.facial === "thickmoustache") s += `<path d="M26.5 33.5c3-2 8-2 11 0-2 1.5-9 1.5-11 0z" fill="${hairC}"/>`;
    if (L.facial === "beard") s += `<path d="M21 30c0 9 5 13 11 13s11-4 11-13c-1 5-4 7-11 7s-10-2-11-7z" fill="${hairC}"/>`;
    if (L.facial === "stubble") s += `<path d="M22 32c1 7 5 10 10 10s9-3 10-10" stroke="${hairC}" stroke-width="2" opacity=".35" fill="none"/>`;
    if (L.glasses) s += `<g stroke="#111827" stroke-width="1.2" fill="rgba(255,255,255,.08)"><circle cx="27.5" cy="29" r="3.4"/><circle cx="36.5" cy="29" r="3.4"/><path d="M31 29h2"/></g>`;
    if (L.tilak) s += `<path d="M32 18v6" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round"/>`;
    if (L.female) s += `<circle cx="32" cy="23.5" r="1.1" fill="#dc2626"/>`;
    const hg = L.headgear;
    if (hg && HEADGEAR[hg]) s += `<path d="M20 22c1-6 6-9 12-9s11 3 12 9z" fill="${HEADGEAR[hg]}" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>`;
    if (hg === "turban") s += `<path d="M19 23c0-8 6-12 13-12s13 4 13 12c-5-3-21-3-26 0z" fill="#f59e0b"/>`;
    return `<svg viewBox="0 0 64 64">${s}</svg>`;
  },
  avatar(p, size = 40, opts = {}) {
    if (!p) return `<div class="av" style="width:${size}px;height:${size}px"></div>`;
    const ring = (PARTIES[p.party] || PARTIES.IND).color;
    const photo = Settings.photos && p.wiki ? `<img alt="" data-wiki="${esc(p.wiki)}" loading="lazy">` : "";
    return `<div class="av ${opts.sq ? "av-sq" : ""}" style="width:${size}px;height:${size}px;--ring:${ring}" ${opts.tip !== false ? `data-tip="${esc(p.name)} · ${esc(Game.pname(p.party))}"` : ""}>${this.portrait(p)}${photo}</div>`;
  },

  /* ---------- Wikipedia photos (free, lazy, cached) ---------- */
  photoCache: null,
  loadPhotos(root) {
    if (!Settings.photos) return;
    this.photoCache = this.photoCache || Store.get("up27_photos", {});
    $$("img[data-wiki]:not([data-done])", root || document).forEach(img => {
      img.dataset.done = "1";
      const t = img.dataset.wiki, c = this.photoCache[t];
      const set = url => { if (!url) return; img.onload = () => img.classList.add("ok"); img.onerror = () => img.remove(); img.src = url; };
      if (c === "none") { img.remove(); return; }
      if (c) { set(c); return; }
      this.queue(t, url => { this.photoCache[t] = url || "none"; Store.set("up27_photos", this.photoCache); if (url) set(url); else img.remove(); });
    });
  },
  _q: [], _busy: 0, _wait: {},
  queue(title, cb) {
    if (this._wait[title]) { this._wait[title].push(cb); return; }
    this._wait[title] = [cb]; this._q.push(title); this.pump();
  },
  pump() {
    while (this._busy < 4 && this._q.length) {
      const t = this._q.shift(); this._busy++;
      fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t))
        .then(r => r.ok ? r.json() : null)
        .then(j => j && j.thumbnail ? j.thumbnail.source : null)
        .catch(() => null)
        .then(url => { (this._wait[t] || []).forEach(cb => cb(url)); delete this._wait[t]; this._busy--; this.pump(); });
    }
  }
};

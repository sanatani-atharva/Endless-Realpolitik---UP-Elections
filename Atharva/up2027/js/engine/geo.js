/* ============================================================================
   GEO — decodes the real constituency boundaries, finds neighbouring seats
   (two seats are neighbours if they share a boundary arc) and builds SVG
   paths. Pure computation; the map screen draws with it.
   ============================================================================ */
const Geo = {
  polys: null,      /* acNo → [ [ ring[[lon,lat]…] … ] poly … ] */
  bbox: null,
  adj: null,        /* acNo → [acNo…] */
  centroid: null,   /* acNo → [lon,lat] */
  _paths: null, _pathKey: "",

  decode() {
    if (this.polys || typeof UP_MAP_DATA === "undefined") return;
    const D = UP_MAP_DATA, B64 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
    const IDX = {}; for (let i = 0; i < 64; i++) IDX[B64[i]] = i;
    const reader = s => {
      let p = 0;
      return {
        u() { let r = 0, sh = 1, c; for (;;) { c = IDX[s[p++]]; if (c === undefined) return r; r += (c & 31) * sh; if (c & 32) sh *= 32; else break; } return r; },
        i() { const u = this.u(); return (u & 1) ? -((u + 1) / 2) : u / 2; }
      };
    };
    const ar = reader(D.arcs), nArcs = ar.u(), arcs = new Array(nArcs);
    for (let a = 0; a < nArcs; a++) {
      const n = ar.u(), pts = new Array(n); let x = 0, y = 0;
      for (let k = 0; k < n; k++) { x += ar.i(); y += ar.i(); pts[k] = [D.tx + x * D.sx, D.ty + y * D.sy]; }
      arcs[a] = pts;
    }
    const gr = reader(D.geoms), nG = gr.u();
    const polys = {}, arcOwners = {};
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    for (let g = 0; g < nG; g++) {
      const ac = gr.u(), nPoly = gr.u(), out = [];
      for (let pi = 0; pi < nPoly; pi++) {
        const nRing = gr.u(), rings = [];
        for (let ri = 0; ri < nRing; ri++) {
          const nRef = gr.u(), ring = [];
          for (let k = 0; k < nRef; k++) {
            const idx = gr.i(), rev = idx < 0, ai = rev ? ~idx : idx, arc = arcs[ai];
            if (!arc) continue;
            (arcOwners[ai] = arcOwners[ai] || new Set()).add(ac);
            if (rev) for (let q = arc.length - 1; q >= 0; q--) ring.push(arc[q]); else for (let q = 0; q < arc.length; q++) ring.push(arc[q]);
          }
          const clean = [];
          for (let c = 0; c < ring.length; c++) {
            const pt = ring[c];
            if (c > 0 && pt[0] === ring[c - 1][0] && pt[1] === ring[c - 1][1]) continue;
            if (pt[0] < minX) minX = pt[0]; if (pt[0] > maxX) maxX = pt[0];
            if (pt[1] < minY) minY = pt[1]; if (pt[1] > maxY) maxY = pt[1];
            clean.push(pt);
          }
          if (clean.length > 2) rings.push(clean);
        }
        if (rings.length) out.push(rings);
      }
      polys[ac] = out;
    }
    this.polys = polys;
    this.bbox = { minLon: minX, maxLon: maxX, minLat: minY, maxLat: maxY };
    const adj = {}; for (let ac = 1; ac <= 403; ac++) adj[ac] = new Set();
    for (const a in arcOwners) { const o = [...arcOwners[a]]; for (const x of o) for (const y of o) if (x !== y) adj[x].add(y); }
    this.adj = {}; for (const k in adj) this.adj[k] = [...adj[k]];
    this.centroid = {};
    for (let ac = 1; ac <= 403; ac++) {
      const ps = polys[ac]; let best = -1, bc = null;
      (ps || []).forEach(rings => {
        const r = rings[0]; let A = 0, cx = 0, cy = 0;
        for (let k = 0; k < r.length - 1; k++) { const f = r[k][0] * r[k + 1][1] - r[k + 1][0] * r[k][1]; A += f; cx += (r[k][0] + r[k + 1][0]) * f; cy += (r[k][1] + r[k + 1][1]) * f; }
        A /= 2; if (Math.abs(A) > best && Math.abs(A) > 1e-12) { best = Math.abs(A); bc = [cx / (6 * A), cy / (6 * A)]; }
      });
      this.centroid[ac] = bc;
    }
  },

  neighbours(ac) { this.decode(); return (this.adj && this.adj[ac]) || []; },

  projection(w, h, pad = 10) {
    this.decode();
    const b = this.bbox, merc = lat => (180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
    const x0 = b.minLon, x1 = b.maxLon, y0 = merc(b.minLat), y1 = merc(b.maxLat);
    const s = Math.min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0));
    const ox = pad + ((w - 2 * pad) - (x1 - x0) * s) / 2, oy = pad + ((h - 2 * pad) - (y1 - y0) * s) / 2;
    return { x: lon => ox + (lon - x0) * s, y: lat => oy + (y1 - merc(lat)) * s };
  },

  paths(w, h) {
    const key = w + "x" + h;
    if (this._paths && this._pathKey === key) return this._paths;
    const pr = this.projection(w, h), out = {};
    for (let ac = 1; ac <= 403; ac++) {
      let d = "";
      (this.polys[ac] || []).forEach(rings => rings.forEach(r => {
        r.forEach((pt, k) => { d += (k ? "L" : "M") + pr.x(pt[0]).toFixed(1) + " " + pr.y(pt[1]).toFixed(1); });
        d += "Z";
      }));
      out[ac] = d;
    }
    this._paths = out; this._pathKey = key; this._proj = pr;
    return out;
  },
  point(ac, w, h) { this.paths(w, h); const c = this.centroid[ac]; return c ? [this._proj.x(c[0]), this._proj.y(c[1])] : [w / 2, h / 2]; }
};

/* ============================================================================
   ELECTORATE — the voter model.

   Every constituency is split into voter CELLS: jati × occupation-group.
   A cell has a size (electors × turnout × share) and a utility for every
   party. Candidates on the ballot compete for each cell with a softmax.

   Because every vote is counted once, inside exactly one cell, the state
   total for a party is identical whether you add it up by jati, by group or
   by region. (Requirement: "net vote % must come equal by all 3 methods".)

   Utility(cell, party) =
        A[jati][party]            calibrated caste base (2022)
      + GROUP_LEAN[group][party]  occupation lean
      + REGION_LEAN[party][reg]   small-party reach
      + D[seat][party]            local strength, fitted to the real 2022 result
      + K × sentiment             everything the game changes: campaigns,
                                   bills, events, leaders, war rooms …
   This file is pure (no DOM, no G). Callers pass a context.
   ============================================================================ */

const NP = PARTY_IDS.length, NJ = JATI_IDS.length, NG = GROUP_IDS.length, NR = REGION_IDS.length;
const PIDX = Object.fromEntries(PARTY_IDS.map((p, i) => [p, i]));
const JIDX = Object.fromEntries(JATI_IDS.map((j, i) => [j, i]));
const GIDX = Object.fromEntries(GROUP_IDS.map((g, i) => [g, i]));
const RIDX = Object.fromEntries(REGION_IDS.map((r, i) => [r, i]));
const SENT_K = 0.025;          /* 1 sentiment point ≈ +0.4 pp inside that community */
const CASTE_MATCH = 0.20;      /* voters prefer a candidate of their own jati */
const BLOC_MATCH = 0.05;

const Electorate = {
  acs: [],                     /* static per-seat data, built once */
  A: new Float64Array(NJ * NP),
  D: null,                     /* Float64Array(403*NP) */
  GL: new Float64Array(NG * NP),
  RL: new Float64Array(NR * NP),
  ready: false,

  /* ---------- build static seat data ---------- */
  build() {
    if (this.ready) return;
    const jatiBlocIdx = JATIS.map(j => j.bloc);
    this.jatiBloc = jatiBlocIdx;
    SEATS.forEach((s, i) => {
      const [no, name, district, pc, region, res] = s;
      const h22 = SEAT_HISTORY["2022"][i];
      const totalVotes = h22[7] > 0 ? h22[2] / (h22[7] / 100) : 230000;
      const turnout = (h22[6] || 61) / 100;
      const electors = totalVotes / turnout;
      /* urbanisation */
      let urban = 0.12 + (METRO_DISTRICTS[district] || 0);
      if (URBAN_NAME.test(name)) urban += 0.4;
      if (name === district) urban += 0.15;
      urban = clamp(urban, 0.05, 0.95);
      /* jati composition */
      const comp = new Float64Array(NJ);
      const tilt = DISTRICT_TILT[district] || {};
      let t = 0;
      JATIS.forEach((j, k) => {
        let v = j.share * (j.regionMult[region] || 1) * (tilt[j.id] || 1);
        v *= 0.85 + 0.3 * hash01("c" + no + j.id);            /* stable local variation */
        if (res === "SC" && j.bloc === "sc") v *= 1.3;          /* reserved seats are reserved for a reason */
        if (res === "ST" && j.id === "other_sc") v *= 2.5;
        if (urban > 0.5 && (j.id === "vaishya" || j.id === "others" || j.id === "ashraf")) v *= 1 + (urban - 0.5);
        comp[k] = v; t += v;
      });
      for (let k = 0; k < NJ; k++) comp[k] /= t;
      /* P(group | jati) */
      const gp = new Float64Array(NJ * NG);
      JATIS.forEach((j, k) => {
        const m = JATI_GROUP_MULT[j.id]; let tt = 0;
        GROUPS.forEach((g, gi) => {
          let v = g.share * (m[g.id] || 1);
          if (g.id === "middle") v *= 1 + 2 * urban;
          if (g.id === "traders") v *= 1 + 1.5 * urban;
          if (g.id === "govtemp") v *= 1 + urban;
          if (g.id === "farmers") v *= 1 - 0.85 * urban;
          if (g.id === "labour") v *= 1 - 0.2 * urban;
          if (g.id === "farmers" && region === "west") v *= 1.15;
          if (g.id === "labour" && region === "purva") v *= 1.15;
          gp[k * NG + gi] = v; tt += v;
        });
        for (let gi = 0; gi < NG; gi++) gp[k * NG + gi] /= tt;
      });
      this.acs.push({ i, no, name, district, pc, region, ri: RIDX[region], res, electors, turnout, urban, comp, gp });
    });
    /* static leans */
    GROUP_IDS.forEach((g, gi) => { const l = GROUP_LEAN[g] || {}; for (const p in l) this.GL[gi * NP + PIDX[p]] = l[p]; });
    REGION_IDS.forEach((r, ri) => { for (const p in REGION_LEAN) this.RL[ri * NP + PIDX[p]] = REGION_LEAN[p][r] || 0; });
    /* calibration (precomputed by tools/calibrate.js, else computed now) */
    this.D = new Float64Array(SEATS.length * NP);
    if (typeof CALIBRATION !== "undefined") this.loadCalibration(CALIBRATION);
    else this.calibrate(18, 5);
    this.ready = true;
  },

  loadCalibration(c) {
    for (let k = 0; k < NJ * NP; k++) this.A[k] = c.A[k];
    for (const key in c.D) { const [i, p] = key.split(":"); this.D[(+i) * NP + PIDX[p]] = c.D[key]; }
  },

  /* ---------- the core: run one election (or projection) ----------
     ctx = {
       dynJ: Float64Array(NP*NJ)   extra utility per party×jati
       dynG: Float64Array(NP*NG)   per party×group
       dynR: Float64Array(NP*NR)   per party×region
       dynAll: Float64Array(NP)
       contest: [ [cand, …] per seat ] where cand = { p: partyIdx, mem: [partyIdx…] (alliance partners
                not on this ballot), q: quality utility, j: jatiIdx|-1, rebelOf: partyIdx|-1, id }
       noise: null | { seat: (i,c)=>number, swing: Float64Array(NP*NR) }
       only: optional Set of seat indices to run (by-elections / phases)
       detail: true to keep per-seat jati breakdown
     }                                                                   */
  run(ctx) {
    const NP = PARTY_IDS.length, NJ = JATI_IDS.length, NG = GROUP_IDS.length, NR = REGION_IDS.length; /* local copies: fast in hot loops */
    const CM = CASTE_MATCH, BM = BLOC_MATCH, jb = this.jatiBloc;
    const acs = this.acs, A = this.A, D = this.D, GL = this.GL, RL = this.RL;
    const dynJ = ctx.dynJ, dynG = ctx.dynG, dynR = ctx.dynR, dynAll = ctx.dynAll;
    const out = {
      seats: new Array(acs.length),
      byJati: new Float64Array(NJ * NP), byGroup: new Float64Array(NG * NP), byRegion: new Float64Array(NR * NP),
      total: new Float64Array(NP), turnoutVotes: 0
    };
    /* exp of the group-only part, once per run: E2[g*NP+p] */
    const E2 = new Float64Array(NG * NP);
    for (let g = 0; g < NG; g++) for (let p = 0; p < NP; p++) E2[g * NP + p] = Math.exp(GL[g * NP + p] + dynG[p * NG + g]);
    const E1 = new Float64Array(NP), EU = new Float64Array(NP);
    const MAXC = 16, S = new Float64Array(MAXC), B = new Float64Array(MAXC * NJ);
    for (const ac of acs) {
      if (ctx.only && !ctx.only.has(ac.i)) continue;
      const cands = ctx.contest[ac.i];
      if (!cands || !cands.length) continue;
      const nc = Math.min(cands.length, MAXC);
      const seatVotes = new Float64Array(nc);
      const voters = ac.electors * ac.turnout * (ctx.turnoutMult ? ctx.turnoutMult(ac.i) : 1);
      const dOff = ac.i * NP, rOff = ac.ri * NP;
      /* candidate bonus (quality + noise + caste match) as a multiplier, per jati */
      for (let c = 0; c < nc; c++) {
        const cd = cands[c];
        const shock = ctx.noise ? ctx.noise.seat(ac.i, c) + (ctx.noise.swing ? ctx.noise.swing[cd.p * NR + ac.ri] : 0) : 0;
        for (let j = 0; j < NJ; j++) {
          let b = cd.q + shock;
          if (cd.j === j) b += CM; else if (cd.j >= 0 && jb[cd.j] === jb[j]) b += BM;
          B[c * NJ + j] = Math.exp(b);
        }
      }
      for (let j = 0; j < NJ; j++) {
        const cj = ac.comp[j]; if (cj <= 0) continue;
        for (let p = 0; p < NP; p++) E1[p] = Math.exp(A[j * NP + p] + D[dOff + p] + RL[rOff + p] + dynJ[p * NJ + j] + dynR[p * NR + ac.ri] + dynAll[p]);
        for (let g = 0; g < NG; g++) {
          const w = voters * cj * ac.gp[j * NG + g]; if (w <= 0) continue;
          const go = g * NP;
          for (let p = 0; p < NP; p++) EU[p] = E1[p] * E2[go + p];
          let tot = 0;
          for (let c = 0; c < nc; c++) {
            const cd = cands[c];
            let s = EU[cd.p];
            if (cd.mem) { const tau = cd.tau || 0.75; for (let k = 0; k < cd.mem.length; k++) s += tau * EU[cd.mem[k]]; }
            if (cd.rebelOf >= 0) s += (cd.pull || 0.25) * EU[cd.rebelOf];
            s *= B[c * NJ + j];
            S[c] = s; tot += s;
          }
          if (tot <= 0) continue;
          const f = w / tot;
          for (let c = 0; c < nc; c++) {
            const vv = S[c] * f; seatVotes[c] += vv;
            const p = cands[c].p;
            out.byJati[j * NP + p] += vv; out.byGroup[go + p] += vv; out.byRegion[ac.ri * NP + p] += vv; out.total[p] += vv;
          }
        }
      }
      /* seat result */
      let w1 = -1, w2 = -1;
      for (let c = 0; c < nc; c++) { if (w1 < 0 || seatVotes[c] > seatVotes[w1]) { w2 = w1; w1 = c; } else if (w2 < 0 || seatVotes[c] > seatVotes[w2]) w2 = c; }
      let tv = 0; for (let c = 0; c < nc; c++) tv += seatVotes[c];
      out.turnoutVotes += tv;
      out.seats[ac.i] = {
        votes: Array.from(seatVotes, v => Math.round(v)), total: Math.round(tv),
        win: w1, run: w2, margin: w2 >= 0 ? (seatVotes[w1] - seatVotes[w2]) / tv : 1
      };
    }
    return out;
  },

  /* ---------- helpers on results ---------- */
  shareTotal(res) { const t = sum(res.total); const o = {}; PARTY_IDS.forEach((p, i) => o[p] = t ? res.total[i] / t : 0); return o; },
  shareBy(res, dim, idx) { /* dim: "byJati"|"byGroup"|"byRegion" */
    const n = NP, arr = res[dim]; let t = 0; for (let p = 0; p < n; p++) t += arr[idx * n + p];
    const o = {}; PARTY_IDS.forEach((p, i) => o[p] = t ? arr[idx * n + i] / t : 0); return o;
  },
  votesBy(res, dim, idx) { let t = 0; for (let p = 0; p < NP; p++) t += res[dim][idx * NP + p]; return t; },

  /* ---------- 2022 contest (for calibration) ---------- */
  contest2022() {
    const H = SEAT_HISTORY["2022"];
    const fronts = FRONTS_2022;
    return this.acs.map(ac => {
      const h = H[ac.i];
      const inSeat = new Set([h[1], h[4]]);
      const pickFront = (front, lead) => {
        const members = Object.keys(fronts).filter(p => fronts[p] === front);
        const here = members.find(p => p !== lead && inSeat.has(p));
        const cand = here || lead;
        return { p: PIDX[cand], mem: members.filter(m => m !== cand).map(m => PIDX[m]), q: 0, j: -1, rebelOf: -1, tau: 0.8 };
      };
      const c = [pickFront("NDA", "BJP"), pickFront("SPA", "SP")];
      c.push({ p: PIDX.BSP, q: 0, j: -1, rebelOf: -1 });
      c.push({ p: PIDX.INC, q: 0, j: -1, rebelOf: -1 });
      c.push({ p: PIDX.IND, q: 0, j: -1, rebelOf: -1 });
      const mus = ac.comp[JIDX.pasmanda] + ac.comp[JIDX.ashraf];
      if (mus > 0.22 || inSeat.has("AIMIM")) c.push({ p: PIDX.AIMIM, q: 0, j: -1, rebelOf: -1 });
      if (inSeat.has("JDL") || (ac.district === "Pratapgarh" || ac.district === "Kaushambi")) c.push({ p: PIDX.JDL, q: 0, j: -1, rebelOf: -1 });
      if (ac.region === "west" && ac.comp[JIDX.jatav] > 0.2) c.push({ p: PIDX.ASP, q: 0, j: -1, rebelOf: -1 });
      return c;
    });
  },

  zeroCtx() {
    return { dynJ: new Float64Array(NP * NJ), dynG: new Float64Array(NP * NG), dynR: new Float64Array(NP * NR), dynAll: new Float64Array(NP) };
  },

  /* ---------- calibration: fit A to 2022 caste voting and D to every seat's 2022 result ----------
     Alliance partners are fitted as a FRONT (their 2022 votes were pooled), so a party that
     never stood on its own (e.g. AD(K) on the SP symbol) cannot inflate without limit.        */
  calibrate(itA = 25, itD = 6, log) {
    const T = new Float64Array(NJ * NP);
    JATI_IDS.forEach((j, ji) => { const row = VOTE_2022_BY_JATI[j]; let t = 0; PARTY_IDS.forEach(p => { t += row[p] || 0; }); PARTY_IDS.forEach((p, pi) => { T[ji * NP + pi] = Math.max(0.0005, (row[p] || 0) / t); }); });
    for (let k = 0; k < NJ * NP; k++) this.A[k] = Math.log(T[k]);
    const AMAX = new Float64Array(NJ * NP); for (let k = 0; k < NJ * NP; k++) AMAX[k] = this.A[k] + 2.2;
    const ctx = this.zeroCtx(); ctx.contest = this.contest2022();
    const H = SEAT_HISTORY["2022"];
    const front = PARTY_IDS.map(p => FRONTS_2022[p] || p);
    const fronts = [...new Set(front)];
    const fitA = (n) => {
      for (let it = 0; it < n; it++) {
        const r = this.run(ctx);
        let err = 0;
        for (let j = 0; j < NJ; j++) {
          let t = 0; for (let p = 0; p < NP; p++) t += r.byJati[j * NP + p];
          const RF = {}, TF = {};
          for (let p = 0; p < NP; p++) { RF[front[p]] = (RF[front[p]] || 0) + r.byJati[j * NP + p] / t; TF[front[p]] = (TF[front[p]] || 0) + T[j * NP + p]; }
          fronts.forEach(f => err += Math.abs(TF[f] - RF[f]));
          for (let p = 0; p < NP; p++) {
            const f = front[p];
            let d = Math.log(TF[f]) - Math.log(Math.max(0.0005, RF[f]));
            const realP = r.byJati[j * NP + p] / t;
            if (f !== PARTY_IDS[p] && realP > 0.002 * RF[f]) d += 0.3 * (Math.log(T[j * NP + p] / TF[f]) - Math.log(realP / RF[f]));
            const k = j * NP + p;
            this.A[k] = Math.min(AMAX[k], this.A[k] + 0.7 * clamp(d, -1, 1));
          }
        }
        if (log) log("A it " + it + " err " + err.toFixed(3));
      }
    };
    const fitD = (n) => {
      for (let it = 0; it < n; it++) {
        const r = this.run(ctx);
        let hits = 0;
        this.acs.forEach(ac => {
          const s = r.seats[ac.i]; const cands = ctx.contest[ac.i];
          const h = H[ac.i];
          [[h[1], h[7]], [h[4], h[8]]].forEach(([party, share]) => {
            const ci = cands.findIndex(c => PARTY_IDS[c.p] === party); if (ci < 0 || !share) return;
            const model = Math.max(0.005, s.votes[ci] / s.total);
            this.D[ac.i * NP + cands[ci].p] += 0.9 * clamp(Math.log(share / 100) - Math.log(model), -1.2, 1.2);
          });
          if (PARTY_IDS[cands[s.win].p] === h[1]) hits++;
        });
        if (log) log("D it " + it + " seat hits " + hits);
      }
    };
    fitA(itA); fitD(itD); fitA(Math.ceil(itA / 3)); fitD(itD);
    return ctx;
  },

  /* ---------- where would a party gain most per unit of effort? (AI targeting) ---------- */
  elasticity(res, contest, pIdx) {
    const byRJ = new Float64Array(NR * NJ), byG = new Float64Array(NG);
    for (const ac of this.acs) {
      const s = res.seats[ac.i]; if (!s) continue;
      const cands = contest[ac.i];
      const mine = cands.findIndex(c => c.p === pIdx || (c.mem && c.mem.includes(pIdx)));
      if (mine < 0) continue;
      const myShare = s.votes[mine] / s.total;
      let best = 0; s.votes.forEach((v, c) => { if (c !== mine) best = Math.max(best, v / s.total); });
      const m = myShare - best;
      const w = Math.exp(-Math.pow(m / 0.07, 2));
      for (let j = 0; j < NJ; j++) byRJ[ac.ri * NJ + j] += w * ac.comp[j];
      for (let j = 0; j < NJ; j++) for (let g = 0; g < NG; g++) byG[g] += w * ac.comp[j] * ac.gp[j * NG + g];
    }
    return { byRJ, byG };
  }
};

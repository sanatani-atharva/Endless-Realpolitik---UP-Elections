/* ============================================================================
   PARTIES — money, political capital, public sentiment, the war room and
   how all of that becomes utility in the voter model.

   Sentiment is kept in "points" (see SENT_K). Two layers:
     sent  — campaign noise, events, attacks. Decays every turn.
     base  — structural: laws passed, delivery, long work on the ground. Slow.
   Structural leader effects (who is in the party, who leads, who runs the
   war room) are recomputed live and measured against the start of the game,
   so poaching Keshav Prasad Maurya really moves Maurya votes — and nothing
   moves until somebody actually does something.
   ============================================================================ */
const START_FUNDS = { BJP: 650, SP: 260, BSP: 320, INC: 140, RLD: 50, SBSP: 35, NISHAD: 30, ADS: 45, ADK: 16, JDL: 26, AIMIM: 30, ASP: 24, IND: 0 };
const CAPITAL_CAP = { campaign: 45, govern: 70 };
const emptySent = () => ({ all: 0, jati: zeros(JATI_IDS), groups: zeros(GROUP_IDS), regions: zeros(REGION_IDS) });

const Parties = {
  init(diff) {
    G.parties = {};
    PARTY_IDS.forEach(pid => {
      G.parties[pid] = {
        id: pid, fund: START_FUNDS[pid] * (pid === G.player ? DIFFICULTY[diff].playerFund : 1), capital: 20,
        sent: emptySent(), base: emptySent(), momentum: 0, ground: zeros(REGION_IDS),
        wr: { members: [], roles: {} }, manifesto: [], kept: [], broken: [], front: null,
        seats: 0, mlcs: 0, contestN: null, ledger: [], ai: { arm: null, mem: {} }, cmFaceless: false
      };
      const d = START_DRIFT_2027[pid]; if (d) this.shift(pid, d, 1, "base");
    });
  },
  list() { return REAL_PARTIES.map(p => G.parties[p]); },

  /* ---------- sentiment ---------- */
  shift(pid, eff, mult = 1, layer = "sent") {
    const P = G.parties[pid]; if (!P || !eff) return;
    const S = P[layer];
    /* diminishing returns: piling more onto the same community does less and less */
    const add = (cur, d) => { if (!d || !isFinite(d)) return cur; if (cur * d > 0) d /= 1 + Math.abs(cur) / (layer === "sent" ? 4 : 10); return clamp(cur + d, -40, 40); };
    if (eff.all) S.all = add(S.all, eff.all * mult);
    for (const k in eff.jati || {}) if (k in S.jati) S.jati[k] = add(S.jati[k], eff.jati[k] * mult);
    for (const k in eff.groups || {}) if (k in S.groups) S.groups[k] = add(S.groups[k], eff.groups[k] * mult);
    for (const k in eff.regions || {}) if (k in S.regions) S.regions[k] = add(S.regions[k], eff.regions[k] * mult);
    G.dirty = true;
  },
  decay(k) { /* k = 1 per week; months use k≈4 */
    const fs = Math.pow(0.958, k), fb = Math.pow(0.9975, k);
    PARTY_IDS.forEach(pid => {
      const P = G.parties[pid];
      [[P.sent, fs], [P.base, fb]].forEach(([S, f]) => {
        S.all *= f; for (const x in S.jati) S.jati[x] *= f; for (const x in S.groups) S.groups[x] *= f; for (const x in S.regions) S.regions[x] *= f;
      });
      P.momentum = clamp(P.momentum * Math.pow(0.85, k), -10, 10);
      for (const r in P.ground) P.ground[r] *= Math.pow(0.985, k);
    });
  },

  /* ---------- money & capital ---------- */
  spend(pid, cost = {}) {
    const P = G.parties[pid];
    const fund = cost.fund || 0, cap = cost.capital || 0;
    if (P.fund + 1e-9 < fund || P.capital + 1e-9 < cap) return false;
    P.fund -= fund; P.capital -= cap;
    if (fund) this.book(pid, "spend", -fund);
    return true;
  },
  canAfford(pid, cost = {}) { const P = G.parties[pid]; return P.fund + 1e-9 >= (cost.fund || 0) && P.capital + 1e-9 >= (cost.capital || 0); },
  book(pid, kind, amt) { const P = G.parties[pid]; P.ledger.push({ d: G.day, k: kind, a: round2(amt) }); if (P.ledger.length > 120) P.ledger.shift(); },
  role(pid, role) { const id = G.parties[pid].wr.roles[role]; return id ? G.pols[id] : null; },

  /* weekly income breakdown (₹ crore) */
  income(pid) {
    const P = G.parties[pid];
    const share = PROJ ? (PROJ.share[pid] || 0) : PARTIES[pid].base2022 / 100;
    const out = {};
    out.donations = 1.1 + 95 * Math.pow(share, 1.5) + 8 * share;
    if (Game.isRuling(pid)) out.power = Game.playerLeadsGov() && pid === G.player || (G.gov && G.gov.lead === pid) ? 14 : 5;
    const t = this.role(pid, "treasurer"); if (t) out.treasurer = 0.04 * Math.max(0, t.clout + t.org - 80) * Math.max(.3, Math.sqrt(share / .3));
    const mid = (P.sent.groups.middle + P.sent.groups.traders + P.base.groups.middle + P.base.groups.traders) / 4;
    out.crowdfunding = Math.max(0, mid * .08 * Math.sqrt(share / .3));
    for (const k in out) out[k] = round2(out[k]);
    return out;
  },
  salaries(pid) { return round2(sum(Pols.top(pid), p => p.salary || 0)); },
  upkeep(pid) { return round2(0.15 + (G.parties[pid].seats || 0) * 0.004); },
  capitalIncome(pid) {
    let c = G.mode === "govern" ? 10 : 7;
    const pr = this.role(pid, "president"); if (pr) c += (pr.org - 50) / 12;
    const cc = this.role(pid, "campaign"); if (cc && G.mode === "campaign") c += (cc.org + cc.orat - 100) / 25;
    if (Game.isRuling(pid)) c += G.gov.lead === pid ? 4 : 2;
    return Math.max(3, Math.round(c));
  },
  /* runs every turn for every party; k = weeks in this turn (1 campaign, ~4.3 govern) */
  economyTick(pid, k) {
    const P = G.parties[pid];
    if (pid === "IND") return;
    const inc = sum(Object.values(this.income(pid))) * k;
    const sal = this.salaries(pid) * k, up = this.upkeep(pid) * k;
    P.fund += inc - sal - up;
    this.book(pid, "income", inc); this.book(pid, "salaries", -sal); this.book(pid, "upkeep", -up);
    if (P.fund < 0) { /* cannot pay salaries: leaders get angry */
      Pols.top(pid).forEach(p => { p.happy = Math.max(0, p.happy - 6); });
      if (pid === G.player) Game.notify("Party treasury is in the red — leaders are going unpaid!", "bad");
    }
    P.capital = Math.min(CAPITAL_CAP[G.mode === "govern" ? "govern" : "campaign"], P.capital + this.capitalIncome(pid));
  },

  /* ---------- war room ---------- */
  addToWarRoom(pid, polId) {
    const W = G.parties[pid].wr, p = G.pols[polId];
    if (!p || p.party !== pid || W.members.includes(polId)) return false;
    if (W.members.length >= WR_SIZE) return false;
    W.members.push(polId); p.pos.wrMember = true; G.dirty = true; return true;
  },
  removeFromWarRoom(pid, polId) {
    const W = G.parties[pid].wr, p = G.pols[polId];
    W.members = W.members.filter(x => x !== polId);
    for (const r in W.roles) if (W.roles[r] === polId) delete W.roles[r];
    if (p) { delete p.pos.wr; delete p.pos.wrMember; }
    G.dirty = true;
  },
  setRole(pid, role, polId) {
    const W = G.parties[pid].wr;
    const prev = W.roles[role]; if (prev && G.pols[prev]) delete G.pols[prev].pos.wr;
    if (!polId) { delete W.roles[role]; G.dirty = true; return true; }
    const p = G.pols[polId]; if (!p || p.party !== pid) return false;
    if (!W.members.includes(polId)) { if (!this.addToWarRoom(pid, polId)) return false; }
    for (const r in W.roles) if (W.roles[r] === polId) delete W.roles[r];
    W.roles[role] = polId; p.pos.wr = role; p.pos.wrMember = true;
    if (role === "cmface") G.parties[pid].cmFaceless = false;
    G.dirty = true; return true;
  },
  /* AI (and the "auto" button): best people into best roles */
  autoWarRoom(pid, keepCurrent) {
    const P = G.parties[pid];
    if (!keepCurrent) { [...P.wr.members].forEach(id => this.removeFromWarRoom(pid, id)); }
    const pool = Pols.top(pid).filter(p => !P.wr.members.includes(p.id));
    const mlas = Pols.mlas(pid).filter(p => !p.top && !P.wr.members.includes(p.id)).sort((a, b) => Pols.influence(b) - Pols.influence(a)).slice(0, 12);
    const cand = pool.concat(mlas);
    const used = new Set(P.wr.members);
    const fillRole = (role, score) => {
      if (P.wr.roles[role]) return;
      const best = maxBy(cand.filter(p => !used.has(p.id) || (P.wr.members.includes(p.id) && !p.pos.wr)), score);
      if (best && P.wr.members.length < WR_SIZE + (P.wr.members.includes(best.id) ? 1 : 0)) { this.setRole(pid, role, best.id); used.add(best.id); }
    };
    if (!P.cmFaceless) fillRole("cmface", p => p.clout * 1.4 + p.orat * .4 + (p.tier === 1 ? 40 : 0));
    fillRole("president", p => p.org * 1.3 + p.clout * .5);
    fillRole("campaign", p => p.org + p.orat);
    fillRole("treasurer", p => p.org + p.clout * .6);
    fillRole("media", p => p.orat * 1.5 + (Pols.age(p) < 45 ? 10 : 0));
    REGIONS.forEach(r => fillRole("in_" + r.id, p => Pols.competence(p).regions[r.id] * 1.5 + p.org * .3));
    /* top up to 10 members, favouring communities not yet represented */
    while (P.wr.members.length < WR_SIZE) {
      const have = countBy(P.wr.members.map(id => G.pols[id]), p => JATIS.find(j => j.id === p.jati).bloc);
      const next = maxBy(cand.filter(p => !P.wr.members.includes(p.id)), p => p.clout + (have[JATIS.find(j => j.id === p.jati).bloc] ? 0 : 25));
      if (!next) break;
      this.addToWarRoom(pid, next.id);
    }
  },

  /* ---------- structural effects (utility units) ---------- */
  structEffects(pid) {
    const J = new Array(NJ).fill(0), Gg = new Array(NG).fill(0), R = new Array(NR).fill(0); let all = 0;
    const P = G.parties[pid]; if (!P) return { J, Gg, R, all };
    /* top leaders: each carries their own community and home region */
    Pols.top(pid).forEach(L => {
      let m = .85;
      if (L.pos.gov === "cm" || L.pos.wr === "cmface") m = 1.6; else if (L.pos.gov === "dycm" || L.pos.wr === "president") m = 1.3;
      else if (L.pos.wr) m = 1.15; else if (L.pos.gov) m = 1.1; else if (L.pos.wrMember) m = 1.05;
      const cred = .6 + .4 * Math.min(1, (G.day - L.joined) / 180);
      const e = .0022 * Math.max(0, L.clout - 35) * m * cred;
      const jb = JATIS.find(j => j.id === L.jati).bloc;
      JATIS.forEach((j, k) => { if (j.id === L.jati) J[k] += e; else if (j.bloc === jb) J[k] += e * .25; });
      R[RIDX[L.region]] += e * .5;
      for (const g in L.grp) Gg[GIDX[g]] += e * .3 * L.grp[g];
    });
    /* war room: who sits at the table is a signal to every community */
    const mem = P.wr.members.map(id => G.pols[id]).filter(Boolean);
    const cnt = countBy(mem, p => p.jati), blocCnt = countBy(mem, p => JATIS.find(j => j.id === p.jati).bloc);
    const maxC = Math.max(0, ...Object.values(cnt));
    JATIS.forEach((j, k) => {
      J[k] += .035 * Math.sqrt(cnt[j.id] || 0);
      if (mem.length >= 5 && !blocCnt[j.bloc] && j.bloc !== "other") J[k] -= .015;
      if (maxC >= 5 && !cnt[j.id]) J[k] -= .008 * (maxC - 4);
    });
    /* regional in-charges */
    REGIONS.forEach((r, k) => {
      const h = this.role(pid, "in_" + r.id);
      R[k] += h ? .05 * (Pols.competence(h).regions[r.id] - 50) / 50 : -.02;
    });
    /* the CM face */
    const cm = this.role(pid, "cmface") || (G.gov && G.gov.lead === pid && G.gov.cm ? G.pols[G.gov.cm] : null);
    if (cm) { all += .0025 * (cm.clout - 60); J[JIDX[cm.jati]] += .06; R[RIDX[cm.region]] += .03; }
    else if (PARTIES[pid].base2022 > 5) all -= .02;
    const md = this.role(pid, "media"); if (md) all += .0008 * (md.orat - 50);
    return { J, Gg, R, all };
  },
  captureBaselines() { G.structBase = {}; PARTY_IDS.forEach(pid => { G.structBase[pid] = this.structEffects(pid); }); },

  /* ---------- the context the voter model runs on ---------- */
  buildCtx() {
    const ctx = Electorate.zeroCtx();
    PARTY_IDS.forEach((pid, pi) => {
      const P = G.parties[pid], S = this.structEffects(pid), SB = G.structBase[pid] || S;
      const sJ = P.sent.jati, bJ = P.base.jati;
      JATI_IDS.forEach((j, k) => { ctx.dynJ[pi * NJ + k] = SENT_K * (sJ[j] + bJ[j]) + (S.J[k] - SB.J[k]); });
      GROUP_IDS.forEach((g, k) => { ctx.dynG[pi * NG + k] = SENT_K * (P.sent.groups[g] + P.base.groups[g]) + (S.Gg[k] - SB.Gg[k]); });
      REGION_IDS.forEach((r, k) => { ctx.dynR[pi * NR + k] = SENT_K * (P.sent.regions[r] + P.base.regions[r]) + (S.R[k] - SB.R[k]) + .0015 * P.ground[r]; });
      let all = SENT_K * (P.sent.all + P.base.all + clamp(P.momentum, -10, 10) * .5) + (S.all - SB.all);
      if (G.gov && G.gov.parties && G.gov.parties.includes(pid) && G.mode !== "campaign") all += SENT_K * (G.gov.approval - 50) * .25;
      if (G.gov && G.gov.parties && G.gov.parties.includes(pid) && G.mode === "campaign") all += SENT_K * ((G.gov.approval || 50) - 50) * .2;
      ctx.dynAll[pi] = all;
    });
    return ctx;
  },

  /* plain-language view of where a party stands with each community (for the UI) */
  mood(pid, kind, key) {
    const P = G.parties[pid];
    const m = { jati: "jati", group: "groups", region: "regions" }[kind];
    return (P.sent[m][key] || 0) + (P.base[m][key] || 0);
  }
};

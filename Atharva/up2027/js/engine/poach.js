/* ============================================================================
   POACH — bringing leaders across party lines.

   A leader weighs: loyalty, how far apart the two parties' ideologies are
   (scaled by how ideological the leader is), what they hold today, how the
   two parties are doing, how they are treated (pay, posts, a denied ticket)
   — against what is offered: money, a promised post (Deputy CM, minister,
   War Room, Coalition Council, MLC), a ticket from a named seat.
   They state demands, haggle for a few rounds and may walk out. When a big
   name moves, their community moves a little with them, and the party they
   left fights back.
   ============================================================================ */
const POACH_POSTS = [
  { id: "cmface",    name: "CM Face",                       v: 85, needWR: true },
  { id: "dycm",      name: "Deputy CM (on forming govt)",   v: 55, promise: true },
  { id: "president", name: "State President",               v: 42, needWR: true },
  { id: "minister",  name: "Cabinet berth (on forming govt)", v: 32, promise: true },
  { id: "role",      name: "War Room role (regional in-charge)", v: 26, needWR: true },
  { id: "council",   name: "Coalition Council seat",        v: 22, promise: true },
  { id: "warroom",   name: "War Room member",               v: 16, needWR: true },
  { id: "mlc",       name: "Vidhan Parishad seat (MLC)",    v: 20, promise: true }
];

const Poach = {
  moneyRate(p) { return clamp(1 + (p.amb - p.ideo) / 150, .5, 1.6) * (p.clout >= 80 ? .6 : 1); },
  govChance(pid) { const s = PROJ ? (Game.isRuling(pid) && G.mode === "govern" ? 202 : (PROJ.seats[pid] + sum(Fronts.partners(pid), x => PROJ.seats[x] || 0))) : 50; return clamp(s / 202, .15, 1); },
  resistance(p, to) {
    if (p.owner) return 9999;
    if (Fronts.never(p.party, to) && p.ideo > 60) return 9999;
    const sh = x => PROJ ? (PROJ.share[x] || 0) : .1;
    let R = 15 + .7 * p.loyal + p.ideo * Fronts.ideoDist(p.party, to) * 1.1 + Pols.posValue(p) * .6;
    R += (sh(p.party) - sh(to)) * 120 * (p.amb / 100);
    R -= (100 - p.happy) * .45;
    if (p.denied) R -= 30;
    if (p.top && p.tier === 1) R += 25;
    if (p.seat != null && G.mode === "govern") R += 28;   /* switching mid-term means resigning and a by-election */
    return Math.max(8, Math.round(R));
  },
  value(p, to, offer) {
    let v = (offer.money || 0) * this.moneyRate(p);
    const gc = this.govChance(to);
    (offer.posts || []).forEach(id => { const P = POACH_POSTS.find(x => x.id === id); if (P) v += P.v * (.5 + p.amb / 100) * (P.promise ? gc : 1); });
    if (offer.seat != null) {
      v += (p.contest == null || p.denied ? 20 : 8);
      if (offer.seat === p.nat) v += 6;
      if (PROJ && PROJ.str) v += 25 * (PROJ.str[offer.seat * NP + PIDX[to]] - .3);
    }
    if (offer.salary) v += offer.salary * 40;
    return Math.round(v);
  },
  /* what the leader asks for, in their own order of preference */
  demands(p, to) {
    const R = this.resistance(p, to); if (R >= 9999) return null;
    const d = { money: 0, posts: [], seat: null };
    const big = (PROJ ? PROJ.share[to] : .1) > .2;
    if (p.seat != null || p.nat != null) d.seat = p.nat != null ? p.nat : p.seat;
    if (p.amb > 65 && big && p.clout > 65) d.posts.push("dycm");
    else if (p.amb > 55 && p.clout > 55) d.posts.push(big ? "minister" : "role");
    else if (p.amb > 45) d.posts.push("warroom");
    if (p.seat == null && p.amb > 60 && !d.posts.includes("mlc")) d.posts.push("mlc");
    let have = this.value(p, to, d);
    if (have < R) d.money = Math.ceil((R - have) * 1.05 / this.moneyRate(p));
    d.salary = round2(Pols.fairSalary(Object.assign({}, p, { party: to })) * 1.15);
    return d;
  },

  /* ---------- a negotiation ---------- */
  open(polId, to) {
    const p = G.pols[polId]; if (!p || p.party === to) return null;
    const R = this.resistance(p, to);
    const neg = { id: seqId("n"), pol: polId, from: p.party, to, round: 0, patience: p.amb > 70 ? 4 : 3, status: "open", log: [], demand: this.demands(p, to), R };
    p.offers.push({ p: to, v: 5, day: G.day });
    if (R >= 9999) { neg.status = "refused"; neg.log.push({ who: "them", text: this.line(p.ideo > 60 ? "poach_refuse_ideology" : "poach_refuse_loyal", p, to) }); return neg; }
    const mood = R < 60 ? "poach_open" : "poach_hesitant";
    neg.log.push({ who: "them", text: this.line(mood, p, to) });
    neg.log.push({ who: "them", text: this.line("poach_demand", p, to, neg.demand), demand: clone(neg.demand) });
    return neg;
  },
  respond(neg, offer) {
    const p = G.pols[neg.pol];
    neg.round++;
    if (offer.money && !Parties.canAfford(neg.to, { fund: offer.money })) return { result: "error", text: "Your treasury cannot cover ₹" + offer.money + " Cr." };
    const v = this.value(p, neg.to, offer), R = neg.R * (1 + RNG.normal(0, .05));
    neg.log.push({ who: "us", text: this.describe(offer), offer: clone(offer) });
    if (v >= R) { neg.status = "accepted"; neg.log.push({ who: "them", text: this.line("poach_accept", p, neg.to, offer) }); this.execute(neg, offer); return { result: "accept" }; }
    neg.patience--;
    /* word gets out: the home party starts to sweeten the deal */
    if (neg.round >= 2 && neg.from !== G.player && RNG.chance(.45)) { p.salary = round2(p.salary * 1.25 + .05); p.happy = clamp(p.happy + 8, 0, 100); neg.R = this.resistance(p, neg.to); neg.log.push({ who: "info", text: Game.pname(neg.from) + " has got wind of the talks and raised " + p.name + "'s stipend." }); }
    if (neg.patience <= 0 || v < R * .45) {
      neg.status = "walked"; neg.log.push({ who: "them", text: this.line("poach_reject_offer", p, neg.to) });
      Game.news("poach_failed", { leader: p.name, from: Game.pname(neg.from), to: Game.pname(neg.to) }, { party: neg.to, tone: "warn" });
      p.loyal = clamp(p.loyal + 3, 0, 99);
      return { result: "walk" };
    }
    const gap = R - v;
    const counter = clone(neg.demand);
    counter.money = Math.max(0, Math.ceil(((offer.money || 0) + gap / this.moneyRate(p)) * .95));
    neg.demand = counter;
    neg.log.push({ who: "them", text: this.line("poach_counter", p, neg.to, counter), demand: clone(counter) });
    return { result: "counter", counter };
  },
  describe(o) {
    const parts = [];
    if (o.money) parts.push("₹" + o.money + " Cr for your campaign");
    (o.posts || []).forEach(id => parts.push((POACH_POSTS.find(x => x.id === id) || {}).name));
    if (o.seat != null) parts.push("ticket from " + SEATS[o.seat][1]);
    if (o.salary) parts.push("stipend ₹" + o.salary + " Cr/week");
    return parts.length ? "We offer: " + parts.join(", ") + "." : "Join us — for the cause.";
  },
  line(key, p, to, d) {
    const pool = (typeof LINES !== "undefined" && LINES[key]) || ["…"];
    const post = d && d.posts && d.posts.length ? (POACH_POSTS.find(x => x.id === d.posts[0]) || {}).name : "a respectable post";
    let t = fill(RNG.pick(pool), { name: "Adhyaksh ji", party: Game.pname(to), other: Game.pname(p.party), amount: d && d.money ? d.money : "a little", post, seat: d && d.seat != null ? SEATS[d.seat][1] : "my old seat" });
    if (key === "poach_demand" && d) t += " [" + this.describe(d).replace("We offer: ", "Demands: ") + "]";
    return t;
  },

  execute(neg, offer) {
    const p = G.pols[neg.pol], from = neg.from, to = neg.to;
    if (offer.money) { Parties.spend(to, { fund: offer.money }); Parties.book(to, "poaching", 0); p.money += offer.money * .3; }
    Pols.changeParty(p, to, "poached");
    p.top = p.top || p.clout >= 42; if (!p.tier || p.tier > 3) p.tier = p.clout >= 70 ? 2 : 3;
    p.salary = offer.salary || Pols.fairSalary(p);
    p.promise = p.promise || {};
    (offer.posts || []).forEach(id => {
      if (["cmface", "president"].includes(id)) Parties.setRole(to, id, p.id);
      else if (id === "role") { const r = "in_" + Pols.bestRegion(p); Parties.setRole(to, r, p.id); }
      else if (id === "warroom") Parties.addToWarRoom(to, p.id) || (p.promise.warroom = true);
      else p.promise[id] = true;
      if (id === "mlc") { G.councilPick = G.councilPick || []; if (to === G.player) G.councilPick.push(p.id); }
    });
    if (offer.seat != null && G.mode === "campaign" && Campaign.contests(to, offer.seat)) Campaign.giveTicket(to, offer.seat, p.id);
    /* communities follow their leaders — a little */
    const k = Math.max(0, p.clout - 30);
    Parties.shift(from, { jati: { [p.jati]: -k / 20 }, regions: { [p.region]: -k / 45 } });
    Parties.shift(to, { jati: { [p.jati]: k / 28 }, regions: { [p.region]: k / 60 } });
    G.parties[from].momentum -= k / 15; G.parties[to].momentum += k / 20;
    Game.news("defection", { leader: p.name, from: Game.pname(from), to: Game.pname(to) }, { party: to, tone: to === G.player ? "good" : from === G.player ? "bad" : "info", big: p.clout >= 65 });
    Game.log(p.name + " (" + JATIS.find(j => j.id === p.jati).name + ", " + p.home + ") leaves " + Game.pname(from) + " for " + Game.pname(to) + ".", to === G.player ? "good" : from === G.player ? "bad" : "info");
    Learn.count("poach", from + ">" + to);
    if (from !== G.player) this.counterMove(from, p);
    G.dirty = true;
  },
  /* the party that lost someone elevates a replacement from the same community */
  counterMove(pid, lost) {
    const repl = maxBy(Pols.ofParty(pid).filter(x => !x.top || x.jati === lost.jati).filter(x => x.id !== lost.id), x => (x.jati === lost.jati ? 40 : 0) + (JATIS.find(j => j.id === x.jati).bloc === JATIS.find(j => j.id === lost.jati).bloc ? 15 : 0) + x.clout);
    if (!repl) return;
    repl.top = true; repl.tier = Math.min(repl.tier, 3); repl.clout = clamp(repl.clout + 6, 0, 99); repl.happy = 80;
    repl.salary = Pols.fairSalary(repl);
    const role = Object.keys(G.parties[pid].wr.roles).find(r => !G.parties[pid].wr.roles[r]) || (lost.pos && lost.pos.wr);
    if (G.parties[pid].wr.members.length < WR_SIZE) Parties.addToWarRoom(pid, repl.id);
    Parties.autoWarRoom(pid, true);
    Parties.shift(pid, { jati: { [repl.jati]: 1.2 } });
    Game.log(Game.pname(pid) + " promotes " + repl.name + " to hold the " + JATIS.find(j => j.id === repl.jati).name + " vote.", "info");
  },

  /* ---------- AI parties hunt for talent every turn ---------- */
  aiTurn(pid) {
    const P = G.parties[pid];
    const tempo = DIFFICULTY[G.difficulty].aiTempo * (P.ai.poach || 1);
    if (!RNG.chance((G.mode === "govern" ? .12 : .35) * tempo)) return;
    if (P.fund < 8) return;
    const el = P.ai.el;
    const targets = Pols.all().filter(p => p.alive && p.party !== pid && p.party !== "IND" && !p.owner && (p.top || p.seat != null) && !Fronts.allied(pid, p.party) && p.joined < G.day - 60);
    const scored = targets.map(p => {
      const R = this.resistance(p, pid); if (R >= 9999) return null;
      const jv = el ? (el.jati[p.jati] || 0) : .5;
      return { p, s: p.clout * (.5 + jv) - R * .8 + (p.party === G.player ? 2 : 0) + RNG.normal(0, 8), R };
    }).filter(Boolean).sort((a, b) => b.s - a.s);
    const t = scored[0]; if (!t || t.s < -20) return;
    const d = this.demands(t.p, pid); if (!d) return;
    const affordable = d.money <= P.fund * .3;
    if (t.p.party === G.player) {
      /* the player gets a chance to keep them */
      G.inbox.push({ id: seqId("i"), type: "retain", pol: t.p.id, by: pid, day: G.day, expires: G.day + (G.mode === "campaign" ? 7 : 30), demand: { salary: round2(Math.max(t.p.salary * 1.3, Pols.fairSalary(t.p) * 1.2)), post: t.p.amb > 60 && !t.p.pos.wr ? "role" : null }, offerMoney: d.money });
      t.p.offers.push({ p: pid, v: d.money, day: G.day });
      return;
    }
    if (!affordable) { t.p.offers.push({ p: pid, v: d.money, day: G.day }); return; }
    const neg = { pol: t.p.id, from: t.p.party, to: pid };
    if (this.value(t.p, pid, d) >= t.R) this.execute(neg, d);
  },
  /* resolve an expired retention alert: did the player do enough? */
  resolveRetain(item, kept) {
    const p = G.pols[item.pol]; if (!p || p.party !== G.player) return;
    if (kept) { p.happy = clamp(p.happy + 15, 0, 100); p.loyal = clamp(p.loyal + 5, 0, 99); Game.log(p.name + " stays with you.", "good"); return; }
    const d = this.demands(p, item.by);
    const affordable = d && d.money <= G.parties[item.by].fund * .3;
    if (d && affordable && p.happy < 70 && RNG.chance(.45)) this.execute({ pol: p.id, from: G.player, to: item.by }, d);
    else { p.happy = clamp(p.happy - 5, 0, 100); Game.log(p.name + " turned down " + Game.pname(item.by) + " — for now.", "info"); }
  },

  /* leaders of other parties who knock on YOUR door (ticket denied, sidelined) */
  aspirantsTurn() {
    const me = G.player;
    Pols.all().forEach(p => {
      if (!p.alive || p.party === me || p.party === "IND" || p.owner || Fronts.allied(p.party, me)) return;
      if (!(p.denied || (p.top && p.happy < 30))) return;
      if (G.inbox.some(i => i.pol === p.id)) return;
      if (Fronts.ideoDist(p.party, me) > .45 && p.ideo > 55) return;
      if (!RNG.chance(.12 + (p.denied ? .15 : 0))) return;
      const want = this.demands(p, me); if (!want) return;
      const seat = p.nat != null && (Campaign.contests(me, p.nat)) ? p.nat : null;
      G.inbox.push({ id: seqId("i"), type: "aspirant", pol: p.id, day: G.day, expires: G.day + (G.mode === "campaign" ? 14 : 60), ask: { seat, mlc: seat == null, money: Math.round(want.money * .4) } });
    });
  }
};

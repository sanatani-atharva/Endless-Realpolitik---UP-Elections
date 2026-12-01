#!/usr/bin/env node
/* Headless smoke test: plays a whole campaign, election, formation and a stretch
   of government with automatic choices. Usage: node tools/simulate.js [PARTY] [months] */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const files = fs.readFileSync(path.join(root, "index.html"), "utf8").match(/src="(js\/[^"]+)"/g).map(s => s.slice(5, -1)).filter(f => !f.startsWith("js/ui/"));
const store = {};
const ctx = { process, console, setTimeout, clearTimeout, fetch: () => Promise.reject("offline"), localStorage: { getItem: k => store[k] || null, setItem: (k, v) => store[k] = v, removeItem: k => delete store[k] }, AbortController };
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8").replace(/^const (\w+)\s*=/gm, "var $1 =").replace(/^let (\w+)\s*=/gm, "var $1 ="), ctx, { filename: f });
const party = process.argv[2] || "SP", months = +(process.argv[3] || 14);
vm.runInContext(`
var t0=Date.now(); Learn.load(); Setup.newGame({party:${JSON.stringify(party)},difficulty:"normal",seed:+(process.env.SEED||42)});
console.log("newGame ms",Date.now()-t0);
var pr=Campaign.project(true);
function top(o,n){return Object.entries(o).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,n||8).map(x=>x[0]+":"+(x[1]<1?(x[1]*100).toFixed(1):x[1])).join(" ");}
console.log("START seats",top(pr.seats)); console.log("START share",top(pr.share));
console.log("fronts", Object.values(G.fronts).map(f=>f.name+"["+f.members.join(",")+"] "+(pr.fronts[f.id]||0)).join(" | "));
var guard=0;
while(G.mode==="campaign"&&guard++<30){
  if(process.env.NOEV) G.pendingEvents=[]; else G.pendingEvents.slice().forEach(e=>{var d=Evt.def(e.id);var k=d.choices.findIndex((c,i)=>Evt.canAfford(c.cost));Evt.resolve(e.uid,Math.max(0,k));});
  if(process.env.RETAIN) G.inbox.filter(i=>i.type==="retain").forEach(i=>{G.pols[i.pol].salary=i.demand.salary; Poach.resolveRetain(i,true); G.inbox=G.inbox.filter(x=>x!==i);});
  var me=G.player; if(process.env.FULLAI){ G.parties[me].ai.arm=G.parties[me].ai.arm||"expand"; AI.campaignTurn(me); } else if(process.env.AUTO){ G.parties[me].ai.arm=G.parties[me].ai.arm||"expand"; AI.spend(me); AI.spend(me); } else if(!process.env.PASSIVE) for(var k=0;k<4;k++){var r=Campaign.act(me,["rally","sammelan","booth","outreach"][k],{region:"awadh",tier:2,jati:"kurmi",group:"youth"});}
  var res=Turn.end(); if(!res.ok){console.log("blocked",JSON.stringify(res.blockers));break;}
  var p=Campaign.project(); console.log("wk",G.week-1,"share",(p.share.BJP*100).toFixed(1),(p.share.SP*100).toFixed(1),"seats",top(p.seats,6),"| fund",Math.round(G.parties[me].fund),"cap",G.parties[me].capital, "| fronts",Object.values(G.fronts).map(f=>f.name+":"+f.members.length).join(","));
}
var R=G.election.result; console.log("RESULT",top(R.tally,12)); console.log("SHARE",top(R.share,10));
console.log("check sum of jati/group/region totals:", [ "byJati","byGroup","byRegion"].map(k=>Math.round(R.agg[k].reduce((a,b)=>a+b,0))).join(" / "), Math.round(R.agg.total.reduce((a,b)=>a+b,0)));
var f=Turn.toFormation(); console.log("formation", JSON.stringify(f), G.mode);
var g2=0; while(G.mode==="formation"&&g2++<6){ var r=Gov.formationRound(); console.log("round",JSON.stringify(r)); if(G.mode==="govern"&&!G.termStart)Turn.afterFormation(); }
if(G.mode==="govern"&&!G.termStart)Turn.afterFormation();
console.log("GOV", G.gov&&G.gov.lead, (G.gov&&G.gov.parties||[]).join("+"), "CM", G.gov&&G.gov.cm&&G.pols[G.gov.cm].name, "seats", Gov.govSeats(), "council", (G.gov.council||[]).length);
for(var mth=0;mth<${months}&&G.mode==="govern";mth++){
  G.pendingEvents.slice().forEach(e=>{var d=Evt.def(e.id);var k=d.choices.findIndex(c=>Evt.canAfford(c.cost));Evt.resolve(e.uid,Math.max(0,k));});
  G.bills.filter(b=>b.stage==="listed").forEach(b=>b.playerChoice={vote:Leg.stance(G.player,b,{exact:true}).vote.replace("walkout","no")});
  if(Game.playerLeadsGov()&&Game.session()){ var cand=Leg.catalog().filter(d=>Leg.status(d.id)==="free"); var d=cand[mth*7%cand.length]; var b=Leg.newDraft(d.id,G.player); if(G.gov.parties.length>1)Leg.councilConsensus(b); Leg.submit(b); var r=House.auto(b,{vote:"aye"}); console.log("  PLAYER BILL",d.short,"->",b.stage, r.report.slice(-2).join(" "));}
  if(Game.playerLeadsGov()&&G.budgetDue&&Game.session()){var bud=Fin.draft(); var r=Fin.present(bud); console.log("  BUDGET",r.passed,r.aye,r.no,"FD%",r.s.fdPct.toFixed(2));}
  var res=Turn.end(); if(!res.ok){console.log("blocked",JSON.stringify(res.blockers));break;}
  var s=Fin.summary(); console.log("m",G.month,Game.monthLabel(),(Game.session()||"recess"),"appr",Math.round(G.gov.approval||0),"stab",Math.round(G.gov.stability||0),"FD%",s.fdPct.toFixed(2),"debt%",s.debtPct.toFixed(1),"g",G.fin.realGrowth.toFixed(1),"acts",Leg.acts().filter(a=>a.stage==="act").length,"bills",G.bills.length, "vac",Election.vacancies());
}
console.log("houseReports",(G.houseReports||[]).length, (G.houseReports||[]).slice(0,4).map(h=>Leg.def(h.id).short+"("+h.sponsor+")->"+h.stage).join("; "));
console.log("save size KB", Math.round(JSON.stringify(G).length/1024));
console.log("log tail:\\n  "+G.log.slice(0,12).map(l=>l.text).join("\\n  "));
`, ctx);
vm.runInContext(`
var sz=k=>Math.round(JSON.stringify(G[k]||null).length/1024);
console.log("SIZE by key:", Object.keys(G).map(k=>[k,sz(k)]).filter(x=>x[1]>5).sort((a,b)=>b[1]-a[1]).map(x=>x[0]+":"+x[1]).join(" "));
console.log("pols", Object.keys(G.pols).length, "mem keys", Object.values(G.parties).map(p=>Object.keys(p.ai.mem).length).join(","));
var one=Object.values(G.pols)[500]; console.log(JSON.stringify(one).length, JSON.stringify(one).slice(0,400));
console.log("bills size", G.bills.map(b=>JSON.stringify(b).length).slice(0,5));
`, ctx);

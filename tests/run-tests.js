"use strict";
const HB=require("../js/core.js");let pass=0,fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log("FAIL",m);}};
const eq=(a,b,m)=>ok(a===b,m+" ("+a+"!=="+b+")");
eq(HB.FACTS.length,9,"facts count");
for(const f of HB.FACTS){ok(f.en.t&&f.en.b&&f.bn.t&&f.bn.b&&f.src,"fact "+f.id);}
eq(HB.VARIETIES.length,8,"varieties count");
for(const v of HB.VARIETIES){ok(v.en.n&&v.en.d&&v.bn.n&&v.bn.d,"variety "+v.id);ok(["winter","summer","both","local"].includes(v.cat),"cat "+v.id);}
eq(new Set(HB.VARIETIES.map(v=>v.id)).size,8,"unique variety ids");
eq(HB.QUIZ.length,8,"quiz count");
for(const q of HB.QUIZ){eq(q.opts.length,3,"quiz opts");ok(q.a>=0&&q.a<3,"quiz answer");ok(q.q.en&&q.q.bn,"quiz bilingual");}
eq(HB.NUTRI.protein,2.4,"protein");eq(HB.NUTRI.kcal,29,"kcal");eq(HB.BENCH.farm,9.2,"farm bench");eq(HB.BENCH.frg,25,"frg bench");
ok(Math.abs(HB.toHa(100,"decimal")-0.404686)<1e-9,"decimal->ha");
ok(Math.abs(HB.toHa(1,"acre")-0.404686)<1e-9,"acre->ha");eq(HB.toHa(2,"ha"),2,"ha->ha");
let p=HB.plan(100,"decimal",50);
eq(p.seedG,800,"100 decimal = 1 acre seed 800g");
eq(p.farmKg,Math.round(0.404686*9200),"farm kg");
eq(p.valueFarm,Math.round(p.farmKg*50),"value");
ok(p.frgLowKg<p.frgKg&&p.frgKg<p.frgHighKg,"frg band order");
ok(p.bpLowKg<p.bpHighKg,"bp band order");
eq(HB.plan(0,"acre").error,"area","zero area");eq(HB.plan(-5,"ha").error,"area","neg area");
eq(HB.plan(10,"acre",-1).error,"price","neg price");
ok(HB.plan(10,"acre",null).valueFarm===undefined,"no price no value");
let k=HB.kitchen(200);eq(k.protein,4.8,"200g protein");eq(k.kcal,58,"200g kcal");eq(k.calcium,140,"200g calcium");
eq(HB.kitchen(0).error,"grams","zero grams");eq(HB.kitchen(-1).error,"grams","neg grams");
eq(HB.bnDigits("2025"),"২০২৫","bn digits");eq(HB.fmt(1234,"en"),"1,234","fmt en");ok(HB.fmt(1234,"bn").includes("১"),"fmt bn");
eq(HB.validateLog({type:"pick",date:"2026-12-27",kg:5},"2026-12-27"),null,"valid log");
eq(HB.validateLog({type:"pick",date:"2027-01-01"},"2026-12-27"),"future","future log");
eq(HB.validateLog({type:"bad",date:"2026-12-27"},"2026-12-27"),"type","bad type");
eq(HB.validateLog({type:"sell",date:"2026-12-27",kg:-1},"2026-12-27"),"kg","neg kg");
eq(HB.validateLog({type:"sell",date:"27-12-2026"},"2026-12-27"),"date","bad date");
let tot=HB.logTotals([{type:"pick",kg:10},{type:"sell",kg:8,tk:400},{type:"use",kg:2}]);
eq(tot.kg,18,"totals kg");eq(tot.tk,400,"totals tk");eq(tot.count,3,"totals count");
ok(HB.parseImport(JSON.stringify([{type:"sow",date:"2026-07-01"}])).list.length===1,"import ok");
eq(HB.parseImport("not json").error,"json","import bad json");
eq(HB.parseImport("{}").error,"shape","import bad shape");
ok(HB.parseImport(JSON.stringify([{type:"bad",date:"2026-07-01"}])).error==="type","import bad entry");
console.log(pass+"/"+(pass+fail)+" unit tests passed");
process.exit(fail?1:0);

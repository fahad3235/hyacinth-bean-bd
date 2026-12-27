"use strict";
const HB=window.HB,$=id=>document.getElementById(id);
const T={
en:{sub:"Country bean (shim, Lablab purpureus) in Bangladesh — offline, bilingual, source-labelled.",tabs:["Guide","Varieties","Planner","Kitchen","Grow log","Quiz"],favOnly:"Favourites only",search:"Search varieties…",all:"All seasons",winter:"Winter",summer:"Summer",both:"Both seasons",local:"Local",noVar:"No varieties match.",area:"Area",unit:"Unit",priceKg:"Your price (Tk/kg, optional)",calc:"Calculate",planNote:"Estimates only: farm average 9.2 t/ha (BBS 2024-25), Banglapedia 10–12 t/ha, FRG 2024 goal 25 ± 2.5 t/ha. Seed at BBS 800 g/acre. Your price, your risk — dated BBS prices swung Tk 17–149/kg.",grams:"Raw pods+seeds (grams)",kitchenNote:"FCT Bangladesh 2013 raw values scaled. Cook thoroughly — raw/under-cooked lablab is unsafe.",date:"Date",type:"Type",kg:"Kg (pick/sell)",tk:"Tk (sell)",note:"Note",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",noLog:"No entries yet.",startQuiz:"Start quiz",best:"Best score",score:"Score",next:"Next",again:"Play again",foot:"Sources: BBS Yearbook 2025 · BARC FRG 2024 · AIS BAMIS · Banglapedia · FCT Bangladesh 2013 · Sylhet/Jamalpur/Raikhali trials. Estimates labelled; no live prices, no pesticide dosages.",types:{sow:"Sow",pick:"Pick",sell:"Sell",use:"Use",note:"Note"},err:{area:"Enter an area above 0.",price:"Price must be 0 or more.",grams:"Enter grams above 0.",date:"Pick a valid date.",future:"Date cannot be in the future.",kg:"Kg must be 0 or more.",tk:"Tk must be 0 or more.",note:"Note is too long.",type:"Pick a type.",json:"That file is not valid JSON.",shape:"That file is not a log export."},planRows:{ha:"Area (hectares)",seed:"Seed needed (g, at 800 g/acre)",farm:"Pods at farm average 9.2 t/ha (kg)",bp:"Pods at Banglapedia 10–12 t/ha (kg)",frg:"Pods at FRG goal 25 ± 2.5 t/ha (kg)",value:"Value at farm average & your price (Tk)"},nutri:{kcal:"Energy (kcal)",protein:"Protein (g)",fat:"Fat (g)",carb:"Carbohydrate (g)",fibre:"Fibre (g)",calcium:"Calcium (mg)",iron:"Iron (mg)",potassium:"Potassium (mg)",folate:"Folate (µg)",vitC:"Vitamin C (mg)"},del:"Delete",imported:"Imported.",erased:"Erased.",typeDelete:"Type DELETE first."},
bn:{sub:"বাংলাদেশে শিম (Lablab purpureus) — অফলাইন, দ্বিভাষিক, সূত্রসহ।",tabs:["গাইড","জাত","পরিকল্পনা","রান্নাঘর","চাষের লগ","কুইজ"],favOnly:"শুধু পছন্দের",search:"জাত খুঁজুন…",all:"সব মৌসুম",winter:"শীত",summer:"গ্রীষ্ম",both:"দুই মৌসুম",local:"স্থানীয়",noVar:"কোনো জাত মেলেনি।",area:"জমি",unit:"একক",priceKg:"আপনার দাম (টাকা/কেজি, ঐচ্ছিক)",calc:"হিসাব করুন",planNote:"শুধু অনুমান: খামার গড় ৯.২ টন/হেক্টর (BBS ২০২৪-২৫), বাংলাপিডিয়া ১০–১২, FRG ২০২৪ লক্ষ্য ২৫ ± ২.৫ টন/হেক্টর। বীজ BBS ৮০০ গ্রাম/একর। তারিখভিত্তিক BBS দাম ১৭–১৪৯ টাকা/কেজি পর্যন্ত ওঠানামা করেছে।",grams:"কাঁচা শুঁটি+বীজ (গ্রাম)",kitchenNote:"FCT বাংলাদেশ ২০১৩-এর কাঁচা মানের হিসাব। ভালো করে রান্না করুন — কাঁচা/আধা-সেদ্ধ শিম নিরাপদ নয়।",date:"তারিখ",type:"ধরন",kg:"কেজি (তোলা/বিক্রি)",tk:"টাকা (বিক্রি)",note:"নোট",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",noLog:"এখনো কোনো এন্ট্রি নেই।",startQuiz:"কুইজ শুরু",best:"সেরা স্কোর",score:"স্কোর",next:"পরের",again:"আবার খেলুন",foot:"সূত্র: BBS ইয়ারবুক ২০২৫ · BARC FRG ২০২৪ · AIS BAMIS · বাংলাপিডিয়া · FCT বাংলাদেশ ২০১৩ · সিলেট/জামালপুর/রাইখালি পরীক্ষা। অনুমান চিহ্নিত; লাইভ দাম নেই, ওষুধের মাত্রা নেই।",types:{sow:"বপন",pick:"তোলা",sell:"বিক্রি",use:"ব্যবহার",note:"নোট"},err:{area:"০-এর বেশি জমি দিন।",price:"দাম ০ বা বেশি হতে হবে।",grams:"০-এর বেশি গ্রাম দিন।",date:"সঠিক তারিখ বাছুন।",future:"তারিখ ভবিষ্যতে হতে পারে না।",kg:"কেজি ০ বা বেশি হতে হবে।",tk:"টাকা ০ বা বেশি হতে হবে।",note:"নোট খুব লম্বা।",type:"ধরন বাছুন।",json:"ফাইলটি সঠিক JSON নয়।",shape:"ফাইলটি লগ রপ্তানি নয়।"},planRows:{ha:"জমি (হেক্টর)",seed:"বীজ লাগবে (গ্রাম, ৮০০ গ্রাম/একর)",farm:"খামার গড় ৯.২ টন/হেক্টরে শুঁটি (কেজি)",bp:"বাংলাপিডিয়া ১০–১২ টন/হেক্টরে (কেজি)",frg:"FRG লক্ষ্য ২৫ ± ২.৫ টন/হেক্টরে (কেজি)",value:"খামার গড় ও আপনার দামে মূল্য (টাকা)"},nutri:{kcal:"শক্তি (কিলোক্যালরি)",protein:"প্রোটিন (গ্রাম)",fat:"চর্বি (গ্রাম)",carb:"শর্করা (গ্রাম)",fibre:"আঁশ (গ্রাম)",calcium:"ক্যালসিয়াম (মিগ্রা)",iron:"লোহা (মিগ্রা)",potassium:"পটাশিয়াম (মিগ্রা)",folate:"ফোলেট (µg)",vitC:"ভিটামিন C (মিগ্রা)"},del:"মুছুন",imported:"আমদানি হয়েছে।",erased:"মুছে গেছে।",typeDelete:"আগে DELETE লিখুন।"}};
let lang=localStorage.getItem("hb-lang")||"en";
let favs=JSON.parse(localStorage.getItem("hb-favs")||"[]");
let log=JSON.parse(localStorage.getItem("hb-log")||"[]");
const TABIDS=["guide","varieties","plan","kitchen","log","quiz"];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
 document.querySelectorAll("[data-i]").forEach(el=>{const k=el.dataset.i;if(t[k])el.textContent=t[k];});
 $("tabs").innerHTML=TABIDS.map((id,i)=>`<button role="tab" data-tab="${id}" aria-selected="${i===0}">${t.tabs[i]}</button>`).join("");
 $("facts").innerHTML=HB.FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
 $("varSearch").placeholder=t.search;
 $("varCat").innerHTML=["all","winter","summer","both","local"].map(c=>`<option value="${c}">${t[c]}</option>`).join("");
 $("logType").innerHTML=HB.LOG_TYPES.map(x=>`<option value="${x}">${t.types[x]}</option>`).join("");
 renderVars();renderLog();renderBest();
}
function renderVars(){
 const t=T[lang],q=($("varSearch").value||"").toLowerCase(),cat=$("varCat").value,favOnly=$("favOnly").checked;
 const list=HB.VARIETIES.filter(v=>(cat==="all"||v.cat===cat)&&(!favOnly||favs.includes(v.id))&&(!q||(v.en.n+" "+v.bn.n+" "+v.en.d).toLowerCase().includes(q)));
 $("varieties").innerHTML=list.map(v=>`<article class="card"><button class="fav" data-fav="${v.id}" aria-label="favourite">${favs.includes(v.id)?"★":"☆"}</button><span class="tag">${t[v.cat]}</span><h3>${esc(v[lang].n)}</h3><p>${esc(v[lang].d)}</p></article>`).join("");
 $("varEmpty").hidden=list.length>0;$("varEmpty").textContent=t.noVar;
}
function renderLog(){
 const t=T[lang],tot=HB.logTotals(log);
 $("logTotals").textContent=log.length?`${HB.fmt(tot.count,lang)} · ${HB.fmt(tot.kg,lang)} kg · ৳${HB.fmt(tot.tk,lang)}`:"";
 $("logList").innerHTML=log.map((e,i)=>`<li><span>${esc(lang==="bn"?HB.bnDigits(e.date):e.date)} · ${t.types[e.type]}${e.kg?` · ${HB.fmt(e.kg,lang)} kg`:""}${e.tk?` · ৳${HB.fmt(e.tk,lang)}`:""}${e.note?` · ${esc(e.note)}`:""}</span><button data-del="${i}">${t.del}</button></li>`).join("");
 $("logEmpty").hidden=log.length>0;$("logEmpty").textContent=t.noLog;
}
function saveLog(){localStorage.setItem("hb-log",JSON.stringify(log));}
function renderBest(){const b=localStorage.getItem("hb-best");$("quizBest").textContent=b?`${T[lang].best}: ${HB.fmt(b,lang)}/${HB.fmt(HB.QUIZ.length,lang)}`:"";}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("hb-lang",lang);render();};
$("tabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(!b)return;
 document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
 TABIDS.forEach(id=>$("tab-"+id).hidden=id!==b.dataset.tab);};
$("varSearch").oninput=renderVars;$("varCat").onchange=renderVars;$("favOnly").onchange=renderVars;
$("varieties").onclick=e=>{const b=e.target.closest("[data-fav]");if(!b)return;
 favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
 localStorage.setItem("hb-favs",JSON.stringify(favs));renderVars();};
$("planForm").onsubmit=e=>{e.preventDefault();const t=T[lang];
 const price=$("priceKg").value===""?null:+$("priceKg").value;
 const r=HB.plan(+$("area").value,$("unit").value,price);
 if(r.error){$("planErr").textContent=t.err[r.error];$("planOut").innerHTML="";return;}
 $("planErr").textContent="";const R=t.planRows,f=n=>HB.fmt(n,lang);
 let rows=[[R.ha,f(+r.ha.toFixed(4))],[R.seed,f(r.seedG)],[R.farm,f(r.farmKg)],[R.bp,`${f(r.bpLowKg)}–${f(r.bpHighKg)}`],[R.frg,`${f(r.frgLowKg)}–${f(r.frgHighKg)}`]];
 if(r.valueFarm!==undefined)rows.push([R.value,f(r.valueFarm)]);
 $("planOut").innerHTML="<table>"+rows.map(r2=>`<tr><td>${r2[0]}</td><td><b>${r2[1]}</b></td></tr>`).join("")+"</table>";};
$("kitchenForm").onsubmit=e=>{e.preventDefault();const t=T[lang];const r=HB.kitchen(+$("grams").value);
 if(r.error){$("kitchenErr").textContent=t.err[r.error];$("kitchenOut").innerHTML="";return;}
 $("kitchenErr").textContent="";
 $("kitchenOut").innerHTML="<table>"+Object.keys(HB.NUTRI).map(k=>`<tr><td>${t.nutri[k]}</td><td><b>${HB.fmt(r[k],lang)}</b></td></tr>`).join("")+"</table>";};
$("logForm").onsubmit=e=>{e.preventDefault();const t=T[lang];
 const entry={date:$("logDate").value,type:$("logType").value,kg:$("logKg").value===""?null:+$("logKg").value,tk:$("logTk").value===""?null:+$("logTk").value,note:$("logNote").value.trim()};
 const today=new Date().toISOString().slice(0,10);const v=HB.validateLog(entry,today);
 if(v){$("logErr").textContent=t.err[v]||v;return;}
 $("logErr").textContent="";log=[entry,...log];saveLog();renderLog();e.target.reset();};
$("logList").onclick=e=>{const b=e.target.closest("[data-del]");if(!b)return;log.splice(+b.dataset.del,1);saveLog();renderLog();};
$("exportBtn").onclick=()=>{const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:"application/json"}));
 a.download="hyacinth-bean-log.json";a.click();URL.revokeObjectURL(a.href);};
$("importFile").onchange=e=>{const file=e.target.files[0];if(!file)return;
 file.text().then(txt=>{const r=HB.parseImport(txt);
  if(r.error){$("logMsg").textContent=T[lang].err[r.error]||r.error;return;}
  log=r.list;saveLog();renderLog();$("logMsg").textContent=T[lang].imported;});};
$("eraseBtn").onclick=()=>{if($("eraseText").value!=="DELETE"){$("logMsg").textContent=T[lang].typeDelete;return;}
 log=[];saveLog();renderLog();$("eraseText").value="";$("logMsg").textContent=T[lang].erased;};
let qi=0,qScore=0,qAnswered=false;
function showQ(){const t=T[lang];
 if(qi>=HB.QUIZ.length){$("quizBox").innerHTML=`<p class="result">${t.score}: <b>${HB.fmt(qScore,lang)}/${HB.fmt(HB.QUIZ.length,lang)}</b></p>`;
  const best=+localStorage.getItem("hb-best")||0;if(qScore>best)localStorage.setItem("hb-best",qScore);
  renderBest();$("quizStart").textContent=t.again;$("quizStart").hidden=false;return;}
 const q=HB.QUIZ[qi];qAnswered=false;
 $("quizBox").innerHTML=`<p><b>${HB.fmt(qi+1,lang)}/${HB.fmt(HB.QUIZ.length,lang)}</b> ${esc(q.q[lang])}</p><div class="qopts">${q.opts.map((o,i)=>`<button data-opt="${i}">${esc(o[lang])}</button>`).join("")}</div><button id="qNext" type="button" hidden>${t.next}</button>`;
 $("qNext").onclick=()=>{qi++;showQ();};}
$("quizStart").onclick=()=>{qi=0;qScore=0;$("quizStart").hidden=true;showQ();};
$("quizBox").onclick=e=>{const b=e.target.closest("[data-opt]");if(!b||qAnswered)return;qAnswered=true;
 const q=HB.QUIZ[qi],pick=+b.dataset.opt;if(pick===q.a)qScore++;
 document.querySelectorAll("[data-opt]").forEach((x,i)=>{x.classList.toggle("right",i===q.a);x.classList.toggle("wrong",i===pick&&pick!==q.a);});
 $("qNext").hidden=false;};
$("logDate").value=new Date().toISOString().slice(0,10);
render();

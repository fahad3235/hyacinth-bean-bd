"use strict";
/* Hyacinth Bean BD — core data + logic (browser + Node). No network. */
const FACTS=[
{id:"crop",en:{t:"What it is",b:"Country bean / hyacinth bean (shim, Lablab purpureus) is a climbing legume vegetable grown in all 64 districts of Bangladesh, on trellises in fields and homesteads. Pods are eaten cooked; raw or under-cooked beans are unsafe."},bn:{t:"শিম কী",b:"শিম (Lablab purpureus) লতানো ডালজাতীয় সবজি, বাংলাদেশের ৬৪ জেলাতেই মাচায় ও বাড়ির আঙিনায় জন্মে। শুঁটি রান্না করে খেতে হয়; কাঁচা বা আধা-সেদ্ধ শিম নিরাপদ নয়।"},src:"Heliyon 2022; FCT Bangladesh 2013"},
{id:"prod",en:{t:"Production 2024-25",b:"BBS Yearbook 2025: beans on 25,495 ha (about 63,000 acres), 234,000 tonnes harvested — a farm average of about 9.2 t/ha. Area was flat vs 2022-23 (63,676 acres, 228,114 t); output crept up."},bn:{t:"উৎপাদন ২০২৪-২৫",b:"BBS ইয়ারবুক ২০২৫: ২৫,৪৯৫ হেক্টরে (প্রায় ৬৩,০০০ একর) ২,৩৪,০০০ টন — খামার গড় প্রায় ৯.২ টন/হেক্টর। ২০২২-২৩-এর তুলনায় জমি প্রায় একই, উৎপাদন বেড়েছে।"},src:"BBS Yearbook of Agricultural Statistics 2025"},
{id:"yield",en:{t:"Yield gap",b:"Farm average ~9.2 t/ha (BBS) and Banglapedia's 10–12 t/ha sit far below the BARC FRG 2024 yield goal of 25 ± 2.5 t/ha for a well-managed crop. Trial yields are not farm averages — this app keeps them apart."},bn:{t:"ফলনের ব্যবধান",b:"খামার গড় ~৯.২ টন/হেক্টর (BBS) ও বাংলাপিডিয়ার ১০–১২ টন/হেক্টর, যেখানে BARC FRG ২০২৪-এর লক্ষ্য ২৫ ± ২.৫ টন/হেক্টর। পরীক্ষার ফলন আর খামার গড় এক নয় — এই অ্যাপ আলাদা রাখে।"},src:"BBS 2025; Banglapedia; BARC FRG 2024"},
{id:"where",en:{t:"Where it grows",b:"Chattogram district alone produced 56,623 t from 9,427 acres in 2024-25 — about 24% of the national crop. Next: Narsingdi 11,130 t, Jashore 9,692 t, Sunamganj 7,647 t, Mymensingh 7,628 t, Bogura 7,356 t."},bn:{t:"কোথায় জন্মে",b:"২০২৪-২৫-এ শুধু চট্টগ্রাম জেলায় ৯,৪২৭ একরে ৫৬,৬২৩ টন — জাতীয় ফসলের প্রায় ২৪%। এরপর নরসিংদী ১১,১৩০, যশোর ৯,৬৯২, সুনামগঞ্জ ৭,৬৪৭, ময়মনসিংহ ৭,৬২৮, বগুড়া ৭,৩৫৬ টন।"},src:"BBS Yearbook 2025 (district table)"},
{id:"season",en:{t:"Season",b:"BBS crop calendar: sowing late June to early September, winter harvest late November to mid-April. Banglapedia: seedlings transplanted June–August, ready 80–90 days later. Summer (photo-insensitive) types chase the early, high-price window."},bn:{t:"মৌসুম",b:"BBS ফসল পঞ্জি: বপন জুনের শেষ থেকে সেপ্টেম্বরের শুরু, শীতের সংগ্রহ নভেম্বরের শেষ থেকে এপ্রিলের মাঝামাঝি। বাংলাপিডিয়া: জুন–আগস্টে চারা রোপণ, ৮০–৯০ দিনে তৈরি। গ্রীষ্মকালীন জাত আগাম বেশি দামের সময় ধরে।"},src:"BBS Yearbook 2025; Banglapedia"},
{id:"price",en:{t:"Price swing (dated)",b:"BBS farm-received price: Tk 149.28/kg in Oct 2024, but Tk 19.48/kg in Jan 2025 and Tk 17.17/kg in Feb 2025. Retail 2025: Tk 145.54/kg in Sep vs Tk 27.30/kg in Feb. Dated monthly averages, not live prices — sowing date drives income."},bn:{t:"দামের ওঠানামা (তারিখসহ)",b:"BBS কৃষক-প্রাপ্ত দাম: অক্টোবর ২০২৪-এ ১৪৯.২৮ টাকা/কেজি, কিন্তু জানুয়ারি ২০২৫-এ ১৯.৪৮ ও ফেব্রুয়ারি ২০২৫-এ ১৭.১৭ টাকা/কেজি। খুচরা ২০২৫: সেপ্টেম্বরে ১৪৫.৫৪ বনাম ফেব্রুয়ারিতে ২৭.৩০ টাকা/কেজি। এগুলো তারিখভিত্তিক মাসিক গড়, লাইভ দাম নয়।"},src:"BBS Yearbook 2025 price series"},
{id:"seed",en:{t:"Seed & support",b:"BBS seed requirement: 800 g per acre (about 2 kg/ha). BAMIS advises soaking seed 10–12 hours and thinning to the healthiest plants. Vines need bamboo/wire trellis support; unsupported plants branch and yield less."},bn:{t:"বীজ ও মাচা",b:"BBS বীজের হার: একরে ৮০০ গ্রাম (প্রায় ২ কেজি/হেক্টর)। BAMIS: বীজ ১০–১২ ঘণ্টা ভিজিয়ে, পাতলা করে সুস্থ চারা রাখুন। লতার জন্য বাঁশ/তারের মাচা দরকার; মাচা ছাড়া ফলন কমে।"},src:"BBS 2025; AIS BAMIS; Legume Res. 2007"},
{id:"pest",en:{t:"Pests — IPM first",b:"Aphids weaken flowers/young pods; legume pod borer (Maruca vitrata) bores into green pods. BAMIS: light caterpillar attack needs no chemical control — pick and remove infested pods first, spray only registered products per label, and do not eat/sell within 15 days of spraying. No dosages in this app; ask your Upazila Agriculture Officer."},bn:{t:"পোকা — আগে IPM",b:"জাব পোকা ফুল/কচি শুঁটি দুর্বল করে; শুঁটি ছিদ্রকারী পোকা (Maruca vitrata) সবুজ শুঁটিতে ঢোকে। BAMIS: হালকা আক্রমণে রাসায়নিক নয় — আক্রান্ত শুঁটি তুলে ফেলুন, শুধু নিবন্ধিত ওষুধ লেবেলমতো, ছিটানোর ১৫ দিনের মধ্যে খাওয়া/বিক্রি নয়। এই অ্যাপে মাত্রা নেই; উপজেলা কৃষি কর্মকর্তাকে জিজ্ঞেস করুন।"},src:"AIS BAMIS guidance"},
{id:"nutri",en:{t:"Nutrition (raw, per 100 g)",b:"FCT Bangladesh 2013, bean seeds+pods raw: 29 kcal, protein 2.4 g, fat 0.1 g, carbohydrate 2.5 g, fibre 4.3 g, calcium 70 mg, iron 0.9 mg, potassium 170.5 mg, folate 62 µg, vitamin C 9.6 mg. Raw values — cooking changes them; cook thoroughly."},bn:{t:"পুষ্টি (কাঁচা, প্রতি ১০০ গ্রাম)",b:"FCT বাংলাদেশ ২০১৩, শিম বীজ+শুঁটি কাঁচা: ২৯ কিলোক্যালরি, প্রোটিন ২.৪ গ্রাম, চর্বি ০.১, শর্করা ২.৫, আঁশ ৪.৩ গ্রাম, ক্যালসিয়াম ৭০ মিগ্রা, লোহা ০.৯, পটাশিয়াম ১৭০.৫ মিগ্রা, ফোলেট ৬২ µg, ভিটামিন C ৯.৬ মিগ্রা। কাঁচা মান — রান্নায় বদলায়; ভালো করে রান্না করুন।"},src:"Food Composition Table for Bangladesh 2013 (03_0003)"}];
const VARIETIES=[
{id:"bari1",cat:"winter",en:{n:"BARI Sheem-1",d:"Released 1996. Wide pods (2.27 cm in Raikhali trial); flowered ~88 days after planting there. Sylhet 2017-18 winter trial: 6.86 t/ha, highest of the winter set — a trial figure, not a farm average."},bn:{n:"বারি শিম-১",d:"ছাড়া ১৯৯৬। চওড়া শুঁটি (রাইখালি পরীক্ষায় ২.২৭ সেমি); সেখানে রোপণের ~৮৮ দিনে ফুল। সিলেট ২০১৭-১৮ শীত পরীক্ষায় ৬.৮৬ টন/হেক্টর, শীতের সেটে সর্বোচ্চ — পরীক্ষার মান, খামার গড় নয়।"}},
{id:"bari2",cat:"winter",en:{n:"BARI Sheem-2",d:"Released 1996, part of the BARI Sheem-1 to -8 series listed by AIS BAMIS. No verified yield figure quoted here."},bn:{n:"বারি শিম-২",d:"ছাড়া ১৯৯৬, AIS BAMIS-এর বারি শিম-১ থেকে -৮ সিরিজের একটি। এখানে যাচাই করা ফলন দেওয়া হয়নি।"}},
{id:"bari3",cat:"summer",en:{n:"BARI Sheem-3",d:"Released 2006. Marked a summer variety by AIS BAMIS — grown for the early, high-price window."},bn:{n:"বারি শিম-৩",d:"ছাড়া ২০০৬। AIS BAMIS-এ গ্রীষ্মকালীন জাত — আগাম বেশি দামের সময়ের জন্য।"}},
{id:"bari6",cat:"winter",en:{n:"BARI Sheem-6",d:"Sylhet 2017-18 winter trial: 6.12 t/ha. In Jamalpur 2016-17 it was among nine genotypes compared; trial figures only."},bn:{n:"বারি শিম-৬",d:"সিলেট ২০১৭-১৮ শীত পরীক্ষায় ৬.১২ টন/হেক্টর। জামালপুর ২০১৬-১৭-তে নয়টি জিনোটাইপের তুলনায় ছিল; শুধু পরীক্ষার মান।"}},
{id:"bari7",cat:"summer",en:{n:"BARI Sheem-7",d:"Marked a summer variety by AIS BAMIS. Jamalpur 2016-17 trial: lowest pod yield of that set (5.33 t/ha) — season and site matter."},bn:{n:"বারি শিম-৭",d:"AIS BAMIS-এ গ্রীষ্মকালীন জাত। জামালপুর ২০১৬-১৭ পরীক্ষায় ওই সেটে সর্বনিম্ন (৫.৩৩ টন/হেক্টর) — মৌসুম ও জায়গা গুরুত্বপূর্ণ।"}},
{id:"ipsa2",cat:"both",en:{n:"IPSA Sheem-2",d:"Grown in both seasons in Sylhet 2017-18: 5.59 t/ha winter, 4.68 t/ha summer (trial figures)."},bn:{n:"ইপসা শিম-২",d:"সিলেট ২০১৭-১৮-তে দুই মৌসুমেই: শীতে ৫.৫৯, গ্রীষ্মে ৪.৬৮ টন/হেক্টর (পরীক্ষার মান)।"}},
{id:"sikribi",cat:"summer",en:{n:"Sikribi Sheem-1 / -2",d:"Summer types in Sylhet 2017-18: Sikribi-1 yielded 4.84 t/ha (best summer entry), Sikribi-2 4.69 t/ha (trial figures)."},bn:{n:"সিকরিবি শিম-১ / -২",d:"সিলেট ২০১৭-১৮-র গ্রীষ্মকালীন জাত: সিকরিবি-১ ৪.৮৪ টন/হেক্টর (গ্রীষ্মে সেরা), সিকরিবি-২ ৪.৬৯ (পরীক্ষার মান)।"}},
{id:"local",cat:"local",en:{n:"Local / deshi types (e.g. Goalgadda, Kaloputi)",d:"BARI's Plant Genetic Resources Centre has collected 551 lablab samples across Bangladesh. Goalgadda yielded 3.81 t/ha in the Sylhet winter trial; Kaloputi was collected in Hathazari, Chattogram. Local types vary widely."},bn:{n:"স্থানীয়/দেশি জাত (যেমন গোয়ালগাদ্দা, কালোপুটি)",d:"বারির Plant Genetic Resources Centre সারাদেশ থেকে ৫৫১টি শিমের নমুনা সংগ্রহ করেছে। গোয়ালগাদ্দা সিলেট শীত পরীক্ষায় ৩.৮১ টন/হেক্টর; কালোপুটি সংগৃহীত হাটহাজারী, চট্টগ্রাম থেকে। স্থানীয় জাত অনেক রকমের।"}}];
const NUTRI={kcal:29,protein:2.4,fat:0.1,carb:2.5,fibre:4.3,calcium:70,iron:0.9,potassium:170.5,folate:62,vitC:9.6};
const QUIZ=[
{q:{en:"What is shim's scientific name?",bn:"শিমের বৈজ্ঞানিক নাম কী?"},opts:[{en:"Lablab purpureus",bn:"Lablab purpureus"},{en:"Cajanus cajan",bn:"Cajanus cajan"},{en:"Vigna radiata",bn:"Vigna radiata"}],a:0},
{q:{en:"BBS 2024-25 bean harvest was about…",bn:"BBS ২০২৪-২৫-এ শিমের ফলন ছিল প্রায়…"},opts:[{en:"234,000 tonnes",bn:"২,৩৪,০০০ টন"},{en:"23,400 tonnes",bn:"২৩,৪০০ টন"},{en:"2.34 million tonnes",bn:"২৩.৪ লাখ টন"}],a:0},
{q:{en:"Which district produced ~24% of the 2024-25 crop?",bn:"২০২৪-২৫ ফসলের ~২৪% কোন জেলায়?"},opts:[{en:"Chattogram",bn:"চট্টগ্রাম"},{en:"Dhaka",bn:"ঢাকা"},{en:"Khulna",bn:"খুলনা"}],a:0},
{q:{en:"FRG 2024 yield goal for country bean?",bn:"FRG ২০২৪-এ শিমের ফলন লক্ষ্য?"},opts:[{en:"25 ± 2.5 t/ha",bn:"২৫ ± ২.৫ টন/হেক্টর"},{en:"9.2 t/ha",bn:"৯.২ টন/হেক্টর"},{en:"2.5 t/ha",bn:"২.৫ টন/হেক্টর"}],a:0},
{q:{en:"Which BARI varieties does BAMIS mark as summer types?",bn:"BAMIS কোন বারি জাতকে গ্রীষ্মকালীন বলেছে?"},opts:[{en:"Sheem-3 and Sheem-7",bn:"শিম-৩ ও শিম-৭"},{en:"Sheem-1 and Sheem-2",bn:"শিম-১ ও শিম-২"},{en:"Sheem-6 only",bn:"শুধু শিম-৬"}],a:0},
{q:{en:"BBS seed requirement per acre?",bn:"BBS অনুযায়ী একরে বীজ কত?"},opts:[{en:"800 g",bn:"৮০০ গ্রাম"},{en:"8 kg",bn:"৮ কেজি"},{en:"80 g",bn:"৮০ গ্রাম"}],a:0},
{q:{en:"After spraying, BAMIS says do not eat/sell for…",bn:"ছিটানোর পর BAMIS অনুযায়ী খাওয়া/বিক্রি নয়…"},opts:[{en:"15 days",bn:"১৫ দিন"},{en:"1 day",bn:"১ দিন"},{en:"60 days",bn:"৬০ দিন"}],a:0},
{q:{en:"Protein per 100 g raw pods+seeds (FCT 2013)?",bn:"প্রতি ১০০ গ্রাম কাঁচা শুঁটি+বীজে প্রোটিন (FCT ২০১৩)?"},opts:[{en:"2.4 g",bn:"২.৪ গ্রাম"},{en:"24 g",bn:"২৪ গ্রাম"},{en:"0.24 g",bn:"০.২৪ গ্রাম"}],a:0}];
const BENCH={farm:9.2,banglapediaLow:10,banglapediaHigh:12,frg:25,frgLow:22.5,frgHigh:27.5};
function toHa(area,unit){if(unit==="ha")return area;if(unit==="acre")return area*0.404686;if(unit==="decimal")return area*0.00404686;throw new Error("unit");}
function plan(area,unit,priceKg){
 if(!isFinite(area)||area<=0||area>1e6)return{error:"area"};
 if(priceKg!==null&&priceKg!==undefined&&(!isFinite(priceKg)||priceKg<0||priceKg>1e6))return{error:"price"};
 const ha=toHa(area,unit),acres=ha/0.404686;
 const kg=t=>Math.round(ha*t*1000);
 const out={ha,acres,seedG:Math.round(acres*800),farmKg:kg(BENCH.farm),bpLowKg:kg(BENCH.banglapediaLow),bpHighKg:kg(BENCH.banglapediaHigh),frgKg:kg(BENCH.frg),frgLowKg:kg(BENCH.frgLow),frgHighKg:kg(BENCH.frgHigh)};
 if(priceKg)out.valueFarm=Math.round(out.farmKg*priceKg);
 return out;}
function kitchen(grams){
 if(!isFinite(grams)||grams<=0||grams>100000)return{error:"grams"};
 const f=grams/100,r={};for(const k in NUTRI)r[k]=+(NUTRI[k]*f).toFixed(2);return r;}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function fmt(n,lang){const s=Number(n).toLocaleString("en-IN");return lang==="bn"?bnDigits(s):s;}
const LOG_TYPES=["sow","pick","sell","use","note"];
function validateLog(e,today){
 if(!e||LOG_TYPES.indexOf(e.type)<0)return" type".trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"date";
 if(today&&e.date>today)return"future";
 if(e.kg!==undefined&&e.kg!==null&&e.kg!==""&&(!isFinite(+e.kg)||+e.kg<0||+e.kg>1e6))return"kg";
 if(e.tk!==undefined&&e.tk!==null&&e.tk!==""&&(!isFinite(+e.tk)||+e.tk<0||+e.tk>1e9))return"tk";
 if((e.note||"").length>300)return"note";
 return null;}
function logTotals(list){let kg=0,tk=0;for(const e of list){if(e.type==="pick"||e.type==="sell")kg+=+e.kg||0;if(e.type==="sell")tk+=+e.tk||0;}return{kg:+kg.toFixed(2),tk:Math.round(tk),count:list.length};}
function parseImport(text){
 let d;try{d=JSON.parse(text);}catch(e){return{error:"json"};}
 if(!Array.isArray(d)||d.length>5000)return{error:"shape"};
 for(const e of d){const v=validateLog(e,null);if(v)return{error:v};}
 return{list:d};}
const api={FACTS,VARIETIES,NUTRI,QUIZ,BENCH,toHa,plan,kitchen,bnDigits,fmt,LOG_TYPES,validateLog,logTotals,parseImport};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.HB=api;

/* «جسر الفصحى في أرقام»: عدّادات حقيقية في Firestore (stats/site). تعمل على الموقع نفسه بعد إضافة قاعدة stats في firestore.rules،
   ولا تظهر القائمة قبل وصول أول رقم. في المعاينة تعدّ على هذا الجهاز وحده. */
(function(){
"use strict";
const LIVE=location.hostname==="jisar-alfusha.github.io",C=window.JISR_FB||{},KEYS=["visitors","visits","books","videos"];
const DOC=`projects/${C.projectId}/databases/(default)/documents/stats/site`,API="https://firestore.googleapis.com/v1/";
/* الأرقام الفعلية قبل تركيب العدّاد (من سجلات المعهد)، ويكمل العدّ من فوقها. اكتب هنا أرقامًا حقيقية فقط */
const BASE={visitors:0,visits:0,books:0,videos:0};
/* إظهار قائمة تفاعل الزوار */
const SHOW=false;
const box=s=>({get(k){try{return s.getItem(k)}catch(e){return null}},set(k,v){try{s.setItem(k,v)}catch(e){}}});
const D=box(localStorage),T=box(sessionStorage),shown={};let now=null;
const local=()=>{let o={};try{o=JSON.parse(D.get("jisr.demo"))||{}}catch(e){}return o};
async function read(){if(!LIVE)return local();
 const r=await fetch(`${API}${DOC}?key=${C.apiKey}`,{cache:"no-store"});if(!r.ok)throw Error(r.status);
 const f=(await r.json()).fields||{},o={};KEYS.forEach(k=>o[k]=BASE[k]+ +(f[k]&&f[k].integerValue||0));return o}
async function add(ks){if(!ks.length)return true;
 if(!LIVE){const o=local();ks.forEach(k=>o[k]=(o[k]||0)+1);D.set("jisr.demo",JSON.stringify(o));return true}
 const r=await fetch(`${API}projects/${C.projectId}/databases/(default)/documents:commit?key=${C.apiKey}`,{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({writes:[{update:{name:DOC,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:ks.map(k=>({fieldPath:k,increment:{integerValue:"1"}}))}]})});
 return r.ok}
/* العرض: يصعد الرقم من آخر قيمة ظهرت إلى القيمة الجديدة */
const calm=matchMedia("(prefers-reduced-motion: reduce)"),fmt=n=>Math.round(n).toLocaleString("en-US");
function roll(el,to){const k=el.dataset.k,a=shown[k]||0;if(a===to){el.textContent=fmt(to);return}shown[k]=to;
 if(calm.matches){el.textContent=fmt(to);return}const t0=performance.now(),ms=a?900:1700;
 const f=t=>{const u=Math.min(1,Math.max(0,(t-t0)/ms));el.textContent=fmt(a+(to-a)*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(f);else if(a){el.classList.remove("up");void el.offsetWidth;el.classList.add("up")}};requestAnimationFrame(f)}
function paint(){const s=document.querySelector("[data-live]");if(!s)return;
 const o=s.querySelector("[data-on]"),on=SHOW&&!!now&&KEYS.some(k=>now[k]);o.hidden=!on;s.querySelector("[data-demo]").hidden=LIVE;
 const once1=(b,f)=>{if(b.dataset.in)return;b.dataset.in="w";const v=new IntersectionObserver(x=>{if(x[0].isIntersecting){v.disconnect();b.dataset.in=1;f()}},{threshold:.35});v.observe(b)};
 once1(s.querySelector(".nng"),()=>s.querySelectorAll("[data-n]").forEach(e=>rise(e,+e.dataset.n)));
 const go=()=>o.querySelectorAll("[data-k]").forEach(e=>roll(e,now[e.dataset.k]||0));
 if(on){if(o.dataset.in==="1")go();else once1(o,()=>{KEYS.forEach(k=>delete shown[k]);go()})}}
function rise(el,to){if(calm.matches)return;const t0=performance.now(),f=t=>{const u=Math.min(1,Math.max(0,(t-t0)/1500));el.textContent=fmt(to*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const sync=()=>read().then(o=>{now=o;paint()}).catch(()=>{});
const once=(k,id)=>{const n="jisr.c."+id;if(T.get(n))return;T.set(n,"1");add([k]).then(()=>now&&sync()).catch(()=>{})};
const route=()=>{const h=location.hash.slice(1);if(/^i-/.test(h))once("books",h);else if(/^v-/.test(h))once("videos",h)};
/* زائر جديد: مرة واحدة لكل جهاز. زيارة: مرة لكل جلسة */
(async()=>{const ks=[];if(!T.get("jisr.visit"))ks.push("visits");if(!D.get("jisr.visitor"))ks.push("visitors");
 try{if(await add(ks)){T.set("jisr.visit","1");D.set("jisr.visitor","1")}}catch(e){}await sync();route()})();
addEventListener("hashchange",route);document.addEventListener("click",e=>{if(e.target.closest("[data-intro]"))once("videos","intro");const b=e.target.closest('a[target="_blank"]');if(b&&b.closest(".bk,.bkw,.feat"))once("books",b.href)});
setInterval(()=>{if(LIVE&&!document.hidden&&document.querySelector("[data-live]"))sync()},25000);
paint();new MutationObserver(paint).observe(document.getElementById("app"),{childList:true});
})();

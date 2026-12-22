/* التحديث الفوري: تقارن الصفحة إصدارها (data-v) بآخر إصدار منشور (version.json) عند الفتح، وعند العودة إليها، وكل نصف دقيقة.
   عند الفتح تنتقل فوراً إلى الجديد. والصفحة المفتوحة تتحدّث وحدها بعد ثوانٍ من توقف اللمس، أو عند الانتقال إلى صفحة أخرى.
   وأثناء المشاهدة أو الكتابة لا تقطع عمل الطالب، بل تعرض زر «تحديث» حتى يفرغ. */
(function(){
"use strict";
const me=document.currentScript,V=me.dataset.v,T0=Date.now(),q=new URLSearchParams(location.search),came=q.get("u");
const TX={ar:["نزل تحديث جديد","حدّث الآن"],en:["A new update is out","Update now"],ru:["Вышло обновление","Обновить"],fr:["Une mise à jour est disponible","Mettre à jour"],uz:["Yangilanish chiqdi","Yangilash"],tr:["Yeni güncelleme geldi","Güncelle"]};
if(came){q.delete("u");const s=q.toString();history.replaceState(history.state,"",location.pathname+(s?"?"+s:"")+location.hash)}
let touched=0,busy=false,next="";
["pointerdown","keydown","touchstart"].forEach(e=>addEventListener(e,()=>{touched=Date.now()},{passive:true,capture:true}));
function go(v){const p=new URLSearchParams(location.search);p.set("u",v);location.replace(location.pathname+"?"+p+location.hash)}
const typed=()=>[...document.querySelectorAll("input,textarea")].some(i=>!/^(hidden|checkbox|radio|range|submit|button)$/.test(i.type)&&i.value&&i.value!==i.defaultValue);
function safe(){
 if([...document.querySelectorAll("video:not(.hv),audio")].some(m=>!m.paused&&!m.ended)||document.querySelector("iframe")||(window.speechSynthesis&&speechSynthesis.speaking))return false;
 if(typed())return false;
 if(window.ftBusy&&window.ftBusy())return false;
 if(/^#(i|v|upload|watch|shorts|join|teach|member)\b/.test(location.hash))return false;
 return Date.now()-touched>5000}
function bar(v){
 let b=document.getElementById("liveB");if(b)return;const x=TX[document.documentElement.lang]||TX.en;
 b=document.createElement("button");b.id="liveB";b.type="button";b.textContent="🔄 "+x[0]+" — "+x[1];
 b.style.cssText="position:fixed;z-index:95;top:12px;left:50%;transform:translateX(-50%);max-width:92vw;min-height:46px;padding:10px 22px;border-radius:99px;border:2px solid #D4AF37;background:#1c7a4c;color:#fff;font:700 15px/1.4 inherit;font-family:inherit;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.4)";
 b.onclick=()=>go(v);document.body.appendChild(b)}
async function check(){
 if(busy||document.hidden)return;busy=true;
 try{const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(!r.ok)return;const v=String((await r.json()).v||"");
  if(!/^[\w-]{4,40}$/.test(v)||v===V)return;
  if(came===v)return;                                        // حُدّثت للتو ولم يصل الملف الجديد بعد: لا تكرار
  if(!touched&&Date.now()-T0<6000)return go(v);              // لحظة فتح الرابط
  next=v;if(document.body)safe()?go(v):bar(v)
 }catch(e){}finally{busy=false}}
check();
setInterval(check,30000);
setInterval(()=>{if(next&&!document.hidden&&safe())go(next)},2000);        // ينتظر أول لحظة لا يقطع فيها عمل الطالب
addEventListener("hashchange",()=>setTimeout(()=>{if(next&&!(window.ftBusy&&window.ftBusy())&&!typed()&&!/^#(watch|shorts|upload)/.test(location.hash))go(next)},0));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)check()});
addEventListener("pageshow",e=>{if(e.persisted)check()});
})();

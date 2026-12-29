/* منصة جسر الفصحى — التطبيق. المحتوى في content.js والنصوص في i18n.js */
{
const I=window.JISR_I18N,C=window.JISR_CONTENT;
const LN={ar:"العربية",en:"English",ru:"Русский",fr:"Français",uz:"Oʻzbekcha",tr:"Türkçe"},LANGS=Object.keys(LN);
const ICONS=["book","series","pen","quran","tree","columns","star","globe","lib","video"];
const TYPES=["interactive","book","pdf","video","audio","image","link"];
const RADIO="https://jisr-alfusha-radio.pages.dev/";
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem("jisr."+k))}catch(e){return null}},set(k,v){try{localStorage.setItem("jisr."+k,JSON.stringify(v))}catch(e){}if(/^(prefs$|p_|vq_)/.test(k))window.JISR_MEM.dirty()},del(k){try{localStorage.removeItem("jisr."+k)}catch(e){}}};

const S={lang:"ar",...C,admin:false,prefs:{favs:[]},prog:{},secF:{},view:"",q:""};
let R=null; // القارئ المفتوح حالياً
const t=k=>(I[S.lang]&&I[S.lang][k])||I.en[k]||I.ar[k]||k;
const L=o=>!o?"":typeof o==="string"?o:(o[S.lang]||o.en||o.ar||"");
const ic=(n,c="ico")=>`<svg class="${c}" aria-hidden="true"><use href="#i-${document.getElementById("i-"+n)?n:"book"}"/></svg>`;
const safeUrl=u=>typeof u==="string"&&(/^https:\/\//i.test(u)||(/^files\/[^\s"'<>:]+$/.test(u)&&!u.includes("..")))?u:"";
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const norm=s=>String(s||"").toLowerCase().replace(/i\u0307|\u0131/g,"i").replace(/[ً-ْٰـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
const fwd=()=>S.lang==="ar"?"←":"→";
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);$("#say").textContent=m;setTimeout(()=>d.remove(),2600)}

/* ---------- المحتوى ---------- */
const kindOf=i=>{if(i.type==="interactive")return"native";const u=safeUrl(i.url);if(!u)return"none";return u.startsWith("files/")?"internal":"external"};
const openable=i=>kindOf(i)!=="none";
const byOrder=(a,b)=>(a.order||0)-(b.order||0);
const secs=()=>S.sections.filter(s=>S.admin||s.visible!==false).sort(byOrder);
const itemsOf=id=>S.items.filter(i=>i.sectionId===id&&(S.admin||i.published!==false)).sort((a,b)=>byOrder(a,b)||String(a.title).localeCompare(String(b.title),"ar"));
const pubItems=()=>S.items.filter(i=>S.admin||(i.published!==false&&(S.sections.find(s=>s.id===i.sectionId)||{}).visible!==false));
const liveNews=()=>{const d=new Date(),td=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;return S.news.filter(n=>n.visible!==false&&(!n.until||n.until>=td)).sort(byOrder)};
function pct(i){const p=S.prog[i.id];if(!p)return 0;if(p.done)return 100;return Math.min(99,Math.round(((p.page||0)+1)/Math.max(1,p.total||1)*100))}
function people(){return (S.settings.contacts||[]).map(p=>({name:S.lang==="ar"?(p.ar||p.lat):(p.lat||p.ar),n:String(p.phone||"").replace(/\D/g,"").replace(/^00/,"")})).filter(p=>p.n.length>6)}

/* ---------- قطع الواجهة ---------- */
const crumbs=arr=>`<nav class="crumbs" aria-label="breadcrumb"><a href="#home">${esc(t("home"))}</a>${arr.map(([h,l])=>`<span aria-hidden="true">/</span>${h?`<a href="${esc(h)}">${esc(l)}</a>`:`<span aria-current="page">${esc(l)}</span>`}`).join("")}</nav>`;
const pageHead=(title,sub,cr,extra="",cls="")=>`<header class="ph"><div class="wrap">${crumbs(cr)}<h1 class="${cls}">${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:""}${extra}</div></header>`;
const hiddenTag=x=>x?`<span class="tag">${esc(t("hidden"))}</span>`:"";
function secCard(s){const all=itemsOf(s.id),im=safeUrl(s.image);
 return `<a class="scard" href="#s-${esc(s.id)}">${im?`<img src="${esc(im)}" alt="" loading="lazy">`:""}<span class="badge">${ic(s.icon)}</span><h3>${esc(L(s.name))}</h3><p>${esc(L(s.desc))}</p>${hiddenTag(s.visible===false)}<div class="ft"><span>${esc(t("availN"))}: ${all.filter(openable).length}</span><span>${esc(t("enter"))} ${fwd()}</span></div></a>`}
const secRow=s=>`<a class="srow" href="#s-${esc(s.id)}">${ic(s.icon)}<h3>${esc(L(s.name))}</h3><p>${esc(L(s.desc))}</p>${hiddenTag(s.visible===false)}</a>`;
const vidCard=()=>`<a class="scard" href="#videos"><span class="badge">${ic("video")}</span><h3>${esc(t("vids"))}</h3><p>${esc(t("vidsS"))}</p><div class="ft"><span>${esc(t("vidN"))}: ${V.list.length}</span><span>${esc(t("enter"))} ${fwd()}</span></div></a>`;
const vidRow=()=>`<a class="srow" href="#videos">${ic("video")}<h3>${esc(t("vids"))}</h3><p>${esc(t("vidsS"))}</p></a>`;
function secGrid(){const a=secs(),on=a.filter(s=>itemsOf(s.id).some(openable)),off=a.filter(s=>!on.includes(s)),hv=V.list&&V.list.length;
 return `<div class="secs">${on.map(secCard).join("")}${hv?vidCard():""}</div>${off.length||!hv?`<h3 class="sub">${esc(t("secSoon"))}</h3><div class="soon">${hv?"":vidRow()}${off.map(secRow).join("")}</div>`:""}`}
const ARN=["","١","٢","٣","٤","٥","٦","٧","٨","٩"];
const ownFile=u=>u.replace(/^https:\/\/jisar-alfusha\.github\.io\/(?=[\w./-]+$)/,"");
/* الغلاف: اسم الكتاب مكتوب دائمًا تحت الصورة، فيظهر إن تأخرت صورة الغلاف أو تعذّر تحميلها */
function cover(i){const c=safeUrl(i.cover),bn=+i.bookNo||0,lock=i.locked?`<span class="lk" title="${esc(t("lockT"))}">${ic("lock")}</span>`:"";
 return `<div class="cov t${bn?(bn-1)%4:0}"><div class="cin"><img src="logo-sm.webp" alt="" width="240" height="195"><span class="cs ar">${esc(bn&&i.series?i.series:i.title)}</span>${bn?`<span class="cn">${ARN[bn]||bn}</span><span class="cb ar">${esc(i.part||i.level||"")}</span>`:`<span class="cb ar">${esc(i.lesson||i.unit||"")}</span>`}</div>${c?`<img class="cvi" src="${esc(ownFile(c))}" alt="" loading="lazy">`:""}${lock}</div>`}
addEventListener("error",e=>{if(e.target.classList&&e.target.classList.contains("cvi"))e.target.remove()},true);
/* the owner (signed in, books code saved) opens protected books straight from the platform: personal link #k=CODE */
const bkU=(i,u)=>{const k=i.locked&&u&&MEM.bookKey&&MEM.bookKey();return k?u.replace(/#.*$/,"")+"#k="+encodeURIComponent(k):u};
const itemHref=i=>kindOf(i)==="external"&&!i.vids?{h:bkU(i,safeUrl(i.url)),x:' target="_blank" rel="noopener noreferrer"'}:{h:"#i-"+i.id,x:""};
const itemLink=i=>kindOf(i)==="external"&&!i.vids?`href="${esc(bkU(i,safeUrl(i.url)))}" target="_blank" rel="noopener noreferrer"`:`href="#i-${esc(i.id)}"`;
/* زر «مشاركة»: على الهاتف يفتح قائمة المشاركة في الجهاز، وعلى الحاسوب واتساب وتيليجرام ونسخ الرابط.
   الكتاب المحمي يُشارَك برابط صفحته على المنصة، ولا يدخل رمز الدخول في أي رابط (i.url وحده، بلا bkU) */
const SH_T={ar:["مشاركة","نسخ الرابط","نُسخ الرابط","واتساب","تيليجرام","انسخ الرابط من هنا","مشاركة الفيديو","الفيديو التعريفي"],en:["Share","Copy link","Link copied","WhatsApp","Telegram","Copy the link here","Share the video","Introductory video"],ru:["Поделиться","Скопировать ссылку","Ссылка скопирована","WhatsApp","Telegram","Скопируйте ссылку","Поделиться видео","Вводное видео"],fr:["Partager","Copier le lien","Lien copié","WhatsApp","Telegram","Copiez le lien ici","Partager la vidéo","Vidéo de présentation"],uz:["Ulashish","Havolani nusxalash","Havola nusxalandi","WhatsApp","Telegram","Havolani shu yerdan nusxalang","Videoni ulashish","Tanishtiruv videosi"],tr:["Paylaş","Bağlantıyı kopyala","Bağlantı kopyalandı","WhatsApp","Telegram","Bağlantıyı buradan kopyalayın","Videoyu paylaş","Tanıtım videosu"]};
const sh=n=>(SH_T[S.lang]||SH_T.en)[n],here=h=>location.origin+location.pathname+h;
const nameOf=i=>S.lang==="ar"?i.title:L(i.altL)||i.alt||i.title;
function shareOf(k){const [w,...r]=k.split("-"),id=r.join("-"),c=S.settings;
 if(w==="tube"){const x=FT_T[S.lang]||FT_T.en;return{n:x[0],d:x[1],u:FT_URL}}
 if(w==="radio")return{n:t("radioT"),d:t("radioD"),u:safeUrl(c.radio)||RADIO};
 if(w==="v"){const v=(V.list||[]).find(x=>x.id===id);return v&&{n:v.title,d:v.desc,u:here("#v-"+id)}}
 if(w==="ft"){const v=ftVids().find(x=>x[0]===id);return v&&{n:v[2],d:(FT_T[S.lang]||FT_T.en)[0],u:FT_URL+"#watch-"+id}}
 if(w==="vid"){const i=S.items.find(x=>x.id===id);return i&&{n:(i.vids?sh(7)+": ":"")+nameOf(i),d:L(i.desc),u:here("#vid-"+id)}}
 const i=S.items.find(x=>x.id===id);return i&&{n:nameOf(i),d:L(i.desc),u:kindOf(i)==="external"&&!i.vids&&!i.locked?safeUrl(i.url).replace(/#.*$/,""):here("#i-"+i.id)}}
const shBtn=(k,n,cls="btn line sm",m=0)=>`<button type="button" class="${cls}" data-pop="share" data-k="${esc(k)}" aria-haspopup="true" aria-expanded="false" aria-label="${esc(sh(m)+": "+n)}" title="${esc(sh(m))}">${ic("share")} <span>${esc(sh(m))}</span></button>`;
/* رابط الفيديو #vid-<المادة> يفتح صفحة المادة عند الفيديو مباشرة */
const vidSh=i=>shBtn("vid-"+i.id,nameOf(i),"btn line",6);
const shMenu=o=>{const m=[o.n,o.d].filter(Boolean).join("\n"),e=encodeURIComponent;return `<b>${esc(sh(0))}: <bdi>${esc(o.n)}</bdi></b><a class="li" href="https://wa.me/?text=${e(m+"\n"+o.u)}" target="_blank" rel="noopener">${esc(sh(3))} ${ic("wa","ico fill")}</a><a class="li" href="https://t.me/share/url?url=${e(o.u)}&text=${e(m)}" target="_blank" rel="noopener">${esc(sh(4))} ${ic("ext")}</a><button type="button" class="li" data-a="shCopy" data-u="${esc(o.u)}">${esc(sh(1))} ${ic("copy")}</button>`};
function bookCard(i){const h=bookCard0(i);return openable(i)?`<div class="bkw">${h}${shBtn("i-"+i.id,nameOf(i),"btn line sm shb")}</div>`:h}
function bookCard0(i){const p=pct(i),on=openable(i),sub=[i.level,i.part,i.unit,i.lesson].filter(Boolean).join(" · "),tag=on||S.admin?"a":"div";
 return `<${tag} class="bk${on?"":" off"}" ${tag==="a"?(on?itemLink(i):`href="#i-${esc(i.id)}"`):""}>${cover(i)}<b class="ar">${esc(i.title)}</b>${sub&&!i.bookNo?`<small class="ar">${esc(sub)}</small>`:""}${hiddenTag(i.published===false)}${i.sample?`<span class="tag gold">${esc(t("sample"))}</span>`:""}${on?"":`<span class="tag">${esc(t("bookSoon"))}</span>`}${on&&i.locked?`<span class="tag red">${ic("lock")} ${esc(t("lockT"))}</span>`:""}${p?`<div class="pbar" role="img" aria-label="${esc(t("prog"))} ${p}%"><i style="width:${p}%"></i></div>`:""}</${tag}>`}
function featCard(i){const p=pct(i),ext=kindOf(i)==="external",s=S.sections.find(x=>x.id===i.sectionId);
 return `<article class="feat"><a class="cvl" ${itemLink(i)} tabindex="-1" aria-hidden="true">${cover(i)}</a><div><span class="tag">${esc(L(s&&s.name))}</span><h3 class="ar">${esc(i.title)}</h3>${S.lang!=="ar"&&(L(i.altL)||i.alt)?`<small class="ftr" dir="auto">${esc(L(i.altL)||i.alt)}</small>`:""}<p>${esc(i.locked?t("lockN"):L(i.desc))}</p>${p?`<div class="pbar" role="img" aria-label="${esc(t("prog"))} ${p}%"><i style="width:${p}%"></i></div>`:""}<div class="fac"><a class="btn sm" ${itemLink(i)}>${ic(ext?"ext":"book")} ${esc(ext?t("openNew"):p&&p<100?t("cont"):t("read"))}</a>${shBtn("i-"+i.id,nameOf(i))}</div></div></article>`}
const personRow=p=>`<div class="cp1"><b>${esc(p.name)}</b><a class="cc tel" href="tel:+${p.n}" aria-label="${esc(t("call")+" — "+p.name)}" title="${esc(t("call"))}">${ic("phone","ico fill")}</a><a class="cc wa" href="https://wa.me/${p.n}" target="_blank" rel="noopener" aria-label="${esc("WhatsApp — "+p.name)}" title="WhatsApp">${ic("wa","ico fill")}</a></div>`;
function links(){const c=S.settings,o=[];if(c.email)o.push(["Email","mailto:"+c.email]);
 [["website","Website"],["youtube","YouTube"],["telegram","Telegram"],["x","X"],["facebook","Facebook"]].forEach(([k,l])=>{if(safeUrl(c[k]))o.push([l,c[k]])});return o}
/* شعارا تيك توك وإنستجرام بألوانهما، ومعهما الاسم: أسفل المنصة وفي «تواصل معنا» */
const SOC=[["tiktok","TikTok","تيك توك"],["instagram","Instagram","إنستجرام"]];
const socials=()=>SOC.filter(([k])=>safeUrl(S.settings[k])).map(([k,l,ar])=>`<a class="so" href="${esc(S.settings[k])}" target="_blank" rel="noopener"><i class="bt ${k}"><svg aria-hidden="true"><use href="#c-${k}"/></svg></i><span>${S.lang==="ar"?ar:l}</span></a>`).join("");
const social=()=>{const h=socials();return h?`<div class="soc">${h}</div>`:""};

/* ---------- الفيديوهات التفاعلية: يضيفها المعلمون من teacher.html ---------- */
const V={list:null,err:false,full:{}},FB=window.JISR_FB||{};
async function fbDoc(path){const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/${path}?key=${FB.apiKey}`);
 if(r.status===404)return null;if(!r.ok)throw Error(r.status);const f=(await r.json()).fields||{},o={};for(const k in f)o[k]=f[k].stringValue??f[k].integerValue??"";return o}
// رمز يوتيوب، أو gd:رمز الملف في جوجل درايف
const gd=y=>{const m=/^gd:([\w-]{20,80})(?::([\w-]{5,60}))?$/.exec(y||"");return m&&{id:m[1],q:m[2]?"?resourcekey="+m[2]:""}};
const okVid=v=>v&&(v.mem||/^[\w-]{11}$/.test(v.yt)||gd(v.yt))&&/^[\w-]+$/.test(v.id);
async function loadVids(force){
 const c=store.get("vids");if(!V.list&&c&&Array.isArray(c.list))V.list=c.list.filter(okVid);
 if(!FB.projectId){V.list=V.list||[];return}if(!force&&c&&Date.now()-c.t<12e4)return;
 const was=JSON.stringify(V.list);
 try{const d=await fbDoc("public/index");V.list=(d?JSON.parse(d.json):[]).filter(okVid);V.err=false;store.set("vids",{t:Date.now(),list:V.list})}catch(e){V.err=!V.list}
 const k=(location.hash||"#home").slice(1).split("-")[0];if((was!==JSON.stringify(V.list)||V.err)&&(["home","library","videos","v"].includes(k)||(k==="search"&&S.q&&document.activeElement.id!=="sq"))&&!$(".yt iframe"))render(1)}
const thumb=v=>gd(v.yt)?`https://lh3.googleusercontent.com/d/${gd(v.yt).id}=w640`:`https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg`;
document.addEventListener("error",e=>{const i=e.target;if(i.tagName==="IMG"&&i.src.includes("lh3.googleusercontent.com"))i.style.visibility="hidden"},true);
const gdBox=(g,v)=>`<div class="yt"><iframe src="https://drive.google.com/file/d/${g.id}/preview${g.q}" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><a class="more" href="https://drive.google.com/file/d/${g.id}/view${g.q}" target="_blank" rel="noopener">${esc(t("vidGd"))}</a>`;
const vidTile=v=>{const sc=store.get("vq_"+v.id);return `<div class="vtw"><a class="vt" href="#v-${esc(v.id)}"><span class="th">${v.mem?"":`<img src="${thumb(v)}" alt="" loading="lazy" width="320" height="180">`}<span class="pl">${v.mem&&!MEM.can()?ic("lock"):ic("play","ico fill")}</span></span><b class="ar">${esc(v.title)}</b><small>${[v.level,v.teacher].filter(Boolean).map(esc).join(" · ")}</small>${v.mem?`<span class="tag">${esc(MEM.text("only"))}</span>`:""}${v.qn?`<span class="tag ${sc?"gold":""}">${esc(sc?`${t("score")}: ${sc.s}/${sc.n}`:t("vidHasQ"))}</span>`:""}</a>${shBtn("v-"+v.id,v.title,"btn line sm shb")}</div>`};
const vidWait=()=>V.err?`<div class="panel empty"><p>${esc(t("vidErr"))}</p><button class="btn" data-a="vidRetry">${esc(t("vidRetry"))}</button></div>`:`<p class="muted">${esc(t("loading"))}</p>`;
function vVideos(){const all=V.list||[],f=S.secF.videos||{},lv=[...new Set(all.map(v=>v.level).filter(Boolean))],list=all.filter(v=>!f.level||v.level===f.level);
 const chip=(v,l)=>`<button class="chip" data-a="filter" data-k="level" data-s="videos" data-v="${esc(v)}" aria-pressed="${(f.level||"")===v}">${esc(l)}</button>`;
 return pageHead(t("vids"),t("vidsS"),[["",t("vids")]])+`<section class="pgb"><div class="wrap">${!V.list?vidWait():!all.length?`<div class="panel empty"><span class="badge">${ic("video")}</span><p>${esc(t("vidsNone"))}</p><a class="btn line" href="#library">${esc(t("explore"))}</a></div>`:`${lv.length>1?`<div class="filters" role="group" aria-label="${esc(t("level"))}">${chip("",t("all"))}${lv.map(l=>chip(l,l)).join("")}</div>`:""}<div class="vts">${list.map(vidTile).join("")}</div>`}</div></section>`}
function vVideo(id){let v=(V.list||[]).find(x=>x.id===id);
 if(!v)return V.list&&!V.err?vNotFound():pageHead(t("vids"),"",[["#videos",t("vids")]])+`<section class="pgb"><div class="wrap">${vidWait()}</div></section>`;
 if(v.mem)v={...v,yt:MEM.can()?MEM.yt(id):""};const wait=`<div class="yt" id="ytb"><p class="ytw">${esc(t("loading"))}</p></div>`;
 return pageHead(v.title,v.desc,[["#videos",t("vids")],["",v.title]],`<div class="tags">${[["level",v.level],["vidT",v.teacher]].filter(x=>x[1]).map(([a,b])=>`<span class="tag">${esc(t(a))}: <span class="ar">${esc(b)}</span></span>`).join("")}</div><div class="acts">${shBtn("v-"+v.id,v.title,"btn ghost sm")}</div>`,"ar")+`<section class="pgb"><div class="wrap vw">${v.mem&&!MEM.can()?MEM.lock():v.mem&&!v.yt?wait:gd(v.yt)?gdBox(gd(v.yt),v):`<div class="yt" id="ytb"><button type="button" data-a="vidPlay" data-y="${v.yt}" aria-label="${esc(t("vidPlay")+": "+v.title)}"><img src="https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg" alt=""><span class="pl">${ic("play","ico fill")}</span></button></div><a class="more" href="https://www.youtube.com/watch?v=${v.yt}" target="_blank" rel="noopener">${esc(t("vidYt"))}</a>`}<div id="vqz">${v.qn&&(!v.mem||MEM.can())?`<p class="muted">${esc(t("loading"))}</p>`:""}</div></div></section>`}
async function startVideo(id){const v=(V.list||[]).find(x=>x.id===id);if(!v||(v.mem&&!MEM.can()))return;
 if(v.mem&&!MEM.yt(id)){let d=null;try{d=await MEM.video(id);if(d&&d.quiz)V.full[id]=JSON.parse(d.quiz).filter(x=>x&&Array.isArray(x.o))}catch(e){}if(location.hash!=="#v-"+id)return;
  if(d&&okVid({id,yt:d.yt})){MEM.keepYt(id,d.yt);return render(1)}const b=$("#ytb");if(b)b.innerHTML=`<p class="ytw">${esc(t("vidErr"))}</p>`;return}
 if(!v.qn)return;
 let q=V.full[id];if(!q){try{const d=await fbDoc("videos/"+id);q=JSON.parse(d.quiz).filter(x=>x&&Array.isArray(x.o));V.full[id]=q}catch(e){q=null}}
 const el=$("#vqz");if(!el||location.hash!=="#v-"+id)return;
 if(!q){el.innerHTML=`<p class="notice">${esc(t("vidErr"))} <button class="lk2" data-a="vidQuiz" data-i="${esc(id)}">${esc(t("vidRetry"))}</button></p>`;return}
 el.innerHTML=`<article class="pg" style="min-height:0"><h2>${esc(t("vidQ"))}</h2><form id="vz" data-i="${esc(id)}">${q.map((x,n)=>`<div class="q"><p class="ar" lang="ar">${n+1}. ${esc(x.q)}</p>${x.o.map((o,m)=>`<label class="ar" lang="ar"><input type="radio" name="v${n}" value="${m}"> ${esc(o)}</label>`).join("")}</div>`).join("")}<div class="acts" style="align-items:center;margin-top:12px"><button class="btn">${esc(t("check"))}</button><b id="vsc" role="status" style="font-size:20px"></b></div></form></article>`}
function checkVideo(f){const id=f.dataset.i,q=V.full[id];let s=0;q.forEach((x,n)=>f.querySelectorAll(`[name=v${n}]`).forEach((r,m)=>{const l=r.closest("label");l.classList.toggle("ok",m===x.a);l.classList.toggle("no",r.checked&&m!==x.a);if(r.checked&&m===x.a)s++}));
 store.set("vq_"+id,{s,n:q.length});$("#vsc").textContent=`${t("score")}: ${s} / ${q.length}`}

const J=window.JISR_JOIN;J.init({lang:()=>S.lang,t,esc,ic,pageHead:(...a)=>pageHead(...a),fb:FB});

/* under the institute name: «أنت المالك / أنت عضو / أنت معلم» for whoever is signed in */
/* عند قلب الهاتف: الشريط العلوي والسفلي ظاهران دائمًا حتى يخفيهما الطالب بالسهم (طلب المالك) */
const LSC=matchMedia("(max-width:960px) and (max-height:500px) and (orientation:landscape)");let noBars=false;
function setBars(){const on=LSC.matches&&!noBars;document.body.classList.toggle("bars",on);$("#barB").setAttribute("aria-expanded",on)}
function roleTag(){const el=$("#bRole");if(!el)return;const k=MEM.role?MEM.role():"";document.body.classList.toggle("own",k==="rO");el.textContent=k?MEM.text(k):"";el.hidden=!k;$("#bTag").hidden=!!k}
/* الأعضاء: member.js */
const MEM=window.JISR_MEM;
const lsKeys=p=>Object.keys(localStorage).filter(k=>k.startsWith("jisr."+p)).map(k=>k.slice(5));
MEM.init({lang:()=>S.lang,t,esc,ic,toast,store,pageHead:(...a)=>pageHead(...a),redraw:()=>render(1),
 changed(){roleTag();const [k,...r]=(location.hash||"#home").slice(1).split("-"),v=k==="v"&&(V.list||[]).find(x=>x.id===r.join("-"));if(["home","member","account","videos"].includes(k)||(v&&v.mem))if(S.view)render(1)},
 getProg(){const o={favs:S.prefs.favs,p:{},v:{}};lsKeys("p_").forEach(k=>o.p[k.slice(2)]=store.get(k));lsKeys("vq_").forEach(k=>o.v[k.slice(3)]=store.get(k));return o},
 setProg(o){const w=(k,v)=>{try{localStorage.setItem("jisr."+k,JSON.stringify(v))}catch(e){}};S.prefs.favs=o.favs.filter(x=>typeof x==="string");w("prefs",S.prefs);for(const k in o.p){w("p_"+k,o.p[k]);if(S.items.some(i=>i.id===k))S.prog[k]=o.p[k]}for(const k in o.v)w("vq_"+k,o.v[k])},
 clearProg(){[...lsKeys("p_"),...lsKeys("vq_"),"prefs"].forEach(store.del);S.prefs={favs:[]};S.prog={}}});

/* ---------- الصفحات ---------- */
const HM=window.JISR_HOME;HM.init({lang:()=>S.lang,t,esc,ic,L,people,socials,pageHead:(...a)=>pageHead(...a),news:liveNews,mem:()=>MEM.text("title"),secs:()=>secs(),items:id=>itemsOf(id).filter(openable),counts:()=>({books:secs().flatMap(s=>itemsOf(s.id)).filter(i=>openable(i)&&!["zoom","finder"].includes(i.sectionId)&&i.id!=="mushaf1").length,videos:new Set([...FT_OLD.map(v=>v[0]),...HOT.feed.map(v=>v.id),...(V.list||[]).map(v=>"p-"+v.id)]).size}),link:i=>itemLink(i),name:i=>nameOf(i),tube:()=>FT_T[S.lang]||FT_T.en,modal:h=>modal(h),close:()=>closeModal(),set:()=>S.settings});
const bridge=()=>{const y=x=>560-430*(1-((x-700)/700)**2);let v="";for(let x=70;x<1400;x+=70)v+=`M${x} 560V${y(x).toFixed(0)}`;
 return `<svg class="bridge" viewBox="0 0 1400 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 560Q700 -300 1400 560" stroke-width="5"/><path d="M-30 560Q700 -345 1430 560" stroke-width="1.5"/><path d="${v}" stroke-width="1.5"/></svg>`};
const arch=()=>`<div class="arch"><svg viewBox="0 0 400 420" aria-hidden="true"><path d="M8 420V226C8 112 118 76 200 6c82 70 192 106 192 220v194z" fill="#D4AF37"/><path d="M17 420V228C17 120 122 84 200 18c78 66 183 102 183 210v192z" fill="#fff"/><path d="M28 420V230C28 130 127 92 200 32c73 60 172 98 172 198v190" fill="none" stroke="#D4AF37" stroke-width="1.5"/></svg><img src="logo.webp" alt="${esc(t("full"))}" width="720" height="584"></div>`;
/* موقع المعهد على الخريطة */
const place=()=>{const u=safeUrl(S.settings.map);return u?`<section class="loc"><div class="wrap"><div class="lcard"><span class="badge">${ic("pin")}</span><div><h2>${esc(t("locT"))}</h2><p>${esc(t("locA"))}</p></div><a class="btn gold" href="${esc(u)}" target="_blank" rel="noopener">${ic("pin")} ${esc(t("locB"))}</a></div></div></section>`:""};
function vHome(){
 const fe=pubItems().filter(openable).sort((a,b)=>(pct(b)%100>0)-(pct(a)%100>0)||(a.order||0)-(b.order||0)).slice(0,12);
 const first=pubItems().find(i=>i.type==="interactive"),c=S.settings,apps=[["Android",safeUrl(c.apk)],["iPhone",safeUrl(c.ios)]].filter(x=>x[1]);
 return `${HM.top()}
 <section class="band alt"><div class="wrap"><div class="sh"><div><h2>${esc(t("libT"))}</h2><p>${esc(t("libS"))}</p></div><a class="more" href="#library">${esc(t("explore"))}</a></div>${secGrid()}</div></section>
 ${fe.length?`<section class="band"><div class="wrap"><div class="sh"><div><h2>${esc(t("avail"))}</h2><p>${esc(t("availS"))}</p></div></div><div class="feats" tabindex="0" aria-roledescription="carousel" aria-label="${esc(t("avail"))}">${fe.map(featCard).join("")}</div>${fe.length>1?`<div class="fdots">${fe.map((x,n)=>`<button type="button" data-fd="${n}" aria-label="${n+1} / ${fe.length}"${n?"":` aria-current="true"`}></button>`).join("")}</div>`:""}</div></section>`:""}
 ${V.list&&V.list.length?`<section class="band" style="padding-top:0"><div class="wrap"><div class="sh"><div><h2>${esc(t("vids"))}</h2><p>${esc(t("vidsS"))}</p></div><a class="more" href="#videos">${esc(t("vidAll"))}</a></div><div class="vts">${V.list.slice(0,4).map(vidTile).join("")}</div></div></section>`:""}
 ${ftBand()}
 ${zmBand()}
 ${J.band()}
 <section class="band radio"><div class="wrap rw"><div><h2>${esc(t("radioT"))}</h2><p>${esc(t("radioD"))}</p><div class="acts"><a class="btn gold" href="${esc(safeUrl(c.radio)||RADIO)}" target="_blank" rel="noopener">${ic("play")} ${esc(t("listenNow"))}</a>${apps.map(([n,u])=>`<a class="btn ghost" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("")}${shBtn("radio",t("radioT"),"btn ghost")}</div></div>${radioSvg()}</div></section>`}
const FT_URL="https://fushatube.pages.dev/";
/* the owner opens FushaTube and Zoom Al-Fusha already signed in as their owner */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(`a[href^="${FT_URL}"],a[href^="https://zoom-alfusha.onrender.com/"]`);if(a&&MEM.openTube&&MEM.openTube(a.href))e.preventDefault()});
/* زوم الفصحى: الاسم والوصف والرابط من مادة zoom1 في content.js */
const ZM_T={"ar": "افتح زوم الفصحى", "en": "Open Zoom Al-Fusha", "ru": "Открыть Zoom Аль-Фусха", "fr": "Ouvrir Zoom Al-Fusha", "uz": "Zoom Al-Fusha’ni ochish", "tr": "Zoom El-Fusha’yı aç"};
const zmBand=()=>{const i=S.items.find(x=>x.id==="zoom1"),u=i&&i.published!==false&&safeUrl(i.url);return u?`<section class="band zmb"><div class="wrap"><div class="sh"><div><h2><span class="ftlogo">${ic("video")}</span> ${esc(S.lang==="ar"?i.title:L(i.altL)||i.alt)}</h2><p>${esc(L(i.desc))}</p></div><div class="fac"><a class="btn gold" href="${esc(u)}" target="_blank" rel="noopener">${esc(ZM_T[S.lang]||ZM_T.en)}</a>${shBtn("i-"+i.id,nameOf(i),"btn ghost")}</div></div></div></section>`:""};
const FT_OLD=[["j-sara","sara","حلم سارة: رحلة مع اللغة العربية","3:01"],["j-munazara","munazara","مناظرة: التعليم طريق النجاح","2:27"],["j-abed","abed","حوار الدكتور عابد والطالب عبد الرشيد","1:51"],["j-salman","salman","حوار سلمان: أدعية بالإنجليزية والعربية","1:30"],["j-zelim","zelim","حوار زليمخان: أدعية بالروسية والعربية","1:40"],["j-suhail","suhail","حوار سهيل: أدعية بالفرنسية والعربية","1:48"],["j-afaf","afaf","حوار مع الأستاذة عفاف والطالبة خديجة","0:57"]];
const ftVids=()=>HOT.feed.length?HOT.feed.filter(myLang).slice(0,10).map(v=>[v.id,v.src,v.t,v.dur]):FT_OLD; // الأحدث أولاً
const FT_T={ar:["فصحى تيوب","فيديوهات معهد جسر الفصحى: حوارات ومناظرات بالعربية المشكولة مع الترجمة","افتح فصحى تيوب"],en:["FushaTube","Jisr Al-Fusha videos: dialogues and debates in voweled Arabic with translation","Open FushaTube"],ru:["ФусхаТьюб","Видео института «Джиср аль-Фусха»: диалоги и дебаты на арабском с огласовками и переводом","Открыть ФусхаТьюб"],fr:["FushaTube","Vidéos de l'institut Jisr Al-Fusha : dialogues et débats en arabe vocalisé avec traduction","Ouvrir FushaTube"],uz:["FushaTube","Jisr al-Fusha videolari: harakatli arab tilida suhbat va munozaralar, tarjima bilan","FushaTube'ni ochish"],tr:["FushaTube","Cisr el-Fusha videoları: harekeli Arapça diyalog ve münazaralar, çevirili","FushaTube'u aç"]};
const ftBand=()=>{const x=FT_T[S.lang]||FT_T.en;return `<section class="band ftb"><div class="wrap"><div class="sh"><div><h2><span class="ftlogo">${ic("play")}</span> ${esc(x[0])} <span class="ftprem">Premium</span></h2><p>${esc(x[1])}</p></div><div class="fac"><a class="btn gold" href="${FT_URL}" target="_blank" rel="noopener">${esc(x[2])}</a>${shBtn("tube",x[0],"btn ghost")}</div></div><div class="ftrow">${ftVids().map(([id,src,tt,du])=>`<div class="ftw"><a class="ftv" href="${FT_URL}#watch-${id}" target="_blank" rel="noopener"><span class="ftth"><img src="${FT_URL}media/${src}.jpg" alt="" loading="lazy"><em>${du}</em><i>${ic("play")}</i></span><b class="ar" dir="${dirOf(tt)}">${esc(tt)}</b></a>${shBtn("ft-"+id,tt,"btn ghost sm shb")}</div>`).join("")}</div></div></section>`};
const ONAIR={ar:"على الهواء",en:"ON AIR",ru:"В ЭФИРЕ",fr:"EN DIRECT",uz:"EFIRDA",tr:"CANLI"};
const radioSvg=()=>`<svg class="rad" viewBox="-6 -4 212 138" aria-hidden="true"><defs><clipPath id="rdc"><rect x="30" y="42" width="140" height="22" rx="5"/></clipPath></defs><path d="M60 30L150 6" stroke="#D4AF37" stroke-width="4" stroke-linecap="round"/><circle class="rtip" cx="150" cy="6" r="5" fill="#D4AF37"/><g class="onair"><rect x="-4" y="0" width="${S.lang==="ar"?62:54}" height="19" rx="9.5" fill="#990000" stroke="#D4AF37" stroke-width="1.5"/><circle class="rled" cx="${S.lang==="ar"?47:7}" cy="9.5" r="3.5" fill="#fff"/><text x="${S.lang==="ar"?20:31}" y="13.6" text-anchor="middle" fill="#fff" font-size="${S.lang==="ar"?10.5:8.5}" font-weight="700" font-family="Tajawal,Arial,sans-serif" letter-spacing="${S.lang==="ar"?0:.6}">${esc(ONAIR[S.lang]||ONAIR.en)}</text></g><rect x="18" y="30" width="164" height="100" rx="16" fill="#2f231c" stroke="#D4AF37" stroke-width="4"/><rect x="30" y="42" width="140" height="22" rx="5" fill="#fbf5e8"/><g clip-path="url(#rdc)"><g class="rscale"><path d="M30 53h188" stroke="#A4876B" stroke-width="1.5" stroke-dasharray="2 6"/><path d="M34 47v12M58 47v12M82 47v12M106 47v12M130 47v12M154 47v12M178 47v12M202 47v12" stroke="#A4876B" stroke-width="1.5"/></g></g><rect class="rneedle" x="104" y="44" width="3" height="18" fill="#990000"/><circle class="rl rl1" cx="148" cy="69.5" r="2.6" fill="#3ddc84"/><circle class="rl rl2" cx="157" cy="69.5" r="2.6" fill="#f2c14e"/><circle class="rl rl3" cx="166" cy="69.5" r="2.6" fill="#ff4d4d"/><circle cx="68" cy="98" r="24" fill="#1d1510" stroke="#D4AF37" stroke-width="3"/><g class="rspk"><path d="M52 90h32M49 98h38M52 106h32" stroke="#D4AF37" stroke-opacity=".55" stroke-width="2"/></g><circle cx="128" cy="92" r="11" fill="#D4AF37"/><circle cx="160" cy="92" r="11" fill="#D4AF37"/><path class="rknob" d="M128 84v6" stroke="#2f231c" stroke-width="2.5" stroke-linecap="round"/><path d="M160 84v6" stroke="#2f231c" stroke-width="2.5" stroke-linecap="round"/><rect x="116" y="108" width="56" height="14" rx="4" fill="#1d1510"/><g class="req" fill="#D4AF37">${[0,1,2,3,4,5,6].map(n=>`<rect x="${120+n*7.4}" y="110" width="4.6" height="10" rx="1.2" style="animation-delay:-${(n*0.17).toFixed(2)}s"/>`).join("")}</g><g class="waves" fill="none" stroke="#D4AF37" stroke-width="3" stroke-linecap="round"><path d="M189 68q7 12 0 24M196 60q12 20 0 40M11 68q-7 12 0 24M4 60q-12 20 0 40"/></g></svg>`;
const vLibrary=()=>pageHead(t("libT"),t("libS"),[["",t("lib")]])+`<section class="pgb"><div class="wrap">${secGrid()}</div></section>`;
function vSection(id){
 const s=S.sections.find(x=>x.id===id);if(!s||(!S.admin&&s.visible===false))return vNotFound();
 const all=itemsOf(id),f=S.secF[id]||{},lv=[...new Set(all.map(i=>i.level).filter(Boolean))],ty=[...new Set(all.map(i=>i.type))];
 const list=all.filter(i=>(!f.level||i.level===f.level)&&(!f.type||i.type===f.type));
 const chip=(k,v,l)=>`<button class="chip" data-a="filter" data-k="${k}" data-s="${esc(id)}" data-v="${esc(v)}" aria-pressed="${(f[k]||"")===v}">${esc(l)}</button>`;
 return pageHead(L(s.name),L(s.desc),[["#library",t("lib")],["",L(s.name)]])+`<section class="pgb"><div class="wrap">${S.admin?`<div style="margin-bottom:18px"><button class="btn sm" data-a="newItem" data-s="${esc(id)}">${ic("plus")} ${esc(t("newItem"))}</button></div>`:""}
 ${all.length?`${lv.length>1?`<div class="filters" role="group" aria-label="${esc(t("level"))}">${chip("level","",t("all"))}${lv.map(l=>chip("level",l,l)).join("")}</div>`:""}${ty.length>1?`<div class="filters" role="group" aria-label="${esc(t("type"))}">${chip("type","",t("all"))}${ty.map(x=>chip("type",x,t("t_"+x))).join("")}</div>`:""}<div class="books">${list.map(bookCard).join("")}</div>${list.length?"":`<p class="muted">${esc(t("noRes"))}</p>`}`
 :`<div class="panel empty"><span class="badge">${ic(s.icon)}</span><p>${esc(t("emptySec"))}</p><a class="btn line" href="#library">${esc(t("explore"))}</a></div>`}</div></section>`}
const vNotFound=()=>pageHead(t("notFound"),"",[["","404"]])+`<section class="pgb"><div class="wrap"><a class="btn" href="#library">${esc(t("explore"))}</a></div></section>`;
function vItem(id){
 const i=S.items.find(x=>x.id===id);if(!i||(!S.admin&&i.published===false))return vNotFound();
 const s=S.sections.find(x=>x.id===i.sectionId)||{id:"",name:"—"},fav=S.prefs.favs.includes(i.id),k=kindOf(i);
 const meta=[["level",i.level],["part",i.part],["unit",i.unit],["lesson",i.lesson],["author",i.author]].filter(x=>x[1]);
 const head=pageHead(i.title,L(i.desc),[["#library",t("lib")],["#s-"+s.id,L(s.name)],["",i.title]],`<div class="tags">${i.sample?`<span class="tag gold">${esc(t("sample"))}</span>`:""}${meta.map(([a,b])=>`<span class="tag">${esc(t(a))}: <span class="ar">${esc(b)}</span></span>`).join("")}</div><div class="acts"><button class="btn ghost sm" data-a="fav" data-i="${esc(i.id)}" aria-pressed="${fav}">${ic("star")} <span>${esc(fav?t("favR"):t("favA"))}</span></button>${openable(i)?shBtn("i-"+i.id,nameOf(i),"btn ghost sm"):""}${S.admin?`<button class="btn ghost sm" data-a="editItem" data-i="${esc(i.id)}">${esc(t("edit"))}</button>`:""}</div>`,"ar");
 if(k==="native")return head+`<section class="pgb"><div class="wrap reader" id="rd"></div></section>`;
 const u=bkU(i,safeUrl(i.url)),au=safeUrl(i.audio);let body;
 if(i.vids&&typeof i.vids==="object"&&u){const vv=safeUrl(i.vids[S.lang]||i.vids.en||i.vids.ar);body=`<div style="max-width:900px;margin:0 auto">${vv?`<video class="media" src="${esc(vv)}" poster="${esc(vv.replace(/\.mp4$/,".jpg"))}" controls autoplay muted playsinline preload="metadata"></video>`:""}<div class="fac vac"><a class="btn gold" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ic("ext")} ${esc(t("open"))}</a>${vv?vidSh(i):""}</div></div>`}
 else if(k==="internal"){
  if(i.type==="pdf"||i.type==="book")body=`<div class="reader"><div><div class="rtool" id="pt"></div><div id="pv"><p class="muted">${esc(t("pdfLoad"))}</p></div></div><aside class="side"><div class="panel"><h3>${esc(t("find"))}</h3><form id="pf" style="display:flex;gap:6px"><input class="sel" style="flex:1" id="pq" aria-label="${esc(t("find"))}"><button class="btn sm" aria-label="${esc(t("search"))}">${ic("search")}</button></form><div id="pr" class="res" style="margin-top:10px"></div></div></aside></div>`;
  else if(i.type==="video")body=`<video class="media" src="${esc(u)}" controls preload="metadata" playsinline></video><div class="fac vac">${vidSh(i)}</div>`;
  else if(i.type==="audio")body=`<div class="panel"><audio src="${esc(u)}" controls preload="metadata" style="width:100%"></audio></div>`;
  else if(i.type==="image")body=`<img src="${esc(u)}" alt="${esc(i.title)}" style="border-radius:12px">`;
  else body=`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${ic("ext")} ${esc(t("open"))}</a>`;
 }else if(k==="external")body=`<div class="feats">${featCard(i)}</div>`;
 else body=`<div class="panel empty"><p>${esc(t("bookSoon"))}</p></div>`;
 if(au&&i.type!=="audio")body+=`<div class="panel" style="margin-top:16px"><h3>${esc(t("listen"))}</h3><audio src="${esc(au)}" controls preload="metadata" style="width:100%"></audio></div>`;
 return head+`<section class="pgb"><div class="wrap">${body}</div></section>`}

/* ---------- interactive reader ---------- */
function startReader(i){
 const saved=S.prog[i.id]||store.get("p_"+i.id)||{};
 R={i,page:Math.min(saved.page||0,i.pages.length),z:store.get("zoom")||1,found:[],speaking:false};
 drawReader();
}
function drawReader(){
 const el=$("#rd");if(!el||!R)return;const i=R.i,N=i.pages.length,qz=(i.quiz||[]).length,onQuiz=R.page>=N,p=i.pages[R.page]||{};
 const prevA=S.lang==="ar"?"→":"←",nextA=S.lang==="ar"?"←":"→";
 const total=N+(qz?1:0);
 el.innerHTML=`<div><div class="rtool" role="toolbar">
 <button class="btn sm" data-a="rp" ${R.page<=0?"disabled":""} aria-label="${esc(t("prev"))}">${prevA}<span class="hide-m">${esc(t("prev"))}</span></button>
 <span style="display:flex;align-items:center;gap:4px"><input id="rgo" inputmode="numeric" value="${R.page+1}" aria-label="${esc(t("page"))}"> <span>${esc(t("of"))} ${total}</span></span>
 <button class="btn sm" data-a="rn" ${R.page>=total-1?"disabled":""} aria-label="${esc(t("next"))}"><span class="hide-m">${esc(t("next"))}</span>${nextA}</button>
 ${onQuiz?"":`<button class="btn gold sm" data-a="speak">${ic(R.speaking?"stop":"play")} ${esc(R.speaking?t("stop"):t("listen"))}</button>`}
 <button class="btn line sm" data-a="zo" aria-label="${esc(t("zout"))}">${ic("minus")}</button><button class="btn line sm" data-a="zi" aria-label="${esc(t("zin"))}">${ic("plus")}</button>
 </div>
 ${onQuiz?quizHtml(i):`<article class="pg" style="--z:${R.z}"><h2>${esc(p.h||"")}</h2><div class="txt ar" id="rtxt">${wordsHtml(p.t||"")}</div><div class="pn">${esc(t("page"))} ${R.page+1} ${esc(t("of"))} ${total}</div></article>`}
 <div class="pbar" style="margin-top:12px"><i style="width:${Math.round((R.page+1)/total*100)}%"></i></div></div>
 <aside class="side"><div class="panel"><h3>${ic("list")} ${esc(t("toc"))}</h3><ul class="toc">${i.pages.map((x,n)=>`<li><button class="ar" data-a="rg" data-p="${n}" ${n===R.page?'aria-current="page"':""}>${n+1}. ${esc(x.h||t("page")+" "+(n+1))}</button></li>`).join("")}${qz?`<li><button data-a="rg" data-p="${N}" ${onQuiz?'aria-current="page"':""}>${N+1}. ${esc(t("ex"))}</button></li>`:""}</ul></div>
 <div class="panel"><h3>${esc(t("find"))}</h3><form id="rf" style="display:flex;gap:6px"><input class="sel" style="flex:1" id="rq" value="${esc(R.q||"")}" aria-label="${esc(t("find"))}"><button class="btn sm" aria-label="${esc(t("search"))}">${ic("search")}</button></form><div class="res" style="margin-top:10px">${R.found.map(n=>`<button class="ri ar" data-a="rg" data-p="${n}" style="cursor:pointer;text-align:start">${esc(t("page"))} ${n+1}: ${esc(i.pages[n].h||"")}</button>`).join("")}${R.q&&!R.found.length?`<p class="muted">${esc(t("noRes"))}</p>`:""}</div></div>
 <p class="notice">${esc(t("acGuest"))}</p></aside>`;
 saveProg();
}
function wordsHtml(s){let n=0;return s.split("\n").map(line=>line.split(/(\s+)/).map(w=>/^\s+$/.test(w)||!w?esc(w):`<span class="w" data-n="${n++}">${R.q&&norm(w).includes(norm(R.q))?`<mark>${esc(w)}</mark>`:esc(w)}</span>`).join("")).join("\n")}
function quizHtml(i){const a=R.ans||{};return `<article class="pg" style="text-align:start"><h2>${esc(t("ex"))}</h2><form id="qz">${i.quiz.map((q,n)=>`<div class="q"><p class="ar" style="text-align:start">${n+1}. ${esc(q.q)}</p>${q.o.map((o,m)=>`<label class="ar ${R.checked?(m===q.a?"ok":(a[n]===m?"no":"")):""}"><input type="radio" name="q${n}" value="${m}" ${a[n]===m?"checked":""}> ${esc(o)}</label>`).join("")}</div>`).join("")}
 <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:12px"><button class="btn">${esc(t("check"))}</button>${R.checked?`<b style="font-size:20px">${esc(t("score"))}: ${R.score} / ${i.quiz.length}</b>`:""}</div></form></article>`}
function saveProg(){if(!R)return;const i=R.i,total=i.pages.length+((i.quiz||[]).length?1:0);
 const prev=S.prog[i.id]||{};const rec={page:R.page,total,done:!!(prev.done||R.page>=total-1&&(!i.quiz||!i.quiz.length||R.checked)),score:R.checked?R.score:(prev.score??null),qn:(i.quiz||[]).length,ts:Date.now()};
 S.prog[i.id]=rec;store.set("p_"+i.id,rec);}
function speak(){
 if(R.speaking){speechSynthesis.cancel();R.speaking=false;drawReader();return}
 if(!("speechSynthesis" in window)){toast(t("listenNo"));return}
 const p=R.i.pages[R.page];const u=new SpeechSynthesisUtterance(p.t.replace(/\n/g," "));u.lang="ar-SA";u.rate=.8;
 const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));if(v)u.voice=v;else if(speechSynthesis.getVoices().length){toast(t("listenNo"));return}
 const words=[];let pos=0;p.t.replace(/\n/g," ").split(/(\s+)/).forEach(w=>{if(w&&!/^\s+$/.test(w))words.push(pos);pos+=w.length});
 u.onboundary=e=>{let n=0;while(n+1<words.length&&words[n+1]<=e.charIndex)n++;document.querySelectorAll("#rtxt .w.on").forEach(x=>x.classList.remove("on"));const w=document.querySelector(`#rtxt .w[data-n="${n}"]`);if(w)w.classList.add("on")};
 u.onend=u.onerror=()=>{R.speaking=false;drawReader()};
 R.speaking=true;speechSynthesis.cancel();speechSynthesis.speak(u);drawReader();
}

/* ---------- PDF reader (uploaded files) ---------- */
let pdfLib=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function startPdf(i){
 const P={doc:null,n:1,z:1,i};R={pdf:P,i};
 try{if(!pdfLib){const b="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";await loadScript(b+"pdf.worker.min.js");await loadScript(b+"pdf.min.js");pdfLib=window.pdfjsLib;pdfLib.GlobalWorkerOptions.workerSrc=b+"pdf.worker.min.js"}
  P.doc=await pdfLib.getDocument({url:safeUrl(i.url),isEvalSupported:false}).promise;const sv=S.prog[i.id]||store.get("p_"+i.id);P.n=Math.min(Math.max(1,(sv&&sv.page||0)+1),P.doc.numPages);drawPdf()}
 catch(e){const v=$("#pv");if(v)v.innerHTML=`<p class="notice">${esc(t("pdfErr"))}</p><a class="btn gold" href="${esc(safeUrl(i.url))}" target="_blank" rel="noopener">${ic("ext")} ${esc(t("openNew"))}</a>`}
}
async function drawPdf(){const P=R&&R.pdf;if(!P||!$("#pv"))return;const N=P.doc.numPages,prevA=S.lang==="ar"?"→":"←",nextA=S.lang==="ar"?"←":"→";
 $("#pt").innerHTML=`<button class="btn sm" data-a="pp" ${P.n<=1?"disabled":""} aria-label="${esc(t("prev"))}">${prevA}</button><span style="display:flex;align-items:center;gap:4px"><input id="pgo" inputmode="numeric" value="${P.n}" aria-label="${esc(t("page"))}"> ${esc(t("of"))} ${N}</span><button class="btn sm" data-a="pn" ${P.n>=N?"disabled":""} aria-label="${esc(t("next"))}">${nextA}</button><button class="btn line sm" data-a="pzo" aria-label="${esc(t("zout"))}">${ic("minus")}</button><button class="btn line sm" data-a="pzi" aria-label="${esc(t("zin"))}">${ic("plus")}</button>`;
 const page=await P.doc.getPage(P.n),w=$("#pv").clientWidth||700,vp0=page.getViewport({scale:1}),sc=w/vp0.width*P.z*(window.devicePixelRatio||1),vp=page.getViewport({scale:sc});
 const c=document.createElement("canvas");c.className="pdf";c.width=vp.width;c.height=vp.height;c.style.width=(100*P.z)+"%";
 await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const v=$("#pv");if(!v)return;v.innerHTML="";v.style.overflowX="auto";v.appendChild(c);
 const rec={page:P.n-1,total:N,done:P.n>=N,ts:Date.now()};S.prog[P.i.id]=rec;store.set("p_"+P.i.id,rec);}
async function searchPdf(q){const P=R&&R.pdf;if(!P||!q)return;const out=[];for(let n=1;n<=P.doc.numPages&&out.length<30;n++){const tc=await(await P.doc.getPage(n)).getTextContent();if(norm(tc.items.map(x=>x.str).join(" ")).includes(norm(q)))out.push(n)}
 $("#pr").innerHTML=out.map(n=>`<button class="ri" data-a="pg" data-p="${n}" style="cursor:pointer">${esc(t("page"))} ${n}</button>`).join("")||`<p class="muted">${esc(t("noRes"))}</p>`}

/* ---------- search ---------- */
function vSearch(q){
 const nq=norm(q.trim());let res=[];
 if(nq){secs().forEach(s=>{const h=[...Object.values(s.name||{}),...Object.values(s.desc||{})].join(" ");if(norm(h).includes(nq))res.push({h:"#s-"+s.id,icon:s.icon,b:L(s.name),sm:t("section")})});
  pubItems().filter(openable).forEach(i=>{const s=S.sections.find(x=>x.id===i.sectionId)||{};const h=[i.title,i.alt,i.author,i.level,i.part,i.unit,i.lesson,...Object.values(i.desc||{}),...(i.pages||[]).map(p=>p.h+" "+p.t)].join(" ");if(norm(h).includes(nq))res.push({h:itemHref(i).h,x:itemHref(i).x,icon:s.icon,b:i.title,ar:1,sm:[L(s.name),i.level,i.unit,i.lesson,t("t_"+i.type)].filter(Boolean).join(" › ")})});
  (V.list||[]).forEach(v=>{if(norm([v.title,v.desc,v.level,v.teacher].join(" ")).includes(nq))res.push({h:"#v-"+v.id,icon:"video",b:v.title,ar:1,sm:[t("vids"),v.level,v.teacher].filter(Boolean).join(" › ")})})}
 return pageHead(t("search"),"",[["",t("search")]])+`<section class="pgb"><div class="wrap"><form class="hsearch" id="ss" role="search"><input id="sq" type="search" value="${esc(q)}" placeholder="${esc(t("sph"))}" aria-label="${esc(t("search"))}"><button class="btn sm">${ic("search")}</button></form>
 ${nq?`<h2 style="margin-bottom:14px">${esc(t("results"))} (${res.length})</h2>`:""}<div class="res">${res.map(r=>`<a class="ri" href="${esc(r.h)}"${r.x||""}><span class="badge">${ic(r.icon)}</span><div><b class="${r.ar?"ar":""}" style="text-align:start">${esc(r.b)}</b><small>${esc(r.sm)}</small></div></a>`).join("")}${nq&&!res.length?`<p class="muted">${esc(t("noRes"))}</p>`:""}</div></div></section>`}

/* ---------- صفحة الطالب ---------- */
function vAccount(){
 const favs=S.items.filter(i=>S.prefs.favs.includes(i.id)),started=S.items.filter(i=>S.prog[i.id]);
 return pageHead(t("acT"),MEM.active()?MEM.text("actP"):t("acGuest"),[["",t("account")]])+`<section class="pgb"><div class="wrap acc">${MEM.strip()}
 <section><h2>${esc(t("myProg"))}</h2>${started.length?`<div class="res">${started.map(i=>{const p=pct(i),r=S.prog[i.id];return `<a class="ri" href="#i-${esc(i.id)}"><span class="badge">${ic(r.done?"star":"book")}</span><div><b class="ar">${esc(i.title)}</b><small>${esc(r.done?t("done"):t("cont"))} · ${p}%${r.score!=null&&r.qn?` · ${esc(t("score"))}: ${r.score}/${r.qn}`:""}</small><div class="pbar" style="margin-top:6px"><i style="width:${p}%"></i></div></div></a>`}).join("")}</div>`:`<p class="muted">${esc(t("noProg"))}</p>`}</section>
 <section><h2>${esc(t("favs"))}</h2>${favs.length?`<div class="books">${favs.map(bookCard).join("")}</div>`:`<p class="muted">${esc(t("noFav"))}</p>`}</section>
 <section><h2>${esc(t("prefLang"))}</h2><div class="filters" style="margin:0">${LANGS.map(l=>`<button class="chip" lang="${l}" data-a="lang" data-v="${l}" aria-pressed="${l===S.lang}">${LN[l]}</button>`).join("")}</div></section>
 <section><h2>${esc(t("themeT"))}</h2><div class="sws" id="sws" style="padding:0">${swatches()}</div></section>
 </div></section>`}

const TEXT={
privacy:{
ar:["نحترم خصوصية طلابنا. يمكنكم تصفّح المنصة زائرين دون حساب، ولا نجمع أسماءكم ولا أرقامكم إلا إذا أرسلتم طلب عضوية أو التحاق أو انضمام.","يحفظ المعهد ما ترسلونه في طلب الالتحاق أو الانضمام، ومنه الوثائق المرفقة كجواز السفر والتأشيرة، في خدمة Firebase التابعة لـ Google. لا يطّلع عليه إلا المشرف العام، ويُستعمل لدراسة الطلب والتواصل معكم فقط. ويمكنكم طلب حذفه في أي وقت من خلال «تواصل معنا».","إن كنتم زائرين، فتُحفظ لغتكم ولون المنصة وكتبكم المفضلة وتقدّمكم ونتائج تمارينكم في متصفحكم على جهازكم فقط، ولا تُرسل إلينا. ويمكنكم حذفها في أي وقت بمسح بيانات الموقع من إعدادات المتصفح.","إن طلبتم عضوية، فيُحفظ الاسم والجنسية والبريد وكلمة المرور في خدمة Firebase التابعة لـ Google، ويرى المشرف العام بياناتكم عدا كلمة المرور. وبعد القبول تُحفظ مفضلتكم وتقدّمكم ونتائجكم في حسابكم لتجدوها على أجهزتكم. ويمكنكم طلب حذف العضوية في أي وقت من خلال «تواصل معنا».","تُحمَّل خطوط المنصة من خدمة Google Fonts، وقد تُحمَّل أداة عرض ملفات PDF من خدمة cdnjs، فيصل إلى الخدمتين عنوان الإنترنت الخاص بجهازكم كما في أي موقع.","تُعرض الفيديوهات من يوتيوب أو Google Drive وتُقرأ قائمتها من خدمة Firebase التابعة لـ Google، فيصل إلى هذه الخدمات عنوان الإنترنت الخاص بجهازكم. أما حسابات المعلمين، وهي الاسم والبريد وكلمة المرور، فتُحفظ لدى Firebase لتسجيل الدخول فقط.","روابط الكتب الخارجية والراديو وواتساب تفتح مواقع أخرى لها سياساتها الخاصة."],
en:["We respect our students' privacy. You can browse the platform as a visitor without an account. We collect your name or number only if you send a membership request or an application.","What you send in a student or teacher application, including attached documents such as a passport or visa, is kept in Google's Firebase. Only the general supervisor can see it, and it is used only to consider your application and contact you. You can ask us to delete it at any time through “Contact us”.","If you are a visitor, your language, platform colour, favourite books, progress and exercise results are saved only in your browser on your device and are not sent to us. You can delete them at any time by clearing this site's data in your browser settings.","If you request membership, your name, nationality, email and password are kept in Google's Firebase. The general supervisor can see your details, but not your password. Once you are approved, your favourites, progress and results are saved in your account so you find them on all your devices. You can ask us to delete your membership at any time through “Contact us”.","Fonts are loaded from Google Fonts, and the PDF viewer may be loaded from cdnjs. As on any website, these services receive your device's IP address.","Videos are shown from YouTube or Google Drive and their list is read from Google's Firebase, so these services receive your device's IP address. Teacher accounts (name, email and password) are kept in Firebase for signing in only.","Links to external books, the radio and WhatsApp open other sites with their own policies."],
ru:["Мы уважаем конфиденциальность наших студентов. Платформой можно пользоваться как гость, без аккаунта. Имя или номер мы получаем, только если вы отправляете запрос на членство или заявку.","Данные из заявки студента или преподавателя, включая приложенные документы (паспорт, виза), хранятся в службе Firebase компании Google. Их видит только главный куратор, и используются они только для рассмотрения заявки и связи с вами. Вы можете в любой момент попросить удалить их через раздел контактов.","Если вы гость, язык, цвет платформы, избранные книги, прогресс и результаты упражнений хранятся только в браузере на вашем устройстве и не отправляются нам. Вы можете удалить их в любой момент, очистив данные сайта в настройках браузера.","Если вы запрашиваете членство, имя, гражданство, почта и пароль хранятся в службе Firebase компании Google. Главный куратор видит ваши данные, кроме пароля. После одобрения избранное, прогресс и результаты сохраняются в вашем аккаунте. Вы можете в любой момент попросить удалить членство через раздел контактов.","Шрифты загружаются из Google Fonts, а средство просмотра PDF может загружаться из cdnjs. Как и на любом сайте, эти службы получают IP-адрес вашего устройства.","Видео показываются с YouTube или Google Drive, а их список загружается из службы Firebase компании Google, поэтому эти службы получают IP-адрес вашего устройства. Учётные записи преподавателей (имя, почта и пароль) хранятся в Firebase только для входа.","Ссылки на внешние книги, радио и WhatsApp открывают другие сайты со своими правилами."],
fr:["Nous respectons la vie privée de nos étudiants. Vous pouvez parcourir la plateforme comme visiteur, sans compte. Nous ne recueillons votre nom ou votre numéro que si vous envoyez une demande d'adhésion ou une candidature.","Les données de votre candidature, y compris les documents joints comme le passeport ou le visa, sont conservées dans Firebase, un service de Google. Seul le superviseur général peut les voir ; elles servent uniquement à étudier la candidature et à vous contacter. Vous pouvez demander leur suppression à tout moment via nos contacts.","Si vous êtes visiteur, votre langue, la couleur de la plateforme, vos livres favoris, votre progression et vos résultats sont enregistrés uniquement dans votre navigateur et ne nous sont pas envoyés. Vous pouvez les supprimer à tout moment en effaçant les données du site dans les réglages du navigateur.","Si vous demandez une adhésion, votre nom, votre nationalité, votre e-mail et votre mot de passe sont conservés dans Firebase, un service de Google. Le superviseur général voit vos informations, mais pas votre mot de passe. Après l'accord, vos favoris, votre progression et vos résultats sont enregistrés dans votre compte. Vous pouvez demander la suppression de votre adhésion à tout moment via nos contacts.","Les polices sont chargées depuis Google Fonts et le lecteur PDF peut être chargé depuis cdnjs. Comme sur tout site, ces services reçoivent l'adresse IP de votre appareil.","Les vidéos proviennent de YouTube ou de Google Drive et leur liste est lue depuis Firebase, un service de Google ; ces services reçoivent l'adresse IP de votre appareil. Les comptes des enseignants (nom, e-mail et mot de passe) sont conservés dans Firebase uniquement pour la connexion.","Les liens vers les livres externes, la radio et WhatsApp ouvrent d'autres sites qui ont leurs propres politiques."],
uz:["Biz talabalarimizning maxfiyligini hurmat qilamiz. Platformadan hisobsiz, mehmon sifatida foydalanishingiz mumkin. Ismingiz yoki raqamingizni faqat aʼzolik soʻrovi yoki ariza yuborsangiz olamiz.","Arizada yuborgan maʼlumotlaringiz, jumladan pasport va viza kabi hujjatlar, Google’ning Firebase xizmatida saqlanadi. Ularni faqat bosh nazoratchi koʻradi; ular faqat arizani koʻrib chiqish va siz bilan bogʻlanish uchun ishlatiladi. Istalgan vaqtda aloqa boʻlimi orqali ularni oʻchirishni soʻrashingiz mumkin.","Mehmon boʻlsangiz, til, platforma rangi, sevimli kitoblar, natijalar va mashq ballari faqat qurilmangizdagi brauzerda saqlanadi va bizga yuborilmaydi. Ularni istalgan vaqtda brauzer sozlamalarida sayt maʼlumotlarini tozalab oʻchirishingiz mumkin.","Aʼzolik soʻrasangiz, ism, fuqarolik, pochta va parol Google’ning Firebase xizmatida saqlanadi. Bosh nazoratchi paroldan tashqari maʼlumotlaringizni koʻradi. Tasdiqlangach, sevimlilar, natijalar va ballar hisobingizda saqlanadi. Istalgan vaqtda aloqa boʻlimi orqali aʼzolikni oʻchirishni soʻrashingiz mumkin.","Shriftlar Google Fonts xizmatidan, PDF koʻrsatuvchi vosita esa cdnjs xizmatidan yuklanishi mumkin. Har qanday saytdagi kabi, bu xizmatlar qurilmangizning IP manzilini oladi.","Videolar YouTube yoki Google Drive’dan koʻrsatiladi, ularning roʻyxati esa Google’ning Firebase xizmatidan oʻqiladi, shuning uchun bu xizmatlar qurilmangizning IP manzilini oladi. Oʻqituvchilar hisoblari (ism, pochta va parol) Firebase’da faqat kirish uchun saqlanadi.","Tashqi kitoblar, radio va WhatsApp havolalari oʻz siyosatiga ega boshqa saytlarni ochadi."],
tr:["Öğrencilerimizin gizliliğine saygı duyuyoruz. Platformda hesap açmadan ziyaretçi olarak gezinebilirsiniz. Adınızı veya numaranızı yalnızca üyelik veya kayıt başvurusu gönderirseniz alırız.","Öğrenci veya öğretmen başvurusunda gönderdikleriniz, pasaport ve vize gibi ekli belgeler dâhil, Google'ın Firebase hizmetinde saklanır. Bunları yalnızca genel sorumlu görebilir; yalnızca başvurunuzu değerlendirmek ve sizinle iletişim kurmak için kullanılır. «Bize ulaşın» bölümünden istediğiniz zaman silinmesini isteyebilirsiniz.","Ziyaretçiyseniz diliniz, platform rengi, favori kitaplarınız, ilerlemeniz ve alıştırma sonuçlarınız yalnızca cihazınızdaki tarayıcıda saklanır ve bize gönderilmez. Tarayıcı ayarlarından site verilerini temizleyerek bunları istediğiniz zaman silebilirsiniz.","Üyelik başvurusu gönderirseniz adınız, uyruğunuz, e-postanız ve parolanız Google'ın Firebase hizmetinde saklanır. Genel sorumlu parolanız dışındaki bilgilerinizi görebilir. Onaydan sonra favorileriniz, ilerlemeniz ve sonuçlarınız hesabınızda saklanır. «Bize ulaşın» bölümünden istediğiniz zaman üyeliğinizin silinmesini isteyebilirsiniz.","Yazı tipleri Google Fonts'tan, PDF görüntüleyici ise cdnjs'ten yüklenebilir. Her sitede olduğu gibi bu hizmetler cihazınızın IP adresini alır.","Videolar YouTube veya Google Drive'dan gösterilir, listeleri ise Google'ın Firebase hizmetinden okunur; bu nedenle bu hizmetler cihazınızın IP adresini alır. Öğretmen hesapları (ad, e-posta ve parola) yalnızca giriş için Firebase'de saklanır.","Harici kitap, radyo ve WhatsApp bağlantıları, kendi politikaları olan başka siteleri açar."]},
terms:{
ar:["المحتوى التعليمي في المنصة مخصص للتعلّم الشخصي، ولا يجوز إعادة نشره دون إذن المعهد.","تبقى حقوق الكتب والمواد لأصحابها، وتُعرض الروابط الخارجية من مواقعها الأصلية.","رموز الدخول إلى الكتب المحمية شخصية، فلا تشاركوها مع غيركم."],
en:["Learning content on the platform is for personal study and may not be republished without the institute's permission.","Rights to books and materials remain with their owners. External links are served from their original sites.","Access codes for protected books are personal. Please do not share them."],
ru:["Учебные материалы платформы предназначены для личного изучения; их нельзя публиковать повторно без разрешения института.","Права на книги и материалы принадлежат их владельцам. Внешние ссылки ведут на исходные сайты.","Коды доступа к защищённым книгам являются личными. Пожалуйста, не передавайте их другим."],
fr:["Le contenu pédagogique est destiné à l'étude personnelle et ne peut être republié sans l'autorisation de l'institut.","Les droits sur les livres et les ressources restent à leurs propriétaires. Les liens externes mènent à leurs sites d'origine.","Les codes d'accès aux livres protégés sont personnels. Merci de ne pas les partager."],
uz:["Platformadagi taʼlim materiallari shaxsiy oʻrganish uchun moʻljallangan; institut ruxsatisiz qayta chop etish mumkin emas.","Kitob va materiallarga boʻlgan huquqlar egalarida qoladi. Tashqi havolalar asl saytlarga olib boradi.","Himoyalangan kitoblarning kirish kodlari shaxsiydir. Iltimos, ularni boshqalarga bermang."],
tr:["Platformdaki eğitim içeriği kişisel öğrenim içindir; enstitünün izni olmadan yeniden yayımlanamaz.","Kitap ve materyallerin hakları sahiplerine aittir. Harici bağlantılar asıl sitelerinden açılır.","Korumalı kitapların erişim kodları kişiseldir. Lütfen başkalarıyla paylaşmayın."]}};
const vText=k=>pageHead(t(k),"",[["",t(k)]])+`<section class="pgb"><div class="wrap"><div class="prose">${TEXT[k][S.lang].map(p=>`<p>${esc(p)}</p>`).join("")}</div></div></section>`;

/* ---------- admin ---------- */
function vAdmin(tab){
 if(!S.admin)return pageHead(t("admin"),"",[["",t("admin")]])+`<section class="pgb"><div class="wrap"><p class="notice">${esc(t("adminOnly"))}</p></div></section>`;
 tab=tab||"content";const tabs=["content","secs","newsT","settings","links","stats","backup"];
 return pageHead(t("admin"),"",[["",t("admin")]])+`<div class="wrap adm"><nav>${tabs.map(x=>`<button data-a="tab" data-v="${x}" ${x===tab?'aria-current="page"':""}>${esc(t(x))}</button>`).join("")}</nav><div id="admBody">${admTab(tab)}</div></div>`}
function admTab(tab){
 const secName=id=>L((S.sections.find(s=>s.id===id)||{}).name)||"—";
 if(tab==="content"){const f=S.admSec||"";const list=S.items.filter(i=>!f||i.sectionId===f).sort((a,b)=>secName(a.sectionId).localeCompare(secName(b.sectionId))||(a.order||0)-(b.order||0));
  return `<div class="sh"><h2>${esc(t("content"))}</h2><div style="display:flex;gap:8px;flex-wrap:wrap"><select class="sel" data-a="admSec"><option value="">${esc(t("all"))}</option>${S.sections.map(s=>`<option value="${esc(s.id)}" ${f===s.id?"selected":""}>${esc(L(s.name))}</option>`).join("")}</select><button class="btn" data-a="newItem" data-s="${esc(f)}">${ic("plus")} ${esc(t("newItem"))}</button></div></div>
  <div class="scroll"><table class="stack"><thead><tr><th>${esc(t("title"))}</th><th>${esc(t("section"))}</th><th>${esc(t("type"))}</th><th>${esc(t("visible"))}</th><th></th></tr></thead><tbody>${list.map(i=>`<tr><td class="ar" style="text-align:start"><a href="#i-${esc(i.id)}">${esc(i.title)}</a></td><td>${esc(secName(i.sectionId))}</td><td>${esc(t("t_"+i.type))}</td><td><button class="chip" data-a="togItem" data-i="${esc(i.id)}" aria-pressed="${i.published!==false}">${esc(i.published!==false?t("pub"):t("hidden"))}</button></td><td><div class="acts"><button class="btn line sm" data-a="editItem" data-i="${esc(i.id)}">${esc(t("edit"))}</button><button class="btn line sm" data-a="delItem" data-i="${esc(i.id)}">${esc(t("del"))}</button></div></td></tr>`).join("")}</tbody></table></div>${list.length?"":`<p class="muted">${esc(t("emptySec"))}</p>`}`}
 if(tab==="secs")return `<div class="sh"><h2>${esc(t("secs"))}</h2><button class="btn" data-a="newSec">${ic("plus")} ${esc(t("newSec"))}</button></div><div class="scroll"><table class="stack"><thead><tr><th>${esc(t("order"))}</th><th>${esc(t("section"))}</th><th>${esc(t("items"))}</th><th>${esc(t("visible"))}</th><th></th></tr></thead><tbody>${S.sections.slice().sort((a,b)=>(a.order||0)-(b.order||0)).map(s=>`<tr><td>${esc(s.order)}</td><td><span style="display:inline-flex;gap:8px;align-items:center">${ic(s.icon)} ${esc(L(s.name))}</span></td><td>${S.items.filter(i=>i.sectionId===s.id).length}</td><td><button class="chip" data-a="togSec" data-i="${esc(s.id)}" aria-pressed="${s.visible!==false}">${esc(s.visible!==false?t("pub"):t("hidden"))}</button></td><td><div class="acts"><button class="btn line sm" data-a="editSec" data-i="${esc(s.id)}">${esc(t("edit"))}</button><button class="btn line sm" data-a="delSec" data-i="${esc(s.id)}">${esc(t("del"))}</button></div></td></tr>`).join("")}</tbody></table></div>`;
 if(tab==="newsT")return `<div class="sh"><h2>${esc(t("newsT"))}</h2><button class="btn" data-a="newNews">${ic("plus")} ${esc(t("newNews"))}</button></div><div class="scroll"><table class="stack"><thead><tr><th>${esc(t("order"))}</th><th>${esc(t("text"))}</th><th>${esc(t("until"))}</th><th>${esc(t("visible"))}</th><th></th></tr></thead><tbody>${S.news.slice().sort((a,b)=>(a.order||0)-(b.order||0)).map(n=>`<tr><td>${esc(n.order)}</td><td>${esc(L(n.text))}</td><td>${esc(n.until||"—")}</td><td><button class="chip" data-a="togNews" data-i="${esc(n.id)}" aria-pressed="${n.visible!==false}">${esc(n.visible!==false?t("pub"):t("hidden"))}</button></td><td><div class="acts"><button class="btn line sm" data-a="editNews" data-i="${esc(n.id)}">${esc(t("edit"))}</button><button class="btn line sm" data-a="delNews" data-i="${esc(n.id)}">${esc(t("del"))}</button></div></td></tr>`).join("")}</tbody></table></div>`;
 if(tab==="settings"){const c=S.settings||{};const F=[["radio","رابط الراديو (https://)"],["map","موقع المعهد على الخريطة (https://)"],["apk","Android APK (https://)"],["ios","iPhone iOS (https://)"],["email","Email"],["phone","Phone / الهاتف"],["whatsapp","WhatsApp"],["website","Website (https://)"],["youtube","YouTube (https://)"],["telegram","Telegram (https://)"],["tiktok","TikTok (https://)"],["instagram","Instagram (https://)"],["x","X (https://)"],["facebook","Facebook (https://)"]];
  const CT=Array.isArray(c.contacts)?c.contacts:[];return `<h2>${esc(t("settings"))}</h2><form class="fm" id="setF"><div class="f"><b>${esc(S.lang==="ar"?"أرقام التواصل (واتساب)":"Contact numbers (WhatsApp)")}</b></div>${[0,1,2,3,4].map(n=>{const x=CT[n]||{};return `<label>${esc(S.lang==="ar"?"الاسم بالعربية":"Name (Arabic)")}<input name="ca${n}" dir="rtl" value="${esc(x.ar||"")}"></label><label>${esc(S.lang==="ar"?"الاسم بالحروف اللاتينية":"Name (Latin)")}<input name="cl${n}" dir="ltr" value="${esc(x.lat||"")}"></label><label class="f">${esc(S.lang==="ar"?"الرقم مع مفتاح الدولة":"Number with country code")}<input name="cp${n}" dir="ltr" inputmode="tel" value="${esc(x.phone||"")}" placeholder="+966…"></label>`}).join("")}${F.map(([k,l])=>`<label>${esc(l)}<input name="${k}" value="${esc(c[k]||"")}" dir="ltr"></label>`).join("")}${LANGS.map(l=>`<label class="f">${esc(t("about"))} — ${LN[l]}<textarea name="about_${l}" dir="${l==="ar"?"rtl":"ltr"}">${esc((c.about||{})[l]||"")}</textarea></label>`).join("")}<div class="f"><button class="btn">${esc(t("save"))}</button></div></form>`}
 if(tab==="links"){const rows=S.items.filter(i=>i.type!=="interactive");
  return `<h2>${esc(t("links"))}</h2><p class="muted">${esc(S.lang==="ar"?"يُصنَّف كل رابط حسب طبيعته: الملفات المرفوعة على المنصة تُعرض داخلياً، والروابط الخارجية تُفتح في نافذة جديدة.":"Each link is classified: files uploaded to the platform are shown inside it, external links open in a new window.")}</p>
  <div class="scroll"><table class="stack"><thead><tr><th>${esc(t("title"))}</th><th>${esc(t("url"))}</th><th>${esc(t("detected"))}</th></tr></thead><tbody>${rows.map(i=>{const k=kindOf(i),u=String(i.url||"");return `<tr><td class="ar" style="text-align:start">${esc(i.title)}</td><td dir="ltr" style="overflow-wrap:anywhere;font-size:13px">${esc(u.slice(0,70))}</td><td><span class="tag ${k==="internal"?"gold":k==="external"?"":"red"}">${esc(k==="internal"?t("internal"):k==="external"?t("external"):u?t("invalid"):t("nourl"))}</span></td></tr>`}).join("")}</tbody></table></div>`}
 if(tab==="stats"){const pub=S.items.filter(i=>i.published!==false).length;const by=TYPES.map(x=>[x,S.items.filter(i=>i.type===x).length]).filter(x=>x[1]);const mx=Math.max(1,...S.sections.map(s=>S.items.filter(i=>i.sectionId===s.id).length));
  return `<h2>${esc(t("stats"))}</h2><div class="kpis"><div class="kpi"><b>${S.sections.length}</b>${esc(t("secs"))}</div><div class="kpi"><b>${S.items.length}</b>${esc(t("content"))}</div><div class="kpi"><b>${pub}</b>${esc(t("pub"))}</div><div class="kpi"><b>${S.items.length-pub}</b>${esc(t("hidden"))}</div><div class="kpi"><b>${liveNews().length}</b>${esc(t("newsT"))}</div></div>
  <div class="panel"><h3>${esc(t("secs"))}</h3>${S.sections.map(s=>{const n=S.items.filter(i=>i.sectionId===s.id).length;return `<div style="display:grid;grid-template-columns:minmax(0,1fr) 2fr 30px;gap:10px;align-items:center;padding:4px 0"><span style="font-size:14px">${esc(L(s.name))}</span><div class="pbar" style="height:12px"><i style="width:${n/mx*100}%"></i></div><b>${n}</b></div>`}).join("")}
  <h3 style="margin-top:14px">${esc(t("type"))}</h3><p>${by.map(([x,n])=>`<span class="tag" style="margin:2px">${esc(t("t_"+x))}: ${n}</span>`).join("")}</p></div>`}
 if(tab==="backup")return backupHtml();
 return ""}

function modal(html){$("#ov").innerHTML=`<div class="ov" role="dialog" aria-modal="true"><div class="md">${html}</div></div>`;const f=$("#ov input,#ov select,#ov textarea,#ov button");if(f)f.focus()}
function closeModal(){$("#ov").innerHTML=""}
function ask(msg,fn){modal(`<p style="font-size:18px">${esc(msg)}</p><div class="acts"><button class="btn" id="yes">${esc(t("del"))}</button><button class="btn line" data-a="close">${esc(t("cancel"))}</button></div>`);$("#yes").onclick=()=>{closeModal();fn()}}
function langFields(name,obj,area){return `<details class="lg" open><summary>${esc(t(name==="name"?"section":name==="text"?"text":"desc"))} — ${LANGS.length} ${S.lang==="ar"?"لغات":"languages"}</summary><div class="fm" style="margin-top:8px">${LANGS.map(l=>`<label class="${area?"f":""}">${LN[l]}${area?`<textarea name="${name}_${l}" dir="${l==="ar"?"rtl":"ltr"}">${esc((obj||{})[l]||"")}</textarea>`:`<input name="${name}_${l}" dir="${l==="ar"?"rtl":"ltr"}" value="${esc((obj||{})[l]||"")}">`}</label>`).join("")}</div></details>`}
const pickL=(fd,name)=>{const o={};LANGS.forEach(l=>{const v=String(fd.get(name+"_"+l)||"").trim();if(v)o[l]=v});return o};
function pagesToText(p){return(p||[]).map(x=>(x.h||"")+"\n"+(x.t||"")).join("\n---\n")}
function textToPages(s){return String(s||"").split(/\n-{3,}\n/).map(b=>{const a=b.trim().split("\n");return{h:(a.shift()||"").trim(),t:a.join("\n").trim()}}).filter(x=>x.h||x.t)}
function quizToText(q){return(q||[]).map(x=>[x.q,...x.o.map((o,m)=>(m===x.a?"*":"")+o)].join("\n")).join("\n\n")}
function textToQuiz(s){return String(s||"").trim().split(/\n\s*\n/).map(b=>{const a=b.trim().split("\n").map(x=>x.trim()).filter(Boolean);if(a.length<3)return null;const q=a.shift();let ans=0;const o=a.map((x,m)=>{if(x.startsWith("*")){ans=m;return x.slice(1).trim()}return x});return{q,o,a:ans}}).filter(Boolean)}

function itemForm(i,secId){i=i||{sectionId:secId||(S.sections[0]||{}).id,type:"pdf",published:true,order:itemsOf(secId||"").length+1};
 modal(`<h2>${esc(i.id?t("edit"):t("newItem"))}</h2><form class="fm" id="itF">
 <label>${esc(t("section"))}<select name="sectionId">${S.sections.map(s=>`<option value="${esc(s.id)}" ${s.id===i.sectionId?"selected":""}>${esc(L(s.name))}</option>`).join("")}</select></label>
 <label>${esc(t("type"))}<select name="type" id="itType">${TYPES.map(x=>`<option value="${x}" ${x===i.type?"selected":""}>${esc(t("t_"+x))}</option>`).join("")}</select></label>
 <label class="f">${esc(t("title"))}<input name="title" required dir="rtl" value="${esc(i.title||"")}"></label>
 <label>${esc(t("altTitle"))}<input name="alt" dir="ltr" value="${esc(i.alt||"")}"></label>
 <label>${esc(t("author"))}<input name="author" value="${esc(i.author||"")}"></label>
 <label>${esc(t("level"))}<input name="level" value="${esc(i.level||"")}"></label><label>${esc(t("part"))}<input name="part" value="${esc(i.part||"")}"></label>
 <label>${esc(t("unit"))}<input name="unit" value="${esc(i.unit||"")}"></label><label>${esc(t("lesson"))}<input name="lesson" value="${esc(i.lesson||"")}"></label>
 <label class="f" id="urlL">${esc(t("url"))} <span class="hint">https://… ${S.lang==="ar"?"أو ضع الملف في مجلد files واكتب: files/book.pdf":"or put the file in the files folder and type: files/book.pdf"}</span><span style="display:flex;gap:6px"><input name="url" id="fUrl" dir="ltr" style="flex:1" value="${esc(i.url||"")}"></span><span class="hint" id="urlInfo"></span></label>
 <label>${esc(t("cover"))}<span style="display:flex;gap:6px"><input name="cover" id="fCov" dir="ltr" style="flex:1" value="${esc(i.cover||"")}" placeholder="files/cover.webp"></span></label>
 <label>${esc(t("audio"))}<span style="display:flex;gap:6px"><input name="audio" id="fAu" dir="ltr" style="flex:1" value="${esc(i.audio||"")}"></span></label>
 ${langFields("desc",i.desc,true)}
 <div class="f" id="natF" ${i.type==="interactive"?"":"hidden"}><label>${esc(t("pagesF"))} <span class="hint">${esc(S.lang==="ar"?"السطر الأول عنوان الصفحة، ثم نصها. افصل بين الصفحات بسطر فيه ---":"First line = page heading, then its text. Separate pages with a line ---")}</span><textarea name="pages" dir="rtl" style="min-height:160px">${esc(pagesToText(i.pages))}</textarea></label>
 <label style="margin-top:10px">${esc(t("quizF"))} <span class="hint">${esc(S.lang==="ar"?"السؤال في سطر ثم الخيارات تحته، وضع * قبل الإجابة الصحيحة. اترك سطراً فارغاً بين الأسئلة":"Question on one line, options below, put * before the right answer, blank line between questions")}</span><textarea name="quiz" dir="rtl" style="min-height:120px">${esc(quizToText(i.quiz))}</textarea></label></div>
 <label>${esc(t("order"))}<input name="order" type="number" value="${esc(i.order||1)}"></label>
 <label>${esc(S.lang==="ar"?"اسم السلسلة (للغلاف)":"Series name (cover)")}<input name="series" dir="rtl" value="${esc(i.series||"")}"></label>
 <label>${esc(S.lang==="ar"?"رقم الكتاب / الجزء (للغلاف)":"Book / part no. (cover)")}<span style="display:flex;gap:6px"><input name="bookNo" type="number" min="0" max="9" value="${esc(i.bookNo||"")}"><input name="partNo" type="number" min="0" max="9" value="${esc(i.partNo||"")}"></span></label>
 <label class="ck"><input type="checkbox" name="locked" ${i.locked?"checked":""}> ${esc(t("lockT"))}</label>
 <label class="ck"><input type="checkbox" name="published" ${i.published!==false?"checked":""}> ${esc(t("visible"))}</label>
 <div class="f acts"><button class="btn">${esc(t("save"))}</button><button type="button" class="btn line" data-a="close">${esc(t("cancel"))}</button></div></form>`);
 const f=$("#itF");const info=()=>{const u=f.url.value.trim(),ty=f.type.value;$("#natF").hidden=ty!=="interactive";$("#urlL").hidden=ty==="interactive";const k=kindOf({url:u,type:ty});$("#urlInfo").textContent=ty==="interactive"?"":k==="internal"?t("internal"):k==="external"?t("external")+(detect(u)?" · "+t("t_"+detect(u)):""):u?t("invalid"):""};
 f.url.oninput=()=>{const d=detect(f.url.value.trim());if(d&&!i.id)f.type.value=d;info()};f.type.onchange=info;info();
 f.onsubmit=async e=>{e.preventDefault();const fd=new FormData(f);const rec={...i,id:i.id||uid(),sectionId:fd.get("sectionId"),type:fd.get("type"),title:String(fd.get("title")).trim(),alt:fd.get("alt").trim(),author:fd.get("author").trim(),level:fd.get("level").trim(),part:fd.get("part").trim(),unit:fd.get("unit").trim(),lesson:fd.get("lesson").trim(),url:fd.get("url").trim(),cover:fd.get("cover").trim(),audio:fd.get("audio").trim(),desc:pickL(fd,"desc"),order:+fd.get("order")||1,series:String(fd.get("series")||"").trim(),bookNo:+fd.get("bookNo")||0,partNo:+fd.get("partNo")||0,locked:!!fd.get("locked"),published:!!fd.get("published"),ts:i.ts||Date.now()};
  if(rec.type==="interactive"){rec.pages=textToPages(fd.get("pages"));rec.quiz=textToQuiz(fd.get("quiz"))}else{delete rec.pages;delete rec.quiz}
  if(!rec.title)return;if(rec.type!=="interactive"&&rec.url&&!safeUrl(rec.url)){toast(t("invalid"));return}
  if(rec.cover&&!safeUrl(rec.cover)){toast(t("invalid"));return}
  delete rec.sample;await put("items",rec)}}
function detect(u){u=u.toLowerCase();if(/\.pdf(\?|$)/.test(u))return"pdf";if(/\.(mp3|wav|ogg|m4a)(\?|$)/.test(u))return"audio";if(/\.(mp4|webm)(\?|$)|youtube\.com|youtu\.be|vimeo\.com/.test(u))return"video";if(/\.(jpe?g|png|webp|gif)(\?|$)/.test(u))return"image";if(/^https:\/\//.test(u))return"link";return""}
function secForm(s){s=s||{icon:"book",visible:true,order:S.sections.length+1};
 modal(`<h2>${esc(s.id?t("edit"):t("newSec"))}</h2><form class="fm" id="scF">${langFields("name",s.name,false)}${langFields("desc",s.desc,true)}
 <label>${esc(t("icon"))}<select name="icon">${ICONS.map(x=>`<option ${x===s.icon?"selected":""}>${x}</option>`).join("")}</select></label>
 <label>${esc(t("order"))}<input name="order" type="number" value="${esc(s.order)}"></label>
 <label class="f">${esc(t("image"))}<span style="display:flex;gap:6px"><input name="image" id="fImg" dir="ltr" style="flex:1" value="${esc(s.image||"")}"></span></label>
 <label class="ck"><input type="checkbox" name="visible" ${s.visible!==false?"checked":""}> ${esc(t("visible"))}</label>
 <div class="f acts"><button class="btn">${esc(t("save"))}</button><button type="button" class="btn line" data-a="close">${esc(t("cancel"))}</button></div></form>`);
 $("#scF").onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);const name=pickL(fd,"name");if(!name.ar){toast(t("section")+" — العربية");return}
  const img=String(fd.get("image")||"").trim();if(img&&!safeUrl(img)){toast(t("invalid"));return}
  await put("sections",{...s,id:s.id||uid(),name,desc:pickL(fd,"desc"),icon:fd.get("icon"),order:+fd.get("order")||1,image:img,visible:!!fd.get("visible")})}}
function newsForm(n){n=n||{visible:true,order:S.news.length+1};
 modal(`<h2>${esc(n.id?t("edit"):t("newNews"))}</h2><form class="fm" id="nwF">${langFields("text",n.text,false)}
 <label>${esc(t("order"))}<input name="order" type="number" value="${esc(n.order)}"></label><label>${esc(t("until"))}<input name="until" type="date" value="${esc(n.until||"")}"></label>
 <label class="ck"><input type="checkbox" name="visible" ${n.visible!==false?"checked":""}> ${esc(t("visible"))}</label>
 <div class="f acts"><button class="btn">${esc(t("save"))}</button><button type="button" class="btn line" data-a="close">${esc(t("cancel"))}</button></div></form>`);
 $("#nwF").onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);const text=pickL(fd,"text");if(!text.ar)return;await put("news",{...n,id:n.id||uid(),text,order:+fd.get("order")||1,until:fd.get("until")||"",visible:!!fd.get("visible")})}}

/* ---------- حفظ المسودة والنشر (وضع التحرير: ?edit) ---------- */
const data=()=>({sections:S.sections,items:S.items,news:S.news,settings:S.settings});
const fileText=()=>"window.JISR_CONTENT = "+JSON.stringify(data(),null,1)+";\n";
function backupHtml(){const ar=S.lang==="ar";return `<h2>${esc(t("backup"))}</h2><p>${esc(ar?"للنشر: نزّل ملف المحتوى، وضعه في مجلد المنصة مكان content.js القديم، ثم ارفع المجلد إلى الاستضافة.":"To publish: download the content file, put it in the platform folder in place of the old content.js, then upload the folder to your host.")}</p><p><button class="btn" data-a="dl">${esc(t("dl"))}</button></p>
 <p>${esc(ar?"للاستعادة: الصق محتوى ملف سابق هنا.":"To restore: paste the text of an earlier file here.")}</p><textarea class="sel" style="width:100%;min-height:140px;font-size:13px" dir="ltr" id="rs" aria-label="${esc(t("restore"))}"></textarea><p><button class="btn line" data-a="restore">${esc(t("restore"))}</button></p>`}
function saved(){store.set("draft",data());closeModal();toast(t("saved"));render(1)}
function put(col,rec){rec=JSON.parse(JSON.stringify(rec));if(col==="site"){S.settings=rec}else S[col]=S[col].some(x=>x.id===rec.id)?S[col].map(x=>x.id===rec.id?rec:x):[...S[col],rec];saved()}
function del(col,id){S[col]=S[col].filter(x=>x.id!==id);saved()}
function download(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([fileText()],{type:"text/javascript"}));a.download="content.js";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

/* ---------- الإطار ---------- */
function shell(){
 const h=document.documentElement,ar=S.lang==="ar";h.lang=S.lang;h.dir=ar?"rtl":"ltr";
 const hs=(location.hash||"#home").slice(1),cur=hs.split("-")[0],at=k=>cur===k||(k==="videos"&&cur==="v")||(k==="library"&&(cur==="s"||cur==="i"))?'aria-current="page"':"";
 const lab=(q,k)=>{$(q).setAttribute("aria-label",t(k));$(q).title=t(k)};
 $("#skip").textContent=t("skip");$("#bName").textContent=t("name");$("#bTag").textContent=t("tag");roleTag();$("#lgN").textContent=LN[S.lang];$("#lgN").dataset.c=ar?"ع":S.lang.toUpperCase();
 lab("#back","back");lab("#thB","themeT");lab("#fsB","fullT");lab("#fsX","fullX");lab("#ctB","contact");lab("#acB","account");const iB=$("#inB");iB.setAttribute("aria-label",iB.title=MEM.text("title"));cur==="member"?iB.setAttribute("aria-current","page"):iB.removeAttribute("aria-current");$("#lgB").setAttribute("aria-label",t("prefLang")+": "+LN[S.lang]);
 $("#back").hidden=hs==="home"||!hs;const pp=people();$("#ctB").hidden=!pp.length;
 const N=[["home","home","home"],["library","lib","lib"],["search","search","search"]],NV=[...N.slice(0,2),["videos","vidsNav","video"],["join",J.text("nav"),"columns"],N[2]];
 setBars();$("#nav").innerHTML=HM.nav(hs,S.admin);$("#dw>div").innerHTML=HM.drawer(hs,S.admin);$("#fl").innerHTML=HM.langs();$("#aut").innerHTML=HM.auth();{const n=$("#nav"),a=n.querySelector("[aria-current]");if(a&&n.scrollWidth>n.clientWidth){const c=a.getBoundingClientRect(),d=n.getBoundingClientRect();n.scrollLeft+=c.left+c.width/2-d.left-d.width/2}}document.body.classList.toggle("hm",cur==="home"||!cur);$("#barB").setAttribute("aria-label",$("#barB").title=HM.text("bars"));$("#mnB").setAttribute("aria-label",HM.text("menu"));
 $("#mnav").innerHTML=N.map(([r,k,i])=>`<a href="#${r}" ${at(r)}>${ic(i)}${esc(t(k))}</a>`).join("")+`<a href="#account" ${at("account")}>${ic("user")}${esc(t("account"))}</a>`+(S.admin?`<a href="#admin" ${at("admin")}>${ic("gear")}${esc(t("admin"))}</a>`:pp.length?`<button type="button" data-pop="contact" aria-haspopup="true" aria-expanded="false">${ic("phone","ico fill")}${esc(t("contact"))}</button>`:"");
 ticker();
 $("#foot").innerHTML=`${HM.foot()}<div class="wrap"><div class="fg"><div><img class="fl" src="logo-sm.webp" alt="" width="240" height="195"><h2>${esc(t("name"))}</h2><p>${esc(t("fdesc"))}</p>${safeUrl(S.settings.map)?`<p style="margin-top:8px"><a class="fpin" href="${esc(S.settings.map)}" target="_blank" rel="noopener">${ic("pin")}<span>${esc(t("locA"))}</span></a></p>`:`<p style="margin-top:8px">${esc(t("city"))}</p>`}</div>
 <div><h2>${esc(t("lib"))}</h2><ul>${secs().map(s=>`<li><a href="#s-${esc(s.id)}">${esc(L(s.name))}</a></li>`).join("")}<li><a href="#videos">${esc(t("vids"))}</a></li><li><a href="#join">${esc(J.text("sT"))}</a></li><li><a href="#teach">${esc(J.text("tT"))}</a></li></ul></div>${links().length?`
 <div><h2>${esc(t("contact"))}</h2><ul>${links().map(([l,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a></li>`).join("")}</ul></div>`:""}</div>
 <div class="cp"><span>© ${new Date().getFullYear()} ${esc(t("name"))} — ${esc(t("rights"))}</span><span><a href="#privacy">${esc(t("privacy"))}</a><a href="#terms">${esc(t("terms"))}</a><a href="teacher.html">${esc(t("teach"))}</a></span></div></div>`;
}
/* ---------- «عاجل»: الجديد يظهر وحده في شريط الأخبار وفي بطاقة إعلان ----------
   فيديوهات فصحى تيوب تُقرأ من FT_URL/new.json، وأي كتاب أو مادة في content.js لها "added":"2026-12-22" تظهر أيضاً. يبقى الخبر ٧ أيام. */
const HOT_T={ar:["عاجل","فيديو جديد على فصحى تيوب","جديد في المكتبة","شاهد الآن","افتح الآن","إغلاق","الخبر"],en:["NEW","New video on FushaTube","New in the library","Watch now","Open now","Close","Item"],ru:["СРОЧНО","Новое видео на ФусхаТьюб","Новое в библиотеке","Смотреть","Открыть","Закрыть","Новость"],fr:["NOUVEAU","Nouvelle vidéo sur FushaTube","Nouveau dans la bibliothèque","Regarder","Ouvrir","Fermer","Actualité"],uz:["YANGI","FushaTube’da yangi video","Kutubxonada yangi","Tomosha qilish","Ochish","Yopish","Xabar"],tr:["YENİ","FushaTube’da yeni video","Kütüphanede yeni","Hemen izle","Hemen aç","Kapat","Haber"]};
const hx=()=>HOT_T[S.lang]||HOT_T.en;
const myLang=v=>!v.lang||v.lang===(["ar","ru","tr"].includes(S.lang)?S.lang:"en");
const HOT={feed:[],i:0,tm:0};
const fresh=d=>{const x=Date.now()-Date.parse(d);return x<7*864e5&&x>-864e5};
const hotList=()=>[...HOT.feed.filter(v=>v.at>"2026-12-22"&&fresh(v.at)&&myLang(v)).map(v=>({id:v.id,at:v.at,vid:1,title:v.t,dur:v.dur,img:`${FT_URL}media/${v.src}.jpg`,href:`${FT_URL}#watch-${v.id}`})),
 ...pubItems().filter(i=>i.added&&fresh(i.added)).map(i=>({id:i.id,at:i.added,title:i.title,img:safeUrl(i.cover)||"logo-sm.webp",href:"#i-"+i.id}))].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,5);
const dirOf=s=>/[\u0600-\u06ff]/.test(s)?"rtl":"ltr";
function hotClose(){clearInterval(HOT.tm);const c=$("#hotC");if(c)c.remove()}
function hotShow(i,auto){
 const l=hotList();if(!l.length)return hotClose();HOT.i=(i+l.length)%l.length;const n=l[HOT.i],x=hx();store.set("hotSeen",l[0].id);
 let c=$("#hotC");if(!c){c=document.createElement("aside");c.id="hotC";document.body.appendChild(c);c.addEventListener("pointerenter",()=>clearInterval(HOT.tm));c.addEventListener("focusin",()=>clearInterval(HOT.tm))}
 c.setAttribute("aria-label",x[0]);const go=n.vid?' target="_blank" rel="noopener"':"";
 c.innerHTML=`<div class="hh"><span class="hl"><i></i>${esc(x[0])}</span><b>${esc(x[n.vid?1:2])}</b><button type="button" data-a="hotX" aria-label="${esc(x[5])}">×</button></div>
 <a class="hi" href="${esc(n.href)}"${go}><img src="${esc(n.img)}" alt=""><span class="hp">${ic("play")}</span>${n.dur?`<em>${esc(n.dur)}</em>`:""}</a>
 <h3 dir="${dirOf(n.title)}">${esc(n.title)}</h3><div class="hb"><a class="btn sm hgo" data-a="hotX" href="${esc(n.href)}"${go}>${esc(x[n.vid?3:4])}</a>${l.length>1?`<span class="hd">${l.map((_,k)=>`<button type="button" data-a="hot" data-i="${k}" aria-label="${esc(x[6])} ${k+1} / ${l.length}"${k===HOT.i?' aria-current="true"':""}></button>`).join("")}</span>`:""}</div>`;
 clearInterval(HOT.tm);if(auto&&l.length>1&&!matchMedia("(prefers-reduced-motion: reduce)").matches)HOT.tm=setInterval(()=>{if(document.hidden)return;if($("#hotC"))hotShow(HOT.i+1,1);else clearInterval(HOT.tm)},6000)}
function hotLoad(){fetch(FT_URL+"new.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():0).then(j=>{if(!Array.isArray(j)||HOT.raw===JSON.stringify(j))return;HOT.raw=JSON.stringify(j);
  HOT.feed=j.filter(v=>v&&/^[\w-]{1,40}$/.test(v.id)&&/^[\w-]{1,40}$/.test(v.src)&&typeof v.t==="string"&&typeof v.at==="string");if(S.view==="home")render(1);else ticker()}).catch(()=>{}).finally(()=>{
  const l=hotList();if(l.length&&store.get("hotSeen")!==l[0].id)setTimeout(()=>{if((S.view||"home")==="home"&&!$("#ov").innerHTML&&!$("#hotC")&&!S.admin)hotShow(0,1)},2500)})}
// الفيديو الجديد يظهر في الشريط والصفحة مفتوحة، بلا إعادة تحميل
setInterval(()=>{if(!document.hidden)hotLoad()},120000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)hotLoad()});

function ticker(){const hot=hotList(),key=S.lang+JSON.stringify([liveNews(),hot]);if(ticker.k===key)return;ticker.k=key;
 let arr=[...hot.map((n,i)=>`<button type="button" class="hot" data-a="hot" data-i="${i}"><em>${esc(hx()[0])}</em> ${esc(hx()[n.vid?1:2])}: <bdi>${esc(n.title)}</bdi></button>`),...liveNews().map(n=>`<span>${esc(L(n.text))}</span>`)];$("#tk").hidden=!arr.length;if(!arr.length)return;if(S.lang==="ar")arr.reverse();
 $("#tkL").textContent=hot.length?hx()[0]:t("newsLbl");$("#tkL").classList.toggle("hotL",!!hot.length);if(hot.length)$("#tkL").dataset.a="hot";else delete $("#tkL").dataset.a;$("#tk").title=t("pauseT");const one=arr.join(""),T=$("#tkt");
 T.innerHTML=one;const w=T.scrollWidth||800,n=Math.max(1,Math.ceil(Math.max(innerWidth,1600)/w));
 T.innerHTML=one+`<i style="display:contents;font-style:normal" aria-hidden="true">${one.repeat(n*2-1).replace(/<button /g,'<button tabindex="-1" ')}</i>`;T.style.setProperty("--dur",Math.round(w*n/45)+"s")}
/* يضع الفيديو تحت الترويسة، ويعيد الضبط حتى تكتمل الخطوط والصورة، ويتوقف إن لمس الزائر الصفحة */
function toVid(){const m=$("#app .media"),t0=Date.now(),ev=["touchstart","wheel","keydown","pointerdown"];if(!m)return;let go=1;const stop=()=>{go=0;ev.forEach(e=>removeEventListener(e,stop))};ev.forEach(e=>addEventListener(e,stop,{passive:true}));
 (function f(){if(!go||!m.isConnected)return stop();const h=Math.max(0,...[...document.querySelectorAll("header")].filter(e=>/sticky|fixed/.test(getComputedStyle(e).position)).map(e=>e.offsetHeight)),d=m.getBoundingClientRect().top-h-14;if(Math.abs(d)>2)scrollBy({top:d,behavior:"instant"});Date.now()-t0<3000?setTimeout(f,150):stop()})()}
function render(force){
 const hs=(location.hash||"#home").slice(1),[k,...r]=hs.split("-"),id=r.join("-"),same=S.view===hs,y=scrollY;
 if(same&&!force)return;if(R&&R.speaking)speechSynthesis.cancel();
 const first=!S.view;S.view=hs;shell();
 const html={home:vHome,library:vLibrary,s:()=>vSection(id),i:()=>vItem(id),vid:()=>vItem(id),videos:vVideos,join:()=>J.view("student"),teach:()=>J.view("teacher"),v:()=>vVideo(id),search:()=>vSearch(S.q),account:vAccount,member:()=>{MEM.visit();return MEM.view()},admin:()=>vAdmin(S.admTab),privacy:()=>vText(k),terms:()=>vText(k),course:()=>HM.pages.course(id)||vNotFound(),courses:HM.pages.courses,programs:HM.pages.programs,prices:HM.pages.prices,blog:HM.pages.blog,contact:HM.pages.contact,about:HM.pages.about,platform:HM.pages.platform,care:HM.pages.care}[k]||vNotFound;
 $("#app").innerHTML=(S.admin?`<div class="editbar"><div class="wrap"><span>${esc(t("editing"))}</span><span class="acts"><button class="btn sm" data-a="dl">${esc(t("dl"))}</button><button class="btn sm" data-a="exit">${esc(t("exit"))}</button></span></div></div>`:"")+html();
 if(k==="about"&&id==="goals"&&!same)setTimeout(()=>{const g=$("#goals");if(g)g.scrollIntoView()},60);
 document.querySelectorAll(".ar").forEach(e=>e.lang="ar");
 const h1=$("#app h1");document.title=(k==="home"||!h1?"":h1.textContent+" — ")+(k==="home"?t("heroT"):t("name"));
 R=null;if(k==="v")startVideo(id);if(k==="i"){const it=S.items.find(x=>x.id===id);if(it&&$("#rd"))startReader(it);else if(it&&$("#pv"))startPdf(it)}
 if(same)scrollTo(0,y);else{scrollTo(0,0);if(!first)$("#app").focus({preventScroll:true})}
 if(k==="vid"&&!same)toVid();
 if(k==="search"&&!S.q)$("#sq").focus();
}

/* ---------- القوائم المنبثقة ---------- */
let popBtn=null;
const swatches=g=>THEMES.filter(x=>!g||x.g===g).map(x=>`<button type="button" class="sw" data-a="theme" data-v="${x.id}" style="--a:${x.p};--b:${x.dark?x.bg:"#D8C7A5"}" aria-pressed="${S.theme===x.id}" title="${esc(L(x.n))}" aria-label="${esc(L(x.n))}"></button>`).join("");
function openPop(b,menu){closePop();const P=$("#pop"),k=b.dataset.pop,so=k==="share"&&shareOf(b.dataset.k);if(k==="share"&&!so)return;
 if(so&&!menu&&navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({title:so.n,text:[so.n,so.d].filter(Boolean).join("\n"),url:so.u}).catch(e=>{if(e.name!=="AbortError")openPop(b,1)});return}
 popBtn=b;b.setAttribute("aria-expanded","true");
 P.innerHTML=so?shMenu(so):k==="lang"?LANGS.map(l=>`<button type="button" class="li" lang="${l}" data-a="lang" data-v="${l}" aria-pressed="${l===S.lang}">${LN[l]}</button>`).join(""):k==="theme"?`<b>${esc(t("themeT"))}</b>${[["main","thMain"],["intl","thLight"],["dark","thDark"]].map(([g,k])=>`<small class="thg">${esc(t(k))}</small><div class="sws">${swatches(g)}</div>`).join("")}<p class="thn">✓ ${esc(L(THEMES.find(x=>x.id===S.theme).n))}</p>`:`<b>${esc(t("contact"))}</b>${people().map(personRow).join("")}${social()}`;
 P.hidden=false;const r=b.getBoundingClientRect(),low=r.top>innerHeight/2;
 P.style.left=Math.max(12,Math.min(innerWidth-P.offsetWidth-12,r.left+r.width/2-P.offsetWidth/2))+"px";P.style.top=low?"auto":r.bottom+8+"px";P.style.bottom=low?innerHeight-r.top+8+"px":"auto";
 const f=P.querySelector("button,a");if(f)f.focus({preventScroll:true})}
function closePop(back){if(!popBtn)return;$("#pop").hidden=true;popBtn.setAttribute("aria-expanded","false");if(back)popBtn.focus();popBtn=null}

/* ---------- الأحداث ---------- */
function setLang(l){if(!LANGS.includes(l))return;S.lang=l;store.set("lang",l);MEM.lang();closePop();render(1)}
const lastPage=()=>R.i.pages.length+((R.i.quiz||[]).length?1:0)-1;
function goPage(n){if(n<0||n>lastPage())return;if(R.speaking){speechSynthesis.cancel();R.speaking=false}R.page=n;drawReader();const el=$("#rd");if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:"start"})}
const ACT={
 hot:b=>hotShow(+b.dataset.i||0),hotX:()=>setTimeout(hotClose),
 vidPlay:b=>{$("#ytb").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.y}?autoplay=1&rel=0&playsinline=1&hl=${S.lang}" title="${esc($("#app h1").textContent)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;$("#ytb iframe").focus()},
 vidRetry:()=>{V.err=false;render(1);loadVids(1)},vidQuiz:b=>startVideo(b.dataset.i),
 shCopy:async b=>{const u=b.dataset.u;closePop(true);try{await navigator.clipboard.writeText(u);toast(sh(2))}catch(e){prompt(sh(5),u)}},
 close:closeModal,lang:b=>setLang(b.dataset.v),theme:b=>{applyTheme(b.dataset.v);store.set("theme",b.dataset.v);closePop();if($("#sws"))$("#sws").innerHTML=swatches()},
 filter:b=>{const d=b.dataset;S.secF[d.s]={...S.secF[d.s],[d.k]:d.v};render(1)},
 fav:b=>{const f=new Set(S.prefs.favs),id=b.dataset.i,on=!f.has(id);on?f.add(id):f.delete(id);S.prefs.favs=[...f];store.set("prefs",S.prefs);b.setAttribute("aria-pressed",on);b.querySelector("span").textContent=on?t("favR"):t("favA")},
 rp:()=>goPage(R.page-1),rn:()=>goPage(R.page+1),rg:b=>goPage(+b.dataset.p),speak:()=>speak(),
 zi:()=>zoom(.15),zo:()=>zoom(-.15),
 pp:()=>{R.pdf.n--;drawPdf()},pn:()=>{R.pdf.n++;drawPdf()},pg:b=>{R.pdf.n=+b.dataset.p;drawPdf()},
 pzi:()=>{R.pdf.z=Math.min(3,R.pdf.z+.25);drawPdf()},pzo:()=>{R.pdf.z=Math.max(.5,R.pdf.z-.25);drawPdf()}};
const zoom=d=>{R.z=Math.max(.7,Math.min(2,R.z+d));store.set("zoom",R.z);drawReader()};
const find=(c,id)=>S[c].find(x=>x.id===id);
const ADM={
 tab:b=>{S.admTab=b.dataset.v;render(1)},newItem:b=>itemForm(null,b.dataset.s),editItem:b=>itemForm(find("items",b.dataset.i)),delItem:b=>ask(t("sure"),()=>del("items",b.dataset.i)),
 togItem:b=>{const i=find("items",b.dataset.i);put("items",{...i,published:i.published===false})},
 newSec:()=>secForm(),editSec:b=>secForm(find("sections",b.dataset.i)),togSec:b=>{const s=find("sections",b.dataset.i);put("sections",{...s,visible:s.visible===false})},
 delSec:b=>{const n=S.items.filter(i=>i.sectionId===b.dataset.i).length;if(n)return toast(S.lang==="ar"?`انقل مواد القسم أو احذفها أولاً (${n})`:`Move or delete this section's items first (${n})`);ask(t("sure"),()=>del("sections",b.dataset.i))},
 newNews:()=>newsForm(),editNews:b=>newsForm(find("news",b.dataset.i)),delNews:b=>ask(t("sure"),()=>del("news",b.dataset.i)),togNews:b=>{const n=find("news",b.dataset.i);put("news",{...n,visible:n.visible===false})},
 dl:download,exit:()=>{location.href=location.pathname},
 restore:()=>{let d;try{d=JSON.parse($("#rs").value.trim().replace(/^window\.JISR_CONTENT\s*=\s*/,"").replace(/;\s*$/,""))}catch(e){}
  if(!d||!Array.isArray(d.sections)||!Array.isArray(d.items))return toast(t("invalid"));Object.assign(S,{sections:d.sections,items:d.items,news:d.news||[],settings:d.settings||{}});saved()}};
document.addEventListener("click",e=>{
 const p=e.target.closest("[data-pop]");if(p){const was=popBtn===p;closePop();if(!was)openPop(p);return}
 if(popBtn&&!e.target.closest("#pop")){closePop();return}
 if(e.target.closest("#skip")){e.preventDefault();$("#app").focus();return}
 if(e.target.closest("#tk")&&!e.target.closest("[data-a]")){$("#tk").classList.toggle("paused");return}
 const b=e.target.closest("[data-a]");if(b){const f=ACT[b.dataset.a]||(S.admin&&ADM[b.dataset.a]);if(f)f(b);return}
 // داخل القارئ فقط: لمس مساحة فارغة يخفي القوائم للقراءة بملء الشاشة
 if(!location.hash.startsWith("#i-")||e.target.closest("a,button,input,label,form,audio,video,.side,.rtool,.ov,footer,header")||String(getSelection()).trim())return;
 const on=document.body.classList.toggle("imm");if(on&&!store.get("immSeen")){store.set("immSeen",1);toast(t("immHint"))}
});
document.addEventListener("change",e=>{const el=e.target;
 if(el.dataset.a==="admSec"){S.admSec=el.value;render(1)}
 if(R&&/^q\d+$/.test(el.name||"")){R.ans=R.ans||{};R.ans[+el.name.slice(1)]=+el.value;R.checked=false}});
document.addEventListener("submit",e=>{const f=e.target;
 if(f.id==="ss"){e.preventDefault();S.q=$("#sq").value;render(1)}
 if(f.id==="rf"){e.preventDefault();R.q=$("#rq").value.trim();R.found=R.q?R.i.pages.map((p,n)=>norm(p.h+" "+p.t).includes(norm(R.q))?n:-1).filter(n=>n>=0):[];drawReader()}
 if(f.id==="pf"){e.preventDefault();searchPdf($("#pq").value.trim())}
 if(f.id==="vz"){e.preventDefault();checkVideo(f)}
 if(f.id==="qz"){e.preventDefault();R.score=R.i.quiz.filter((q,n)=>(R.ans||{})[n]===q.a).length;R.checked=true;drawReader();$("#say").textContent=`${t("score")}: ${R.score} / ${R.i.quiz.length}`}
 if(f.id==="setF"&&S.admin){e.preventDefault();const fd=new FormData(f),c={},g=k=>String(fd.get(k)||"").trim();
  c.contacts=[0,1,2,3,4].map(n=>({ar:g("ca"+n),lat:g("cl"+n),phone:g("cp"+n)})).filter(x=>x.ar||x.lat||x.phone);
  const U=["radio","map","apk","ios","website","youtube","telegram","tiktok","instagram","x","facebook"];[...U,"email","phone","whatsapp"].forEach(k=>{if(g(k))c[k]=g(k)});c.about=pickL(fd,"about");
  const bad=U.find(k=>c[k]&&!safeUrl(c[k]));if(bad)return toast(t("invalid")+": "+bad);put("site",c)}});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){if(popBtn)closePop(true);else if($("#ov").innerHTML)closeModal();else document.body.classList.remove("imm")}
 if(!R)return;
 if(e.target.id==="rgo"&&e.key==="Enter")return goPage(+e.target.value-1);
 if(e.target.id==="pgo"&&e.key==="Enter"){const n=+e.target.value;if(n>=1&&n<=R.pdf.doc.numPages){R.pdf.n=n;drawPdf()}return}
 if(!R.pdf&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&(e.key==="ArrowLeft"||e.key==="ArrowRight"))goPage(R.page+((e.key==="ArrowLeft")===(S.lang==="ar")?1:-1))});
$("#back").addEventListener("click",()=>{const [k,...r]=location.hash.slice(1).split("-"),it=(k==="i"||k==="vid")&&find("items",r.join("-"));location.hash=k==="v"?"videos":it?"s-"+it.sectionId:k==="course"?"courses":k==="s"?"library":"home"});
/* ملء الشاشة: يخفي أشرطة المتصفح (حيث يسمح) وشريط المنصة العلوي والأخبار والشريط السفلي */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function setFull(on){document.body.classList.toggle("full",on);$("#fsX").hidden=!on;$("#fsB").setAttribute("aria-pressed",on)}
ACT.full=()=>{const on=!document.body.classList.contains("full");setFull(on);const d=document.documentElement;
 if(on){const r=d.requestFullscreen||d.webkitRequestFullscreen;if(r&&!fsEl())try{const p=r.call(d,{navigationUI:"hide"});if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 else if(fsEl()){const x=document.exitFullscreen||document.webkitExitFullscreen;try{const p=x.call(document);if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
["fullscreenchange","webkitfullscreenchange"].forEach(ev=>document.addEventListener(ev,()=>{if(!fsEl()&&document.body.classList.contains("full"))setFull(false)}));
/* الشريطان العلوي والسفلي: يختفيان على الحاسوب عند التمرير وعلى الهاتف الأفقي، ويعيدهما هذا الزر نحيفين */
$("#barB").addEventListener("click",()=>{closePop();const on=document.body.classList.toggle("bars");if(LSC.matches)noBars=!on;$("#barB").setAttribute("aria-expanded",on)});
LSC.addEventListener("change",setBars);
{const f=()=>document.body.classList.toggle("scr",scrollY>70);addEventListener("scroll",f,{passive:true});f()}
addEventListener("hashchange",()=>{closePop();closeModal();document.body.classList.remove("imm");render()});
new ResizeObserver(()=>document.documentElement.style.setProperty("--hh",$(".top").offsetHeight+"px")).observe($(".top"));

/* ---------- ألوان المنصة ---------- */
const LT={bg:"#ffffff",alt:"#f7f1e4",card:"#ffffff",ink:"#2c211b",soft:"#6a584b",line:"#e3d8c2"};
const THEMES=[
 {id:"gold",g:"main",n:{ar:"الذهبي الملكي",en:"Royal gold",ru:"Королевское золото",fr:"Or royal",uz:"Qirollik oltini",tr:"Kraliyet altını"},p:"#8A6417",pd:"#6E4F10",pdd:"#22393A",...LT,bg:"#FBF6EA",alt:"#F5EDDA",ink:"#2B2D2E",soft:"#5F5B52",line:"#ECDFC0"},
 {id:"navy",g:"main",n:{ar:"الأزرق الملكي",en:"Royal blue",ru:"Королевский синий",fr:"Bleu royal",uz:"Qirollik koʻki",tr:"Kraliyet mavisi"},p:"#0B2559",pd:"#081B45",pdd:"#0A1F4D",...LT},
 {id:"crimson",g:"main",n:{ar:"الأحمر الملكي",en:"Royal red",ru:"Королевский красный",fr:"Rouge royal",uz:"Qirollik qizili",tr:"Kraliyet kırmızısı"},p:"#990000",pd:"#7a0000",pdd:"#5a0000",...LT},
 {id:"emerald",g:"main",n:{ar:"الأخضر الملكي",en:"Royal green",ru:"Королевский зелёный",fr:"Vert royal",uz:"Qirollik yashili",tr:"Kraliyet yeşili"},p:"#14532D",pd:"#0F3F22",pdd:"#0A2A17",...LT},
 {id:"darkgreen",g:"main",n:{ar:"الأخضر الملكي الغامق",en:"Dark royal green",ru:"Тёмный королевский зелёный",fr:"Vert royal foncé",uz:"Toʻq qirollik yashili",tr:"Koyu kraliyet yeşili"},p:"#0A3A1F",pd:"#072B17",pdd:"#041C0F",...LT},
 {id:"burgundy",g:"intl",n:{ar:"العنّابي",en:"Burgundy",ru:"Бордовый",fr:"Bourgogne",uz:"Toʻq qizil",tr:"Bordo"},p:"#800020",pd:"#640019",pdd:"#420010",...LT},
 {id:"purple",g:"intl",n:{ar:"البنفسجي الإمبراطوري",en:"Imperial purple",ru:"Императорский пурпур",fr:"Pourpre impérial",uz:"Imperator binafshasi",tr:"İmparatorluk moru"},p:"#4B2A7B",pd:"#3A2060",pdd:"#261540",...LT},
 {id:"turquoise",g:"intl",n:{ar:"الفيروزي العثماني",en:"Ottoman turquoise",ru:"Османская бирюза",fr:"Turquoise ottoman",uz:"Usmonli feruzasi",tr:"Osmanlı turkuazı"},p:"#00666E",pd:"#004F55",pdd:"#003438",...LT},
 {id:"cerulean",g:"intl",n:{ar:"الأزرق السماوي",en:"Cerulean",ru:"Лазурный",fr:"Bleu céruléen",uz:"Moviy",tr:"Gök mavisi"},p:"#005A8C",pd:"#00466D",pdd:"#002E48",...LT},
 {id:"copper",g:"intl",n:{ar:"النحاسي",en:"Copper",ru:"Медный",fr:"Cuivre",uz:"Mis rang",tr:"Bakır"},p:"#8A4528",pd:"#6C361F",pdd:"#472414",...LT},
 {id:"slate",g:"intl",n:{ar:"الرمادي الأردوازي",en:"Slate grey",ru:"Сланцевый серый",fr:"Gris ardoise",uz:"Shifer kulrangi",tr:"Arduvaz grisi"},p:"#334155",pd:"#273242",pdd:"#1A212C",...LT},
 {id:"night",g:"dark",dark:1,n:{ar:"الليلي",en:"Midnight",ru:"Полночь",fr:"Minuit",uz:"Tun",tr:"Gece yarısı"},p:"#1E3A8A",pd:"#152B66",pdd:"#0A1F4D",bg:"#0B1120",surf:"#111A2E",card:"#17223B",ink:"#E5E7EB",soft:"#A3AEC2",line:"#33415E"},
 {id:"onyx",g:"dark",dark:1,n:{ar:"الأسود الأنيق",en:"Onyx",ru:"Оникс",fr:"Onyx",uz:"Oniks",tr:"Oniks"},p:"#1F1F1F",pd:"#141414",pdd:"#0A0A0A",bg:"#121212",surf:"#1A1A1A",card:"#232323",ink:"#EDEDED",soft:"#A8A8A8",line:"#3A3A3A"}];
function applyTheme(id){const th=THEMES.find(x=>x.id===id)||THEMES.find(x=>x.id==="gold"),r=document.documentElement;S.theme=th.id;
 const set={"--pri":th.p,"--pri-d":th.pd,"--pri-dd":th.pdd,"--bg":th.bg,"--alt":th.alt||th.surf,"--card":th.card,"--ink":th.ink,"--soft":th.soft,"--line":th.line,"--head":th.dark?"#e8c66a":th.p,"--wm":th.dark?".05":".07","--wmf":th.dark?"brightness(0) invert(1)":"none"};
 for(const k in set)r.style.setProperty(k,set[k]);r.style.colorScheme=th.dark?"dark":"light";$("meta[name=theme-color]").content=th.p}

/* ---------- البدء ---------- */
S.lang=store.get("lang")||(navigator.language||"ar").slice(0,2);if(!LANGS.includes(S.lang))S.lang="en";
const pf=store.get("prefs");if(pf&&Array.isArray(pf.favs))S.prefs={favs:pf.favs};
if(new URLSearchParams(location.search).has("edit")){S.admin=true;const d=store.get("draft");if(d&&Array.isArray(d.items))Object.assign(S,d)}
S.items.forEach(i=>{const p=store.get("p_"+i.id);if(p)S.prog[i.id]=p});
applyTheme(store.get("theme")||"gold");
loadVids();render(1);hotLoad();
document.fonts&&document.fonts.ready.then(()=>{ticker.k="";ticker()});
}

/* «متاح الآن»: شريط أفقي يُمرَّر بالإصبع، ويتقدّم وحده بطاقةً بطاقة كل ٤ ثوانٍ.
   يتوقف عند اللمس أو مرور الفأرة ثم يعود بعد ٦ ثوانٍ، ولا يتحرك وهو خارج الشاشة أو مع خيار «تقليل الحركة». */
(function(){
 const RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;let idle=0,hover=false;
 const track=()=>document.querySelector(".feats");
 const cards=tr=>[...tr.children];
 const rtl=tr=>getComputedStyle(tr).direction==="rtl";
 const off=(tr,c)=>{const a=tr.getBoundingClientRect(),b=c.getBoundingClientRect();return rtl(tr)?b.right-a.right:b.left-a.left};
 const cur=tr=>{let k=0,m=1e9;cards(tr).forEach((c,n)=>{const d=Math.abs(off(tr,c));if(d<m){m=d;k=n}});return k};
 const go=(tr,n)=>{const c=cards(tr)[n];if(c)tr.scrollBy({left:off(tr,c),behavior:RM?"auto":"smooth"})};
 const dots=tr=>{const k=cur(tr);document.querySelectorAll(".fdots button").forEach((b,n)=>{if(n===k)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")})};
 const hold=()=>{idle=Date.now()};
 ["pointerdown","touchstart","wheel","keydown","focusin"].forEach(e=>document.addEventListener(e,ev=>{if(ev.target.closest&&ev.target.closest(".feats,.fdots"))hold()},{passive:true}));
 document.addEventListener("mouseover",e=>{hover=!!(e.target.closest&&e.target.closest(".feats"))},{passive:true});
 document.addEventListener("scroll",e=>{if(e.target.classList&&e.target.classList.contains("feats"))dots(e.target)},{capture:true,passive:true});
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-fd]");if(!b)return;const tr=track();if(tr){hold();go(tr,+b.dataset.fd)}});
 setInterval(()=>{const tr=track();if(RM||!tr||hover||document.hidden||Date.now()-idle<6000)return;
  const n=cards(tr).length;if(n<2||tr.scrollWidth<=tr.clientWidth+4)return;
  const r=tr.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const atEnd=Math.abs(tr.scrollLeft)+tr.clientWidth>=tr.scrollWidth-4;go(tr,atEnd?0:(cur(tr)+1)%n)},4000);
})();

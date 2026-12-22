import * as fb from "./fb.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const S={user:null,admin:false,prof:undefined,index:[],mine:[],pending:[],users:[],members:[],apps:[],tab:"",auth:"login",err:""};
let subs=[],run=0;
const BOSS=document.body.dataset.role==="admin"; // صفحة admin.html: عنوانها للمشرف العام، والصلاحية نفسها في firestore.rules
const KIND={add:"إضافة",edit:"تعديل",delete:"حذف"},STAT={pending:"بانتظار الموافقة",approved:"تمت الموافقة",rejected:"مرفوض"};
const USTAT={pending:"بانتظار الموافقة",active:"مفعّل",blocked:"موقوف"};
const MSG={"auth/invalid-credential":"البريد أو كلمة المرور غير صحيحة.","auth/wrong-password":"البريد أو كلمة المرور غير صحيحة.","auth/user-not-found":"البريد أو كلمة المرور غير صحيحة.","auth/email-already-in-use":"لهذا البريد حساب سابق. سجّل الدخول، أو استعد كلمة المرور.","auth/invalid-email":"اكتب البريد الإلكتروني كاملًا، مثل name@gmail.com.","auth/weak-password":"اختر كلمة مرور أقوى، من 8 أحرف على الأقل.","auth/password-does-not-meet-requirements":"اختر كلمة مرور أقوى، من 8 أحرف على الأقل.","auth/too-many-requests":"محاولات كثيرة متتالية. انتظر دقائق ثم حاول مجددًا.","auth/network-request-failed":"تعذّر الاتصال. تحقق من الإنترنت ثم حاول مجددًا.","auth/user-disabled":"هذا الحساب موقوف. تواصل مع المشرف العام.","permission-denied":"لا يملك حسابك صلاحية هذه العملية.","unavailable":"تعذّر الاتصال. تحقق من الإنترنت ثم حاول مجددًا.","gone":"عولج هذا الطلب أو سُحب من قبل.","novideo":"لم يعد هذا الفيديو موجودًا على المنصة.","nofile":"هذا الملف غير موجود أو ناقص.","full":"امتلأت قائمة الفيديوهات. احذف فيديوهات قديمة أولًا."};
const errText=e=>MSG[e&&e.code]||MSG[e&&e.message]||"لم تكتمل العملية. حاول مجددًا.";
const date=t=>{const d=t&&t.toDate?t.toDate():typeof t==="number"?new Date(t):null;return d?d.toLocaleDateString("ar-u-nu-latn",{day:"numeric",month:"long",year:"numeric"}):"الآن"};
const ms=t=>t&&t.toMillis?t.toMillis():Infinity;
// الفيديو: رمز يوتيوب (11 حرفًا)، أو gd:رمز الملف في جوجل درايف
const gd=y=>{const m=/^gd:([\w-]{20,80})(?::([\w-]{5,60}))?$/.exec(y||"");return m&&{id:m[1],key:m[2]||"",q:m[2]?"?resourcekey="+m[2]:""}};
const thumb=y=>{const g=gd(y);return g?`https://lh3.googleusercontent.com/d/${g.id}=w640`:`https://i.ytimg.com/vi/${esc(y)}/mqdefault.jpg`};
const vidLink=y=>{const g=gd(y);return g?`https://drive.google.com/file/d/${g.id}/view${g.q}`:y?"https://youtu.be/"+esc(y):""};
const quizOf=v=>{try{return v.quiz?JSON.parse(v.quiz):[]}catch(e){return[]}};
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.append(d);$("#say").textContent=m;setTimeout(()=>d.remove(),3200)}
function vidId(u){u=String(u||"").trim();if(/^[\w-]{11}$/.test(u))return u;let x;try{x=new URL(/^https?:/i.test(u)?u:"https://"+u)}catch(e){return""}
 const h=x.hostname.replace(/^(www|m|music)\./,""),p=x.pathname.split("/");let id="";
 if(h==="drive.google.com"||h==="drive.usercontent.google.com"){const i=p.indexOf("d"),k=x.searchParams.get("resourcekey")||"";id=p.includes("folders")?"":p[1]==="file"&&i>0?p[i+1]:x.searchParams.get("id");const y="gd:"+(id||"")+(/^[\w-]{5,60}$/.test(k)?":"+k:"");return gd(y)?y:""}
 if(h==="youtu.be")id=p[1];else if(h==="youtube.com"||h==="youtube-nocookie.com")id=p[1]==="watch"?x.searchParams.get("v"):["embed","shorts","live","v"].includes(p[1])?p[2]:"";
 return /^[\w-]{11}$/.test(id||"")?id:""}

/* ---------- الدخول ---------- */
fb.onUser(start);
async function start(u){
 if(S.reg)return;
 const n=++run;subs.forEach(f=>f());subs=[];Object.assign(S,{user:u,admin:false,prof:undefined,index:[],mine:[],pending:[],users:[],members:[],apps:[],tab:"",err:""});closeModal();
 $("#out").hidden=!u;if(!u)return draw();S.auth="login";
 $("#app").innerHTML=`<p class="muted">جارٍ التحميل…</p>`;
 const bad=e=>{if(n!==run||!fb.me())return;S.err=errText(e);draw()};
 const on=k=>v=>{if(n===run){S[k]=v;draw()}};
 try{S.admin=await fb.isAdmin()}catch(e){return bad(e)}
 if(n!==run)return;
 if(S.admin)subs.push(fb.watchPending(on("pending"),bad),fb.watchUsers(on("users"),bad),fb.watchMembers(on("members"),bad),fb.watchApps(on("apps"),bad),fb.watchIndex(on("index"),bad));
 else{let opened=false;subs.push(fb.watchProfile(async p=>{if(n!==run)return;
   if(!p&&S.prof===undefined&&S.fresh&&u.displayName){S.fresh=false;S.prof=null;try{await fb.createProfile(u.displayName.trim().slice(0,80))}catch(e){bad(e)}return}
   S.prof=p;draw();
   if(p&&p.status==="active"&&!opened){opened=true;subs.push(fb.watchMine(on("mine"),bad),fb.watchIndex(on("index"),bad))}},bad))}
}
const card=(h,b)=>`<section class="panel tcard"><h1>${h}</h1>${b}</section>`;
const field=(l,a,h="")=>`<label>${l}<input ${a}>${h?`<span class="hint">${h}</span>`:""}</label>`;
function vAuth(){const r=S.auth==="register",f=S.auth==="reset";
 return card(r?"طلب حساب معلم":f?"استعادة كلمة المرور":BOSS?"دخول المشرف العام":"دخول المعلمين",
 `${r?`<p class="notice">يصل طلبك إلى المشرف العام، ولا تستطيع الدخول بصفتك معلمًا إلا بعد موافقته.</p>`:""}<form class="fm one" id="${S.auth}F">${r?field("الاسم كما يظهر للطلاب",`name="name" required minlength="2" maxlength="80" autocomplete="name"`):""}
 ${field("البريد الإلكتروني",`name="email" type="email" required dir="ltr" autocomplete="username"`)}
 ${f?"":field("كلمة المرور",`name="pass" type="password" required minlength="${r?8:1}" dir="ltr" autocomplete="${r?"new-password":"current-password"}"`,r?"8 أحرف على الأقل. لا تستعمل كلمة مرور بريدك.":"")}
 <p class="ferr" role="alert"></p><button class="btn">${r?"إرسال الطلب":f?"إرسال رابط الاستعادة":"دخول"}</button></form>
 <div class="acts tl">${S.auth==="login"?`${BOSS?"":`<button class="lk2" data-a="auth" data-v="register">طلب حساب معلم</button>`}<button class="lk2" data-a="auth" data-v="reset">نسيت كلمة المرور</button>`:`<button class="lk2" data-a="auth" data-v="login">لدي حساب</button>`}</div>`)}
const vWait=()=>card("حسابك بانتظار الموافقة",`<p>وصل طلبك إلى المشرف العام. تفتح لك هذه الصفحة تلقائيًا بعد الموافقة، ثم تستطيع إضافة الفيديوهات.</p>`);
const vBlocked=()=>card("الحساب موقوف",`<p>لا يستطيع هذا الحساب إضافة الفيديوهات الآن. تواصل مع المشرف العام.</p>`);

/* ---------- اللوحات ---------- */
const tabs=a=>`<div class="filters" role="group" aria-label="الأقسام">${a.map(([k,l,n])=>`<button class="chip" data-a="tab" data-v="${k}" aria-pressed="${S.tab===k}">${l}${n?` <b class="cnt">${n}</b>`:""}</button>`).join("")}</div>`;
const empty=m=>`<div class="panel empty"><p>${m}</p></div>`;
const row=(v,tag,acts,extra="")=>`<article class="vr"><img src="${v.yt?thumb(v.yt):"logo-sm.webp"}" ${v.yt?"":`style="object-fit:contain"`} alt="" loading="lazy" width="320" height="180"><div><h3>${esc(v.title)}</h3><p class="muted">${[v.level,v.teacher||v.name,date(v.ts)].filter(Boolean).map(esc).join(" · ")}</p>${tag}${v.mem?`<span class="tag">للأعضاء فقط</span>`:""}${extra}<div class="acts">${acts}</div></div></article>`;
const btn=(a,id,l,c="line")=>`<button class="btn sm ${c}" data-a="${a}" data-i="${esc(id)}">${l}</button>`;
const head=(h,p)=>`<div class="sh"><div><h1>${h}</h1><p>${p}</p></div><button class="btn" data-a="add">إضافة فيديو</button></div>`;
const qTag=n=>n?`<span class="tag">${n===1?"سؤال واحد":n===2?"سؤالان":n<=10?n+" أسئلة":n+" سؤالًا"}</span>`:"";
function vTeacher(){S.tab=S.tab||"mine";const u=S.user.uid,vids=S.index.filter(v=>v.uid===u),req=[...S.mine].sort((a,b)=>ms(b.ts)-ms(a.ts)).slice(0,60),wait=new Map(S.mine.filter(r=>r.status==="pending"&&r.videoId).map(r=>[r.videoId,r]));
 return head(`أهلًا، ${esc(S.prof.name)}`,"كل إضافة أو تعديل أو حذف يصل إلى المشرف العام، ويظهر للطلاب بعد موافقته.")+tabs([["mine","فيديوهاتي المنشورة",vids.length],["req","طلباتي",S.mine.filter(r=>r.status==="pending").length]])+
 (S.tab==="mine"?(vids.length?`<div class="vrs">${vids.map(v=>{const w=wait.get(v.id);return row(v,qTag(v.qn)+(w?`<span class="tag gold">طلب ${KIND[w.kind]} بانتظار الموافقة</span>`:""),w?"":btn("edit",v.id,"تعديل")+btn("askDel",v.id,"طلب حذف"))}).join("")}</div>`:empty("لا توجد فيديوهات منشورة لك بعد. أضف أول فيديو، وسيظهر هنا بعد الموافقة."))
 :(req.length?`<div class="vrs">${req.map(r=>row(r,`<span class="tag">${KIND[r.kind]}</span><span class="tag ${r.status==="rejected"?"red":r.status==="pending"?"gold":""}">${STAT[r.status]}</span>`,r.status==="pending"?btn("withdraw",r.id,"سحب الطلب"):"",r.note?`<p>سبب الرفض: ${esc(r.note)}</p>`:"")).join("")}</div>`:empty("لم ترسل أي طلب بعد.")))}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("#ftb");if(a&&S.admin){e.preventDefault();fb.openTube(a.href)}});
const newApps=k=>S.apps.filter(a=>a.kind===k&&a.status==="new").length;
const MODE={online:"عبر الإنترنت",onsite:"حضوريًا في المعهد"},DOC={passport:"جواز السفر",visa:"التأشيرة",cv:"السيرة الذاتية",cert:"المؤهلات والشهادات"};
const EXT={"application/pdf":"pdf","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","image/jpeg":"jpg"};
const filesOf=a=>{try{return JSON.parse(a.files).filter(f=>EXT[f.type]&&Number.isInteger(f.from)&&Number.isInteger(f.n))}catch(e){return[]}};
function vApps(k){const L=S.apps.filter(a=>a.kind===k).sort((a,b)=>(a.status!=="new")-(b.status!=="new")||ms(b.ts)-ms(a.ts));
 return L.length?`<div class="res">${L.map(a=>{const n=filesOf(a).length;return `<div class="ri ur ap"><div><b>${esc(a.name)}</b><small>${[a.nation,k==="student"?MODE[a.mode]:a.qual,date(a.ts)].filter(Boolean).map(esc).join(" · ")}</small></div>${n?`<span class="tag">مرفقات: ${n}</span>`:""}<span class="tag ${a.status==="new"?"gold":""}">${a.status==="new"?"جديد":"تمت المراجعة"}</span><div class="acts">${btn("app",a.id,"عرض الطلب","")}</div></div>`}).join("")}</div>`:empty(k==="student"?"لا توجد طلبات التحاق بعد.":"لا توجد طلبات انضمام بعد.")}
function appModal(a){const s=a.kind==="student",n=String(a.phone).replace(/\D/g,"").replace(/^00/,""),F=filesOf(a),r=(l,v)=>v?`<dt>${l}</dt><dd dir="auto">${esc(v)}</dd>`:"";
 modal(`<h2>${esc(a.name)}</h2><dl class="dl">${r("الجنسية",a.nation)}${r("العمر",a.age)}${s?r("محل السكن",a.city)+r("طريقة الدراسة",MODE[a.mode]):r("المؤهل الدراسي",a.qual)+r("سنوات الخبرة",String(a.exp))}${r("الهاتف",a.phone)}${r("البريد",a.email)}${r("لغة المتقدم",a.lang)}${r("تاريخ الطلب",date(a.ts))}</dl>
 <div><h3>المرفقات</h3>${F.length?F.map((f,i)=>`<div class="fr"><div><b>${esc(DOC[f.d]||"ملف")}</b><small dir="auto">${esc(f.name)}</small></div><button class="btn line sm" data-a="file" data-i="${esc(a.id)}" data-n="${i}">تنزيل</button></div>`).join(""):`<p class="muted">لم يُرفق أي ملف.</p>`}</div>
 <p class="ferr" role="alert"></p><div class="acts"><a class="btn" href="https://wa.me/${n}" target="_blank" rel="noopener">واتساب</a>${a.email?`<a class="btn line" href="mailto:${encodeURIComponent(a.email)}">بريد</a>`:""}${btn("mark",a.id,a.status==="new"?"تمت المراجعة":"إعادته جديدًا")}${btn("dropApp",a.id,"حذف")}<button class="btn line sm" data-a="close">إغلاق</button></div>`)}
const people=u=>`<div class="ri ur"><div><b>${esc(u.name)}</b><small dir="ltr">${esc(u.email)}</small>${u.nation?`<small>${esc(u.nation)}</small>`:""}</div><span class="tag ${u.status==="pending"?"gold":u.status==="blocked"?"red":""}">${USTAT[u.status]||""}</span><div class="acts">${u.status==="active"?btn("block",u.id,"إيقاف"):btn("activate",u.id,u.status==="pending"?"قبول":"تفعيل","")}${u.status==="pending"||(u.nation&&u.status==="blocked")?btn("dropUser",u.id,u.status==="pending"?"رفض":"حذف"):""}</div></div>`;
const col=()=>S.tab==="members"?"members":"users"; // القائمة المفتوحة: معلمون أو أعضاء
function vAdmin(){S.tab=S.tab||"pending";const U=[...S.users].sort((a,b)=>(a.status!=="pending")-(b.status!=="pending")||ms(b.ts)-ms(a.ts)),P=[...S.pending].sort((a,b)=>ms(a.ts)-ms(b.ts)),nu=U.filter(u=>u.status==="pending").length,ML=[...S.members].sort((a,b)=>(a.status!=="pending")-(b.status!=="pending")||ms(b.ts)-ms(a.ts)),nm=ML.filter(u=>u.status==="pending").length;
 return head("لوحة المشرف العام","راجع فيديوهات المعلمين والحسابات الجديدة وطلبات الالتحاق بالمعهد.")+tabs([["pending","طلبات الفيديو",P.length],["videos","الفيديوهات المنشورة",S.index.length],["users","حسابات المعلمين",nu],["members","أعضاء الطلاب",nm],["student","طلاب جدد",newApps("student")],["teacher","معلمون جدد",newApps("teacher")]])+
 (S.tab==="pending"?(P.length?`<div class="vrs">${P.map(r=>row(r,`<span class="tag ${r.kind==="delete"?"red":"gold"}">طلب ${KIND[r.kind]}</span>${qTag(quizOf(r).length)}`,btn("review",r.id,"مراجعة","")+btn("reject",r.id,"رفض"))).join("")}</div>`:empty("لا توجد طلبات بانتظارك."))
 :S.tab==="student"||S.tab==="teacher"?vApps(S.tab)
 :S.tab==="members"?(ML.length?`<div class="res">${ML.map(people).join("")}</div>`:empty("لم يطلب أي طالب العضوية بعد. الزائر يتصفح المنصة دون حساب، ولا يظهر هنا."))
 :S.tab==="videos"?(S.index.length?`<div class="vrs">${S.index.map(v=>row(v,qTag(v.qn),btn("edit",v.id,"تعديل")+btn("del",v.id,"حذف"))).join("")}</div>`:empty("لا توجد فيديوهات منشورة بعد."))
 :(U.length?`${nu?`<p class="notice" style="margin-bottom:14px">اقبل من تعرفه فقط. تأكد من المعلم بنفسك، عبر واتساب مثلًا، أنه هو من أنشأ الحساب.</p>`:""}<div class="res">${U.map(people).join("")}</div>`:empty("لم يسجّل أي معلم بعد. أرسل إليهم رابط هذه الصفحة ليُنشئوا حساباتهم.")))}
function draw(){const u=S.user,y=scrollY;
 $("#app").innerHTML=S.err?card("تعذّر فتح اللوحة",`<p>${esc(S.err)}</p><button class="btn" data-a="reload">إعادة المحاولة</button>`):!u?vAuth():S.admin?vAdmin():S.prof===undefined?`<p class="muted">جارٍ التحميل…</p>`:S.prof===null?vName():S.prof.status==="active"?vTeacher():S.prof.status==="blocked"?vBlocked():vWait();
 scrollTo(0,y)}
const vName=()=>card("طلب حساب معلم",`<p>ليس لهذا البريد حساب معلم. إن كنت معلمًا، فأرسل طلبك إلى المشرف العام.</p><form class="fm one" id="nameF">${field("الاسم كما يظهر للطلاب",`name="name" required minlength="2" maxlength="80" value="${esc(S.user.displayName||"")}"`)}<p class="ferr" role="alert"></p><button class="btn">إرسال الطلب</button></form>`);

/* ---------- النوافذ ---------- */
let back=null;
function modal(h){back=document.activeElement;$("#ov").innerHTML=`<div class="ov" role="dialog" aria-modal="true"><div class="md">${h}</div></div>`;const f=$("#ov input,#ov textarea,#ov button");if(f)f.focus()}
function closeModal(){if(!$("#ov").innerHTML)return;$("#ov").innerHTML="";if(back&&back.isConnected)back.focus()}
function confirmBox(h,p,l,fn,input=""){modal(`<h2>${h}</h2><p>${p}</p>${input}<p class="ferr" role="alert"></p><div class="acts"><button class="btn" id="yes">${l}</button><button class="btn line" data-a="close">إلغاء</button></div>`);
 $("#yes").onclick=e=>busy(e.target,async()=>{await fn();closeModal()})}
async function busy(b,fn){const box=b.closest("form,.md,.panel")||document,er=box.querySelector(".ferr");if(er)er.textContent="";b.disabled=true;
 try{await fn()}catch(e){const m=errText(e);if(er)er.textContent=m;else toast(m)}finally{b.disabled=false}}
const player=y=>`<div class="yt"><iframe src="${gd(y)?`https://drive.google.com/file/d/${gd(y).id}/preview${gd(y).q}`:`https://www.youtube-nocookie.com/embed/${esc(y)}?rel=0&playsinline=1`}" title="معاينة الفيديو" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
// صورة الملف لا تُفتح إلا إذا كان مشاركًا مع الجميع، فنعرف بها هل يراه الطلاب
function checkOpen(el,y){const g=gd(y);if(!el||!g||g.key)return;const i=new Image(),say=(c,m)=>{if(el.isConnected&&el.dataset.y===y)el.innerHTML=`<p class="${c}">${m}</p>`};el.dataset.y=y;
 i.onload=()=>say("hint","الفيديو مفتوح، ويستطيع الطلاب مشاهدته.");
 i.onerror=()=>say("notice","قد لا يفتح هذا الفيديو للطلاب. في جوجل درايف اضغط «مشاركة»، ثم اختر «أي شخص لديه الرابط». وإن رفعته قبل قليل، فانتظر حتى تنتهي معالجته.");
 i.referrerPolicy="no-referrer";i.src=thumb(y)}
const optRow=(n,m,o,a)=>`<div class="or"><input type="radio" name="a${n}" value="${m}" ${a===m?"checked":""} aria-label="الإجابة الصحيحة"><input type="text" name="o" maxlength="200" value="${esc(o)}" placeholder="الإجابة ${m+1}${m>1?" (اختيارية)":""}" aria-label="الإجابة ${m+1}"></div>`;
let qc=0;
const qBox=q=>{const n=qc++;q=q||{q:"",o:[],a:0};return `<fieldset class="qb"><legend>سؤال</legend><input type="text" name="q" maxlength="300" value="${esc(q.q)}" placeholder="نص السؤال" aria-label="نص السؤال">${[0,1,2,3].map(m=>optRow(n,m,q.o[m]||"",q.a)).join("")}<button type="button" class="lk2" data-a="qDel">حذف السؤال</button></fieldset>`};
function videoForm(v){const ed=!!(v&&v.id),levels=[...new Set(S.index.map(x=>x.level).filter(Boolean))];v=v||{};
 modal(`<h2>${ed?"تعديل الفيديو":"إضافة فيديو"}</h2><form class="fm" id="vidF" data-i="${esc(v.id||"")}">
 <label class="f">رابط الفيديو من يوتيوب أو جوجل درايف<input name="url" required dir="ltr" inputmode="url" value="${vidLink(v.yt)}" placeholder="https://…"><span class="hint">في يوتيوب: اختر «غير مدرج» أو «عام»، ولا تختر «خاص». في جوجل درايف: اضغط «مشاركة»، ثم اختر «أي شخص لديه الرابط».</span></label>
 <div class="f" id="pre"></div>
 <label>عنوان الدرس<input name="title" required minlength="2" maxlength="150" value="${esc(v.title)}"></label>
 <label>المستوى أو الكتاب<input name="level" maxlength="60" list="lvls" value="${esc(v.level)}"><datalist id="lvls">${levels.map(l=>`<option value="${esc(l)}">`).join("")}</datalist></label>
 <label class="f">من يشاهد الفيديو؟<select name="mem"><option value="">الجميع: الزوار والأعضاء</option><option value="1" ${v.mem?"selected":""}>الأعضاء المقبولون فقط</option></select></label>
 <label class="f">وصف قصير (اختياري)<textarea name="desc" maxlength="600">${esc(v.desc)}</textarea></label>
 <div class="f"><h3>أسئلة بعد الفيديو (اختيارية)</h3><p class="hint">اكتب السؤال وإجاباته، وحدّد الدائرة بجانب الإجابة الصحيحة.</p><div id="qs">${quizOf(v).map(qBox).join("")}</div><button type="button" class="btn line sm" data-a="qAdd">إضافة سؤال</button></div>
 <label class="ck f"><input type="checkbox" name="ok" required> من يظهر في الفيديو من الطلاب، أو وليّ أمر من كان منهم قاصرًا، موافق على نشره.</label>
 <p class="ferr f" role="alert"></p><div class="acts f"><button class="btn">${S.admin?"نشر":"إرسال للموافقة"}</button><button type="button" class="btn line" data-a="close">إلغاء</button></div></form>`);preview()}
function preview(){const i=$("#vidF [name=url]"),id=vidId(i.value);const p=$("#pre"),k=id||(/\/folders\//.test(i.value)?"f":i.value.trim()?"x":"");if(p.dataset.y===k)return;p.dataset.y=k;p.innerHTML=id?player(id)+`<div class="gc" role="status"></div>`:k?`<p class="ferr">${k==="f"?"هذا رابط مجلد. افتح الفيديو نفسه في جوجل درايف وانسخ رابطه.":"هذا ليس رابط فيديو من يوتيوب أو جوجل درايف."}</p>`:"";checkOpen(p.querySelector(".gc"),id)}
function readQuiz(){const out=[];for(const [k,f] of $$("#qs fieldset").entries()){const q=f.querySelector("[name=q]").value.trim(),os=[...f.querySelectorAll("[name=o]")].map(x=>x.value.trim()),c=f.querySelector("[type=radio]:checked"),a=c?+c.value:-1;
  if(!q&&!os.some(Boolean))continue;
  if(!q)return{err:`اكتب نص السؤال ${k+1}.`};if(os.filter(Boolean).length<2)return{err:`أضف إجابتين على الأقل للسؤال ${k+1}.`};if(a<0||!os[a])return{err:`حدّد الإجابة الصحيحة للسؤال ${k+1}.`};
  out.push({q,o:os.filter(Boolean),a:os.slice(0,a).filter(Boolean).length})}
 const s=out.length?JSON.stringify(out):"";return s.length>12000?{err:"الأسئلة طويلة جدًا. اختصرها أو قلّل عددها."}:{quiz:s}}
function review(r){const q=quizOf(r),old=r.videoId&&S.index.find(v=>v.id===r.videoId);
 modal(`<h2>طلب ${KIND[r.kind]}</h2>${player(r.yt)}<div class="gc" role="status"></div><div><h3>${esc(r.title)}</h3><p class="muted">${[r.level,r.name,date(r.ts)].filter(Boolean).map(esc).join(" · ")}</p><p class="muted">يشاهده: ${r.mem?"الأعضاء فقط":"الجميع"}</p>${r.desc?`<p>${esc(r.desc)}</p>`:""}</div>${r.kind==="edit"&&old?`<p class="notice">المنشور الآن: ${esc(old.title)}${old.yt&&old.yt!==r.yt?" — وتغيّر الفيديو نفسه":""}</p>`:""}
 ${r.kind==="delete"?`<p class="notice">بعد الموافقة يختفي هذا الفيديو وأسئلته من المنصة، ويبقى ملفه الأصلي في مكانه.</p>`:q.length?`<ol class="qv">${q.map(x=>`<li>${esc(x.q)}<ul>${x.o.map((o,m)=>`<li>${m===x.a?`<b>${esc(o)} ✓</b>`:esc(o)}</li>`).join("")}</ul></li>`).join("")}</ol>`:""}
 <p class="ferr" role="alert"></p><div class="acts"><button class="btn" id="yes">${r.kind==="delete"?"الموافقة على الحذف":"موافقة ونشر"}</button><button class="btn line" data-a="reject" data-i="${esc(r.id)}">رفض</button><button class="btn line" data-a="close">إغلاق</button></div>`);
 checkOpen($(".md .gc"),r.yt);
 $("#yes").onclick=e=>busy(e.target,async()=>{await fb.approve(r.id);closeModal();toast(r.kind==="delete"?"حُذف الفيديو من المنصة":"نُشر للطلاب")})}

/* ---------- الأحداث ---------- */
const find=(k,id)=>S[k].find(x=>x.id===id);
const ACT={
 auth:b=>{S.auth=b.dataset.v;draw()},tab:b=>{S.tab=b.dataset.v;draw()},close:closeModal,logout:()=>fb.logout(),reload:()=>location.reload(),
 add:()=>videoForm(),edit:b=>busy(b,async()=>{const v=await fb.getVideo(b.dataset.i);if(!v)throw Error("novideo");videoForm(v)}),
 qAdd:()=>{if($$("#qs fieldset").length>=15)return toast("الحد الأعلى 15 سؤالًا");$("#qs").insertAdjacentHTML("beforeend",qBox());$("#qs fieldset:last-child [name=q]").focus()},qDel:b=>b.closest("fieldset").remove(),
 askDel:b=>{const v=find("index",b.dataset.i);confirmBox("طلب حذف الفيديو",`يبقى «${esc(v.title)}» ظاهرًا للطلاب حتى يوافق المشرف العام على حذفه.`,"إرسال الطلب",async()=>{const d=v.mem?await fb.getVideo(v.id):v;if(!d)throw Error("novideo");await fb.sendRequest("delete",v.id,d,S.prof.name);toast("أُرسل الطلب")})},
 withdraw:b=>confirmBox("سحب الطلب","لن يصل هذا الطلب إلى المشرف العام.","سحب الطلب",()=>fb.withdraw(b.dataset.i)),
 review:b=>review(find("pending",b.dataset.i)),
 reject:b=>{const r=find("pending",b.dataset.i);if(r)confirmBox("رفض الطلب",`«${esc(r.title)}» من ${esc(r.name)}`,"رفض",()=>fb.reject(r.id,$("#why").value.trim()),`<label class="fm one">سبب الرفض، ويراه المعلم (اختياري)<input id="why" class="sel" maxlength="300"></label>`)},
 del:b=>{const v=find("index",b.dataset.i);confirmBox("حذف الفيديو",`يختفي «${esc(v.title)}» وأسئلته من المنصة الآن، ويبقى ملفه الأصلي في مكانه.`,"حذف",()=>fb.publish("delete",v.id,v))},
 app:b=>{const a=find("apps",b.dataset.i);if(a)appModal(a)},
 file:b=>busy(b,async()=>{const a=find("apps",b.dataset.i),f=filesOf(a)[+b.dataset.n],parts=await fb.getFile(a.id,f),l=document.createElement("a");l.href=URL.createObjectURL(new Blob(parts,{type:f.type}));l.download=`${DOC[f.d]||"ملف"} - ${a.name}`.replace(/[\\/:*?"<>|]/g,"")+"."+EXT[f.type];l.click();setTimeout(()=>URL.revokeObjectURL(l.href),9000)}),
 mark:b=>busy(b,async()=>{const a=find("apps",b.dataset.i);await fb.markApp(a.id,a.status==="new"?"done":"new");closeModal()}),
 dropApp:b=>{const a=find("apps",b.dataset.i);confirmBox("حذف الطلب",`تُحذف بيانات ${esc(a.name)} ومرفقاته نهائيًا، ولا يمكن استعادتها.`,"حذف نهائي",()=>fb.removeApp(a.id))},
 activate:b=>busy(b,()=>fb.setStatus(b.dataset.i,"active",col())),
 block:b=>{const c=col(),u=find(c,b.dataset.i);confirmBox("إيقاف الحساب",c==="members"?`لن يستطيع ${esc(u.name)} مشاهدة فيديوهات الأعضاء. يبقى له تصفح المنصة زائرًا.`:`لن يستطيع ${esc(u.name)} إرسال طلبات جديدة. تبقى فيديوهاته المنشورة.`,"إيقاف",()=>fb.setStatus(u.id,"blocked",c))},
 dropUser:b=>{const c=col(),u=find(c,b.dataset.i);if(c==="members")return confirmBox(u.status==="pending"?"رفض العضوية":"حذف العضوية",u.status==="pending"?`يُحذف طلب ${esc(u.name)}، ويستطيع إرساله مجددًا.`:`تُحذف عضوية ${esc(u.name)} وتقدّمه المحفوظ، ولا يمكن استعادتهما.`,u.status==="pending"?"رفض":"حذف",()=>fb.removeMember(u.id));confirmBox("رفض الحساب",`يُحذف طلب ${esc(u.name)}، ويستطيع إرساله مجددًا.`,"رفض",()=>fb.removeUser(u.id))}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&ACT[b.dataset.a])ACT[b.dataset.a](b)});
document.addEventListener("error",e=>{const i=e.target;if(i.tagName==="IMG"&&i.src.includes("lh3.googleusercontent.com")){i.src="logo-sm.webp";i.style.objectFit="contain"}},true);
document.addEventListener("input",e=>{if(e.target.name==="url")preview()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#vidF"))closeModal()});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target,g=k=>String(new FormData(f).get(k)||"").trim(),b=f.querySelector("button:not([type=button])");
 busy(b,async()=>{
  if(f.id==="loginF")await fb.login(g("email"),f.pass.value);
  if(f.id==="registerF"){S.reg=true;try{await fb.register(g("name"),g("email"),f.pass.value);S.fresh=true}finally{S.reg=false;if(fb.me())start(fb.me())}}
  if(f.id==="resetF"){try{await fb.resetPassword(g("email"))}catch(x){if(x.code!=="auth/user-not-found")throw x}toast("إن كان لهذا البريد حساب، فستصله رسالة الاستعادة");S.auth="login";draw()}
  if(f.id==="nameF")await fb.createProfile(g("name"));
  if(f.id==="vidF"){const er=f.querySelector(".ferr.f"),yt=vidId(g("url")),q=readQuiz(),id=f.dataset.i;
   if(!yt){er.textContent="ألصق رابط فيديو من يوتيوب أو جوجل درايف.";return f.url.focus()}if(q.err){er.textContent=q.err;return}
   const v={title:g("title"),yt,level:g("level"),desc:g("desc"),quiz:q.quiz,mem:!!g("mem")};
   if(S.admin)await fb.publish(id?"edit":"add",id,{...v,teacher:"معهد جسر الفصحى"});else await fb.sendRequest(id?"edit":"add",id,v,S.prof.name);
   closeModal();toast(S.admin?"نُشر للطلاب":"أُرسل إلى المشرف العام");if(!S.admin){S.tab="req";draw()}}})});
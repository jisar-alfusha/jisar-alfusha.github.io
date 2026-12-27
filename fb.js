// الاتصال بـ Firebase: الحسابات وطلبات الفيديو. الصلاحيات نفسها مفروضة في firestore.rules
import {initializeApp} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import * as A from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import * as F from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
const app=initializeApp(window.JISR_FB),auth=A.getAuth(app),db=F.getFirestore(app);
auth.languageCode="ar";export const setLang=l=>{auth.languageCode=l};
const ref=(c,id)=>F.doc(db,c,id),INDEX=["public","index"];
const rows=s=>s.docs.map(d=>({id:d.id,...d.data()}));
const parse=s=>{try{return s&&s.exists()?JSON.parse(s.data().json)||[]:[]}catch(e){return[]}};

/* الحسابات */
export const me=()=>auth.currentUser;
export const onUser=f=>A.onAuthStateChanged(auth,f);
export const login=(e,p)=>A.signInWithEmailAndPassword(auth,e,p);
export const logout=()=>A.signOut(auth);
/* فتح فصحى تيوب وزوم الفصحى للمالك وهو مسجَّل فيهما: تذكرة تُستعمل مرة واحدة خلال دقيقتين، ولا يخرج رمز الحساب في الرابط */
export async function openTube(href){
 const w=window.open("","_blank"),u=new URL(href),zoom=/^zoom-/.test(u.host);let to=href;if(w){w.opener=null;if(zoom)try{w.document.body.innerHTML='<p dir="auto" style="font:20px sans-serif;text-align:center;margin-top:35vh">جارٍ فتح زوم الفصحى… قد يستغرق ذلك دقيقة</p>'}catch(e){}}
 try{const r=await fetch(u.origin+(zoom?"/api/auth/owner-ticket":"/api/owner-ticket"),{method:"POST",body:await auth.currentUser.getIdToken(),signal:AbortSignal.timeout(zoom?75000:9000)}),j=await r.json();
  if(r.ok&&j.ticket)to=zoom?`${u.origin}/app#o=${j.ticket}`:`${u.origin}/#o=${j.ticket}&r=${u.hash.slice(1)||"home"}`}catch(e){}
 (w||window).location.href=to}
export const resetPassword=e=>A.sendPasswordResetEmail(auth,e);
export async function register(name,e,p){const c=await A.createUserWithEmailAndPassword(auth,e,p);await A.updateProfile(c.user,{displayName:name})}
export async function isAdmin(){try{await F.getDoc(ref("meta","admin"));return true}catch(e){if(e.code==="permission-denied")return false;throw e}}
export const createProfile=name=>F.setDoc(ref("users",me().uid),{name,email:me().email,status:"pending",ts:F.serverTimestamp()});
export const setStatus=(uid,status,col="users")=>F.updateDoc(ref(col,uid),{status});
export const removeUser=uid=>F.deleteDoc(ref("users",uid));
export async function getProfile(){const s=await F.getDoc(ref("users",me().uid));return s.exists()?s.data():null}

/* عضوية الطلاب وتقدّمهم */
export const createMember=(name,nation)=>F.setDoc(ref("members",me().uid),{name,nation,email:me().email,status:"pending",ts:F.serverTimestamp()});
export const watchMember=(f,err)=>F.onSnapshot(ref("members",me().uid),s=>f(s.exists()?s.data():null),err);
export const watchMembers=(f,err)=>F.onSnapshot(F.collection(db,"members"),s=>f(rows(s)),err);
export async function removeMember(uid){const b=F.writeBatch(db);b.delete(ref("members",uid));b.delete(ref("progress",uid));await b.commit()}
export async function getProgress(){const s=await F.getDoc(ref("progress",me().uid));return s.exists()?s.data().json:""}
export const saveProgress=json=>F.setDoc(ref("progress",me().uid),{json,ts:F.serverTimestamp()});

/* المتابعة الفورية */
export const watchProfile=(f,err)=>F.onSnapshot(ref("users",me().uid),s=>f(s.exists()?s.data():null),err);
export const watchUsers=(f,err)=>F.onSnapshot(F.collection(db,"users"),s=>f(rows(s)),err);
export const watchIndex=(f,err)=>F.onSnapshot(ref(...INDEX),s=>f(parse(s)),err);
export const watchMine=(f,err)=>F.onSnapshot(F.query(F.collection(db,"requests"),F.where("uid","==",me().uid)),s=>f(rows(s)),err);
export const watchPending=(f,err)=>F.onSnapshot(F.query(F.collection(db,"requests"),F.where("status","==","pending")),s=>f(rows(s)),err);
/* a code works on one phone only, so each kind of device keeps its own; `code` is the one saved before 2026-12-27 evening, from the owner's Android phone */
const DEV=()=>{const u=navigator.userAgent;return /iPhone|iPod/.test(u)?"iphone":/iPad/.test(u)||(/Mac OS X/.test(u)&&navigator.maxTouchPoints>1)?"ipad":/Android/.test(u)?"android":"pc"};
export async function getBooksKey(){try{const s=await F.getDoc(ref("meta","books")),d=s.exists()?s.data():{},k=DEV();return String(d[k]||(k==="android"&&d.code)||"")}catch(e){return ""}}
export const setBooksKey=code=>F.setDoc(ref("meta","books"),{[DEV()]:code},{merge:true});
export async function getVideo(id){const s=await F.getDoc(ref("videos",id));return s.exists()?{id,...s.data()}:null}

/* طلبات المعلم */
export const sendRequest=(kind,videoId,v,name)=>F.addDoc(F.collection(db,"requests"),{kind,videoId,title:v.title,yt:v.yt,level:v.level||"",desc:v.desc||"",quiz:v.quiz||"",mem:!!v.mem,uid:me().uid,name,status:"pending",ts:F.serverTimestamp()});
export const withdraw=id=>F.deleteDoc(ref("requests",id));

/* طلبات الالتحاق والانضمام: للمشرف العام وحده */
export const watchApps=(f,err)=>F.onSnapshot(F.collection(db,"applications"),s=>f(rows(s)),err);
export const markApp=(id,status)=>F.updateDoc(ref("applications",id),{status});
const files=id=>F.getDocs(F.collection(db,"applications",id,"files"));
export async function getFile(id,m){const s=await files(id),p=new Map(s.docs.map(d=>[+d.id,d.data().data.toUint8Array()])),a=[];for(let i=m.from;i<m.from+m.n;i++){if(!p.has(i))throw Error("nofile");a.push(p.get(i))}return a}
export async function removeApp(id){const s=await files(id),b=F.writeBatch(db);s.docs.forEach(d=>b.delete(d.ref));b.delete(ref("applications",id));await b.commit()}

/* عمليات المشرف العام: الفيديو وفهرس الطلاب يتغيران معًا أو لا يتغير شيء */
async function apply(tx,kind,id,v,list){
 const old=list.find(x=>x.id===id),rest=list.filter(x=>x.id!==id);
 if(kind==="edit"&&!old)throw Error("novideo");
 let next=rest;
 if(kind==="delete")tx.delete(ref("videos",id));
 else{
  const d={title:v.title,yt:v.yt,level:v.level||"",desc:v.desc||"",quiz:v.quiz||"",mem:!!v.mem,teacher:old?old.teacher:v.teacher,uid:old?old.uid:v.uid,ts:old?old.ts:Date.now()};
  tx.set(ref("videos",id),d);
  const {quiz,...light}=d,e={id,...light,qn:quiz?JSON.parse(quiz).length:0};
  if(d.mem)delete e.yt;else delete e.mem; // فهرس الزوار لا يحمل رابط فيديو الأعضاء
  next=old?list.map(x=>x.id===id?e:x):[e,...rest];
 }
 const json=JSON.stringify(next);if(new Blob([json]).size>9e5)throw Error("full");
 tx.set(ref(...INDEX),{json,ts:F.serverTimestamp()});
}
export const approve=id=>F.runTransaction(db,async tx=>{
 const rr=ref("requests",id),s=await tx.get(rr),list=parse(await tx.get(ref(...INDEX)));
 if(!s.exists()||s.data().status!=="pending")throw Error("gone");
 const r=s.data();await apply(tx,r.kind,r.kind==="add"?id:r.videoId,{...r,teacher:r.name},list);
 tx.update(rr,{status:"approved",doneAt:F.serverTimestamp()})});
export const reject=(id,note)=>F.runTransaction(db,async tx=>{
 const rr=ref("requests",id),s=await tx.get(rr);if(!s.exists()||s.data().status!=="pending")throw Error("gone");
 tx.update(rr,{status:"rejected",note,doneAt:F.serverTimestamp()})});
export const publish=(kind,id,v)=>F.runTransaction(db,async tx=>{
 const list=parse(await tx.get(ref(...INDEX)));
 await apply(tx,kind,id||F.doc(F.collection(db,"videos")).id,{...v,uid:me().uid},list)});
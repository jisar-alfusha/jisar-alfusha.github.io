/* التحاق الطلاب وانضمام المعلمين: النصوص بخمس لغات، والاستمارة، وإرسالها إلى لوحة المشرف العام */
window.JISR_JOIN=(()=>{
const T={
ar:{nav:"الالتحاق",band:"التحق بمعهد جسر الفصحى",bandS:"طالبًا تتعلم العربية، أو معلمًا ينضم إلينا",
 sT:"التحاق الطلاب الجدد",sS:"تعلّم العربية الفصحى مع معلمينا، حضوريًا في المدينة المنورة أو عبر الإنترنت.",sB:"قدّم طلب التحاق",
 tT:"انضمام المعلمين الجدد",tS:"يرحّب المعهد بمعلمي العربية للناطقين بغيرها. عرّفنا بنفسك وأرفق سيرتك الذاتية ومؤهلاتك.",tB:"قدّم طلب انضمام",
 about:"عن المعهد",sched:"مواعيد الدراسة",schedS:"من الأحد إلى الخميس، بتوقيت المدينة المنورة",p1:"الفترة الأولى",brk:"استراحة",p2:"الفترة الثانية",off:"عطلة",study:"دراسة",wk:"الجمعة والسبت عطلة أسبوعية.",am:"ص",pm:"م",
 cur:"المناهج المعتمدة",curP:"سلسلة «العربية بين يديك» هي منهجنا الأساسي، وترافقها الكتب الخاصة بمعهد جسر الفصحى.",
 met:"طريقة التدريس",metP:"نعتمد التعلّم النشط: يتحاور الطلاب ويتدربون ويطبّقون ما تعلموه داخل الحصة. وتساند الطرق التفاعلية دروس «العربية بين يديك» فتجعل الطالب مشاركًا في كل درس.",
 fS:"طلب التحاق طالب",fT:"طلب انضمام معلم",name:"الاسم الكامل",nameH:"كما في جواز السفر",nation:"الجنسية",age:"العمر",city:"محل السكن",cityH:"المدينة والدولة",mode:"طريقة الدراسة",online:"عبر الإنترنت",onlineS:"دروس مباشرة عن بُعد",onsite:"حضوريًا في المعهد",onsiteS:"مع المعلمين في المدينة المنورة",
 phone:"رقم الهاتف أو واتساب",phoneH:"مع رمز الدولة، مثل ‎+966",email:"البريد الإلكتروني (اختياري)",qual:"المؤهل الدراسي",qualH:"الشهادة والتخصص",exp:"سنوات الخبرة في التدريس",
 files:"المرفقات",passport:"جواز السفر",visa:"التأشيرة",cv:"السيرة الذاتية",cert:"المؤهلات والشهادات",attach:"إرفاق ملف",change:"تغيير",remove:"إزالة",filesS:"يمكنك إرسال الطلب الآن وتسليم الوثائق لاحقًا. الصيغ المقبولة: PDF أو Word أو صورة، ومجموع الملفات 6 ميغابايت.",
 okS:"أوافق على أن يحفظ المعهد بياناتي ووثائقي لدراسة الطلب. وإن كان عمر المتقدم أقل من 18 سنة، فأنا وليّ أمره.",okT:"أوافق على أن يحفظ المعهد بياناتي ووثائقي لدراسة الطلب.",
 priv:"لا يطّلع على بياناتك ووثائقك إلا المشرف العام.",send:"إرسال الطلب",sending:"جارٍ الإرسال",doneT:"وصل طلبك",doneP:"شكرًا لك. يراجع المشرف العام طلبك، ثم يتواصل معك على الرقم الذي سجّلته.",home:"العودة إلى الرئيسية",
 eType:"هذا النوع من الملفات غير مقبول. أرفق PDF أو Word أو صورة.",eSize:"مجموع الملفات أكبر من 6 ميغابايت. أرفق صورًا للوثائق بدل ملفات PDF الكبيرة.",eRead:"تعذّرت قراءة الملف. أرفق ملفًا آخر.",eSend:"لم يصل الطلب. تحقق من الإنترنت ثم أرسله مجددًا، فبياناتك ما زالت في الاستمارة.",ePhone:"اكتب رقم الهاتف مع رمز الدولة، مثل ‎+966 5xxxxxxxx."},
en:{nav:"Join",band:"Join Jisr Al-Fusha Institute",bandS:"As a student learning Arabic, or as a teacher joining our team",
 sT:"New Student Enrolment",sS:"Learn classical Arabic with our teachers, in person in Madinah or online.",sB:"Apply as a student",
 tT:"Teach With Us",tS:"The institute welcomes teachers of Arabic to non-native speakers. Introduce yourself and attach your CV and qualifications.",tB:"Apply as a teacher",
 about:"About the institute",sched:"Class schedule",schedS:"Sunday to Thursday, Madinah time",p1:"First session",brk:"Break",p2:"Second session",off:"Off",study:"Classes",wk:"Friday and Saturday are the weekend.",am:"am",pm:"pm",
 cur:"Our curriculum",curP:"Our core curriculum is the “Arabic Between Your Hands” series, taught together with Jisr Al-Fusha Institute's own books.",
 met:"How we teach",metP:"We use active learning: students talk, practise and apply what they learn during class. Interactive methods support the “Arabic Between Your Hands” lessons, so every student takes part in every lesson.",
 fS:"Student application",fT:"Teacher application",name:"Full name",nameH:"As shown in your passport",nation:"Nationality",age:"Age",city:"Place of residence",cityH:"City and country",mode:"How would you like to study?",online:"Online",onlineS:"Live lessons from anywhere",onsite:"In person",onsiteS:"With our teachers in Madinah",
 phone:"Phone or WhatsApp number",phoneH:"With country code, e.g. +966",email:"Email (optional)",qual:"Qualification",qualH:"Degree and field of study",exp:"Years of teaching experience",
 files:"Attachments",passport:"Passport",visa:"Visa",cv:"CV",cert:"Degrees and certificates",attach:"Attach file",change:"Change",remove:"Remove",filesS:"You can apply now and provide documents later. Accepted: PDF, Word or image, up to 6 MB in total.",
 okS:"I agree that the institute may keep my details and documents to consider this application. If the applicant is under 18, I am their guardian.",okT:"I agree that the institute may keep my details and documents to consider this application.",
 priv:"Only the general supervisor can see your details and documents.",send:"Send application",sending:"Sending",doneT:"Application received",doneP:"Thank you. The general supervisor will review your application and contact you on the number you gave.",home:"Back to home",
 eType:"This file type is not accepted. Attach a PDF, Word file or image.",eSize:"The files are larger than 6 MB in total. Attach photos of the documents instead of large PDFs.",eRead:"This file could not be read. Please attach another one.",eSend:"The application was not sent. Check your connection and send it again; your details are still in the form.",ePhone:"Enter your phone number with the country code, e.g. +966 5xxxxxxxx."},
ru:{nav:"Поступление",band:"Присоединяйтесь к институту «Джиср аль-Фусха»",bandS:"Как студент, изучающий арабский, или как преподаватель",
 sT:"Набор новых студентов",sS:"Изучайте литературный арабский с нашими преподавателями — очно в Медине или онлайн.",sB:"Подать заявку студента",
 tT:"Набор преподавателей",tS:"Институт приглашает преподавателей арабского языка для иностранцев. Расскажите о себе и приложите резюме и дипломы.",tB:"Подать заявку преподавателя",
 about:"Об институте",sched:"Расписание занятий",schedS:"С воскресенья по четверг, время Медины",p1:"Первое занятие",brk:"Перерыв",p2:"Второе занятие",off:"Выходной",study:"Занятия",wk:"Пятница и суббота — выходные дни.",am:"",pm:"",
 cur:"Учебная программа",curP:"Основа программы — серия «Арабский язык перед тобой», которую дополняют собственные книги института «Джиср аль-Фусха».",
 met:"Как мы преподаём",metP:"Мы используем активное обучение: студенты общаются, тренируются и применяют изученное прямо на занятии. Интерактивные методы дополняют уроки «Арабский язык перед тобой», и в каждом уроке участвует каждый студент.",
 fS:"Заявка студента",fT:"Заявка преподавателя",name:"Полное имя",nameH:"Как в паспорте",nation:"Гражданство",age:"Возраст",city:"Место проживания",cityH:"Город и страна",mode:"Форма обучения",online:"Онлайн",onlineS:"Живые уроки дистанционно",onsite:"Очно в институте",onsiteS:"С преподавателями в Медине",
 phone:"Телефон или WhatsApp",phoneH:"С кодом страны, например +7",email:"Эл. почта (необязательно)",qual:"Образование",qualH:"Диплом и специальность",exp:"Стаж преподавания (лет)",
 files:"Документы",passport:"Паспорт",visa:"Виза",cv:"Резюме",cert:"Дипломы и сертификаты",attach:"Прикрепить файл",change:"Заменить",remove:"Удалить",filesS:"Заявку можно отправить сейчас, а документы передать позже. Форматы: PDF, Word или изображение, всего до 6 МБ.",
 okS:"Я согласен(на), чтобы институт хранил мои данные и документы для рассмотрения заявки. Если заявителю нет 18 лет, я являюсь его законным представителем.",okT:"Я согласен(на), чтобы институт хранил мои данные и документы для рассмотрения заявки.",
 priv:"Ваши данные и документы видит только главный куратор.",send:"Отправить заявку",sending:"Отправка",doneT:"Заявка получена",doneP:"Спасибо. Главный куратор рассмотрит заявку и свяжется с вами по указанному номеру.",home:"На главную",
 eType:"Такой тип файла не принимается. Приложите PDF, Word или изображение.",eSize:"Общий размер файлов больше 6 МБ. Вместо больших PDF приложите фотографии документов.",eRead:"Не удалось прочитать файл. Приложите другой.",eSend:"Заявка не отправлена. Проверьте подключение и отправьте снова: данные остались в форме.",ePhone:"Укажите номер с кодом страны, например +7 9xxxxxxxxx."},
fr:{nav:"Inscription",band:"Rejoignez l'Institut Jisr Al-Fusha",bandS:"Comme étudiant en arabe ou comme enseignant",
 sT:"Inscription des nouveaux étudiants",sS:"Apprenez l'arabe littéraire avec nos enseignants, sur place à Médine ou en ligne.",sB:"Candidature étudiant",
 tT:"Enseigner avec nous",tS:"L'institut accueille les enseignants d'arabe pour non-arabophones. Présentez-vous et joignez votre CV et vos diplômes.",tB:"Candidature enseignant",
 about:"À propos de l'institut",sched:"Horaires des cours",schedS:"Du dimanche au jeudi, heure de Médine",p1:"Première séance",brk:"Pause",p2:"Deuxième séance",off:"Repos",study:"Cours",wk:"Le vendredi et le samedi sont les jours de repos.",am:"",pm:"",
 cur:"Nos manuels",curP:"Notre programme repose sur la série « L'arabe entre tes mains », accompagnée des livres propres à l'Institut Jisr Al-Fusha.",
 met:"Notre méthode",metP:"Nous pratiquons l'apprentissage actif : les étudiants dialoguent, s'exercent et appliquent ce qu'ils apprennent pendant le cours. Des méthodes interactives complètent les leçons de « L'arabe entre tes mains » pour que chacun participe à chaque leçon.",
 fS:"Candidature étudiant",fT:"Candidature enseignant",name:"Nom complet",nameH:"Comme sur le passeport",nation:"Nationalité",age:"Âge",city:"Lieu de résidence",cityH:"Ville et pays",mode:"Mode d'étude",online:"En ligne",onlineS:"Cours en direct à distance",onsite:"Sur place",onsiteS:"Avec nos enseignants à Médine",
 phone:"Téléphone ou WhatsApp",phoneH:"Avec l'indicatif du pays, ex. +33",email:"E-mail (facultatif)",qual:"Diplôme",qualH:"Diplôme et spécialité",exp:"Années d'expérience dans l'enseignement",
 files:"Pièces jointes",passport:"Passeport",visa:"Visa",cv:"CV",cert:"Diplômes et certificats",attach:"Joindre un fichier",change:"Remplacer",remove:"Retirer",filesS:"Vous pouvez postuler maintenant et fournir les documents plus tard. Formats : PDF, Word ou image, 6 Mo au total.",
 okS:"J'accepte que l'institut conserve mes données et documents pour étudier cette candidature. Si le candidat a moins de 18 ans, je suis son tuteur légal.",okT:"J'accepte que l'institut conserve mes données et documents pour étudier cette candidature.",
 priv:"Seul le superviseur général peut voir vos données et documents.",send:"Envoyer la candidature",sending:"Envoi",doneT:"Candidature reçue",doneP:"Merci. Le superviseur général étudiera votre candidature et vous contactera au numéro indiqué.",home:"Retour à l'accueil",
 eType:"Ce type de fichier n'est pas accepté. Joignez un PDF, un fichier Word ou une image.",eSize:"Les fichiers dépassent 6 Mo au total. Joignez des photos des documents plutôt que de gros PDF.",eRead:"Impossible de lire ce fichier. Joignez-en un autre.",eSend:"La candidature n'a pas été envoyée. Vérifiez votre connexion et renvoyez-la : vos données sont toujours dans le formulaire.",ePhone:"Saisissez votre numéro avec l'indicatif du pays, ex. +33 6xxxxxxxx."},
uz:{nav:"Qabul",band:"Jisr al-Fusho institutiga qoʻshiling",bandS:"Arab tilini oʻrganuvchi talaba yoki oʻqituvchi sifatida",
 sT:"Yangi talabalar qabuli",sS:"Fasih arab tilini oʻqituvchilarimiz bilan Madinada yoki onlayn oʻrganing.",sB:"Talaba sifatida ariza berish",
 tT:"Oʻqituvchilar qabuli",tS:"Institut arab tilini xorijliklarga oʻrgatuvchi oʻqituvchilarni taklif qiladi. Oʻzingizni tanishtiring, rezyume va diplomlaringizni ilova qiling.",tB:"Oʻqituvchi sifatida ariza berish",
 about:"Institut haqida",sched:"Dars jadvali",schedS:"Yakshanbadan payshanbagacha, Madina vaqti bilan",p1:"Birinchi dars",brk:"Tanaffus",p2:"Ikkinchi dars",off:"Dam olish",study:"Dars",wk:"Juma va shanba — dam olish kunlari.",am:"",pm:"",
 cur:"Oʻquv dasturimiz",curP:"Asosiy dasturimiz — «Arab tili qoʻllaringizda» turkumi; uni Jisr al-Fusho institutining oʻz kitoblari toʻldiradi.",
 met:"Oʻqitish uslubimiz",metP:"Biz faol taʼlimga tayanamiz: talabalar dars davomida suhbatlashadi, mashq qiladi va oʻrganganini qoʻllaydi. Interaktiv usullar «Arab tili qoʻllaringizda» darslarini toʻldiradi va har bir talaba har bir darsda ishtirok etadi.",
 fS:"Talaba arizasi",fT:"Oʻqituvchi arizasi",name:"Toʻliq ism",nameH:"Pasportdagidek",nation:"Fuqaroligi",age:"Yosh",city:"Yashash joyi",cityH:"Shahar va davlat",mode:"Oʻqish shakli",online:"Onlayn",onlineS:"Masofadan jonli darslar",onsite:"Institutda",onsiteS:"Madinada oʻqituvchilar bilan",
 phone:"Telefon yoki WhatsApp",phoneH:"Davlat kodi bilan, masalan +998",email:"Elektron pochta (ixtiyoriy)",qual:"Maʼlumoti",qualH:"Diplom va mutaxassislik",exp:"Oʻqituvchilik tajribasi (yil)",
 files:"Hujjatlar",passport:"Pasport",visa:"Viza",cv:"Rezyume",cert:"Diplom va sertifikatlar",attach:"Fayl biriktirish",change:"Almashtirish",remove:"Olib tashlash",filesS:"Arizani hozir yuborib, hujjatlarni keyin topshirishingiz mumkin. PDF, Word yoki rasm, jami 6 MB gacha.",
 okS:"Institut arizani koʻrib chiqish uchun maʼlumot va hujjatlarimni saqlashiga roziman. Agar arizachi 18 yoshga toʻlmagan boʻlsa, men uning qonuniy vakiliman.",okT:"Institut arizani koʻrib chiqish uchun maʼlumot va hujjatlarimni saqlashiga roziman.",
 priv:"Maʼlumot va hujjatlaringizni faqat bosh nazoratchi koʻradi.",send:"Arizani yuborish",sending:"Yuborilmoqda",doneT:"Arizangiz qabul qilindi",doneP:"Rahmat. Bosh nazoratchi arizangizni koʻrib chiqadi va koʻrsatilgan raqam orqali bogʻlanadi.",home:"Bosh sahifaga",
 eType:"Bu turdagi fayl qabul qilinmaydi. PDF, Word yoki rasm biriktiring.",eSize:"Fayllar jami 6 MB dan katta. Katta PDF oʻrniga hujjatlarning rasmini biriktiring.",eRead:"Faylni oʻqib boʻlmadi. Boshqasini biriktiring.",eSend:"Ariza yuborilmadi. Internetni tekshirib, qayta yuboring: maʼlumotlaringiz formada saqlangan.",ePhone:"Raqamni davlat kodi bilan yozing, masalan +998 9xxxxxxxx."}};

const MIME={pdf:"application/pdf",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp"};
const MAX=6*1024*1024,CHUNK=9e5,DOCS={student:["passport","visa"],teacher:["cv","cert"]};
const st={student:{v:{},f:{}},teacher:{v:{},f:{}}};let H,done="",busy=false;
const x=k=>T[H.lang()][k],e=s=>H.esc(s),$=s=>document.querySelector(s);

const time=(h,m)=>H.lang()==="ar"||H.lang()==="en"?`${h>12?h-12:h}:${m} ${x(h<12?"am":"pm")}`:`${h}:${m}`;
const days=()=>[0,1,2,3,4,5,6].map(n=>{const off=n>4;const w=z=>e(new Intl.DateTimeFormat(H.lang(),{weekday:z,timeZone:"UTC"}).format(new Date(Date.UTC(2023,0,1+n))));return `<li class="${off?"off":""}"><b><span class="dw">${w("long")}</span><abbr class="ds" title="${w("long")}">${w("short")}</abbr></b><small>${e(x(off?"off":"study"))}</small></li>`}).join("");
const slot=(k,a,b,c="")=>`<li class="${c}"><span>${e(x(k))}</span><b dir="${H.lang()==="ar"?"rtl":"ltr"}">${a} – ${b}</b></li>`;
const info=k=>`<div class="jinfo"><section><h2>${e(x("about"))}</h2><p>${e(H.t("aboutP"))}</p></section>
 ${k==="student"?`<section><h2>${e(x("sched"))}</h2><p class="muted">${e(x("schedS"))}</p><ul class="days">${days()}</ul><ul class="slots">${slot("p1",time(8,"00"),time(10,"00"))}${slot("brk",time(10,"00"),time(10,"30"),"br")}${slot("p2",time(10,"30"),time(12,"30"))}</ul><p>${e(x("wk"))}</p></section>`:""}
 <section><h2>${e(x("cur"))}</h2><p>${e(x("curP"))}</p></section><section><h2>${e(x("met"))}</h2><p>${e(x("metP"))}</p></section></div>`;
const inp=(k,n,a,hint)=>`<label>${e(x(n))}<input name="${n}" value="${e(st[k].v[n]||"")}" ${a}>${hint?`<span class="hint">${e(x(hint))}</span>`:""}</label>`;
const fileRow=(k,d)=>{const f=st[k].f[d];return `<div class="fr"><div><b>${e(x(d))}</b>${f?`<small dir="auto">${e(f.name)} · ${Math.max(1,Math.round(f.blob.size/1024))} KB</small>`:""}</div><label class="btn line sm"><input type="file" data-f="${d}" accept=".pdf,.doc,.docx,.webp,image/jpeg,image/png">${e(x(f?"change":"attach"))}<span class="vh"> — ${e(x(d))}</span></label>${f?`<button type="button" class="lk2" data-rm="${d}" aria-label="${e(x("remove")+" — "+x(d))}">${e(x("remove"))}</button>`:""}</div>`};
const mode=(k,m)=>`<label class="mo"><input type="radio" name="mode" value="${m}" required ${st[k].v.mode===m?"checked":""}><span><b>${e(x(m))}</b><small>${e(x(m+"S"))}</small></span></label>`;
const form=k=>{const s=k==="student";return `<form class="panel fm jf" id="jf" data-k="${k}"><h2 class="f">${e(x(s?"fS":"fT"))}</h2>
 <div class="f">${inp(k,"name",'required minlength="2" maxlength="120" autocomplete="name"',s?"nameH":"")}</div>
 ${inp(k,"nation",'required minlength="2" maxlength="60" autocomplete="country-name"')}${inp(k,"age",`type="number" required min="${s?4:18}" max="90" inputmode="numeric"`)}
 ${s?`<div class="f">${inp(k,"city",'required minlength="2" maxlength="120"',"cityH")}</div><fieldset class="f mos"><legend>${e(x("mode"))}</legend>${mode(k,"online")}${mode(k,"onsite")}</fieldset>`:`${inp(k,"qual",'required minlength="2" maxlength="160"',"qualH")}${inp(k,"exp",'type="number" required min="0" max="60" inputmode="numeric"')}`}
 ${inp(k,"phone",'type="tel" required maxlength="30" dir="ltr" autocomplete="tel"',"phoneH")}${inp(k,"email",'type="email" maxlength="120" dir="ltr" autocomplete="email"')}
 <div class="vh" aria-hidden="true"><input name="site" tabindex="-1" autocomplete="off"></div>
 <fieldset class="f frs"><legend>${e(x("files"))}</legend><div id="jfiles">${DOCS[k].map(d=>fileRow(k,d)).join("")}</div><p class="hint">${e(x("filesS"))}</p></fieldset>
 <label class="ck f"><input type="checkbox" name="ok" required> <span>${e(x(s?"okS":"okT"))}</span></label>
 <p class="hint f">${e(x("priv"))}</p><p class="ferr f" id="jerr" role="alert"></p><button class="btn f" id="jsend">${e(x("send"))}</button></form>`};
const ok=()=>`<div class="panel empty" id="jdone" tabindex="-1"><span class="badge">${H.ic("star")}</span><h2>${e(x("doneT"))}</h2><p>${e(x("doneP"))}</p><a class="btn line" href="#home">${e(x("home"))}</a></div>`;
function view(k){const s=k==="student";const d=done===k;done="";return H.pageHead(x(s?"sT":"tT"),x(s?"sS":"tS"),[["",x(s?"sT":"tT")]])+`<section class="pgb"><div class="wrap jg">${info(k)}<div id="jbox">${d?ok():form(k)}</div></div></section>`}
const band=()=>`<section class="band"><div class="wrap"><div class="sh"><div><h2>${e(x("band"))}</h2><p>${e(x("bandS"))}</p></div></div><div class="secs">${[["join","s","book"],["teach","t","user"]].map(([r,p,i])=>`<a class="scard" href="#${r}"><span class="badge">${H.ic(i)}</span><h3>${e(x(p+"T"))}</h3><p>${e(x(p+"S"))}</p><div class="ft"><span></span><span>${e(x(p+"B"))} ${H.lang()==="ar"?"←":"→"}</span></div></a>`).join("")}</div></div></section>`;

/* الملفات: تُصغَّر الصور قبل الإرسال، وتُحذف منها بيانات الموقع الجغرافي */
async function shrink(file){const b=await createImageBitmap(file),r=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*r);c.height=Math.round(b.height*r);const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);return new Promise((y,n)=>c.toBlob(o=>o?y(o):n(Error("eRead")),"image/jpeg",.85))}
async function pick(k,d,file){const ext=(file.name.split(".").pop()||"").toLowerCase();let type=MIME[ext];if(!type)throw Error("eType");let blob=file,name=file.name.slice(-100);
 if(type.startsWith("image/")){try{blob=await shrink(file)}catch(_){throw Error("eRead")}type="image/jpeg";name=name.replace(/\.[^.]+$/,"")+".jpg"}
 else{const h=new Uint8Array(await file.slice(0,4).arrayBuffer()),sig=String.fromCharCode(...h);if(ext==="pdf"?sig!=="%PDF":ext==="docx"?!sig.startsWith("PK"):h[0]!==0xD0)throw Error("eRead")}
 const others=Object.entries(st[k].f).filter(([n])=>n!==d).reduce((a,[,f])=>a+f.blob.size,0);if(others+blob.size>MAX)throw Error("eSize");
 st[k].f[d]={name,type,blob}}
const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result.split(",")[1]);r.onerror=()=>n(Error("eRead"));r.readAsDataURL(b)});
const newId=()=>[...crypto.getRandomValues(new Uint8Array(20))].map(b=>"abcdefghijklmnopqrstuvwxyz012345"[b&31]).join("");
async function send(k,v,prog){const fb=H.fb,root=`projects/${fb.projectId}/databases/(default)/documents`,id=newId(),doc=`${root}/applications/${id}`,meta=[],parts=[];let n=0;
 for(const d of DOCS[k]){const f=st[k].f[d];if(!f)continue;const from=n;for(let i=0;i<f.blob.size;i+=CHUNK,n++)parts.push({update:{name:`${doc}/files/${n}`,fields:{data:{bytesValue:await b64(f.blob.slice(i,i+CHUNK))}}},currentDocument:{exists:false}});meta.push({d,name:f.name,type:f.type,size:f.blob.size,from,n:n-from})}
 const S=s=>({stringValue:String(s||"")}),N=s=>({integerValue:String(Math.trunc(+s)||0)}),s=k==="student";
 const fields={kind:S(k),name:S(v.name),nation:S(v.nation),age:N(v.age),phone:S(v.phone),email:S(v.email),city:S(s?v.city:""),mode:S(s?v.mode:""),qual:S(s?"":v.qual),exp:N(s?0:v.exp),lang:S(H.lang()),files:S(JSON.stringify(meta)),status:S("new")};
 const body=JSON.stringify({writes:[{update:{name:doc,fields},updateTransforms:[{fieldPath:"ts",setToServerValue:"REQUEST_TIME"}],currentDocument:{exists:false}},...parts]});
 return new Promise((y,no)=>{const q=new XMLHttpRequest();q.open("POST",`https://firestore.googleapis.com/v1/${root}:commit?key=${fb.apiKey}`);q.setRequestHeader("Content-Type","application/json");q.timeout=300000;q.upload.onprogress=o=>o.lengthComputable&&prog(Math.round(o.loaded/o.total*100));q.onload=()=>q.status===200?y(id):no(Error("eSend"));q.onerror=q.ontimeout=()=>no(Error("eSend"));q.send(body)})}

function init(h){H=h;
 const cur=()=>{const f=$("#jf");return f&&f.dataset.k},err=m=>{const p=$("#jerr");if(p)p.textContent=m?(x(m)||x("eSend")):""};
 const redraw=(k,d)=>{$("#jfiles").innerHTML=DOCS[k].map(z=>fileRow(k,z)).join("");const i=$(`[data-f=${d}]`);if(i)i.focus()};
 document.addEventListener("input",o=>{const k=cur();if(k&&o.target.closest("#jf")&&o.target.name&&!["ok","site"].includes(o.target.name))st[k].v[o.target.name]=o.target.value});
 document.addEventListener("change",async o=>{const k=cur(),d=o.target.dataset&&o.target.dataset.f;if(!k||!d||!o.target.files[0])return;err("");try{await pick(k,d,o.target.files[0])}catch(z){err(z.message)}if(cur()===k)redraw(k,d)});
 document.addEventListener("click",o=>{const b=o.target.closest("[data-rm]"),k=cur();if(b&&k){delete st[k].f[b.dataset.rm];err("");redraw(k,b.dataset.rm)}});
 document.addEventListener("submit",async o=>{const f=o.target;if(f.id!=="jf")return;o.preventDefault();if(busy)return;const k=f.dataset.k,g=n=>String(new FormData(f).get(n)||"").trim(),v={};["name","nation","age","city","mode","qual","exp","phone","email"].forEach(n=>v[n]=g(n));err("");
  if(v.phone.replace(/\D/g,"").length<8){err("ePhone");return f.phone.focus()}
  const b=$("#jsend");busy=true;b.disabled=true;const p=n=>{b.textContent=`${x("sending")}… ${n}%`};p(0);
  try{if(!g("site"))await send(k,v,p);st[k]={v:{},f:{}};done=k;if(cur()===k){$("#jbox").innerHTML=ok();done="";$("#jdone").focus();$("#jdone").scrollIntoView({block:"center"})}}
  catch(z){err(z.message)}finally{busy=false;const c=$("#jsend");if(c){c.disabled=false;c.textContent=x("send")}}})}
return{init,view,band,text:x}})();

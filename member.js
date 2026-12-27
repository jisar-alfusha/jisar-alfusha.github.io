/* دخول الطلاب: زائر بلا حساب، أو عضو يوافق عليه المشرف العام. النصوص بست لغات، وحفظ تقدم العضو في حسابه */
window.JISR_MEM=(()=>{
const T={
ar:{title:"الدخول إلى المنصة",sub:"ادخل زائرًا مباشرة، أو عضوًا بعد موافقة المشرف العام.",
 vT:"زائر",vP:"تصفّح المكتبة والكتب والفيديوهات المفتوحة الآن، دون حساب ولا موافقة.",vB:"الدخول زائرًا",
 mT:"عضو",mP:"شاهد فيديوهات الأعضاء، واحفظ تقدّمك ومفضلتك في حسابك لتجدها على كل أجهزتك.",mB:"الدخول عضوًا",
 login:"دخول الأعضاء",req:"طلب عضوية",reqS:"يصل طلبك إلى المشرف العام، وتُفتح لك العضوية بعد موافقته.",email:"البريد الإلكتروني",pass:"كلمة المرور",passH:"8 أحرف على الأقل. لا تستعمل كلمة مرور بريدك.",name:"الاسم الكامل",nation:"الجنسية",
 enter:"دخول",sendR:"إرسال الطلب",forgot:"نسيت كلمة المرور",have:"لدي حساب",resetT:"استعادة كلمة المرور",resetB:"إرسال رابط الاستعادة",resetOk:"إن كان لهذا البريد حساب، فستصله رسالة الاستعادة",
 ok:"أوافق على أن يحفظ المعهد اسمي وجنسيتي وبريدي لإدارة عضويتي. وإن كان عمري أقل من 18 سنة، فوليّ أمري موافق.",
 pendT:"طلبك عند المشرف العام",pendP:"تُفتح لك العضوية تلقائيًا بعد الموافقة. يمكنك تصفّح المنصة زائرًا حتى ذلك الحين.",blkT:"العضوية موقوفة",blkP:"تواصل مع المعهد لمعرفة السبب. ويمكنك تصفّح المنصة زائرًا.",
 hi:"مرحبًا",actP:"عضويتك مفعّلة، وتقدّمك محفوظ في حسابك.",stfP:"أنت داخل بحساب معلم. تدير فيديوهاتك من لوحة المعلم.",ownH:"مرحبًا، أنت المالك",rO:"أنت المالك",rM:"أنت عضو",rT:"أنت معلم",ownP:"تفتح لك كل الفيديوهات والكتب.",bkT:"فتح الكتب من المنصة",bkP:"اكتب مرة واحدة «كود المالك» من البطاقة الذهبية 👑 في أعلى لوحة الرموز، فتفتح لك الكتب المحمية كلها من المنصة مباشرة على هذا الهاتف. لكل هاتف كوده الخاص: إن استُعمل الكود على جهاز آخر أُغلق.",bkS:"حفظ",bkOk:"الكتب المحمية تفتح لك مباشرة من المنصة. إن رفض كتابٌ الرمز فاضغط «تغيير الرمز» واكتب كود المالك 👑.",bkCh:"تغيير الرمز",bkE:"اكتب الرمز كاملًا، مثل XXXX-XXXX-XXXX",dash:"لوحة التحكم",out:"خروج",vids:"شاهد الفيديوهات",lib:"تصفّح المكتبة",gst:"أنت تتصفّح المنصة زائرًا",
 only:"للأعضاء",lockT:"هذا الفيديو للأعضاء فقط",lockP:"ادخل بعضويتك لمشاهدته، أو اطلب عضوية جديدة.",
 eCred:"البريد أو كلمة المرور غير صحيحة.",eUsed:"لهذا البريد حساب سابق. ادخل به، أو استعد كلمة المرور.",eWeak:"اختر كلمة مرور أقوى، من 8 أحرف على الأقل.",eMail:"اكتب البريد الإلكتروني كاملًا، مثل name@gmail.com.",eMany:"محاولات كثيرة متتالية. انتظر دقائق ثم حاول مجددًا.",eNet:"تعذّر الاتصال. تحقق من الإنترنت ثم حاول مجددًا.",eOff:"هذا الحساب موقوف. تواصل مع المعهد.",eGen:"لم تكتمل العملية. حاول مجددًا."},
en:{title:"Enter the platform",sub:"Come in as a visitor right away, or as a member once the general supervisor approves you.",
 vT:"Visitor",vP:"Browse the library, books and open videos now. No account or approval needed.",vB:"Enter as a visitor",
 mT:"Member",mP:"Watch members' videos, and keep your progress and favourites in your account on all your devices.",mB:"Enter as a member",
 login:"Member sign-in",req:"Request membership",reqS:"Your request goes to the general supervisor. Your membership opens once it is approved.",email:"Email",pass:"Password",passH:"At least 8 characters. Do not use your email password.",name:"Full name",nation:"Nationality",
 enter:"Sign in",sendR:"Send request",forgot:"Forgot password",have:"I have an account",resetT:"Reset password",resetB:"Send reset link",resetOk:"If this email has an account, a reset message is on its way",
 ok:"I agree that the institute may keep my name, nationality and email to manage my membership. If I am under 18, my guardian agrees.",
 pendT:"Your request is with the supervisor",pendP:"Your membership opens automatically once approved. Until then you can browse as a visitor.",blkT:"Membership suspended",blkP:"Contact the institute to find out why. You can still browse as a visitor.",
 hi:"Welcome",actP:"Your membership is active and your progress is saved in your account.",stfP:"You are signed in with a teacher account. Manage your videos from the teacher dashboard.",ownH:"Welcome, you are the owner",rO:"You are the owner",rM:"You are a member",rT:"You are a teacher",ownP:"All videos and books are open to you.",bkT:"Open the books from the platform",bkP:"Enter once the owner’s code from the gold card 👑 at the top of the codes panel, and the protected books will open straight from the platform on your phone.",bkS:"Save",bkOk:"Protected books open straight from the platform.",bkCh:"Change code",bkE:"Enter the full code, like XXXX-XXXX-XXXX",dash:"Dashboard",out:"Sign out",vids:"Watch the videos",lib:"Browse the library",gst:"You are browsing as a visitor",
 only:"Members",lockT:"This video is for members only",lockP:"Sign in with your membership to watch it, or request a new one.",
 eCred:"The email or password is incorrect.",eUsed:"This email already has an account. Sign in, or reset the password.",eWeak:"Choose a stronger password of at least 8 characters.",eMail:"Enter the full email address, e.g. name@gmail.com.",eMany:"Too many attempts. Wait a few minutes and try again.",eNet:"Could not connect. Check your internet and try again.",eOff:"This account is suspended. Contact the institute.",eGen:"That did not work. Please try again."},
ru:{title:"Вход на платформу",sub:"Войдите сразу как гость или как участник после одобрения главного куратора.",
 vT:"Гость",vP:"Библиотека, книги и открытые видео доступны сразу, без аккаунта и одобрения.",vB:"Войти как гость",
 mT:"Участник",mP:"Смотрите видео для участников и храните прогресс и избранное в аккаунте на всех устройствах.",mB:"Войти как участник",
 login:"Вход для участников",req:"Запрос на членство",reqS:"Запрос получит главный куратор. Членство откроется после его одобрения.",email:"Электронная почта",pass:"Пароль",passH:"Не менее 8 символов. Не используйте пароль от почты.",name:"Полное имя",nation:"Гражданство",
 enter:"Войти",sendR:"Отправить запрос",forgot:"Забыли пароль?",have:"У меня есть аккаунт",resetT:"Восстановление пароля",resetB:"Отправить ссылку",resetOk:"Если для этой почты есть аккаунт, письмо уже отправлено",
 ok:"Я согласен, чтобы институт хранил моё имя, гражданство и почту для управления членством. Если мне нет 18 лет, мой законный представитель согласен.",
 pendT:"Ваш запрос у куратора",pendP:"Членство откроется автоматически после одобрения. Пока вы можете пользоваться платформой как гость.",blkT:"Членство приостановлено",blkP:"Свяжитесь с институтом, чтобы узнать причину. Вы можете пользоваться платформой как гость.",
 hi:"Добро пожаловать",actP:"Членство активно, прогресс сохраняется в вашем аккаунте.",stfP:"Вы вошли с аккаунтом преподавателя. Управляйте своими видео в панели преподавателя.",ownH:"Добро пожаловать, вы владелец",rO:"Вы владелец",rM:"Вы участник",rT:"Вы преподаватель",ownP:"Вам открыты все видео и книги.",bkT:"Открывать книги с платформы",bkP:"Один раз введите код владельца из золотой карточки 👑 вверху панели кодов, и защищённые книги будут открываться прямо с платформы на вашем телефоне.",bkS:"Сохранить",bkOk:"Защищённые книги открываются прямо с платформы.",bkCh:"Изменить код",bkE:"Введите код полностью, например XXXX-XXXX-XXXX",dash:"Панель управления",out:"Выйти",vids:"Смотреть видео",lib:"Открыть библиотеку",gst:"Вы на платформе как гость",
 only:"Для участников",lockT:"Это видео только для участников",lockP:"Войдите в свой аккаунт участника или отправьте запрос на членство.",
 eCred:"Неверная почта или пароль.",eUsed:"Для этой почты уже есть аккаунт. Войдите или восстановите пароль.",eWeak:"Выберите более надёжный пароль, не менее 8 символов.",eMail:"Введите адрес полностью, например name@gmail.com.",eMany:"Слишком много попыток. Подождите несколько минут.",eNet:"Нет соединения. Проверьте интернет и повторите.",eOff:"Аккаунт приостановлен. Свяжитесь с институтом.",eGen:"Не получилось. Попробуйте ещё раз."},
fr:{title:"Entrer sur la plateforme",sub:"Entrez tout de suite comme visiteur, ou comme membre après l'accord du superviseur général.",
 vT:"Visiteur",vP:"Parcourez la bibliothèque, les livres et les vidéos ouvertes, sans compte ni accord.",vB:"Entrer comme visiteur",
 mT:"Membre",mP:"Regardez les vidéos des membres et gardez votre progression et vos favoris sur tous vos appareils.",mB:"Entrer comme membre",
 login:"Connexion des membres",req:"Demander une adhésion",reqS:"Votre demande est transmise au superviseur général. L'adhésion s'ouvre après son accord.",email:"E-mail",pass:"Mot de passe",passH:"8 caractères minimum. N'utilisez pas le mot de passe de votre messagerie.",name:"Nom complet",nation:"Nationalité",
 enter:"Se connecter",sendR:"Envoyer la demande",forgot:"Mot de passe oublié",have:"J'ai un compte",resetT:"Réinitialiser le mot de passe",resetB:"Envoyer le lien",resetOk:"Si cet e-mail a un compte, un message vient de lui être envoyé",
 ok:"J'accepte que l'institut conserve mon nom, ma nationalité et mon e-mail pour gérer mon adhésion. Si j'ai moins de 18 ans, mon représentant légal est d'accord.",
 pendT:"Votre demande est chez le superviseur",pendP:"L'adhésion s'ouvre automatiquement après l'accord. D'ici là, vous pouvez naviguer comme visiteur.",blkT:"Adhésion suspendue",blkP:"Contactez l'institut pour en connaître la raison. Vous pouvez naviguer comme visiteur.",
 hi:"Bienvenue",actP:"Votre adhésion est active et votre progression est enregistrée dans votre compte.",stfP:"Vous êtes connecté avec un compte enseignant. Gérez vos vidéos depuis l'espace enseignant.",ownH:"Bienvenue, vous êtes le propriétaire",rO:"Vous êtes le propriétaire",rM:"Vous êtes membre",rT:"Vous êtes enseignant",ownP:"Toutes les vidéos et tous les livres vous sont ouverts.",bkT:"Ouvrir les livres depuis la plateforme",bkP:"Saisissez une fois le code du propriétaire, dans la carte dorée 👑 en haut du panneau des codes : les livres protégés s'ouvriront directement depuis la plateforme sur votre téléphone.",bkS:"Enregistrer",bkOk:"Les livres protégés s'ouvrent directement depuis la plateforme.",bkCh:"Changer le code",bkE:"Saisissez le code complet, par exemple XXXX-XXXX-XXXX",dash:"Tableau de bord",out:"Se déconnecter",vids:"Voir les vidéos",lib:"Parcourir la bibliothèque",gst:"Vous naviguez comme visiteur",
 only:"Membres",lockT:"Cette vidéo est réservée aux membres",lockP:"Connectez-vous avec votre adhésion, ou demandez-en une.",
 eCred:"E-mail ou mot de passe incorrect.",eUsed:"Cet e-mail a déjà un compte. Connectez-vous ou réinitialisez le mot de passe.",eWeak:"Choisissez un mot de passe plus fort, d'au moins 8 caractères.",eMail:"Saisissez l'adresse complète, par ex. name@gmail.com.",eMany:"Trop de tentatives. Patientez quelques minutes.",eNet:"Connexion impossible. Vérifiez Internet et réessayez.",eOff:"Ce compte est suspendu. Contactez l'institut.",eGen:"Cela n'a pas abouti. Réessayez."},
uz:{title:"Platformaga kirish",sub:"Darhol mehmon sifatida yoki bosh nazoratchi tasdigʻidan keyin aʼzo sifatida kiring.",
 vT:"Mehmon",vP:"Kutubxona, kitoblar va ochiq videolarni hisobsiz va tasdiqsiz koʻring.",vB:"Mehmon sifatida kirish",
 mT:"Aʼzo",mP:"Aʼzolar videolarini koʻring, natija va sevimlilaringizni barcha qurilmalaringizda saqlang.",mB:"Aʼzo sifatida kirish",
 login:"Aʼzolar kirishi",req:"Aʼzolik soʻrovi",reqS:"Soʻrovingiz bosh nazoratchiga boradi. U tasdiqlagach, aʼzolik ochiladi.",email:"Elektron pochta",pass:"Parol",passH:"Kamida 8 belgi. Pochtangiz parolini ishlatmang.",name:"Toʻliq ism",nation:"Fuqaroligi",
 enter:"Kirish",sendR:"Soʻrov yuborish",forgot:"Parolni unutdim",have:"Hisobim bor",resetT:"Parolni tiklash",resetB:"Havola yuborish",resetOk:"Bu pochtaga hisob ochilgan boʻlsa, tiklash xati yuborildi",
 ok:"Institut aʼzoligimni boshqarish uchun ismim, fuqaroligim va pochtamni saqlashiga roziman. 18 yoshga toʻlmagan boʻlsam, vakilim rozi.",
 pendT:"Soʻrovingiz nazoratchida",pendP:"Tasdiqlangach, aʼzolik avtomatik ochiladi. Ungacha mehmon sifatida foydalanishingiz mumkin.",blkT:"Aʼzolik toʻxtatilgan",blkP:"Sababini bilish uchun institutga murojaat qiling. Mehmon sifatida foydalanishingiz mumkin.",
 hi:"Xush kelibsiz",actP:"Aʼzoligingiz faol, natijalaringiz hisobingizda saqlanadi.",stfP:"Siz oʻqituvchi hisobi bilan kirgansiz. Videolaringizni oʻqituvchi panelida boshqaring.",ownH:"Xush kelibsiz, siz egasisiz",rO:"Siz egasisiz",rM:"Siz aʼzosiz",rT:"Siz oʻqituvchisiz",ownP:"Barcha videolar va kitoblar siz uchun ochiq.",bkT:"Kitoblarni platformadan ochish",bkP:"Kodlar paneli tepasidagi oltin kartadagi 👑 egasi kodini bir marta kiriting, himoyalangan kitoblar telefoningizda toʻgʻridan-toʻgʻri platformadan ochiladi.",bkS:"Saqlash",bkOk:"Himoyalangan kitoblar toʻgʻridan-toʻgʻri platformadan ochiladi.",bkCh:"Kodni oʻzgartirish",bkE:"Kodni toʻliq kiriting, masalan XXXX-XXXX-XXXX",dash:"Boshqaruv paneli",out:"Chiqish",vids:"Videolarni koʻrish",lib:"Kutubxonani koʻrish",gst:"Siz platformada mehmonsiz",
 only:"Aʼzolar uchun",lockT:"Bu video faqat aʼzolar uchun",lockP:"Koʻrish uchun aʼzoligingiz bilan kiring yoki yangi aʼzolik soʻrang.",
 eCred:"Pochta yoki parol notoʻgʻri.",eUsed:"Bu pochtada hisob bor. Kiring yoki parolni tiklang.",eWeak:"Kamida 8 belgili kuchliroq parol tanlang.",eMail:"Pochtani toʻliq yozing, masalan name@gmail.com.",eMany:"Urinishlar koʻp boʻldi. Bir necha daqiqa kuting.",eNet:"Ulanib boʻlmadi. Internetni tekshirib, qayta urining.",eOff:"Hisob toʻxtatilgan. Institutga murojaat qiling.",eGen:"Amal bajarilmadi. Qayta urinib koʻring."},
tr:{title:"Platforma giriş",sub:"Hemen ziyaretçi olarak ya da genel sorumlunun onayından sonra üye olarak girin.",
 vT:"Ziyaretçi",vP:"Kütüphaneye, kitaplara ve herkese açık videolara hesap açmadan ve onay beklemeden göz atın.",vB:"Ziyaretçi olarak gir",
 mT:"Üye",mP:"Üyelere özel videoları izleyin; ilerlemenizi ve favorilerinizi tüm cihazlarınızda hesabınızda saklayın.",mB:"Üye olarak gir",
 login:"Üye girişi",req:"Üyelik başvurusu",reqS:"Başvurunuz genel sorumluya iletilir. Üyeliğiniz onaydan sonra açılır.",email:"E-posta",pass:"Parola",passH:"En az 8 karakter. E-posta parolanızı kullanmayın.",name:"Ad soyad",nation:"Uyruk",
 enter:"Giriş yap",sendR:"Başvuruyu gönder",forgot:"Parolamı unuttum",have:"Hesabım var",resetT:"Parolayı sıfırla",resetB:"Sıfırlama bağlantısı gönder",resetOk:"Bu e-postanın hesabı varsa sıfırlama iletisi gönderildi",
 ok:"Enstitünün üyeliğimi yönetmek için adımı, uyruğumu ve e-postamı saklamasını kabul ediyorum. 18 yaşından küçüksem velim onaylıyor.",
 pendT:"Başvurunuz genel sorumluda",pendP:"Onaydan sonra üyeliğiniz kendiliğinden açılır. O zamana kadar ziyaretçi olarak gezinebilirsiniz.",blkT:"Üyelik durduruldu",blkP:"Nedenini öğrenmek için enstitüyle iletişime geçin. Ziyaretçi olarak gezinebilirsiniz.",
 hi:"Hoş geldiniz",actP:"Üyeliğiniz etkin ve ilerlemeniz hesabınızda saklanıyor.",stfP:"Öğretmen hesabıyla giriş yaptınız. Videolarınızı öğretmen panelinden yönetin.",ownH:"Hoş geldiniz, sahibi sizsiniz",rO:"Sahibi sizsiniz",rM:"Üyesiniz",rT:"Öğretmensiniz",ownP:"Tüm videolar ve kitaplar size açık.",bkT:"Kitapları platformdan açın",bkP:"Kod panelinin üstündeki altın karttaki 👑 sahip kodunu bir kez girin; korumalı kitaplar telefonunuzda doğrudan platformdan açılır.",bkS:"Kaydet",bkOk:"Korumalı kitaplar doğrudan platformdan açılır.",bkCh:"Kodu değiştir",bkE:"Kodun tamamını girin, örneğin XXXX-XXXX-XXXX",dash:"Yönetim paneli",out:"Çıkış yap",vids:"Videoları izle",lib:"Kütüphaneye göz at",gst:"Platformda ziyaretçi olarak geziniyorsunuz",
 only:"Üyelere özel",lockT:"Bu video yalnızca üyelere açık",lockP:"İzlemek için üyeliğinizle giriş yapın veya yeni üyelik başvurusu gönderin.",
 eCred:"E-posta veya parola yanlış.",eUsed:"Bu e-postanın zaten bir hesabı var. Giriş yapın veya parolayı sıfırlayın.",eWeak:"En az 8 karakterli daha güçlü bir parola seçin.",eMail:"E-postayı tam yazın, örneğin name@gmail.com.",eMany:"Çok fazla deneme yapıldı. Birkaç dakika bekleyin.",eNet:"Bağlanılamadı. İnternetinizi kontrol edip tekrar deneyin.",eOff:"Bu hesap durduruldu. Enstitüyle iletişime geçin.",eGen:"İşlem tamamlanamadı. Tekrar deneyin."}};
const CODE={"auth/invalid-credential":"eCred","auth/wrong-password":"eCred","auth/user-not-found":"eCred","auth/email-already-in-use":"eUsed","auth/weak-password":"eWeak","auth/password-does-not-meet-requirements":"eWeak","auth/invalid-email":"eMail","auth/too-many-requests":"eMany","auth/network-request-failed":"eNet","unavailable":"eNet","auth/user-disabled":"eOff"};
let H,fb=null,loading=null,subs=[],run=0,reg=false,mode="login",keep={},timer=0,synced="";
let state="guest",who="",yt={},bk="",bkEdit=false;// guest | loading | new | pending | active | blocked | staff (teacher) | owner (general supervisor) | offline
const x=k=>T[H.lang()][k],e=s=>H.esc(s),$=s=>document.querySelector(s);
const can=()=>state==="active"||state==="owner";   // teachers no longer open every video (owner's request, 2026-12-21)
function set(s,name=""){if(s===state&&name===who)return;state=s;who=name;if(!can())yt={};if(s!=="owner"){bk="";bkEdit=false}H.changed()}

/* لا تُحمَّل مكتبة الحسابات للزائر، بل عند طلب الدخول أو لمن سبق دخوله من هذا المتصفح */
function connect(){if(!loading)loading=import("./fb.js?v="+(document.querySelector("script[data-v]")||{dataset:{}}).dataset.v).then(m=>{fb=m;fb.setLang(H.lang());fb.onUser(on)}).catch(()=>{loading=null;if(state==="loading")set("offline");throw Object.assign(Error("net"),{code:"unavailable"})});return loading}
async function on(u){if(reg)return;const n=++run,live=()=>n===run;subs.forEach(f=>f());subs=[];synced="";clearTimeout(timer);
 if(!u){H.store.del("mem");return set("guest")}
 H.store.set("mem",1);if(state!=="active")set("loading");const bad=()=>{if(live()&&fb.me())set("offline")};
 try{if(await fb.isAdmin()){if(!live())return;set("owner",u.displayName||"");fb.getBooksKey().then(k=>{if(live()&&state==="owner"&&k!==bk){bk=k;H.redraw()}});return}}catch(z){return bad()}
 if(!live())return;
 subs.push(fb.watchMember(async m=>{try{
  if(!m){const p=await fb.getProfile();if(live())p&&p.status==="active"?set("staff",p.name):set("new",u.displayName||"");return}
  if(m.status==="active"&&!synced)await pull(u.uid);
  if(live())set(m.status,m.name)}catch(z){bad()}},bad))}

/* التقدم والمفضلة: يُدمج ما في الجهاز مع ما في الحساب عند الدخول، ثم يُحفظ كل تغيير */
const better=(a,b)=>!a?b:!b?a:!!a.done!==!!b.done?(a.done?a:b):(a.page||0)>=(b.page||0)?a:b;
async function pull(uid){let c=null;try{c=JSON.parse(await fb.getProgress()||"null")}catch(z){if(z.code)return}
 c=c&&typeof c==="object"?c:{};const l=H.getProg(),m=H.store.get("sync")||{},same=m.u===uid&&!m.d,o={favs:same&&Array.isArray(c.favs)?c.favs:[...new Set([...(c.favs||[]),...l.favs])],p:{...c.p},v:{...c.v}};
 for(const k in l.p)o.p[k]=better(l.p[k],o.p[k]);for(const k in l.v)if(!o.v[k]||l.v[k].s>o.v[k].s)o.v[k]=l.v[k];
 H.setProg(o);synced=uid;if(JSON.stringify(o)!==JSON.stringify(c))dirty()}
function dirty(){if(!synced)return;H.store.set("sync",{u:synced,d:1});clearTimeout(timer);timer=setTimeout(()=>push().catch(()=>{}),2500)}
async function push(){if(!synced)return;clearTimeout(timer);timer=0;const u=synced,j=JSON.stringify(H.getProg());if(j.length>1e5)return;await fb.saveProgress(j);if(synced===u)H.store.set("sync",{u,d:0})}
async function out(){if(synced){await push();H.clearProg();H.store.del("sync")}await fb.logout()}

/* الواجهة */
const inp=(n,a,h="")=>`<label>${e(x(n))}<input name="${n}" ${n==="pass"?"":`value="${e(keep[n]||"")}"`} ${a}>${h?`<span class="hint">${e(h)}</span>`:""}</label>`;
const NAME='required minlength="2" maxlength="80" autocomplete="name"',NAT='required minlength="2" maxlength="60" autocomplete="country-name"',MAIL='type="email" required maxlength="120" dir="ltr" autocomplete="username"';
const consent=()=>`<label class="ck f"><input type="checkbox" required> <span>${e(x("ok"))}</span></label>`;
const formBox=()=>{const m=state==="new"?"new":mode,r=m==="reg",z=m==="reset";
 return `<h2>${e(x(m==="login"?"login":z?"resetT":"req"))}</h2>${r||m==="new"?`<p class="muted">${e(x("reqS"))}</p>`:""}<form class="fm one" id="memF" data-m="${m}">
 ${r||m==="new"?inp("name",NAME)+inp("nation",NAT):""}${m==="new"?"":inp("email",MAIL)}${z||m==="new"?"":inp("pass",`type="password" required dir="ltr" ${r?'minlength="8" autocomplete="new-password"':'autocomplete="current-password"'}`,r?x("passH"):"")}${r||m==="new"?consent():""}
 <p class="ferr" id="memE" role="alert"></p><button class="btn">${e(x(m==="login"?"enter":z?"resetB":"sendR"))}</button></form>
 <div class="acts mlk">${m==="new"?`<button class="lk2" data-mem="out">${e(x("out"))}</button>`:m==="login"?`<button class="lk2" data-mem="reg">${e(x("req"))}</button><button class="lk2" data-mem="reset">${e(x("forgot"))}</button>`:`<button class="lk2" data-mem="login">${e(x("have"))}</button>`}</div>`};
const outB=()=>`<button class="btn line" data-mem="out">${e(x("out"))}</button>`;
const status=()=>({
 loading:()=>`<p class="muted">${e(H.t("loading"))}</p>`,
 offline:()=>`<p>${e(x("eNet"))}</p><div class="acts"><button class="btn" data-mem="retry">${e(H.t("vidRetry"))}</button></div>`,
 pending:()=>`<h2>${e(x("pendT"))}</h2><p>${e(x("pendP"))}</p><div class="acts"><a class="btn" href="#library">${e(x("lib"))}</a>${outB()}</div>`,
 blocked:()=>`<h2>${e(x("blkT"))}</h2><p>${e(x("blkP"))}</p><div class="acts"><a class="btn" href="#library">${e(x("lib"))}</a>${outB()}</div>`,
 active:()=>`<h2>${e(x("hi"))}${H.lang()==="ar"?"،":","} <bdi>${e(who)}</bdi></h2><p>${e(x("actP"))}</p><div class="acts"><a class="btn" href="#videos">${e(x("vids"))}</a>${outB()}</div>`,
 owner:()=>`<h2>${e(x("ownH"))}</h2><p>${e(x("ownP"))}</p><div class="acts"><a class="btn" href="admin.html">${e(x("dash"))}</a><a class="btn" href="#library">${e(x("lib"))}</a>${outB()}</div>${bkBox()}`,
 staff:()=>`<h2>${e(x("hi"))}</h2><p>${e(x("stfP"))}</p><div class="acts"><a class="btn" href="teacher.html">${e(x("dash"))}</a>${outB()}</div>`}[state]||(()=>""))();
/* the owner saves the «المشرف العام — كل الكتب» code once (Firestore meta/books, owner-only): protected book links then carry #k=CODE */
const bkBox=()=>`<hr><h3>${e(x("bkT"))}</h3>`+(bk&&!bkEdit?`<p>✓ ${e(x("bkOk"))}</p><div class="acts"><button type="button" class="btn" id="bkC">${e(x("bkCh"))}</button></div>`:`<p>${e(x("bkP"))}</p><form id="bkF" class="fm"><input name="k" dir="ltr" autocomplete="off" maxlength="300" placeholder="XXXX-XXXX-XXXX"><div class="acts"><button class="btn gold">${e(x("bkS"))}</button></div></form>`);
const choice=(k,i,b)=>`<section class="panel mch"><span class="badge">${H.ic(i)}</span><h2>${e(x(k+"T"))}</h2><p>${e(x(k+"P"))}</p>${b}</section>`;
function view(){return H.pageHead(x("title"),x("sub"),[["",x("title")]])+`<section class="pgb"><div class="wrap mem">${state==="guest"?choice("v","lib",`<a class="btn" href="#library">${e(x("vB"))}</a>`)+`<section class="panel mch"><span class="badge">${H.ic("user")}</span><h2>${e(x("mT"))}</h2><p>${e(x("mP"))}</p><hr>${formBox()}</section>`:`<section class="panel mch one">${state==="new"?formBox():status()}</section>`}</div></section>`}
// لوحة صغيرة في صفحة «تعلّمي»
const strip=()=>state==="guest"?"":state==="new"?`<section class="panel mst"><div><h2>${e(x("req"))}</h2><p>${e(x("reqS"))}</p></div><div class="acts"><a class="btn" href="#member">${e(x("req"))}</a>${outB()}</div></section>`:`<section class="panel mst1">${status()}</section>`;
const lock=()=>state==="loading"?`<div class="panel empty"><p>${e(H.t("loading"))}</p></div>`:`<div class="panel empty"><span class="badge">${H.ic("lock")}</span><h2>${e(x("lockT"))}</h2><p>${e(x(state==="pending"?"pendP":state==="blocked"?"blkP":state==="offline"?"eNet":"lockP"))}</p>${state==="offline"?`<button class="btn" data-mem="retry">${e(H.t("vidRetry"))}</button>`:`<a class="btn" href="#member">${e(x("mB"))}</a>`}</div>`;
async function video(id){await connect();return fb.getVideo(id)}

function init(h){H=h;
 document.addEventListener("click",o=>{if(o.target.closest("#bkC")){bkEdit=true;H.redraw()}});
 document.addEventListener("submit",async o=>{const f=o.target;if(f.id!=="bkF")return;o.preventDefault();const v=String(f.k.value||"").toUpperCase(),m=v.match(/([A-Z0-9@$+]{4})-?([A-Z0-9@$+]{4})-?([A-Z0-9@$+]{4})(?:-?([A-Z0-9@$+]{4}))?(?![A-Z0-9@$+])/);if(!m)return H.toast(x("bkE"));
  const k=m.slice(1).filter(Boolean).join("-"),b=f.querySelector(".btn");b.disabled=true;try{await fb.setBooksKey(k);bk=k;bkEdit=false;H.redraw()}catch(z){b.disabled=false;H.toast(x(CODE[z&&z.code]||"eGen"))}});if(H.store.get("mem")){state="loading";connect().catch(()=>{})}
 const err=z=>{const p=$("#memE"),m=x(CODE[z&&z.code]||"eGen");if(p)p.textContent=m;else H.toast(m)};
 addEventListener("visibilitychange",()=>{if(document.hidden&&timer)push().catch(()=>{})});
 document.addEventListener("input",o=>{const n=o.target.name;if(o.target.closest("#memF")&&["name","nation","email"].includes(n))keep[n]=o.target.value});
 document.addEventListener("click",async o=>{const b=o.target.closest("[data-mem]");if(!b)return;const m=b.dataset.mem;
  if(m==="out"){b.disabled=true;try{await out()}catch(z){b.disabled=false;err(z)}return}
  if(m==="retry"){set("loading");try{if(fb)on(fb.me());else await connect()}catch(z){}return}
  mode=m;H.redraw();const i=$("#memF input");if(i)i.focus()});
 document.addEventListener("submit",async o=>{const f=o.target;if(f.id!=="memF")return;o.preventDefault();const b=f.querySelector(".btn"),g=n=>String(new FormData(f).get(n)||"").trim(),m=f.dataset.m;$("#memE").textContent="";b.disabled=true;
  try{await connect();
   if(m==="login")await fb.login(g("email"),f.pass.value);
   if(m==="reset"){try{await fb.resetPassword(g("email"))}catch(z){if(z.code!=="auth/user-not-found")throw z}H.toast(x("resetOk"));mode="login";return H.redraw()}
   if(m==="reg"){reg=true;try{await fb.register(g("name"),g("email"),f.pass.value);await fb.createMember(g("name"),g("nation"))}finally{reg=false;if(fb.me())on(fb.me())}mode="login"}
   if(m==="new")await fb.createMember(g("name"),g("nation"));
   keep={}}catch(z){err(z)}finally{b.disabled=false}})}
return{init,view,strip,lock,can,video,dirty,text:x,visit:()=>{if(state==="guest")connect().catch(()=>{})},lang:()=>fb&&fb.setLang(H.lang()),active:()=>state==="active",role:()=>({owner:"rO",active:"rM",staff:"rT"})[state]||"",bookKey:()=>state==="owner"?bk:"",openTube:h=>{if(state!=="owner"||!fb)return false;fb.openTube(h);return true},yt:id=>yt[id],keepYt:(id,y)=>{yt[id]=y}}})();

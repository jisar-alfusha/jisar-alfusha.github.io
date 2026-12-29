/* حركة الواجهة: راية ترفرف، ونور ينبعث من الشعار، وومضات، وحروف عربية تنتشر. وشريط البرامج المتحرك.
   الصورة: img/team-bg.webp (المشهد دون الراية) و img/team-flag.webp (الراية وحدها). ومن دونهما تبقى الصورة الثابتة. */
(function(){
"use strict";
const RM=matchMedia("(prefers-reduced-motion: reduce)"),W=1672,H=941,FX=690,FW=800,FH=470,LX=1032,LY=168;
const VS="attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D bg,fl;uniform float t,on;uniform vec2 pt;
float ray(float a,float s,float k){return .5+.5*sin(a*s+k);}
void main(){vec2 q=v*vec2(${W}.,${H}.);
 vec2 par=pt*vec2(5.,3.);vec3 c=texture2D(bg,clamp((q*vec2(.988)+vec2(${W}.,${H}.)*.006+par)/vec2(${W}.,${H}.),0.,1.)).rgb;
 vec2 d=q-vec2(${LX}.,${LY}.);float r=length(d),a=atan(d.y,d.x);
 float pulse=.82+.18*sin(t*1.3);
 float rays=pow(ray(a,7.,t*.32)*ray(a,11.,-t*.21+1.7),1.5)+.55*pow(ray(a,19.,t*.17+.6),5.);
 float halo=exp(-r*r/118000.);float fall=exp(-r/620.)*smoothstep(60.,240.,r);
 vec3 warm=vec3(1.,.93,.70);
 float lum=dot(c,vec3(.3,.6,.1)),sky=smoothstep(.10,.34,c.b-c.r)*smoothstep(.5,.75,c.b);
 c=mix(c,vec3(1.,.965,.80),clamp((rays*fall*1.75+halo*.34)*pulse,0.,.9)*on*mix(.03+.30*smoothstep(.35,.95,lum),1.,sky));
 float px=q.x-${FX}.;float pole=clamp((q.y-40.)/350.,0.,1.)*92.+8.;float s=clamp((px-pole)/690.,0.,1.);float e=s*s*(3.-2.*s)*.75+s*.25;
 float ph=q.x*.0125-t*2.7+q.y*.0022,ph2=q.x*.021-t*4.1+q.y*.006;
 vec2 w=vec2(sin(ph+1.1)*7.+sin(ph2)*2.5,sin(ph)*17.+sin(ph2+.8)*5.)*e;
 vec2 u=vec2(px-w.x,q.y-w.y)/vec2(${FW}.,${FH}.);
 if(u.x>0.&&u.x<1.&&u.y<1.){vec4 f=texture2D(fl,vec2(u.x,max(u.y,0.)));if(u.y<0.)f.a=0.;
  float sh=cos(ph)*.115+cos(ph2+.8)*.05;f.rgb*=1.+sh*(e*.9+.12);
  float g=exp(-r*r/52000.);f.rgb=mix(f.rgb,f.rgb*vec3(1.03,1.,.88)+vec3(.05,.035,0.),g*pulse*on);
  float bx=px*.8+q.y*.45,sw=mod(t*330.,2600.)-300.;f.rgb+=vec3(1.,.95,.8)*exp(-pow((bx-sw)/46.,2.))*.42*on;
  c=mix(c,f.rgb,f.a);}
 c+=warm*exp(-r/150.)*.05*pulse*on;
 gl_FragColor=vec4(c,1.);}`;
const LET="ابتثجحخدذرزسشصضطظعغفقكلمنهوي",rnd=(a,b)=>a+Math.random()*(b-a);
function mount(box){
 const img=box.querySelector("img");let gl,cv=document.createElement("canvas"),fx=document.createElement("canvas"),c2=fx.getContext("2d");
 cv.className=fx.className="hcv";cv.setAttribute("aria-hidden","true");fx.setAttribute("aria-hidden","true");
 try{gl=cv.getContext("webgl",{alpha:false,antialias:false,powerPreference:"low-power"})}catch(e){}
 const still=RM.matches;if(!gl||still)return;
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),ut=U("t"),uo=U("on"),up=U("pt");
 const load=(src,n,name)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);
  [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));gl.uniform1i(U(name),n);ok()};i.onerror=no;i.src=src});
 let P=[],S=[],big=1,w=0,h=0,k=1,on=0,vis=true,last=0,t=0,tx=0,ty=0,mx=0,my=0,nl=.4,ns=.2,lost=false;
 const size=()=>{const b=box.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2),z=Math.min(1,1500/(b.width*dp));w=Math.round(b.width*dp*z);h=Math.round(b.height*dp*z);k=w/W;big=Math.max(1,Math.min(1.9,820/b.width));[cv,fx].forEach(c=>{if(c.width!==w||c.height!==h){c.width=w;c.height=h}});gl.viewport(0,0,w,h)};
 /* حرف ينطلق من الشعار وينتشر */
 const letter=(x,y,b)=>{const a=b?rnd(0,6.283):(Math.random()<.68?rnd(-.5,.5):rnd(2.95,3.75)),v=b?rnd(90,210):rnd(62,112);if(!b){x=LX+Math.cos(a)*rnd(262,300);y=LY+Math.sin(a)*rnd(170,205)+8}P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(b?30:8),l:0,m:b?rnd(1.5,2.6):rnd(3.4,5.2),z:(b?rnd(30,50):rnd(36,64))*big,c:LET[Math.random()*LET.length|0],r:rnd(-.35,.35),vr:rnd(-.3,.3),q:rnd(0,6)})};
 const SP=[[762,60],[700,18],[1330,60],[1390,190],[1432,410],[1210,120],[960,360],[1160,372],[430,800],[1095,900],[1360,905],[165,690],[335,140],[1530,430],[1555,75]];
 const spark=(x,y,z)=>{if(x===undefined){const p=SP[Math.random()*SP.length|0];x=p[0]+rnd(-26,26);y=p[1]+rnd(-18,18)}S.push({x,y,l:0,m:rnd(.7,1.5),z:(z||rnd(20,50))*big,r:rnd(-.3,.3)})};
 const flare=(x,y,z,al)=>{const g=c2.createRadialGradient(x,y,0,x,y,z*.62);g.addColorStop(0,`rgba(255,255,255,${al})`);g.addColorStop(.25,`rgba(255,250,225,${al*.55})`);g.addColorStop(1,"rgba(255,240,190,0)");c2.fillStyle=g;c2.beginPath();c2.arc(x,y,z*.62,0,7);c2.fill();
  c2.fillStyle=`rgba(255,255,255,${al})`;c2.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?z*.085:(i%4?z*.8:z*1.15);c2.lineTo(x+Math.cos(a+Math.PI/2)*q,y+Math.sin(a+Math.PI/2)*q)}c2.fill()};
 const frame=n=>{if(!box.isConnected){io.disconnect();ro.disconnect();const x=gl.getExtension("WEBGL_lose_context");x&&x.loseContext();return}
  requestAnimationFrame(frame);if(!vis||document.hidden||lost||n-last<30)return;const dt=Math.min(.06,(n-last)/1000);last=n;t+=dt;on=Math.min(1,on+dt/1.6);tx+=(mx-tx)*.07;ty+=(my-ty)*.07;
  gl.uniform1f(ut,t);gl.uniform1f(uo,on);gl.uniform2f(up,tx,ty);gl.drawArrays(gl.TRIANGLES,0,3);
  if((nl-=dt)<0&&P.length<22){letter();nl=rnd(.22,.5)}if((ns-=dt)<0){spark();ns=rnd(.16,.5)}
  c2.setTransform(k,0,0,k,0,0);c2.clearRect(0,0,W,H);c2.globalCompositeOperation="source-over";c2.textAlign="center";c2.textBaseline="middle";
  P=P.filter(p=>(p.l+=dt)<p.m);for(const p of P){const f=p.l/p.m,al=Math.min(1,f*5)*Math.min(1,(1-f)*2.4);p.x+=p.vx*dt;p.y+=(p.vy+Math.sin(t*1.6+p.q)*16)*dt;p.vx*=1-.1*dt;p.r+=p.vr*dt;
   c2.save();c2.translate(p.x,p.y);c2.rotate(p.r);c2.globalAlpha=al;const z=p.z*(.75+.4*f);const g=c2.createRadialGradient(0,0,0,0,0,z*.95);g.addColorStop(0,"rgba(255,249,220,.9)");g.addColorStop(1,"rgba(255,236,170,0)");c2.fillStyle=g;c2.fillRect(-z,-z,z*2,z*2);
   c2.font=`700 ${z}px "Jisr Title",Amiri,serif`;c2.lineWidth=z*.09;c2.strokeStyle="rgba(255,255,255,.95)";c2.lineJoin="round";c2.strokeText(p.c,0,0);c2.fillStyle=p.q>3?"#a86f0c":"#123a8c";c2.fillText(p.c,0,0);c2.restore()}
  S=S.filter(s=>(s.l+=dt)<s.m);for(const s of S){const f=s.l/s.m,b=Math.sin(f*Math.PI);c2.save();c2.translate(s.x,s.y);c2.rotate(s.r+f*.5);flare(0,0,s.z*(.4+.6*b),b);c2.restore()}
  if(!cv.isConnected){box.append(cv,fx);requestAnimationFrame(()=>{cv.classList.add("on");fx.classList.add("on")})}};
 const at=e=>{const b=box.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};
 box.addEventListener("pointermove",e=>{const[x,y]=at(e);mx=x/W*2-1;my=y/H*2-1;if(Math.random()<.22)spark(x+rnd(-20,20),y+rnd(-20,20),rnd(12,28))},{passive:true});
 box.addEventListener("pointerleave",()=>{mx=my=0});
 box.addEventListener("click",e=>{const[x,y]=at(e);for(let i=0;i<9;i++)letter(x,y,1);for(let i=0;i<5;i++)spark(x+rnd(-70,70),y+rnd(-60,60),rnd(24,60))});
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();lost=true;cv.remove();fx.remove()});
 const io=new IntersectionObserver(v=>{vis=v[0].isIntersecting}),ro=new ResizeObserver(size);
 Promise.all([load("img/team-bg.webp",0,"bg"),load("img/team-flag.webp",1,"fl"),document.fonts?document.fonts.load('700 40px "Jisr Title"',"ع").catch(()=>0):0]).then(()=>{size();io.observe(box);ro.observe(box);requestAnimationFrame(frame)}).catch(()=>{});
}
/* شريط البرامج: يسير وحده من اليمين إلى اليسار، ويتوقف عند اللمس ثم يعود، ويُسحب بالإصبع */
function reel(el){
 const set=el.children.length;if(!set)return;const base=[...el.children];
 for(let i=0;i<2;i++)base.forEach(c=>{const d=c.cloneNode(true);d.setAttribute("aria-hidden","true");d.tabIndex=-1;el.append(d)});
 let pos=0,hold=0,last=0,vis=false,hov=false,me=false;const len=()=>el.children[set].offsetLeft-el.children[0].offsetLeft;
 const look=()=>{const m=el.scrollLeft+el.clientWidth/2,z=Math.max(260,el.clientWidth*.62);for(const c of el.children){const d=(c.offsetLeft+c.offsetWidth/2-m)/z,a=Math.max(-1,Math.min(1,d));c.style.transform=RM.matches?"":`perspective(1100px) rotateY(${(-a*20).toFixed(2)}deg) scale(${(1-Math.abs(a)*.13).toFixed(3)})`}};
 const wrap=()=>{const L=len();if(L<=0)return;if(el.scrollLeft>=L*2)el.scrollLeft-=L;else if(el.scrollLeft<L*.5)el.scrollLeft+=L;pos=el.scrollLeft};
 el.addEventListener("scroll",()=>{if(!me){pos=el.scrollLeft}me=false;look()},{passive:true});
 ["pointerdown","touchstart","touchmove","wheel","keydown"].forEach(k=>el.addEventListener(k,()=>{hold=performance.now()+3200},{passive:true}));
 el.addEventListener("focusin",()=>{hold=performance.now()+6000});el.addEventListener("mouseenter",()=>{hov=true});el.addEventListener("mouseleave",()=>{hov=false});
 const io=new IntersectionObserver(v=>{vis=v[0].isIntersecting});io.observe(el);
 const go=n=>{if(!el.isConnected){io.disconnect();return}requestAnimationFrame(go);const dt=Math.min(.05,(n-last)/1000);last=n;if(!vis||hov||document.hidden||n<hold||document.querySelector("#ov .ov"))return;wrap();if(RM.matches)return;pos+=dt*Math.max(34,el.clientWidth*.05);me=true;el.scrollLeft=pos};
 requestAnimationFrame(()=>{el.scrollLeft=len();pos=el.scrollLeft;look();requestAnimationFrame(go)});
}
/* عناوين الصفحات والأقسام والنوافذ بلونين. لا تمس عناوين الكتب ولا البطاقات الصغيرة */
const HS=".ph h1:not([data-d]),#app h2:not([data-d]),#shT:not([data-d])",NO=".pg,.mch,.mst,.mst1,.lcard,.adm,.zmb,.radio,.nh";
const paint=()=>document.querySelectorAll(HS).forEach(t=>{t.dataset.d=1;if(t.closest(NO)||t.children.length||!window.JISR_DUO)return;t.classList.add("duo");t.innerHTML=JISR_DUO(t.textContent)});
const scan=()=>{paint();document.querySelectorAll(".hfx:not([data-on])").forEach(b=>{b.dataset.on=1;mount(b)});document.querySelectorAll(".npg:not([data-on])").forEach(b=>{b.dataset.on=1;reel(b)})};
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();

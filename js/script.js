(()=>{"use strict";
const CONFIG={email:"hello@example.com",phone:"+00 000 000 0000",whatsapp:"0000000000",formEndpoint:""};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#yr").textContent=new Date().getFullYear();
const cc={email:["mailto:"+CONFIG.email,CONFIG.email],phone:["tel:"+CONFIG.phone.replace(/\s/g,""),CONFIG.phone],wa:["https://wa.me/"+CONFIG.whatsapp,CONFIG.whatsapp]};
$$("[data-c]").forEach(a=>{const v=cc[a.dataset.c];a.href=v[0];a.textContent=v[1]});
// ---- hyperspace engine: scroll = flying forward through 3D space ----
const rig=$("#rig"),view=$("#view"),panels=$$(".st"),N=panels.length,ids=panels.map(p=>p.id),hud=$("#hud"),hint=$("#hint"),dock=$("#dock"),dl=$$(".dock a");
const SP=2200,P=1000,ZV=SP*3,zs=ids.map((_,i)=>i*SP),C=["255,90,31","139,92,246","56,189,248"];
const cv=$("#fx"),g=cv.getContext("2d");let W,H,cx,cy,camZ=reduce?0:-1700,prev=camZ,near=-1,mx=0,my=0,tmx=0,tmy=0,moved=false;
const STEP=()=>innerHeight*.9,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const stars=Array.from({length:matchMedia("(max-width:760px)").matches?130:260},(_,i)=>({x:(Math.random()-.5)*3800,y:(Math.random()-.5)*2600,z:Math.random()*ZV,c:i%5?"255,255,255":C[i%3]}));
const knots=[{i:0,p:2,q:3,s:105,x:()=>W>900?430:0,y:()=>W>900?-40:-340},{i:5,p:3,q:4,s:95,x:()=>W>900?-430:0,y:()=>W>900?10:-340}];
const size=()=>{const dp=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;g.setTransform(dp,0,0,dp,0,0);$("#spacer").style.height=STEP()*(N-1)+H+"px"};
const jump=i=>scrollTo({top:i*STEP(),left:0,behavior:"auto"});
function drawKnot(k,t){const z0=zs[k.i]+650,S=k.s*(W>900?1:.8),ax=t*.5+camZ*.0006,ay=t*.7;let pv=null;
for(let n=0;n<=150;n++){const a=n/150*6.2832,r=Math.cos(k.q*a)+2,X=r*Math.cos(k.p*a),Y=r*Math.sin(k.p*a),Z=-Math.sin(k.q*a);
const x1=X*Math.cos(ay)+Z*Math.sin(ay),z1=-X*Math.sin(ay)+Z*Math.cos(ay),y1=Y*Math.cos(ax)-z1*Math.sin(ax),z2=Y*Math.sin(ax)+z1*Math.cos(ax),d=z0+z2*S-camZ;
if(d<-60){pv=null;continue}const s=P/(P+d),px=cx+(k.x()+x1*S)*s,py=cy+(k.y()+y1*S)*s,al=clamp((4200-d)/2400,0,1);
if(pv){g.strokeStyle=`rgba(${C[(n>>5)%3]},${al*.8})`;g.lineWidth=1.4*s+.4;g.beginPath();g.moveTo(pv[0],pv[1]);g.lineTo(px,py);g.stroke()}
if(n%3===0){g.fillStyle=`rgba(255,255,255,${al*.85})`;g.beginPath();g.arc(px,py,1.2+2*s,0,7);g.fill()}pv=[px,py]}}
function draw(t,dz){g.clearRect(0,0,W,H);const L=clamp(dz*16+(reduce?0:10),-900,900);
for(const st of stars){const d=((st.z-camZ)%ZV+ZV)%ZV-120;if(d<30)continue;const d2=Math.max(d+L,-800),s1=P/(P+d),s2=P/(P+d2),a=clamp((1-d/ZV)*1.4,0,1);
g.strokeStyle=`rgba(${st.c},${a*.9})`;g.lineWidth=1.3*s1+.3;g.beginPath();g.moveTo(cx+st.x*s1,cy+st.y*s1);g.lineTo(cx+st.x*s2,cy+st.y*s2);g.stroke()}
for(let j=0;j<N*2;j++){const zg=j*SP/2+SP/4,d=zg-camZ;if(d<-60||d>5600)continue;const s=P/(P+d),R=640,a0=zg*.0011+t*.12,al=clamp((5600-d)/3200,0,1)*.65,col=C[j%3];
g.beginPath();for(let k=0;k<6;k++){const a=a0+k*1.0472,x=cx+Math.cos(a)*R*s,y=cy+Math.sin(a)*R*s*.8;k?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();
g.strokeStyle=`rgba(${col},${al*.22})`;g.lineWidth=10*s+2;g.stroke();g.strokeStyle=`rgba(${col},${al})`;g.lineWidth=2*s+.6;g.stroke()}
knots.forEach(k=>drawKnot(k,t))}
function place(){let best=0,bd=1e9;panels.forEach((p,i)=>{const d=zs[i]-camZ,ad=Math.abs(d);if(ad<bd){bd=ad;best=i}
const o=clamp((SP*1.5-d)/(SP*.5),0,1)*clamp((d+380)/380,0,1);if(o<.01){p.style.visibility="hidden";p.style.opacity=0;return}
const side=i%2?1:-1,far=clamp(d/1800,0,1),out=clamp(-d/380,0,1),base=i===0&&W>1100?-250:0;
const sx=base+side*(far*300+out*340),ry=side*(-far*24+out*-22);
p.style.visibility="visible";p.style.opacity=o;p.style.transform=`translate(-50%,-50%) translate3d(${sx}px,${out*-40}px,${-d}px) rotateY(${ry}deg)`});
if(best!==near){near=best;panels.forEach((p,i)=>{const on=i===best;p.classList.toggle("on",on);p.classList.toggle("live",on);const b=$(".body",p);if(b)b.inert=!on});
dl.forEach(a=>{const on=a.getAttribute("href")==="#"+ids[best];a.classList.toggle("on",on);if(on){a.setAttribute("aria-current","true");dock.scrollTo({left:a.offsetLeft-dock.clientWidth/2+a.offsetWidth/2,behavior:"auto"})}else a.removeAttribute("aria-current")});
hud.textContent=`Sector ${String(best+1).padStart(2,"0")} / ${String(N).padStart(2,"0")} · ${panels[best].dataset.label}`;
hint.classList.toggle("off",best!==0);
if(moved)history.replaceState(null,"","#"+ids[best])}}
function step(now){const t=now/1000,tgt=clamp(scrollY/Math.max(1,STEP()*(N-1)),0,1)*(N-1)*SP;prev=camZ;camZ+=(tgt-camZ)*(reduce?1:.07);
mx+=(tmx-mx)*.06;my+=(tmy-my)*.06;cx=W*(.5+mx*.08);cy=H*(.5+my*.08);view.style.perspectiveOrigin=`${50+mx*8}% ${50+my*8}%`;rig.style.transform=`rotateX(${-my*3}deg) rotateY(${mx*4}deg)`;
place();draw(t,camZ-prev)}
const loop=now=>{step(now);requestAnimationFrame(loop)};
addEventListener("pointermove",e=>{tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;ret.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ret.classList.toggle("big",!!e.target.closest("a,button,summary,input,select,textarea"))});
const ret=$("#ret");addEventListener("scroll",()=>{moved=true},{passive:true});
addEventListener("resize",()=>{size();if(reduce)step(performance.now())});
document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(!a)return;const i=ids.indexOf(a.getAttribute("href").slice(1));if(i<0)return;e.preventDefault();
if(a.dataset.s){const s=$("#svc");s.value=a.dataset.s.replace("&amp;","&");s.classList.add("has")}moved=true;jump(i)});
document.addEventListener("focusin",e=>{const p=e.target.closest(".st");if(p){const i=ids.indexOf(p.id);if(i!==near)jump(i)}});
size();const h=ids.indexOf(location.hash.slice(1));if(h>0){jump(h);camZ=zs[h]}
if(reduce){step(performance.now());addEventListener("scroll",()=>step(performance.now()),{passive:true})}else requestAnimationFrame(loop);
// ---- form ----
const form=$("#form"),stt=$("#status"),btn=$("#send");
const rules={name:v=>v.trim().length>1||"Enter your full name.",email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||"Enter a valid email, like name@company.com.",service:v=>!!v||"Choose the service you need.",details:v=>v.trim().length>=20||"Add at least 20 characters about your project."};
const check=el=>{const r=rules[el.name];if(!r)return true;const res=r(el.value),f=el.closest(".f");f.classList.toggle("bad",res!==true);$("small",f).textContent=res===true?"":res;return res===true};
$$("input,select,textarea",form).forEach(el=>{el.addEventListener("blur",()=>check(el));el.addEventListener("input",()=>el.closest(".bad")&&check(el));el.addEventListener("change",()=>{el.classList.toggle("has",!!el.value);el.closest(".bad")&&check(el)})});
form.addEventListener("submit",async e=>{e.preventDefault();stt.className="status";stt.textContent="";
const bad=$$("input,select,textarea",form).filter(el=>!check(el));if(bad.length){bad[0].focus();stt.className="status err";stt.textContent="Fix the highlighted fields and try again.";return}
if(!CONFIG.formEndpoint){stt.className="status err";stt.textContent="This form isn't connected to a service yet. Set formEndpoint in js/script.js (see README), or email us directly.";return}
btn.disabled=true;btn.textContent="Sending…";
try{const r=await fetch(CONFIG.formEndpoint,{method:"POST",headers:{Accept:"application/json"},body:new FormData(form)});if(!r.ok)throw 0;form.reset();$$("select",form).forEach(s=>s.classList.remove("has"));stt.className="status ok";stt.textContent="Inquiry sent. We'll reply by email."}
catch{stt.className="status err";stt.textContent="Couldn't send your inquiry. Check your connection and try again."}
finally{btn.disabled=false;btn.textContent="Send inquiry"}});
})();

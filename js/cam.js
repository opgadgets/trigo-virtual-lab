/* ক্যামেরা মোড: সামনের ক্যামেরা, হাতের ইশারা, ভিডিও রেকর্ড। হাত চেনার কাজ ফোনেই হয়, ছবি কোথাও যায় না। */
(function(){
'use strict';
const T=TVL,{h,G,bd,N,F,toast,store}=T,AW=()=>T.cur&&T.cur.api;
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
const IC={x:'M6 6l12 12M18 6L6 18',flip:'M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4',menu:'M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M7 16v4',panel:'M4 4h16v16H4zM4 14h16',learn:'M12 4L2 9l10 5 10-5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.500',guide:'M9.200 9a3 3 0 1 1 4 2.800c-.8.4-1.200 1-1.200 2M12 17.500v.1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',pen:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',mic:'M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3M6 11a6 6 0 0 0 12 0M12 17v4',cam:'M3 7h12v11H3zM15 11l6-3v9l-6-3'};
const cam=T.cam={on:false,pr:null,dw:store.get('cdw',true),menu:store.get('cmenu',true),pen:false,face:'user',O:null,state:'',hands:[],
 /* ল্যাবটা ছবির কোন অংশে বসবে */
 region(lab){const O=cam.O,pt=O.height>O.width;if(lab.camFull)return{x:0,y:0,w:O.width,h:O.height,W:pt?600:1000,ph:pt};if(pt){const hh=Math.round(O.width*Math.max(.7,Math.min(1.05,lab.ar||.86)));return{x:0,y:O.height-hh-230,w:O.width,h:hh,W:600,ph:true}}const w=850;return{x:O.width-w-16,y:O.height-527-96,w,h:527,W:1000,ph:false}}};
let liv=0,cg=0,ui=null,vid=null,st=null,raf=0,menu=[],page=0,rec=null,tracker=null,lastV=-1,vsign=0,vcool=0,wake=null,logo=null,ac=null,micN=null,dest=null,busy=0,slow=0;
/* ---------- হাতের হিসাব ---------- */
const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
class Euro{constructor(m,b){this.m=m;this.b=b;this.x=null;this.d=0}f(x,dt){if(this.x==null){this.x=x;return x}const al=(fc)=>1/(1+1/(2*Math.PI*fc*dt)),dx=(x-this.x)/dt;this.d+=al(1)*(dx-this.d);this.x+=al(this.m+this.b*Math.abs(this.d))*(x-this.x);return this.x}}
/* ভিডিওর ০-১ বিন্দু থেকে ছবির বিন্দু (কাটছাঁট আর আয়না ধরে) */
function cover(){const O=cam.O,vw=vid.videoWidth||1,vh=vid.videoHeight||1,k=Math.max(O.width/vw,O.height/vh);return{k,ox:(O.width-vw*k)/2,oy:(O.height-vh*k)/2,vw,vh}}
function toO(p){const c=cover();let x=p.x*c.vw*c.k+c.ox;if(cam.face==='user')x=cam.O.width-x;return[x,p.y*c.vh*c.k+c.oy]}
/* ২১ বিন্দু থেকে ভঙ্গি */
function read(P){const palm=Math.max(D(P[0],P[9]),D(P[5],P[17])*1.15)||1,t=i=>D(P[i],P[0])/palm;return{palm,cu:[12,16,20].filter(i=>t(i)<1.45).length,cu2:[12,16,20].filter(i=>t(i)<1.62).length,pin:D(P[4],P[8])/palm,fist:Math.max((t(8)+t(12)+t(16)+t(20))/4,Math.max(t(8),t(12))*.86),v:t(8)>1.55&&t(12)>1.55&&t(16)<1.25&&t(20)<1.25&&D(P[8],P[12])/palm>.28,mid:[(P[4][0]+P[8][0])/2,(P[4][1]+P[8][1])/2],hp:[(P[4][0]+P[8][0]+P[5][0]+P[9][0])/4,(P[4][1]+P[8][1]+P[5][1]+P[9][1])/4],pc:[(P[0][0]+P[5][0]+P[17][0]+P[9][0])/4,(P[0][1]+P[5][1]+P[17][1]+P[9][1])/4],a:Math.atan2(P[9][1]-P[0][1],P[9][0]-P[0][0])}}
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
/* ধরা: চিমটি, মুঠো, বা বিকার ধরার মতো আঙুল বাঁকানো */
const grabK=r=>r.pin<.4?'p':r.cu>=2&&r.pin<.8||r.fist<1.4&&r.pin<1.2?'f':false,/* আসল হাতের ছবিতে মাপা: খোলা হাত ২.৭-৩.৩, বাঁকানো আঙুল ২.০-২.৩৫, চিমটি বা মুঠি আরও কম */holdK=r=>r.pin+r.fist<2.5;
/* এখন যার ওপর কাজ হচ্ছে: ল্যাব, না হয় শেখার পাতা */
const LB=()=>{if(cam.pr)return cam.pr;const L=T.cur,R=cam.R,a=L.api;return{lab:L.lab,S:L.S,api:a,lp:q=>[(q.x-R.x)/R.w*a.W,(q.y-R.y)/R.h*a.H],op:(x,y)=>[R.x+x/a.W*R.w,R.y+y/a.H*R.h],k:R.w/a.W}};
const mHit=q=>cam.pr?null:menu.find(m=>q.x>m.x-12&&q.x<m.x+m.w+12&&q.y>m.y-7&&q.y<m.y+m.h+7);
/* হাতের নিচে কী আছে */
function target(q){if(!T.cur||T.viewer())return null;const m=mHit(q);if(m)return{id:'m'+(m.it.r?m.it.key||m.it.l:m.it.l),n:clean(m.it.l||''),m:m.it};if(cam.pen)return null;const B=LB();if(!B.lab.down)return null;const p=B.lp(q);if(p[0]<0||p[1]<0||p[0]>B.api.W||p[1]>B.api.H)return null;const w=B.lab.what?B.lab.what(p[0],p[1],B.S,B.api):B.lab.id==='circuit'?null:{k:'g',n:''};if(!w)return null;const o=w.x==null?null:B.op(w.x,w.y);return{id:w.k,n:w.n,o,r:(w.r||50)*B.k}}
const kf=()=>Math.min(cam.O.width,cam.O.height)/720;
const api0=a=>{a.roll=null;a.hid=0};
function drop(q){q.g=false;q.edge=-1;q.off=[0,0];if(q.fx)q.fx.x=q.fy.x=null;q.bl=[q.x,q.y,q.t];q.dt=0;q.sl=0}
/* নতুন ফলাফল: আগের হাতের সাথে মিলিয়ে নেয়। ls = হাতের তালিকা, প্রতিটা ২১টা [x,y] */
function feed(ls,now){/* একই হাত দুবার ধরা পড়লে একটাই রাখো */if(ls.length>1){const c=ls.map(P=>read(P));if(D(c[0].pc,c[1].pc)<.7*Math.max(c[0].palm,c[1].palm)){const g=cam.hands.find(k=>k.g&&!k.touch);ls=[g&&D(g.w,ls[1][0])<D(g.w,ls[0][0])?ls[1]:ls[0]]}}const used=new Set(),R=ls.map(P=>read(P)),pr=[],mt=[];/* সব জোড়ার মধ্যে সবচেয়ে কাছেরটা আগে, যেন নতুন হাত পুরনো হাতের জিনিস কেড়ে না নেয় */ls.forEach((P,i)=>cam.hands.forEach(k=>{if(!k.touch){const e=D(k.w,P[0]);if(e<=Math.max(260,R[i].palm*3))pr.push([e,i,k])}}));pr.sort((a,b)=>a[0]-b[0]);for(const[,i,k]of pr)if(!mt[i]&&!mt.includes(k))mt[i]=k;for(let i=0;i<ls.length;i++){const P=ls[i],r=R[i];let q=mt[i];if(!q){const ids=cam.hands.map(k=>k.id);q={id:[0,1,2,3].find(i=>!ids.includes(i)),w:P[0],fx:new Euro(1.4,.012),fy:new Euro(1.4,.012),fa:new Euro(1.2,.6),g:false,off:[0,0],t:now-33,n:0};cam.hands.push(q)}used.add(q);
  const dt=Math.max(.008,Math.min(.2,(now-q.t)/1000));q.t=now;q.w=P[0];q.P=P;q.r=r;q.n++;
  const kind=grabK(r),src=()=>!q.g||q.by==='d'?r.hp:q.by==='f'?r.pc:r.mid;let s;
  if(q.g&&q.by==='d'){/* হাত থামিয়ে ধরা ছিল, এখন আঙুলও বন্ধ করেছে */if(kind){q.by=kind;s=src();q.off=[q.x-s[0],q.y-s[1]];q.c=0}}
  else{const want=q.g?holdK(r):!!kind;if(want===q.g)q.c=0;else q.c=(q.c||0)+1;
   if(q.c>=(q.g?(dt>.06?2:4):dt>.05?1:2)){q.c=0;if(!q.g)take(q,kind);else drop(q)}}
  s=src();/* আঙুল খোলার মুহূর্তে জিনিসটা যেন লাফ না দেয় */if(!(q.g&&q.by!=='d'&&q.c>0)){q.x=q.fx.f(s[0]+q.off[0],dt);q.y=q.fy.f(s[1]+q.off[1],dt)}const ra=q.a==null?r.a:q.a+wrap(r.a-q.a);q.a=q.fa.f(ra,dt);
  dwell(q,now);handle(q)}
 for(const q of cam.hands)if(!q.touch&&!used.has(q)&&now-q.t>(q.g?900:450)){if(q.g){drop(q);handle(q)}q.dead=1}
 cam.hands=cam.hands.filter(q=>!q.dead);
 /* ✌ ধরে রাখলে রেকর্ড শুরু বা শেষ */
 const vh=cam.hands.find(q=>q.r&&q.r.v&&!q.g);if(vh&&now>vcool&&!cam.pr){if(!vsign)vsign=now;cam.vk=Math.min(1,(now-vsign)/1300);cam.vh=vh;if(cam.vk>=1){vsign=0;cam.vk=0;vcool=now+4000;recTog()}}else{vsign=0;cam.vk=0}}
function take(q,by){const r=q.r,p0=q.x==null?r.hp:[q.x,q.y];q.g=true;q.by=by;const s=by==='f'?r.pc:by==='d'?r.hp:r.mid;q.off=[p0[0]-s[0],p0[1]-s[1]];q.a0=q.a==null?r.a:q.a;q.edge=1;q.gp=p0;q.dk=0;q.dt=0;q.sl=0;q.tg=q.tg||target(q)}
/* আঙুল বন্ধ না করেও: জিনিসের ওপর হাত থামিয়ে রাখলে ধরে, আবার থামিয়ে রাখলে ছাড়ে */
function dwell(q,now){const k=kf();if(cam.pr&&q.act&&!q.edge&&!cam.pr.S.h){/* শেখার ধাপ শেষ, হাত খালি */q.act=0;api0(cam.pr.api);if(q.by==='d'){drop(q);q.edge=0;return}}if(!q.g){const t=q.tg=target(q);if(q.bl&&(D(q.bl,[q.x,q.y])>95*k||now-q.bl[2]>3500))q.bl=null;const B=t&&!t.m&&LB();if(!cam.dw||!t||t.id==='g'||q.bl||q.r.v||B&&B.lab.dok&&!B.lab.dok(B.S,t.id)){q.dk=0;q.dt=0;return}if(!q.dt||q.did!==t.id||D(q.dp,[q.x,q.y])>42*k){q.dt=now;q.did=t.id;q.dp=[q.x,q.y];q.dk=0;return}q.dk=Math.min(1,Math.max(0,(now-q.dt-150)/750));if(q.dk>=1)take(q,'d');return}
 /* বন্ধ হাতে কিছু নেই, আর হাতটা ঠিক দরকারি জিনিসের ওপর: তুলে নাও */if(q.by!=='d'&&!q.act&&!q.m&&!q.s&&!q.edge&&!cam.pen){const t=q.tg=target(q),B=t&&!t.m&&LB();if(B&&B.lab.dok&&B.lab.dok(B.S,t.id)){if(q.did!==t.id||!q.dt){q.did=t.id;q.dt=now}else if(now-q.dt>300){q.dt=0;q.edge=1;q.gp=[q.x,q.y];q.a0=q.a}}else q.dt=0;return}
 if(q.by!=='d')return;if(q.m){const h=mHit(q);if(q.m.k==='num'||q.m.k==='opt'&&q.m.f){}else if(q.m.hold){if(!h||h.it.l!==q.m.l)drop(q);return}else{if(!q.edge)drop(q);return}}
 else if(q.act){const B=LB();if(B.lab.busy&&B.lab.busy(B.S,q.id)){q.sl=0;return}}
 else if(!q.edge&&!q.s){drop(q);return}
 if(!q.sl||D(q.sp,[q.x,q.y])>30*k){q.sl=now;q.sp=[q.x,q.y];q.dk=0;return}const w=D(q.gp,[q.x,q.y])>75*k?900:3800;q.dk=Math.max(0,(now-q.sl-w)/900);if(q.dk>=1){q.dk=0;drop(q)}}
function handle(q){const L=T.cur;if(!L||T.viewer())return;const B=LB(),lab=B.lab,S=B.S,api=B.api,lp=B.lp,e=q.edge;q.edge=0;
 if(e===1){const m=mHit(q);if(m){q.m=m.it;q.mx=q.x;m.it.dn&&m.it.dn(q);return}
  if(cam.pen&&!cam.pr){const p=lp(q);T.pen.keep();q.s={t:'pen',c:T.pen.col,p:[[p[0]/api.W,p[1]/api.H]]};T.pen.st.push(q.s);T.pen.paint();return}
  if(lab.down&&(lab.multi||!cam.hands.some(k=>k.act))){const p=lp(q);api.roll=0;api.hid=q.id;if(lab.down(p[0],p[1],S,api)!==false){q.act=1;q.nm=q.tg&&q.tg.n}else api.roll=null;api.touch()}}
 else if(e===-1){if(q.m){q.m.up&&q.m.up(q);q.m=null}if(q.s){q.s=null;T.room.ink()}if(q.act){const p=lp(q);q.act=0;api.hid=q.id;lab.up&&lab.up(p[0],p[1],S,api);api.roll=null;api.hid=0;api.touch()}}
 else if(q.g){if(q.m)q.m.mv&&q.m.mv(q);else if(q.s){const p=lp(q),a=q.s.p,l=a[a.length-1],n=[+(p[0]/api.W).toFixed(4),+(p[1]/api.H).toFixed(4)];if(Math.hypot(n[0]-l[0],n[1]-l[1])>.003){a.push(n);T.pen.paint();T.room.stroke(q.s)}}else if(q.act){const p=lp(q);api.hid=q.id;api.roll=q.touch?null:wrap(q.a-q.a0);lab.move&&lab.move(p[0],p[1],S,api);api.touch()}}}
/* ক্যামেরা চালু রেখে পর্দা ছুঁয়েও করা যায় */
function touchOn(cv){const pt=e=>{const r=cv.getBoundingClientRect(),O=cam.O,k=Math.min(r.width/O.width,r.height/O.height);return[(e.clientX-r.left-(r.width-O.width*k)/2)/k,(e.clientY-r.top-(r.height-O.height*k)/2)/k]},H={};
 cv.addEventListener('pointerdown',e=>{const p=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}const q=H[e.pointerId]={touch:1,id:10+Object.keys(H).length,x:p[0],y:p[1],a:0,a0:0,g:true,by:'t',edge:1};q.tg=target(q);cam.hands.push(q);handle(q)});
 cv.addEventListener('pointermove',e=>{const q=H[e.pointerId];if(!q)return;const p=pt(e);q.x=p[0];q.y=p[1];handle(q)});
 const up=e=>{const q=H[e.pointerId];if(!q)return;delete H[e.pointerId];q.g=false;q.edge=-1;handle(q);cam.hands=cam.hands.filter(k=>k!==q)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
/* ---------- হাতের মেনু ---------- */
const clean=s=>{const d=document.createElement('div');d.innerHTML=String(s);return d.textContent.trim()};
function items(){const L=T.cur;if(!L||!L.P)return[];const S=L.S,api=L.api,R=L.P.reg,o=[];
 const add=(r)=>{if(r.show&&!r.show(S))return;if(r.dis&&r.dis(S))return;const it={r,k:r.k,key:r.key};
  if(r.k==='num'){it.l=r.l;it.v=()=>N(r.get(),3)+(r.u?' '+r.u:'');const nm=()=>Math.max(0,Math.min(1,(r.get()-r.min)/(r.max-r.min)));it.f=nm;it.dn=q=>{q.v0=nm()};it.mv=q=>{const u=Math.max(0,Math.min(1,q.v0+(q.x-q.mx)/(cam.O.width*.46)));let v=r.min+u*(r.max-r.min);v=+(Math.round(v/r.st)*r.st).toFixed(8);v=Math.max(r.min,Math.min(r.max,v));if(v!==r.get())r.set(v)}}
  else if(r.k==='opt'){const ix=()=>Math.max(0,r.opts.findIndex(p=>p[0]===r.get())),big=r.opts.length>4;it.l=r.l;it.v=()=>clean((r.opts[ix()]||['',''])[1]);if(big)it.f=()=>ix()/(r.opts.length-1);it.dn=q=>{q.i0=ix();q.mo=0};it.mv=q=>{if(!big)return;const d=Math.round((q.x-q.mx)/Math.max(26,cam.O.width*.6/r.opts.length));if(d)q.mo=1;const j=Math.max(0,Math.min(r.opts.length-1,q.i0+d));if(j!==ix())r.set(r.opts[j][0])};it.up=q=>{if(!q.mo)r.set(r.opts[(ix()+1)%r.opts.length][0])}}
  else if(r.k==='tog'){it.l=r.l;it.v=()=>r.get()?'চালু':'বন্ধ';it.on=()=>!!r.get();it.dn=()=>r.set(!r.get())}
  else if(r.k==='hold'){it.l=typeof r.l==='function'?r.l(S):r.l;it.hold=1;it.dn=()=>r.dn(S);it.up=()=>r.up(S)}
  else{const t=typeof r.l==='function'?r.l(S):r.l;it.l=t;it.b=1;it.pri=/\bp\b/.test(r.c||'');it.dn=()=>{r.f(S);api.touch()}}
  o.push(it)};
 const w=L.lab.camOn&&!L.lab.camOn(S)?null:L.lab.camMenu;if(w)w.forEach(k=>{const r=R.find(r=>k[0]==='@'?r.k!=='num'&&k.slice(1).split('|').some(z=>clean(typeof r.l==='function'?r.l(S):r.l||'').includes(z)):r.key===k);r&&add(r)});
 else{const g=r=>r.k==='btn'?(/\bp\b/.test(r.c||'')?0:4):r.k==='num'?1:r.k==='opt'?2:3;R.map((r,i)=>[g(r),i,r]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(q=>add(q[2]))}
 return o}
/* বন্ধ বোতামের নিচ থেকে মেনু শুরু */const ctop=()=>{const O=cam.O,k=Math.min(O.clientWidth/O.width,O.clientHeight/O.height)||1;return(72-(O.clientHeight-O.height*k)/2)/k};
function drawMenu(c){menu=[];if(!cam.menu||T.viewer())return;const O=cam.O,pt=O.height>O.width,a=items();const per=pt?5:6;const pages=Math.max(1,Math.ceil(a.length/per));if(page>=pages)page=0;const hot=T.cur.lab.hot&&T.cur.lab.hot(T.cur.S)||'';if(hot){const re=new RegExp(hot),i=a.findIndex(q=>re.test(clean(q.l||'')));if(i>=0){a[i].hot=1;const g=Math.floor(i/per);if(g!==page&&!cam.hands.some(q=>q.tg&&q.tg.m))page=g}}const v=a.slice(page*per,page*per+per);if(pages>1)v.push({l:`আরও (${bd(page+1)}/${bd(pages)})`,b:1,more:1,dn:()=>{page=(page+1)%pages}});
 const w=pt?214:230,hh=pt?66:62,x=pt?O.width-w-12:14;let y=pt?Math.max(96,ctop()):84;
 for(const it of v){const ho=cam.hands.some(q=>q.x>x-12&&q.x<x+w+12&&q.y>y-7&&q.y<y+hh+7),dn=cam.hands.some(q=>q.g&&q.m&&(q.m===it||q.m.r===it.r&&it.r));const bg=dn?'#e0a526':it.pri?'#1d3a6e':it.on&&it.on()?'#dff0da':'#ffffff',al=dn||ho?1:.84;c.globalAlpha=al;c.fillStyle=bg;G.rr(c,x,y,w,hh,14);c.fill();if(ho&&!dn){c.strokeStyle='#e0a526';c.lineWidth=4;c.stroke()}c.globalAlpha=1;if(it.hot&&!dn){c.strokeStyle='#e0a526';c.lineWidth=4+3*Math.abs(Math.sin(performance.now()/260));G.rr(c,x-3,y-3,w+6,hh+6,16);c.stroke()}
  const ink=dn?'#241a00':it.pri?'#fff':'#12284f',fit=(s,z,wt,yy,a)=>{c.font=`${wt} ${z}px HS,"Noto Sans Bengali",sans-serif`;let m=c.measureText(s).width;if(m>w-24)c.font=`${wt} ${Math.max(11,z*(w-24)/m)}px HS,"Noto Sans Bengali",sans-serif`;c.fillStyle=ink;c.textAlign=a||'left';c.textBaseline='middle';c.fillText(s,a==='center'?x+w/2:x+12,yy)};
  const lt=clean(it.l||'');if(it.v){if(lt){fit(lt,16,400,y+18);fit(it.v(),21,700,y+(it.f?41:43))}else fit(it.v(),21,700,y+hh/2,'center');if(it.f){c.fillStyle='#d5dde9';c.fillRect(x+12,y+hh-9,w-24,4);c.fillStyle='#1d3a6e';c.fillRect(x+12,y+hh-9,(w-24)*it.f(),4)}}else if(it.hold){fit(clean(it.l),19,700,y+23,'center');fit('চিমটি ধরে রাখো',15,400,y+46,'center')}else fit(lt,20,700,y+hh/2,'center');
  menu.push({x,y,w,h:hh,it});y+=hh+9}
 /* ধরা মেনু পাতা বদলালেও চালু থাকে */}
/* ---------- ছবি জোড়া ---------- */
cam.video=()=>vid;cam.bg=c=>{const W=cam.O.width,k=cover();c.save();if(cam.face==='user'){c.translate(W,0);c.scale(-1,1)}c.drawImage(vid,k.ox,k.oy,k.vw*k.k,k.vh*k.k);c.restore()};
function compose(){if(!cam.on)return;raf=requestAnimationFrame(compose);const O=cam.O,c=O.getContext('2d'),W=O.width,H=O.height,L=T.cur;if(!L)return stop();
 if(vid.readyState>=2)cam.bg(c);else{c.fillStyle='#1b2b48';c.fillRect(0,0,W,H)}
 const R=cam.R;if(cam.pr)cam.pr.frame(c);else if(R){if(!cam.clear){c.globalAlpha=.86;c.fillStyle='#fff';G.rr(c,R.x,R.y,R.w,R.h,18);c.fill();c.globalAlpha=1}try{c.drawImage(L.cv,R.x,R.y,R.w,R.h);if(T.pen.st.length||T.pen.board||T.pen.lv)c.drawImage(L.dv,R.x,R.y,R.w,R.h)}catch(e){}}
 const now=performance.now();if(!cam.pr)drawMenu(c);
 /* কীভাবে করতে হয়: ছায়া-হাত করে দেখায় */
 if(!cam.hands.some(q=>q.g)&&!T.viewer()&&cam.gd){const B=LB();let p=null;try{p=B.lab.path&&B.lab.path(B.S,B.api)}catch(e){}if(p)T.ghost(c,p.map(z=>B.op(z[0],z[1])),now,kf())}
 for(const q of cam.hands){if(q.x==null||q.touch)continue;const k=kf(),t=q.tg;
  if(!q.g&&t&&t.o){c.beginPath();c.arc(t.o[0],t.o[1],t.r,0,7);c.strokeStyle='rgba(224,165,38,.95)';c.lineWidth=5*k;c.setLineDash([14*k,10*k]);c.stroke();c.setLineDash([])}
  const r=(q.g?17:22)*k;c.beginPath();c.arc(q.x,q.y,r,0,7);c.fillStyle=q.g?'#2c8a4b':'rgba(255,255,255,.3)';c.fill();c.lineWidth=5*k;c.strokeStyle='rgba(18,40,79,.55)';c.stroke();c.lineWidth=3*k;c.strokeStyle=q.g?'#fff':'#ffd45a';c.stroke();
  if(q.dk>0){c.beginPath();c.arc(q.x,q.y,r+11*k,-Math.PI/2,-Math.PI/2+2*Math.PI*q.dk);c.strokeStyle=q.g?'#e0544a':'#2c8a4b';c.lineWidth=9*k;c.stroke()}
  const lb=q.g?(q.act&&q.nm?q.nm+(q.dk>0?': ছাড়ছি…':': ধরা আছে'):''):t&&!t.m&&t.n?t.n+(q.dk>0?': ধরছি…':''):'';if(lb){c.font=`700 ${22*k}px HS,"Noto Sans Bengali",sans-serif`;const w=c.measureText(lb).width+22*k,X=Math.max(6,Math.min(W-w-6,q.x-w/2)),Y=q.y-r-52*k;c.fillStyle=q.g?'#2c8a4b':'#12284f';G.rr(c,X,Y,w,36*k,10*k);c.fill();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(lb,X+11*k,Y+19*k)}
  if(cam.vk&&cam.vh===q){c.beginPath();c.arc(q.r.pc[0],q.r.pc[1],58,-Math.PI/2,-Math.PI/2+2*Math.PI*cam.vk);c.strokeStyle='#e0241b';c.lineWidth=9;c.stroke()}}
 /* নামফলক */
 c.font='700 26px HS,"Noto Sans Bengali",sans-serif';const tt=cam.pr?'হাতের কাজ শেখো':L.lab.title,tw=Math.min(W-260,c.measureText(tt).width);c.globalAlpha=.9;c.fillStyle='#1d3a6e';G.rr(c,12,14,tw+92,58,14);c.fill();c.globalAlpha=1;if(logo&&logo.complete&&logo.naturalWidth){c.fillStyle='#fff';G.rr(c,20,21,44,44,9);c.fill();c.drawImage(logo,22,23,40,40)}c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(tt,76,44,tw);
}
/* ---------- হাত চেনা ---------- */
const V='vendor/hands/';
function load(){if(tracker)return Promise.resolve(tracker);return new Promise((ok,no)=>{const go=()=>{try{const t=new window.Hands({locateFile:f=>V+f});t.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.5,minTrackingConfidence:.5,selfieMode:false});t.onResults(r=>{if(!cam.on)return;feed((r.multiHandLandmarks||[]).map(a=>a.map(toO)),performance.now())});t.initialize().then(()=>{tracker=t;ok(t)},no)}catch(e){no(e)}};if(window.Hands)return go();const s=h('script',{src:V+'hands.js'});s.onload=go;s.onerror=()=>no(Error('load'));document.head.append(s)})}
async function loop(id){let avg=0,n=0;while(cam.on&&busy===id){if(document.hidden||vid.readyState<2||vid.currentTime===lastV){await new Promise(r=>setTimeout(r,12));continue}lastV=vid.currentTime;const t0=performance.now();try{await tracker.send({image:vid})}catch(e){console.error(e);say('হাত চেনা থেমে গেছে। বন্ধ করে আবার চালু করো।');return}const d=performance.now()-t0;avg=avg?avg*.9+d*.1:d;cam.ms=avg;if(++n===40&&avg>(cam.two||110)&&!slow){slow=1;tracker.setOptions({maxNumHands:1})}await new Promise(r=>setTimeout(r,Math.max(4,34-d)))}}
/* ---------- কী করতে হবে, পর্দায় লিখে দেখানো ---------- */
let seen=0,gt='';
function coach(){if(!ui)return;const e=ui.querySelector('.cguide');if(!cam.gd||!cam.ok){e.hidden=true;return}const now=performance.now(),B=LB(),hs=cam.hands.filter(q=>!q.touch);if(hs.length)seen=now;let a='',b='';try{a=B.lab.guide?B.lab.guide(B.S)||'':''}catch(_){}
 const g=cam.hands.find(q=>q.act),q=g||hs[0],B2=B&&B.lab,none=!B2.down||(B2.camOn&&!B2.camOn(T.cur.S))||!B2.what&&B2.id!=='circuit';
 if(!hs.length&&!g){if(now-seen>1200)b='হাত দেখা যাচ্ছে না। পুরো হাতটা ক্যামেরার সামনে তোলো'}
 else if(g)b=B.lab.held&&B.lab.held(B.S,g.id)||'ধরা আছে। সরাও, ছাড়তে হাত খোলো';
 else if(q.m)b=q.m.hold?'ধরে রাখো। থামাতে হাত খোলো':q.m.mv&&q.m.k==='num'||q.m.f?'ডানে-বাঁয়ে সরালে মান বদলাবে':'';
 else if(q.s)b='আঁকছে। থামাতে হাত খোলো';
 else if(q.r&&q.r.palm<46*kf())b='হাতটা ক্যামেরার একটু কাছে আনো';
 else if(q.r&&q.r.palm>330*kf())b='একটু দূরে সরো, হাত বেশি কাছে';
 else if(q.P&&q.P[0][1]>cam.O.height*1.04)b='হাত একটু ওপরে তোলো, কবজি পর্যন্ত যেন দেখা যায়';
 else if(cam.pr&&cam.pr.S.i>3)b='';
 else if(q.g&&!none)b='হাত একবার খোলো, তারপর জিনিসটার ওপর নিয়ে আঙুল বন্ধ করো';
 else if(q.tg&&q.tg.m)b=`${q.tg.n||'এই ঘর'}: আঙুল চাপো বা একটু থামো`;
 else if(q.tg&&q.tg.n)b=B2.dok&&!B2.dok(B.S,q.tg.id)?'':q.tg.n+': আঙুল বন্ধ করো, ধরা পড়বে';
 else b=a?'':!none?'যেটা ধরবে তার ওপরে হাত নাও':'পাশের মেনুতে হাত নিয়ে মান বদলাও';
 const t=`<b>${a}</b>${b?`<span>${b}</span>`:''}`;if(t!==gt){gt=t;e.innerHTML=t}e.hidden=!a&&!b||!!document.querySelector('.toast:not([hidden])');e.classList.toggle('hold',!!g)}
const learn=on=>{if(on){for(const q of cam.hands)if(q.g){drop(q);handle(q)}const S=T.cur&&T.cur.S,t=S&&(S.tt||S);if(t&&t.op)t.op=0;cam.pr=T.practice(cam,()=>learn(false));cam.pen=false}else{for(const q of cam.hands)if(q.g){drop(q);handle(q)}cam.pr=null;store.set('cpr',1)}ui&&(ui.querySelector('.cskip').hidden=!on);sync()};cam.learn=learn;
/* ---------- চালু ও বন্ধ ---------- */
const say=t=>{if(!ui)return;const e=ui.querySelector('.cmsg');e.textContent=t||'';e.hidden=!t};
function fit(){if(!cam.on||(rec&&rec.state!=='inactive'))return;const p=innerHeight>=innerWidth;cam.O.width=p?720:1280;cam.O.height=p?1280:720;ui.classList.toggle('land',!p);T.cur&&T.cur.size()}
async function media(mic){const v={facingMode:cam.face,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}};try{return await navigator.mediaDevices.getUserMedia({video:v,audio:mic?{echoCancellation:true,noiseSuppression:true}:false})}catch(e){if(mic&&e.name!=='NotAllowedError'||mic&&e.name==='NotAllowedError'){const s=await navigator.mediaDevices.getUserMedia({video:v});toast('মাইক পাওয়া যায়নি, ভিডিওতে কথা থাকবে না');return s}throw e}}
function intro(){if(T.viewer())return toast('শিক্ষককে অনুসরণ করার সময় ক্যামেরা মোড চলে না');if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('এই ব্রাউজারে ক্যামেরা চালানো যায় না। Chrome বা Safari দিয়ে খোলো।');
 const cls=T.room.role==='teacher',shr=h('input',{type:'checkbox'});shr.checked=true;const mic=h('input',{type:'checkbox'});mic.checked=store.get('cmic',true);const dw=h('input',{type:'checkbox'});dw.checked=cam.dw;const d=h('dialog',{'aria-label':'ক্যামেরা মোড',cls:'camd'},h('h2',{},'হাতের ইশারায় ল্যাব'),h('ul',{},h('li',{html:'<b>ধরো:</b> জিনিসের ওপর হাত নিয়ে আঙুল বন্ধ করো'}),h('li',{html:'<b>ছাড়ো:</b> হাত পুরো খোলো'}),h('li',{html:'<b>ঘোরানো, নাড়া, ঢালা:</b> চালু হলে পর্দাতেই দেখাবে'})),h('p',{},'ফোন দাঁড় করিয়ে দেড়-দুই হাত দূরে বসো, হাতে যেন আলো পড়ে। '+(cls?'টিক দেওয়া থাকলে ক্যামেরার ছবি শুধু এই ক্লাসের স্টুডেন্টদের কাছে যাবে। রেকর্ড করা ভিডিও ফোনেই থাকে।':'ভিডিও তোমার ফোনেই থাকে, কোথাও পাঠানো হয় না। স্টুডেন্টদের লাইভ দেখাতে চাইলে আগে "অনলাইন ক্লাস" শুরু করো।')),cls?h('label',{cls:'tog'},shr,'স্টুডেন্টরা আমাকে লাইভ দেখবে'):null,h('label',{cls:'tog'},mic,'ভিডিওতে কথাও রেকর্ড হবে'),h('label',{cls:'tog'},dw,'হাত থামিয়ে রাখলেও ধরবে'),h('div',{cls:'row',style:{marginTop:'14px'}},h('button',{cls:'btn p',onclick(){store.set('cmic',mic.checked);cam.dw=dw.checked;store.set('cdw',cam.dw);T.face.share=cls&&shr.checked;d.close();start(mic.checked)}},'ক্যামেরা চালু করো'),h('button',{cls:'btn',onclick:()=>d.close()},'বন্ধ করো')));document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()}
async function start(mic){if(cam.on)return;T.snd&&T.snd.init();cam.mic=mic;T.face&&T.face.pause();try{st=await media(mic)}catch(e){T.face&&T.face.back();return toast(e.name==='NotAllowedError'?'ক্যামেরার অনুমতি দেওয়া হয়নি। ব্রাউজারের সেটিংস থেকে অনুমতি দাও।':'ক্যামেরা চালু হয়নি। অন্য কোনো অ্যাপ ক্যামেরা ব্যবহার করছে কি না দেখো।')}
 if(!T.cur){st.getTracks().forEach(t=>t.stop());return}
 vid=h('video',{playsinline:true,autoplay:true,'aria-hidden':'true'});vid.muted=true;vid.srcObject=st;logo=new Image();logo.src='img/logo.png';
 cam.O=h('canvas',{cls:'out',role:'img','aria-label':'ক্যামেরা ও ল্যাবের ছবি'});const b=(c,i,l,f)=>h('button',{cls:c,onclick:f,'aria-label':l},h('span',{html:svg(IC[i])}),h('small',{},l));
 ui=h('div',{cls:'cam'},cam.O,vid,h('div',{cls:'cmsg',role:'status'}),h('div',{cls:'ccount',hidden:true}),h('div',{cls:'ctime',hidden:true}),h('div',{cls:'cguide',role:'status',hidden:true}),h('button',{cls:'cskip',hidden:true,onclick:()=>learn(false)},'শেখা বাদ দাও'),h('div',{cls:'cbar'},b('m','menu','মেনু',e=>{cam.menu=!cam.menu;store.set('cmenu',cam.menu);sync()}),b('p','pen','কলম',()=>{if(cam.pr)return;if(cam.pen&&T.pen.st.length){T.pen.wipe()}cam.pen=!cam.pen;sync();if(cam.pen)toast('চিমটি দিয়ে বাতাসে লেখো। আবার চাপলে লেখা মুছবে।')}),h('button',{cls:'recb',onclick:recTog,'aria-label':'ভিডিও রেকর্ড'},h('i',{})),b('f','flip','ক্যামেরা',flip),b('l','learn','শেখো',()=>learn(!cam.pr)),b('g','guide','সাহায্য',()=>{cam.gd=!cam.gd;store.set('cgd',cam.gd);sync();coach()}),b('s','panel','প্যানেল',()=>{document.body.classList.toggle('campanel');sync()})),b('cx','x','বন্ধ',stop),T.room.role==='teacher'?h('button',{cls:'clive',onclick(){T.face.share=!T.face.share;if(!T.face.share)T.room.send({t:'co'});sync();toast(T.face.share?'স্টুডেন্টরা এখন তোমাকে দেখছে':'তোমার ছবি যাওয়া বন্ধ, ল্যাব চলছে')}}):null);clearInterval(liv);liv=setInterval(sync,1500);clearInterval(cg);cg=setInterval(coach,160);cam.ok=false;cam.gd=store.get('cgd',true);seen=performance.now();touchOn(cam.O);
 document.body.append(ui);cam.on=true;cam.pen=false;cam.hands=[];page=0;slow=0;document.body.classList.add('camon');sync();fit();try{await vid.play()}catch(e){}raf=requestAnimationFrame(compose);
 try{wake=navigator.wakeLock&&await navigator.wakeLock.request('screen')}catch(e){}
 say('হাত চেনার ফাইল আসছে… প্রথমবার প্রায় ১৩ MB লাগে, পরে লাগে না');const id=++busy;load().then(()=>{if(!cam.on||busy!==id)return;slow=0;tracker.setOptions({maxNumHands:2});say('');cam.ok=true;seen=performance.now()-1200;if(!store.get('cpr')&&!T.viewer())learn(true);loop(id)},e=>{console.error(e);say('হাত চেনার অংশ চালু হয়নি। ইন্টারনেট দেখে আবার চালু করো। ভিডিও রেকর্ড এখনো করা যাবে।')})}
/* প্যানেলে হিসাব ও ফলও দেখাও */
function res(){const m=document.querySelector('.lab .main'),p=document.querySelector('.lab .panel'),b=document.querySelector('.lab .below');if(!m||!p||!b)return;if(cam.on&&document.body.classList.contains('campanel')){if(b.parentNode!==p)p.append(b)}else if(b.parentNode===p)m.append(b)}
function sync(){if(!ui)return;res();ui.querySelector('.m').classList.toggle('on',cam.menu);ui.querySelector('.p').classList.toggle('on',cam.pen);ui.querySelector('.l').classList.toggle('on',!!cam.pr);ui.querySelector('.g').classList.toggle('on',cam.gd);ui.querySelector('.s').classList.toggle('on',document.body.classList.contains('campanel'));const r=rec&&rec.state==='recording';ui.querySelector('.recb').classList.toggle('on',!!r);ui.querySelector('.f').disabled=!!r;const v=ui.querySelector('.clive');if(v){v.classList.toggle('on',T.face.share);v.textContent=T.face.share?`লাইভ: ${bd(T.room.con.length)} জন`:'লাইভ বন্ধ'}}
async function flip(){if(rec&&rec.state==='recording')return;cam.face=cam.face==='user'?'environment':'user';st.getTracks().forEach(t=>t.stop());try{st=await media(cam.mic)}catch(e){cam.face=cam.face==='user'?'environment':'user';try{st=await media(cam.mic)}catch(_){return stop()}toast('অন্য ক্যামেরা পাওয়া যায়নি')}vid.srcObject=st;for(const q of cam.hands)if(q.g){drop(q);handle(q)}cam.hands=[];try{await vid.play()}catch(e){}micN=null}
function stop(){if(!cam.on)return;if(rec&&rec.state==='recording')recStop();for(const q of cam.hands)if(q.g){drop(q);handle(q)}cam.hands=[];cam.pr=null;clearInterval(cg);cam.on=false;busy++;clearInterval(liv);cancelAnimationFrame(raf);const s=st;setTimeout(()=>{s&&s.getTracks().forEach(t=>t.stop());T.face&&T.face.back()},rec?400:0);ui&&ui.remove();ui=null;document.body.classList.remove('camon','campanel');res();G.ar=false;cam.R=null;clearInterval(cnt);if(cam.pen)T.pen.clear();try{wake&&wake.release()}catch(e){}const L=T.cur;if(L){L.api.cam=false;L.size()}}
/* ---------- রেকর্ড ---------- */
let cnt=0,ct=0;
function mix(){try{const X=T.snd&&T.snd.x||ac||(ac=new(window.AudioContext||window.webkitAudioContext)());if(X.state==='suspended')X.resume();dest=X.createMediaStreamDestination();const a=st.getAudioTracks();if(a.length)X.createMediaStreamSource(new MediaStream(a)).connect(dest);if(T.snd&&T.snd.m&&T.snd.x===X)T.snd.m.connect(dest);return dest.stream.getAudioTracks()}catch(e){return st.getAudioTracks()}}
function recTog(){if(!cam.on)return;if(rec&&rec.state==='recording')return recStop();if(cnt){clearInterval(cnt);cnt=0;ui.querySelector('.ccount').hidden=true;return}if(!window.MediaRecorder||!cam.O.captureStream)return toast('এই ব্রাউজারে ভিডিও রেকর্ড হয় না। ফোনের স্ক্রিন রেকর্ডার ব্যবহার করো।');
 let n=3;const e=ui.querySelector('.ccount');e.hidden=false;e.textContent=bd(n);cnt=setInterval(()=>{n--;if(n>0){e.textContent=bd(n);return}clearInterval(cnt);cnt=0;e.hidden=true;recGo()},1000)}
function recGo(){if(!cam.on)return;const s=cam.O.captureStream(30);mix().forEach(t=>s.addTrack(t));const ty=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1.4D401F,mp4a.40.2','video/mp4;codecs=avc1.640028,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t))||'';const ch=[];try{rec=new MediaRecorder(s,{...(ty?{mimeType:ty}:{}),videoBitsPerSecond:5e6,audioBitsPerSecond:128e3})}catch(e){rec=new MediaRecorder(s)}const my=rec;my.ondataavailable=e=>{e.data&&e.data.size&&ch.push(e.data)};my.onstop=()=>{const b=new Blob(ch,{type:(my.mimeType||ty||'video/webm').split(';')[0]});s.getVideoTracks().forEach(t=>t.stop());if(rec===my)rec=null;sync();b.size?result(b):toast('ভিডিও জমা হয়নি, আবার চেষ্টা করো')};my.onerror=()=>{try{my.stop()}catch(e){}};my.start(1000);ct=performance.now();const e=ui.querySelector('.ctime');e.hidden=false;const iv=setInterval(()=>{if(!ui||my.state!=='recording'){clearInterval(iv);e.hidden=true;return}const q=Math.floor((performance.now()-ct)/1000);e.textContent=bd(Math.floor(q/60)+':'+String(q%60).padStart(2,'0'))},250);sync()}
function recStop(){try{rec&&rec.state==='recording'&&rec.stop()}catch(e){}sync()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rec&&rec.state==='recording')recStop()});
function result(b){const u=URL.createObjectURL(b),x=/mp4/.test(b.type)?'mp4':'webm',nm=`trigo-lab-${new Date().toISOString().slice(0,16).replace(/[-:T]/g,'')}.${x}`;let file=null;try{file=new File([b],nm,{type:b.type})}catch(e){}const sh=file&&navigator.canShare&&navigator.canShare({files:[file]});
 const d=h('dialog',{cls:'camd','aria-label':'ভিডিও তৈরি'},h('h2',{},'ভিডিও তৈরি'),h('video',{src:u,controls:true,playsinline:true}),h('p',{},bd((b.size/1048576).toFixed(1))+' MB'+(x==='webm'?'। এটা WebM ফাইল: Facebook, YouTube-এ চলে, কিছু অ্যাপে MP4 করে নিতে হতে পারে।':'')),h('div',{cls:'row'},h('a',{cls:'btn p',href:u,download:nm},'ফোনে রাখো'),sh?h('button',{cls:'btn',onclick:()=>navigator.share({files:[file]}).catch(()=>{})},'শেয়ার করো'):null,h('button',{cls:'btn',onclick:()=>{d.close()}},'বন্ধ করো')));let sv=false;d.querySelector('a').addEventListener('click',()=>{sv=true});d.addEventListener('cancel',e=>{if(!sv){e.preventDefault();toast('আগে ভিডিওটা রাখো, অথবা "বন্ধ করো" চাপো')}});d.addEventListener('close',()=>{d.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)});document.body.append(d);d.showModal();T.lastVideo=b}
addEventListener('resize',()=>{if(cam.on)setTimeout(fit,120)});
Object.assign(cam,{dbg:()=>menu,open:intro,start,stop,feed,fit,rec:recTog,items});
})();

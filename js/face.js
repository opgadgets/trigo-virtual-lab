/* অনলাইন ক্লাসে শিক্ষকের ক্যামেরার ছবি। ক্যামেরা মোডে পুরো দৃশ্য (পেছনে), নইলে কোনায় ছোট ছবি। */
(function(){
'use strict';
const T=TVL,{h,bd,toast}=T,R=T.room;
const face=T.face={on:false,share:false,fps:5,sent:0,bytes:0};
let vid=null,st=null,pip=null,was=false,cv=document.createElement('canvas'),busy=false,said=false;
/* ---------- শিক্ষক ---------- */
const live=()=>R.role==='teacher'&&(T.cam.on?face.share:face.on);
async function tick(){if(busy||!live()||!R.con.length||document.hidden||!R.ch||R.ch.vbusy())return;const cam=T.cam,bg=cam.on,v=bg?cam.video():vid;if(!v||v.readyState<2)return;busy=true;try{
 let hd;if(bg){const O=cam.O,p=O.height>O.width,r=cam.R;cv.width=p?216:384;cv.height=p?384:216;const c=cv.getContext('2d');c.setTransform(cv.width/O.width,0,0,cv.height/O.height,0,0);cam.bg(c);c.setTransform(1,0,0,1,0,0);const a=T.cur&&T.cur.api;hd={t:'c',m:1,o:[O.width,O.height],r:[r.x,r.y,r.w,r.h],cl:cam.clear?1:0,lab:T.cur?T.cur.lab.id:'',vp:a?[Math.round(a.W),Math.round(a.H),a.ph?1:0,1]:null}}
 else{const s=Math.min(v.videoWidth,v.videoHeight);cv.width=cv.height=176;cv.getContext('2d').drawImage(v,(v.videoWidth-s)/2,(v.videoHeight-s)/2,s,s,0,0,176,176);hd={t:'c',m:0}}
 const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',bg?.4:.5));if(b&&live()){const d=new Uint8Array(await b.arrayBuffer());face.sent++;face.bytes+=d.length;R.ch.sendv(hd,d,R.vlink())}}catch(e){console.error(e)}busy=false}
setInterval(tick,1000/face.fps);
const off=()=>{if(R.role==='teacher'&&R.ch)R.send({t:'co'})};
face.toggle=async()=>{if(face.on){face.on=false;kill();off();sync();return false}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('এই ব্রাউজারে ক্যামেরা চালানো যায় না');return false}
 try{await open()}catch(e){toast(e.name==='NotAllowedError'?'ক্যামেরার অনুমতি দেওয়া হয়নি':'ক্যামেরা চালু হয়নি। অন্য অ্যাপ ক্যামেরা ব্যবহার করছে কি না দেখো।');return false}
 face.on=true;sync();return true};
async function open(){st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:15}}});vid=h('video',{playsinline:true,autoplay:true,'aria-label':'আমার ক্যামেরা'});vid.muted=true;vid.srcObject=st;pip=h('div',{cls:'facepip me'},vid,h('small',{},'স্টুডেন্টরা দেখছে'));document.body.append(pip);drag(pip);await vid.play().catch(()=>{})}
function kill(){st&&st.getTracks().forEach(t=>t.stop());st=vid=null;pip&&pip.remove();pip=null}
/* ক্যামেরা মোড একই ক্যামেরা নেয়, তাই ছোট ছবিটা তখন থামে, পরে ফেরে */
face.pause=()=>{was=face.on;if(was)kill()};face.back=()=>{off();if(was&&face.on)open().catch(()=>{face.on=false;sync()});was=false};
face.end=()=>{if(face.on){face.on=false;kill()}face.share=false;sync()};
const sync=()=>document.querySelectorAll('[data-face]').forEach(b=>{b.classList.toggle('on',face.on);b.dataset.face==='w'&&(b.textContent=face.on?'মুখ দেখানো বন্ধ করো':'আমার মুখ দেখাও')});face.sync=sync;
function drag(e){let p=null;e.addEventListener('pointerdown',v=>{const r=e.getBoundingClientRect();p=[v.clientX-r.left,v.clientY-r.top,0];e.setPointerCapture(v.pointerId);v.preventDefault()});e.addEventListener('pointermove',v=>{if(!p)return;p[2]+=Math.abs(v.movementX||0)+Math.abs(v.movementY||0);e.style.left=Math.max(4,Math.min(innerWidth-e.offsetWidth-4,v.clientX-p[0]))+'px';e.style.top=Math.max(4,Math.min(innerHeight-e.offsetHeight-4,v.clientY-p[1]))+'px';e.style.right=e.style.bottom='auto'});e.addEventListener('pointerup',()=>{if(p&&p[2]<6)e.classList.toggle('big');p=null})}
/* ---------- স্টুডেন্ট ---------- */
let sp=null,to=0,dec=false;T.fv=null;
const nums=(a,n)=>Array.isArray(a)&&a.length>=n&&a.slice(0,n).every(x=>Number.isFinite(x)&&x>=0&&x<=4000);
face.recv=async m=>{if(!m.d||dec||R.role!=='student')return;dec=true;let im=null;try{im=await createImageBitmap(new Blob([m.d],{type:'image/jpeg'}))}catch(e){}dec=false;if(!im||R.role!=='student')return;clearTimeout(to);to=setTimeout(face.gone,7000);
 const L=T.cur,bg=m.m===1&&R.follow&&L&&L.lab.id===m.lab&&nums(m.o,2)&&nums(m.r,4)&&nums(m.vp,4)&&m.o[0]>=100&&m.o[1]>=100&&m.vp[0]>=400&&m.vp[1]>=150&&m.r[2]>50&&m.r[3]>50;
 if(bg){const k=JSON.stringify([m.o,m.r,m.vp,m.cl]);if(!T.fv||T.fv.k!==k||!L.bg){T.fv={k,o:m.o,r:m.r,vp:m.vp,cl:m.cl};L.size()}rmp();draw(L.bg,im)}
 else{if(T.fv){T.fv=null;L&&L.size()}if(!sp){sp=h('div',{cls:'facepip'},h('canvas',{role:'img','aria-label':'শিক্ষকের ক্যামেরা'}));document.body.append(sp);drag(sp)}sp.classList.toggle('tall',im.height>im.width);sp.classList.toggle('wide',im.width>im.height);draw(sp.firstChild,im)}
 im.close&&im.close()};
const draw=(c,im)=>{if(!c)return;if(c.width!==im.width||c.height!==im.height){c.width=im.width;c.height=im.height}c.getContext('2d').drawImage(im,0,0)};
const rmp=()=>{sp&&sp.remove();sp=null};
face.gone=()=>{clearTimeout(to);rmp();if(T.fv){T.fv=null;T.cur&&T.cur.size()}};
})();

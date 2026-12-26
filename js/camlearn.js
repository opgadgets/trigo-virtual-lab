/* ক্যামেরা মোডে হাতের কাজ শেখানো: ছায়া-হাত আর ছোট অনুশীলন */
(function(){
'use strict';
const T=TVL,{G,bd}=T,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* আঁকা হাত: (x,y) যেখানে ধরে, z=0 খোলা, 1 বন্ধ */
function hand(c,x,y,s,z,al){c.save();c.globalAlpha=al;c.translate(x,y);c.scale(s,s);c.lineWidth=3;c.strokeStyle='#12284f';c.fillStyle='#fff';c.lineJoin='round';
 const L=[50,56,52,40].map(l=>l*(1-.58*z));for(let i=3;i>=0;i--){c.save();c.translate(2+i*12.500,26);c.rotate((i-1.2)*.13*(1-z));G.rr(c,-6,-L[i],12.500,L[i]+12,6);c.fill();c.stroke();c.restore()}
 G.rr(c,-6,20,54,46,15);c.fill();c.stroke();c.save();c.translate(-2,46);c.rotate(-.95+.75*z);G.rr(c,-7,-34+6*z,14,42,7);c.fill();c.stroke();c.restore();c.fillStyle='#fff';c.fillRect(0,34,30,24);c.restore()}
/* পথ ধরে করে দেখানো: আসে, আঙুল বন্ধ করে, নিয়ে যায়, খোলে */
T.ghost=(c,P,now,k)=>{const n=P.length-1,t=(now/(1700+n*650))%1,z=t<.16?0:t<.26?(t-.16)/.1:t<.86?1:Math.max(0,1-(t-.86)/.07),u=cl((t-.28)/.54,0,1)*n,i=Math.min(n-1,Math.floor(u)),f=u-i,e=f*f*(3-2*f),x=P[i][0]+(P[i+1][0]-P[i][0])*e,y=P[i][1]+(P[i+1][1]-P[i][1])*e,al=.92*Math.min(1,t/.08,(1-t)/.06);
 c.save();c.globalAlpha=.7*al;c.strokeStyle='#e0a526';c.lineWidth=5*k;c.setLineDash([4*k,13*k]);c.lineCap='round';c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();
 if(z>0&&t<.9){c.save();c.globalAlpha=.55*al;c.beginPath();c.arc(x,y,24*k,0,7);c.fillStyle='#e0a526';c.fill();c.restore()}hand(c,x,y,1.15*k,z,al)};
T.practice=(cam,done)=>{const O=cam.O,W=()=>O.width,H=()=>O.height,pt=()=>O.height>O.width,ty=()=>H()*(pt()?.7:.78),q0=()=>pt()?1.7:1.2,S={i:0,t:0,h:null,bx:.3,by:null,op:0,n:0,a:0,dr:[],sw:0,mx:0,ok:0,in:-1e9};
 const api={cam:true,hid:0,roll:null,touch(){},get W(){return W()},get H(){return H()}},tg=()=>pt()?[W()*.62,H()*.33]:[W()*.62,H()*.36],kn=()=>[W()*.5,H()*(pt()?.4:.42)],kp=()=>{const p=kn(),a=S.op/100*Math.PI/2,r=112*q0()/1.7;return[p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r]};
 const next=()=>{S.i++;S.t=0;S.h=null;S.ok=0;T.snd.drop()};
 const bpos=()=>[S.bx*W(),S.by==null?ty():S.by*H()];
 const lab={id:'practice',multi:0,
  what(x,y){const s=q0();if(S.i===1){const p=bpos(),c=[p[0],p[1]-75*s];return Math.hypot(x-c[0],y-c[1])<130*s?{k:'b',n:'বিকার',x:c[0],y:c[1],r:95*s}:null}if(S.i===2){const p=kp();return Math.hypot(x-p[0],y-p[1])<110*s?{k:'s',n:'স্টপকক',x:p[0],y:p[1],r:55*s}:null}if(S.i===3){const p=[W()*.5,ty()-85*s];return Math.hypot(x-p[0],y-p[1])<130*s?{k:'f',n:'ফ্লাস্ক',x:p[0],y:p[1],r:100*s}:null}return null},
  down(x,y){const w=this.what(x,y);if(!w)return false;S.h={k:w.k,x0:x,y0:y,op:S.op,ox:bpos()[0]-x,oy:bpos()[1]-y,l:x};return true},
  move(x,y){const h=S.h;if(!h)return;if(h.k==='b'){S.bx=cl((x+h.ox)/W(),.16,.84);S.by=cl((y+h.oy)/H(),.2,ty()/H())}else if(h.k==='s'){S.op=cl(h.op+(y-h.y0)/(1.9*q0()),0,100)}else{const o=S.sw;S.sw=cl((x-h.x0)/(80*q0()),-1,1);S.mx=Math.min(1,S.mx+Math.abs(S.sw-o)*.11)}},
  up(){const h=S.h;S.h=null;if(!h)return;if(h.k==='b'&&(inT()||performance.now()-S.in<600))next()},
  dok:()=>true,
  busy:()=>S.i===1&&!inT()||S.i===2&&S.op>=8||S.i===3,
  held:()=>S.i===1?(inT()?'দারুণ! এবার হাত খুলে ছেড়ে দাও':'ধরে রেখেই গোল দাগ পর্যন্ত তোলো'):S.i===2?(S.n<3?(S.op<10?'হাত আস্তে নিচে নামাও':'ফোঁটা পড়ছে!'):'এবার হাত ওপরে তুলে বন্ধ করো'):'ডানে-বাঁয়ে দোলাও, রং মিশে যাবে',
  guide:()=>['১. হাত তোলো, তালু ক্যামেরার দিকে','২. বিকার ধরে ওপরে তোলো','৩. স্টপকক ধরে নিচে নামিয়ে খোলো, ওপরে তুলে বন্ধ করো','৪. ফ্লাস্ক ধরে নাড়ো','হয়ে গেছে! এবার আসল পরীক্ষা করো'][S.i],
  path(){const s=q0();if(S.i===0)return null;if(S.i===1){const p=bpos(),t=tg();return[[p[0],p[1]-75*s],t]}if(S.i===2){const p=kp();return S.n<3?[p,[p[0]-30*s,p[1]+75*s]]:[p,[p[0]+25*s,p[1]-75*s]]}if(S.i===3){const x=W()*.5,y=ty()-80*s;return[[x,y],[x-85*s,y],[x+85*s,y],[x,y]]}return null}};
 const inT=()=>{const p=bpos(),t=tg();return Math.hypot(p[0]-t[0],p[1]-75*q0()-t[1])<105*q0()/1.4};
 let last=0;
 function frame(c){const now=performance.now(),rd=Math.min(.5,(now-last)/1000||.016),dt=Math.min(.05,rd);last=now;S.t+=rd;const s=q0(),f0=G.f,a0=G.ar;G.ar=true;G.f=1.5;const w=W(),h=H();
  c.fillStyle='rgba(12,24,48,.34)';c.fillRect(0,0,w,h);
  if(S.i===0){if(cam.hands.some(q=>!q.touch))S.ok+=dt;if(S.ok>.9)next();hand(c,w*.5-20,h*.42+Math.sin(now/420)*8,3.200*s/1.7,0,.92)}
  if(S.i===1){const t=tg(),i=inT();if(i&&S.h)S.in=performance.now();c.beginPath();c.arc(t[0],t[1],100*s/1.4,0,7);c.setLineDash([20,14]);c.lineWidth=8;c.strokeStyle=i?'#57d184':'#ffd45a';c.stroke();c.setLineDash([]);if(i){c.fillStyle='rgba(87,209,132,.25)';c.fill()}c.fillStyle='rgba(232,240,249,.5)';c.fillRect(0,ty(),w,6);if(!S.h&&S.by!=null){S.by=Math.min(ty()/h,S.by+dt*1.6);if(S.by>=ty()/h)S.by=null}if(!S.h)S.bx+=(.3-S.bx)*Math.min(1,dt*5);const p=bpos();G.vessel(c,'bk',{x:p[0],y:p[1],s,V:120,c:[70,150,225],a:.75})}
  if(S.i===2){const p=kn(),k=s/1.7;c.fillStyle='rgba(228,240,250,.85)';c.strokeStyle='#dbe8f5';c.lineWidth=4;G.rr(c,p[0]-20*k,p[1]-230*k,40*k,210*k,8);c.fill();c.stroke();c.fillStyle='rgba(70,150,225,.75)';c.fillRect(p[0]-17*k,p[1]-170*k,34*k,148*k);c.fillStyle='rgba(228,240,250,.9)';c.fillRect(p[0]-8*k,p[1]+18*k,16*k,70*k);G.rr(c,p[0]-46*k,p[1]-24*k,92*k,48*k,12);c.fill();c.stroke();c.save();c.translate(p[0],p[1]);c.rotate(S.op/100*Math.PI/2);c.fillStyle=S.op>=10?'#37a75c':'#e0693b';c.strokeStyle='#3a1a0a';c.lineWidth=4;G.rr(c,-40*k,-17*k,170*k,34*k,17*k);c.fill();c.stroke();G.C(c,112*k,0,25*k,S.op>=10?'#57d184':'#f28a5e','#3a1a0a',4);c.restore();
   if(S.op>=10){S.a+=dt*(1.5+S.op/16);if(S.a>1){S.a=0;S.n++;S.dr.push({y:p[1]+90*k,v:60});T.snd.drop()}}S.dr=S.dr.filter(d=>{d.v+=1500*dt;d.y+=d.v*dt;G.drop(c,p[0],d.y,12*k,'rgba(110,180,240,.95)');return d.y<ty()});G.vessel(c,'bk',{x:p[0],y:ty()+110*k,s:s*.8,V:30+S.n*4,c:[70,150,225],a:.75});G.T(c,'ফোঁটা: '+bd(S.n),p[0]-170*k,p[1],22,{a:'center',c:'#fff',w:700});if(S.n>=3&&S.op<8&&S.t>1)next()}
  if(S.i===3){if(!S.h)S.sw*=Math.exp(-dt*7);const x=w*.5,y=ty(),th=-S.sw*.22;const m=S.mx;G.vessel(c,'cf',{x:x-85*s*Math.sin(th),y,s,V:110,c:[Math.round(225+m*5),Math.round(238-m*110),Math.round(248-m*60)],a:.45+.3*m,tilt:Math.abs(th)>.004?th:0});if(m<1){const g=c.createRadialGradient(x,y-60*s,4,x,y-55*s,(26+60*m)*s);g.addColorStop(0,`rgba(224,70,160,${.85*(1-m)})`);g.addColorStop(1,'rgba(224,70,160,0)');c.fillStyle=g;c.fillRect(x-100*s,y-150*s,200*s,150*s)}c.fillStyle='#ffffff55';G.rr(c,x-110*s,y+26,220*s,16,8);c.fill();c.fillStyle='#57d184';G.rr(c,x-110*s,y+26,Math.max(16,220*s*m),16,8);c.fill();if(m>=.85){S.ok+=dt;if(S.ok>.7)next()}}
  if(S.i===4){G.T(c,'হয়ে গেছে!',w/2,h*.42,44,{a:'center',c:'#fff',w:700});if(S.t>2){G.f=f0;G.ar=a0;done();return}}
  /* কোন ধাপ */for(let i=0;i<4;i++)G.C(c,w/2+(i-1.5)*42,104,i===S.i?14:9,i<S.i?'#57d184':i===S.i?'#ffd45a':'#ffffff88');
  if(S.i>0&&S.i<4&&S.t>12&&!S.h)G.T(c,'আঙুল বন্ধ করলে না ধরলে, জিনিসটার ওপরে হাত এক সেকেন্ড স্থির রাখো',w/2,pt()?238:146,pt()?14:16,{a:'center',c:'#ffe9b0',w:700});
  G.f=f0;G.ar=a0}
 return{lab,S,api,lp:q=>[q.x,q.y],op:(x,y)=>[x,y],k:1,frame}};
})();

/* চালানোর বার: সব চলমান ল্যাবে একইভাবে থামাও, পেছাও, এগোও, গতি আর সময়ের রেখা।
   পেছানো সম্ভব, কারণ ল্যাবের পুরো অবস্থা (S) একটা সাধারণ JSON; সেটাই কিছুক্ষণ পরপর জমা থাকে। */
(function(){
'use strict';
const T=TVL,{h,bd,icon}=T,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* যেসব ল্যাবে ছবি টেনে শুধু ঘোরানো হয়: থামানো অবস্থায়ও ঘোরে, নিজে চালু হয় না */
const TURN=new Set(['orbital','molecule','hybrid','field','lens','circuit']);
/* চলমান নয় এমন ল্যাবে "চালাও" চাপলে একটা মান নিজে নিজে বদলাতে থাকে */
const DEMO={
 lens:{k:'u',l:'বস্তু কাছে আসছে আর দূরে যাচ্ছে',r:S=>[S.f*.35,S.f*3.4],s:16},
 refraction:{k:S=>S.md==='pr'?'ip':'i',l:'আপতন কোণ বদলাচ্ছে',r:S=>S.md==='pr'?[25,85]:[0,85],s:14},
 ph:{k:S=>S.md==='buf'?'x':'p',l:'pH বদলাচ্ছে',r:S=>S.md==='buf'?[-55,55]:[0,14],s:18},
 heat:{k:'dT',l:'তাপমাত্রা বাড়ছে-কমছে',r:()=>[0,120],s:12,on:S=>S.md==='ex'},
 fluid:{k:'hp',l:'গভীরে নামছে আর উঠছে',r:()=>[0,60],s:14,b:1,on:S=>S.md==='hp'},
 vector:{k:'al',l:'মাঝের কোণ বদলাচ্ছে',r:()=>[0,180],s:14,on:S=>S.md==='add'},
 pnj:{k:'V',l:'ভোল্টেজ বদলাচ্ছে',r:()=>[-4,.8],s:16,b:1},
 photo:{k:'la',l:'আলোর রং বদলাচ্ছে',r:()=>[200,700],s:18,b:1},
 optics2:{k:'la',l:'আলোর রং বদলাচ্ছে',r:()=>[400,700],s:16,b:1},
 relativity:{k:'b',l:'রকেটের বেগ বাড়ছে',r:()=>[0,.98],s:16,b:1},
 gas:{k:S=>S.md==='isoV'||S.md==='isoP'?'T':'V',l:'মান বদলাচ্ছে',r:S=>S.md==='isoV'||S.md==='isoP'?[150,800]:[8,45],s:16,b:1},
 field:{f:(S,u)=>{S.p=[.21*Math.cos(u*6.283),.15*Math.sin(u*6.283)]},l:'P বিন্দু ঘুরছে, E মাপা হচ্ছে',s:14},
 atom:{k:'p',l:'একটা একটা করে মৌল বদলাচ্ছে',r:()=>[1,20],s:40,b:1,int:1,saw:1}
};
/* run মান থাকলেও সব সময় চলে */
const LIVE={decay:S=>S.md==='r',rigid:S=>S.md==='spin'};
const SP=[[.25,'¼×'],[.5,'½×'],[1,'১×'],[2,'২×'],[4,'৪×']];
T.play=(L,lab,S,api)=>{
 const demo=DEMO[lab.id],mv=!!lab.tick&&!(demo&&!demo.b&&!demo.on);if(lab.noStage||(!mv&&!demo))return null;
 let hold=false,spd=1,buf=[],at=-1,lr=0,run=0,dOn=false,dt0=0,ctl=lab.ctl||null;
 const reg=()=>L.P?L.P.reg:[],vis=b=>b.k==='btn'&&(!b.show||b.show(S))&&!(b.dis&&b.dis(S)),txt=b=>typeof b.l==='function'?b.l(S):b.l;
 const find=re=>reg().find(b=>vis(b)&&re.test(txt(b)||''));
 /* ল্যাবের নিজের শুরুর বোতাম */
 const prim=()=>reg().find(b=>vis(b)&&/(^| )p( |$)/.test(b.c||''));
 const demoOn=()=>demo&&(!demo.on||demo.on(S)),idle=()=>!S.hm&&!(LIVE[lab.id]&&LIVE[lab.id](S))&&(typeof S.run==='boolean'?!S.run:!mv&&!dOn)&&!(ctl&&ctl.live);
 const playing=()=>!hold&&(dOn||(ctl?ctl.playing(S):!idle()));
 const get=i=>JSON.parse(buf[i]);
 const load=i=>{at=cl(i,0,buf.length-1);const _=S._v;L.load(get(at));if(_!=null)S._v=_;L.chg=true};
 const rec=now=>{if(now-lr<(buf.big?600:200))return;lr=now;const v=S._v;delete S._v;const j=JSON.stringify(S);if(v!=null)S._v=v;if(j===buf[at])return;if(at<buf.length-1)buf.length=at+1;buf.push(j);buf.big=j.length>30000;const mx=buf.big?100:420;if(buf.length>mx)buf.splice(0,buf.length-mx);at=buf.length-1};
 /* ডেমো এখনকার মান থেকেই শুরু হয় */const dgo=()=>{dOn=true;if(demo.f)return;const k=typeof demo.k==='function'?demo.k(S):demo.k,[a,b]=demo.r(S),w=cl((S[k]-a)/(b-a),0,1);dt0=(demo.saw?w*.999:Math.acos(1-2*w)/6.2832)*demo.s};
 const start=()=>{if(ctl&&ctl.play)return ctl.play(S);if(idle()){if(demoOn()&&!demo.b){dgo();return}if(typeof S.run==='boolean'){const b=prim();if(b){b.f(S);api.touch()}else S.run=true}}};
 const P={
  /* এই মুহূর্তে সময় কত গুণে চলবে */rate:()=>hold&&!run?0:spd,
  toggle(){run=0;if(playing())hold=true;else{if(at<buf.length-1)buf.length=at+1;hold=false;start()}L.chg=true;P.sync();api.redraw()},
  wake(){dOn=false;if(hold){hold=false;P.sync()}},
  back(){const b=ctl?null:find(/^আগের ধাপ$/);run=0;if(ctl&&ctl.step){if(ctl.step(S,-1)!==false){if(hold)S.pz=true;hold=false;api.redraw();L.chg=true;return}}else if(b){b.f(S);api.touch();return}
   if(!buf.length)return;if(at===buf.length-1)lr=0,rec(performance.now()+1e4);hold=true;dOn=false;load(at-5);P.sync()},
  fwd(){const b=ctl?null:find(/^পরের ধাপ$/);if(ctl&&ctl.step){if(ctl.step(S,1)!==false){if(hold)S.pz=true;hold=false;api.redraw();L.chg=true;return}}else if(b){b.f(S);api.touch();return}
   if(hold&&at<buf.length-1){load(Math.min(buf.length-1,at+5));P.sync();return}if(idle()){/* শেষ হয়ে গেলে আবার গোড়া থেকে নয় */const o=JSON.stringify(S);start();const q=JSON.parse(o);if(['t','u','x'].some(k=>typeof q[k]==='number'&&S[k]<q[k]-1e-9)){L.load(q);L.chg=true;hold=true;P.sync();return}}hold=true;run=.5;P.sync()},
  tick(dt,now){/* ডেমো আর জমা রাখা */if(dOn&&!demoOn()){dOn=false;P.sync()}if(dOn&&!hold){dt0+=dt*spd;const u=dt0/demo.s;if(demo.f)demo.f(S,u);else{const k=typeof demo.k==='function'?demo.k(S):demo.k,[a,b]=demo.r(S),w=demo.saw?u%1:(1-Math.cos(u*6.283))/2;let v=a+(b-a)*w;if(demo.int)v=Math.round(v);if(v!==S[k]){const q=reg().find(z=>z.key===k&&(!z.show||z.show(S)));q?q.set(+v.toFixed(3)):(S[k]=v)}}L.dirty=L.chg=true}
   if(run>0){run-=dt;if(run<=0){run=0;hold=true;P.sync()}}if(!hold||run)rec(now)},
  dot(){return dOn&&!hold},clear(){buf=[];at=-1;hold=false;dOn=false;run=0;dt0=0;P.sync()},
  sync(){const pl=playing(),v=hold&&!run?0:spd;if(v===1){if('_v'in S){delete S._v;L.chg=true}}else if(S._v!==v){S._v=v;L.chg=true}
   const past=at<buf.length-1;if(P._p!==pl){P._p=pl;bp.innerHTML=icon(pl?'pause':'play','currentColor');bp.setAttribute('aria-label',pl?'থামাও':'চালাও');bp.title=pl?'থামাও':'চালাও'}
   if(document.activeElement!==rg||!P.drag){rg.max=Math.max(1,buf.length-1);rg.value=Math.max(0,at)}rg.disabled=buf.length<3;rg.style.setProperty('--p',(buf.length>1?at/(buf.length-1)*100:100)+'%');
   const a=ctl&&ctl.at&&ctl.at(S),t=dOn&&!hold?demo.l:a?'ধাপ '+a[0]+'/'+a[1]:past?'পেছনের সময়':hold?'থামানো':'';if(P._t!==t){P._t=t;tx.textContent=bd(t);tx.hidden=!t}
   el.hidden=T.viewer()}
 };
 const B=(ic,t,f,c)=>h('button',{cls:'pb '+(c||''),title:t,'aria-label':t,onclick:e=>{f();P.sync();if(e.detail)e.currentTarget.blur()},html:icon(ic,'currentColor')});
 const bp=B('play','চালাও',P.toggle,'main'),tx=h('span',{cls:'ptx',hidden:true}),rg=h('input',{type:'range',min:0,max:1,step:1,value:0,'aria-label':'সময়: টেনে পেছনে যাও',oninput(){P.drag=true;run=0;hold=true;dOn=false;load(+rg.value);P.sync()},onchange(){P.drag=false}});
 const sp=h('select',{'aria-label':'চলার গতি',onchange(){spd=+sp.value;P.sync()}},SP.map(s=>h('option',{value:s[0]},bd(s[1]))));sp.value='1';
 const el=P.el=h('div',{cls:'pbar'},B('start','শুরু থেকে',()=>{api.reset();P.clear()}),B('prev','একটু পেছাও',P.back),bp,B('next','একটু এগোও',P.fwd),h('div',{cls:'ptl'},rg,tx),sp);
 if(demo&&demo.b){P.demoOn=demoOn;P.demo=()=>{if(P.dot())dOn=false;else{dgo();hold=false}api.redraw();P.sync()}}
 P.held=()=>hold&&!run;P.keep=()=>({hold,spd,buf,at});P.put=o=>{hold=o.hold;spd=o.spd;buf=o.buf;at=o.at;sp.value=String(spd);P.sync()};
 P.hands=()=>{dOn=false;if(!TURN.has(lab.id))P.wake()};P.user=()=>{dOn=false};
 return P};
/* কিবোর্ড: স্পেস থামায়-চালায়, তীর চিহ্নে আগে-পরে */
document.addEventListener('keydown',e=>{const L=T.cur,p=L&&L.pl;if(!p||T.viewer()||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|SELECT|TEXTAREA|BUTTON|SUMMARY)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;if(e.key===' '){e.preventDefault();p.toggle()}else if(e.key==='ArrowRight'){e.preventDefault();p.fwd();p.sync()}else if(e.key==='ArrowLeft'){e.preventDefault();p.back();p.sync()}});
})();

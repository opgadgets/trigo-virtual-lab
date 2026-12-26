/* Honours ল্যাবের ব্যুরেট হাতে ধরে চালানো: আগের পরীক্ষাগুলোর ওপর টাইট্রেশনের হাতের কাজ বসানো */
(function(){
'use strict';
const T=TVL,Z=T.titr,E=Z.E,{G,N,NF,bd,h,toast}=T,INK='#12284f';
let P=null;/* এখন যে ল্যাব চলছে তার অবস্থা */
const W0=[[232,241,249],.3],clear=()=>({c:W0[0],a:W0[1]});
/* ---------- যন্ত্রাংশ ---------- */
const probe=nm=>(c,x,y,u)=>{c.save();G.L(c,[[x+36*u,y-172*u],[x+58*u,y-184*u],[x+92*u,y-120*u],[x+96*u,y-2*u]],'#39465a',2.2);if(nm==='ph'){c.fillStyle='rgba(226,238,248,.95)';G.rr(c,x+30*u,y-172*u,12*u,140*u,6*u);c.fill();c.strokeStyle='#6f8fae';c.lineWidth=1.6;c.stroke();c.fillStyle='#31435c';G.rr(c,x+28*u,y-180*u,16*u,24*u,4*u);c.fill();G.C(c,x+36*u,y-30*u,8*u,'#cfe4f7','#6f8fae',1.5)}else{G.L(c,[[x+36*u,y-174*u],[x+36*u,y-44*u]],'#39465a',7*u);c.fillStyle='#8fa3bb';c.fillRect(x+30*u,y-48*u,12*u,26*u);c.fillStyle='#fff';c.fillRect(x+33*u,y-42*u,6*u,13*u)}c.restore()};
const balance=(c,x,y,u)=>{c.fillStyle='#8a96a5';c.fillRect(x-7*u,y-46*u,14*u,12*u);G.rr(c,x-52*u,y-42*u,104*u,7*u,3*u);c.fill();c.fillStyle='#dfe5ec';G.rr(c,x-70*u,y-34*u,140*u,34*u,7*u);c.fill();c.strokeStyle='#9fb0c4';c.lineWidth=1.8;c.stroke();c.fillStyle='#0f2a1c';G.rr(c,x-46*u,y-27*u,92*u,20*u,4*u);c.fill();G.T(c,P?NF(P.tt.va?P.bm:0,3)+' g':'',x,y-16*u,Math.max(11,14*u/G.f),{a:'center',c:'#7dffb0',w:700})};
const grad=(c,x,y,u,cs)=>{const V=G.V.tt;c.strokeStyle='#23405f';for(let i=1;i<=20;i++){const Y=y-V.lev(i/25)*cs;c.lineWidth=i%5?1:1.8;c.beginPath();c.moveTo(x+17*cs,Y);c.lineTo(x+(i%5?9:3)*cs,Y);c.stroke();if(i%5===0)G.T(c,bd(i),x+21*cs,Y,12,{c:INK,w:700})}};
/* ---------- দ্রবণের ধরন ---------- */
const PK=[[226,110,185],.55],CL=[W0[0],.3];
const A=(k,o)=>Z.reg(k,{add:1,hg:1,vs:'bk',sc:.92,vn:'বিকার',col:clear,mt:()=>P?P.nw||[]:[],...o});
A('a_cell',{prb:probe('c')});A('a_ag',{prb:probe('c'),col:(S,V)=>({...clear(),cloud:V>.05?{col:'#ffffff',k:Math.min(.7,V/8)}:null})});
A('a_ph',{prb:probe('ph')});A('a_ce',{prb:probe('ph'),bc:[[245,190,40],.75],col:(S,V)=>{const k=Math.max(0,Math.min(1,(V-S.eq)/3));return{c:[232+12*k,241-26*k,225-150*k],a:.32+.35*k}}});
A('a_wc',{prb:probe('c'),ns:1});A('a_soap',{prb:probe('c'),ns:1,col:(S,V)=>({...clear(),cloud:P&&P.x>8.2?{col:'#ffffff',k:Math.min(.35,(P.x-8.2)/25)}:null})});A('a_ise',{prb:probe('ph'),ns:1});
A('a_bal',{ns:1,vs:'cf',sc:.72,up:42,back:balance,vn:'ফ্লাস্ক',lv:S=>S.va+2,mt:0,t5:'ফ্লাস্কটা ধরে ব্যালান্সের ওপর, ব্যুরেটের নিচে আনো'});
A('a_drop',{ns:1,vs:'tt',sc:1.05,vn:'দাগকাটা নল',prb:grad,lv:S=>S.va,t5:'দাগকাটা নলটা ধরে ব্যুরেটের ঠিক নিচে আনো'});
const B=(k,o)=>Z.reg(k,{hg:1,t8:'রিডিং টেবিলে উঠেছে। এবার পরের নমুনা নাও',nx:'পরের নমুনা নাও',...o});
B('t_pink',{il:'ফেনলফথ্যালিন',c0:CL,c1:CL,ov:PK,nc:CL});
B('t_mr',{il:'মিথাইল রেড',c0:[[229,48,75],.5],c1:[[229,48,75],.5],ov:[[246,206,60],.55],nc:CL,ic:'#e5304b'});
B('t_bpb',{il:'ব্রোমোফেনল ব্লু',c0:[[240,205,50],.5],c1:[[225,200,70],.5],ov:[[90,90,190],.6],nc:CL,ic:'#5a5abe'});
B('t_back',{ds:1,il:'ফেনলফথ্যালিন',c0:PK,c1:[PK[0],.45],ov:[[236,243,248],.25],nc:CL});
B('t_iod',{ds:1,il:'স্টার্চ',starch:1,c0:[[150,80,20],.85],c1:[[245,232,170],.35],ov:[[236,243,248],.25],ic:'#eef0ee'});
B('t_do',{ds:1,il:'স্টার্চ',starch:1,c0:[[214,160,50],.55],c1:[[246,236,180],.35],ov:[[236,243,248],.25],ic:'#eef0ee'});
B('t_vc',{il:'স্টার্চ',c0:CL,c1:CL,ov:[[34,40,110],.85],nc:CL,bc:[[150,80,20],.85],ic:'#eef0ee'});
B('t_so',{il:'ডাইফিনাইল অ্যামিন',c0:[[224,122,30],.7],c1:[[58,74,122],.8],ov:[[70,140,90],.65],nc:[[190,130,50],.65],bc:[[200,232,210],.45],ic:'#8a74b4'});
B('t_edta',{il:'EBT',c0:[[190,30,70],.7],c1:[[150,50,130],.7],ov:[[40,80,190],.75],nc:CL,ic:'#26325e'});
B('t_mohr',{il:'K₂CrO₄',c0:[[250,240,130],.55],c1:[[250,246,200],.75],ov:[[205,110,70],.8],nc:CL,ic:'#f2cf2d'});
B('t_tern',{cl:1,ck:1,c0:[[238,243,247],.93],c1:[[232,240,246],.8],ov:[[170,200,228],.28],lv:S=>S.smp?Math.min(230,S.smp*4+S.va*1.5):0,back:(c,x,y,u)=>{c.fillStyle='#22344f';G.rr(c,x-78*u,y-150*u,156*u,150*u,6*u);c.fill();c.strokeStyle='#e0a526';c.lineWidth=5*u;c.beginPath();c.moveTo(x-34*u,y-34*u);c.lineTo(x+34*u,y-9*u);c.moveTo(x+34*u,y-34*u);c.lineTo(x-34*u,y-9*u);c.stroke()}});
/* ---------- বসানো ---------- */
const attach=(id,g)=>{const lab=T.labs.find(l=>l.id===id);if(!lab)return;const o={...lab},d=lab.hd;
 const on=S=>g.on?g.on(S):S.hm==='h';
 const xs=S=>(typeof d.xs==='function'?d.xs(S):d.xs);
 const vqs=S=>g.vq?g.vq(S):d.y.map(y=>y.f(S.x,S));
 const sig=S=>g.sig?g.sig(S):JSON.stringify([S.h,(d.opts||[]).map(q=>S[q.k]),(d.ctlk||[]).map(q=>S[q]),g.add?0:[S.x,S.si||0]]);
 const bs=S=>JSON.stringify([S.h,(d&&d.opts||[]).map(q=>S[q.k]),S.x]);
 const seed=(S,keep)=>{const t={vf:25,...(g.seed?g.seed(S):{})};if(!g.add){t.vq=vqs(S)[S.si||0];t.cap=g.cap?g.cap(S):`${d.x.l} ${N(S.x,2)} ${d.x.u||''}`.trim()+(g.nm?', '+g.nm[S.si||0]:'')}else t.ar=!!g.auto;const a=S.tt,same=keep&&a&&a.lb===t.lb;S.tt=Z.fresh(g.key(S),t);S.tt.v=same?a.v:50;S.tt.rn=a&&a.v<49.99&&!same?1:0;S.tt.sb=g.add||g.got?'':bs(S);S.tt.sg=sig(S);S.tt.ai=0;if(a&&keep)for(const q of ['tip','dig','curve','mag','ar'])S.tt[q]=a[q]};
 const chk=S=>{if(!g.add&&!g.got&&S.tt&&S.tt.sb&&S.tt.sb!==bs(S)){S.si=0;S.hv=[]}if(!S.tt||S.tt.sg!==sig(S)){const nk=S.tt&&S.tt.k===g.key(S);seed(S,nk)}};
 const nowS=S=>{P=S;if(g.add&&on(S)){if(g.xo)S.x=+g.xo(S).toFixed(6);S.nw=(g.mt?g.mt(S):lab.now(S)).map(r=>/^[\d০-৯−\-+.,×⁰-⁹ ¹²³]+/.test(r[1])&&(S.tt.smp||/তাপ/.test(r[0]))?r:[r[0],'--',r[2]])}};
 const rec=S=>{const t=S.tt;if(t.sp||!t.smp){toast(t.sp?'আগে ধুয়ে আবার শুরু করো':'পাত্রে নমুনা নেই, আগে পিপেট দিয়ে নমুনা নাও');return false}if(g.ok&&!g.ok(S))return false;if(g.xo)S.x=+g.xo(S).toFixed(g.dp==null?4:g.dp);if(g.y)lab.put(S,[S.x,...g.y(S)]);else lab.take(S,S.x)};
 const post=S=>{const t=S.tt;if(!t)return;
  if(g.add){const th=g.th||[],q=g.q?g.q(S):t.va;if(t.ar&&t.at==='u'&&Z.stp(t)===10){let hit=0;while(t.ai<th.length&&q>=th[t.ai]-1e-6){t.ai++;hit=1}if(hit)rec(S)}if(t.tq){t.tq=0;if(t.at!=='u')toast('আগে পাত্রটা ব্যুরেটের নিচে আনো');else if(rec(S)!==false){toast('পাঠ টেবিলে উঠেছে: '+NF(S.x,d.x.dp==null?2:g.dp===0?0:Math.max(1,d.x.dp))+' '+(d.x.u||''))}}if(t.nw){if(t.nw===1&&g.auto){S.rows=[];S.ord=[]}t.nw=0;t.ai=0}return}
  if(t.dn&&!t.tk){t.tk=1;const r=t.rd[t.rd.length-1],V=+(r[1]-r[0]).toFixed(2);if(g.got){g.got(S,V);return}const n=vqs(S).length;S.hv=[...(S.hv||[]).slice(0,S.si||0),V];if((S.si||0)+1>=n){lab.put(S,[S.x,...(g.row?g.row(S,S.hv):S.hv)]);toast(`${t.cap}: রিডিং টেবিলে উঠেছে`)}}
  else if(t.tk&&!t.dn){t.tk=0;if(g.next){g.next(S);return}const n=vqs(S).length;if((S.si||0)+1<n)S.si=(S.si||0)+1;else{S.si=0;S.hv=[];const nx=xs(S).find(x=>!S.rows.some(r=>Math.abs(r[0]-x)<1e-6));if(nx==null){S.hm='g';toast('সব নমুনা শেষ। এবার লেখ ও ফল দেখো')}else S.x=nx}chk(S)}};
 lab.init=function(){const S=o.init.call(lab);S.hm='h';if(!g.add)S.si=0;P=S;if(g.ini)g.ini(S);if(on(S)||!g.on)seed(S);return S};
 lab.on=(S,k,api)=>{P=S;o.on&&o.on.call(lab,S,k,api);if(g.chg)g.chg(S,k);if(S.tt&&(k==='op')&&S.tt.op<6)S.tt.op=0};
 lab.ui=(k,S,api)=>{P=S;const w=h('div');if(!g.noseg)k.seg('hm',[['h','হাতে করো'],['g',g.gl||'যন্ত্র ও লেখ']]);k.node(w,()=>{w.hidden=!on(S)});w.hidden=!on(S);
  const SP=new Proxy({},{get:(_,p)=>S.tt?S.tt[p]:undefined,set:(_,p,v)=>{if(S.tt)S.tt[p]=v;return true},has:(_,p)=>!!S.tt&&p in S.tt,ownKeys:()=>Reflect.ownKeys(S.tt||{}),getOwnPropertyDescriptor:(_,p)=>({value:S.tt&&S.tt[p],enumerable:true,configurable:true,writable:true})});
  if(!S.tt)seed(S);const k2=new k.constructor(w,SP,{...api,touch:q=>{if(q==='op'&&S.tt&&S.tt.op<6)S.tt.op=0;api.touch(q==='op'?'op':undefined)}}),is8=s=>Z.stp(s)===8;
  k2.btns([...(g.add?[{t:'পাঠ নাও',c:'g',f:s=>{s.tq=1}}]:[{t:s=>is8(s)?s.nx||Z.TI[s.k].nx||'পরের নমুনা':'রিডিং লেখো',c:'g',f:s=>is8(s)?Z.wash(s):Z.read(s)}]),{t:'সব প্রস্তুত করে দাও',f:s=>{if(s.dn){Z.wash(s);S.rq=1}else Z.ready(s)}},{t:'ধুয়ে আবার শুরু',c:'s',f:s=>{Z.wash(s);if(g.add)s.nw=1;else s.tk=0}}]);
  k2.num('op','স্টপকক কতটা খোলা',0,100,1,'%');k2.btns([{t:'১ ফোঁটা',c:'s',f:s=>{T.snd.init();Z.rel(s,Z.DV(s))}},{t:'১ mL',c:'s',show:s=>!s.dv,f:s=>Z.rel(s,1)},{t:s=>s.op>=6?'স্টপকক বন্ধ':'ফোঁটা ফোঁটা ছাড়ো',c:'p s',f:s=>{T.snd.init();s.op=s.op>=6?0:26}},{t:'নাড়ো',c:'s',f:s=>{s.sa=1.4}},{t:'স্টার্চ দাও',c:'g s',show:s=>!!Z.TI[s.k].starch,f:s=>{s.st=true;s.nd++;s.ni++}}]);
  if(g.add&&g.th)k2.tog('ar',g.al||'নির্দিষ্ট পরপর নিজে নিজে পাঠ নাও');k2.tog('mag','চুম্বক দিয়ে নিজে নিজে নাড়ো').tog('tip','ধাপের নির্দেশনা দেখাও').tog('dig','ব্যুরেটের রিডিং সংখ্যায় দেখাও');
  k2.sync.forEach(f=>k.sync.push(()=>{if(on(S)&&S.tt)f()}));k2.reg.forEach(r=>k.reg.push({...r,l:typeof r.l==='function'?()=>S.tt?r.l(SP):'':r.l,f:r.f&&(()=>r.f(SP)),show:()=>on(S)&&!!S.tt&&(!r.show||r.show(SP))}));
  const n0=k.el.children.length;o.ui.call(lab,k,S,api);
  /* হাতের কাজের সময় যে ঘরগুলো লাগে না */const el=[...k.el.children].slice(n0),hide=[];el.forEach((e,i)=>{if(e.dataset&&e.dataset.k==='x'){if(g.add&&g.xo)hide.push(e);if(el[i+1]&&el[i+1].classList.contains('box'))hide.push(el[i+1])}});k.el.querySelectorAll('button').forEach(b=>{if(b.textContent==='রিডিং নাও'||b.textContent==='টাইট্রেশন চালিয়ে দেখো')hide.push(b);if(b.textContent==='সব রিডিং একসাথে')b.addEventListener('click',()=>{S.hm='g';api.touch()})});let hs=null;const up=()=>{const v=on(S);if(v===hs)return;hs=v;hide.forEach(e=>{e.style.display=v?'none':''})};up();k.sync.push(up)};
 const eng=f=>(x,y,S,api)=>{P=S;if(on(S)){if(!S.tt)return false;return E[f](x,y,S.tt,api)}return o[f]?o[f].call(lab,x,y,S,api):f==='down'?false:undefined};
 lab.down=eng('down');lab.move=eng('move');lab.up=eng('up');lab.hover=(x,y,S,api)=>{P=S;return on(S)&&S.tt?E.hover(x,y,S.tt,api):o.hover?o.hover.call(lab,x,y,S,api):'default'};
 lab.tick=(S,dt,api)=>{P=S;const r=o.tick?o.tick.call(lab,S,dt,api):false;if(!on(S)){S.rq=0;if(T.titr.sn){T.titr.sn=0;T.snd.set(0,0,0)}return r}chk(S);if(S.rq&&!S.tt.tk&&!S.tt.dn){S.rq=0;Z.ready(S.tt)}nowS(S);E.tick(S.tt,dt,api);post(S);T.titr.sn=1;return true};
 lab.multi=1;lab.camOn=S=>{P=S;return on(S)};for(const f of ['what','guide','path','hot'])lab[f]=(...a)=>{const i=f==='what'?2:0,S=a[i];P=S;if(!on(S)||!S.tt)return null;a[i]=S.tt;return E[f](...a)};for(const f of ['busy','held','dok'])lab[f]=(S,id)=>{P=S;return on(S)&&S.tt?E[f](S.tt,id):f==='busy'?false:f==='dok'?true:''};lab.vtick=o.vtick;lab.stop=api=>{E.stop();o.stop&&o.stop.call(lab,api)};
 lab.draw=(c,W,H,S,api,dt)=>{P=S;if(on(S)&&S.tt){Z.hg=(c,b)=>g.gr?g.gr(c,b,S):lab.gph(c,b,S);E.draw(c,W,H,S.tt,api,dt);return}o.draw.call(lab,c,W,H,S,api,dt)};
 Object.assign(lab,{tall:1,camFull:1,always:1,camMenu:['op',...(g.add?['@পাঠ নাও']:['@রিডিং লেখো|পরের নমুনা|নমুনা নাও|ফেরো|আবার করো']),'@১ ফোঁটা','@নাড়ো','@সব প্রস্তুত','@ধুয়ে','hm',...(g.cm||[])],tags:(lab.tags||'')+' ব্যুরেট burette'})};
const seq=(a,b,s)=>{const r=[];for(let x=a;x<=b+1e-9;x+=s)r.push(+x.toFixed(3));return r};
/* ---------- যোগ করে পাঠ নেওয়া ---------- */
attach('h_conduct',{add:1,auto:1,key:S=>S.kd==='ag'?'a_ag':'a_cell',seed:S=>({vf:50,vq:20,lf:'নমুনা 50 mL',lb:S.kd==='ag'?'0.1 M KCl':'0.1 M NaOH'}),xo:S=>S.tt.va,dp:2,th:seq(0,20,.5),al:'প্রতি ০.৫ mL-এ নিজে নিজে পাঠ নাও'});
attach('h_potent',{add:1,auto:1,key:S=>S.kd==='ce'?'a_ce':'a_ph',seed:S=>({vf:20,vq:28,eq:200*T.HX.rn(S,0,.04,.06),lf:'নমুনা 20 mL',lb:S.kd==='ce'?'0.1 M Ce⁴⁺':'0.1 M NaOH'}),xo:S=>S.tt.va,dp:2,th:seq(0,28,.25),al:'প্রতি ০.২৫ mL-এ নিজে নিজে পাঠ নাও'});
attach('h_cmc',{add:1,auto:1,key:()=>'a_soap',seed:()=>({vf:50,vq:13,lb:'0.1 M SDS'}),xo:S=>100*S.tt.va/(50+S.tt.va),dp:2,ok:S=>S.tt.va>0||(toast('আগে একটু SDS দাও'),false),th:seq(.5,12.5,.5),al:'প্রতি ০.৫ mL-এ নিজে নিজে পাঠ নাও'});
attach('h_onsager',{add:1,auto:1,key:()=>'a_wc',seed:S=>({vf:100,vq:20,lb:'0.06 M '+(S.sa==='NaOAc'?'CH₃COONa':S.sa)}),xo:S=>.06*S.tt.va/(100+S.tt.va),dp:6,ok:S=>S.tt.va>0||(toast('আগে একটু লবণের দ্রবণ দাও'),false),th:[.5,1,2,3,5,7,9,11,13,15,17,19,20],al:'ধাপে ধাপে নিজে নিজে পাঠ নাও'});
attach('h_ka',{add:1,auto:1,key:()=>'a_wc',seed:()=>({vf:100,vq:25,lb:'0.5 M এসিড'}),xo:S=>.5*S.tt.va/(100+S.tt.va),dp:5,ok:S=>S.tt.va>0||(toast('আগে একটু এসিড দাও'),false),th:[.2,.4,.8,1.5,3,5,8,12,18,25],al:'ধাপে ধাপে নিজে নিজে পাঠ নাও'});
attach('h_ise',{add:1,auto:1,key:()=>'a_ise',seed:()=>({vf:100,vq:33,lb:'4 g/L Ca²⁺'}),xo:S=>4000*S.tt.va/(100+S.tt.va),dp:1,ok:S=>S.tt.va>0||(toast('আগে একটু Ca²⁺ দ্রবণ দাও'),false),th:[.05,.1,.25,.5,1,2.5,5,10,20,33],al:'ধাপে ধাপে নিজে নিজে পাঠ নাও'});
attach('h_pkaT',{add:1,key:()=>'a_half',cm:['x'],seed:()=>({vf:25,vq:12.5,lf:'এসিড 25 mL',lb:'0.1 M NaOH'}),mt:S=>{const y=pkY(S);return[['pH',y==null?'--':NF(y,3),''],['তাপমাত্রা',N(S.x,0),'°C']]},ok:S=>pkY(S)!=null||(toast('আগে ব্যুরেট থেকে NaOH দাও'),false),y:S=>[+(pkY(S)+(S.nz?T.HX.gau()*.004:0)).toFixed(3)]});
function pkY(S){const v=S.tt.va-S.tt.un;if(v<.3||v>24.5)return null;return T.HEXP.find(d=>d.id==='h_pkaT').y[0].f(S.x,S)+Math.log10(v/(25-v))}
const cal=T.HEXP.find(d=>d.id==='h_calib');
attach('h_calib',{add:1,key:()=>'a_bal',on:S=>S.hm==='h'&&S.gl!=='p',seed:()=>({vf:1,vq:25,lb:'পাতিত পানি',mag:false}),mt:S=>{S.bm=S.tt.va*(cal.y[0].f(1,S));return[]},xo:S=>S.tt.va,dp:2,ok:S=>S.tt.va>0||(toast('আগে পানি ফেলো'),false),th:seq(5,25,5),al:'প্রতি ৫ mL-এ নিজে নিজে ওজন নাও'});
attach('h_drop',{add:1,auto:1,key:()=>'a_drop',seed:S=>({vf:1,vq:10,lb:'পাতিত পানি',mag:false,dv:+T.HX.rn(S,0,.042,.056).toFixed(5)}),xo:S=>S.tt.dc,dp:0,q:S=>S.tt.dc,ok:S=>S.tt.dc>0||(toast('আগে ফোঁটা ফেলো'),false),mt:S=>[['ফোঁটা গোনা',bd(S.tt.dc||0),'টি'],['আয়তন',NF(S.tt.va,2),'mL']],th:seq(20,200,20),al:'প্রতি ২০ ফোঁটায় নিজে নিজে পাঠ নাও'});
const T10={a_cell:'স্টপকক অল্প খুলে টাইট্রেন্ট দাও, প্রতি ধাপে পরিবাহিতার পাঠ নাও',a_ag:'স্টপকক অল্প খুলে KCl দাও, সাদা AgCl পড়বে; ধাপে ধাপে পাঠ নাও',a_ph:'স্টপকক অল্প খুলে NaOH দাও, নেড়ে pH-এর পাঠ নাও',a_ce:'স্টপকক অল্প খুলে Ce⁴⁺ দাও, নেড়ে বিভবের পাঠ নাও',a_wc:'ঘন দ্রবণ অল্প অল্প দাও, নেড়ে পরিবাহিতার পাঠ নাও',a_soap:'SDS দ্রবণ অল্প অল্প দাও, ফেনা না তুলে নাড়ো, পাঠ নাও',a_ise:'প্রমাণ Ca²⁺ দ্রবণ ফোঁটা ফোঁটা দাও, বিভবের পাঠ নাও',a_bal:'স্টপকক খুলে দাগ পর্যন্ত পানি ফেলো, বন্ধ করে ওজন নাও',a_drop:'স্টপকক অল্প খুলে সমান ফোঁটা ফেলো, ধারা যেন না হয়'};for(const k in T10)Z.TI[k].t10=T10[k];
Z.reg('a_half',{...Z.TI.a_ph,t10:'ঠিক 12.5 mL NaOH দাও (অর্ধেক প্রশমন)। তারপর তাপমাত্রা বদলে বদলে "পাঠ নাও"'});
/* ---------- প্রতি নমুনায় আলাদা টাইট্রেশন ---------- */
attach('h_ester',{key:()=>'t_pink',cm:['x'],seed:()=>({vf:5,lf:'মিশ্রণ 5 mL',lb:'NaOH'})});
attach('h_solub',{key:()=>'t_pink',cm:['x'],seed:()=>({vf:25,lf:'সম্পৃক্ত দ্রবণ',lb:'0.05 M NaOH'})});
attach('h_adsorb',{key:()=>'t_pink',cm:['x'],seed:()=>({vf:5,lf:'ছাঁকনি 5 mL',lb:'0.1 M NaOH'})});
attach('h_i3',{key:()=>'t_iod',cm:['x'],nm:['CCl₄ স্তর','জলীয় স্তর'],seed:S=>S.si?{vf:10,lf:'জলীয় স্তর',lb:'0.05 M থায়ো'}:{vf:5,lf:'CCl₄ স্তর',lb:'0.01 M থায়ো'}});
const ro=S=>S.ts==='pr'?.8:1.05,ty=T.HEXP.find(d=>d.id==='h_ternary');
attach('h_ternary',{key:()=>'t_tern',cm:['x'],vq:S=>{const a=ty.y[0].f(S.x,S);return[20*a/(100-a)/ro(S)]},row:(S,v)=>{const m=v[0]*ro(S);return[+(100*m/(20+m)).toFixed(1)]},cap:S=>`পানি ${N(S.x,0)}%`,seed:S=>({vf:20,lf:'পানি + জৈব',lb:S.ts==='pr'?'প্রোপানল':'অ্যাসিটিক এসিড'})});
/* পরিমাণগত বিশ্লেষণ: ব্ল্যাঙ্ক ও নমুনা দুটোই হাতে */
const Q=T.QA,QT={kj:['t_mr','NaOH'],co:['t_pink','NaOH'],oh:['t_pink','NaOH'],nh:['t_pink','NaOH'],al:['t_bpb','NaOH'],di:['t_iod','Na₂S₂O₃'],as:['t_back','HCl'],vc:['t_vc','I₂'],sv:['t_back','HCl'],iv:['t_iod','Na₂S₂O₃'],so:['t_so','Fe²⁺']};
const qk=S=>Q[S.k].f.map(f=>f[0]).filter(k=>/^V[bs]?$/.test(k)),qin=S=>{if(S.qs===S.k+S.qn)return;S.qs=S.k+S.qn;S.tr={};S.tm={};S.si=0;if(QT[S.k])qk(S).forEach(k=>{S.tr[k]=S.v[k];if(S.hm==='h')S.v[k]=null})};
attach('h_quant',{gl:'যন্ত্র ও হিসাব',on:S=>S.hm==='h'&&!!QT[S.k],ini:qin,chg:(S,k)=>{if(k==='hm'&&QT[S.k]&&S.tr){if(S.hm==='g')qk(S).forEach(q=>{if(S.v[q]==null)S.v[q]=S.tr[q]});else qk(S).forEach(q=>{S.v[q]=S.tm&&S.tm[q]!=null?S.tm[q]:null})}qin(S)},
 key:S=>(QT[S.k]||QT.kj)[0],vq:S=>qk(S).map(k=>S.tr[k]),cap:S=>qk(S).length>1?(S.si?'নমুনা':'ব্ল্যাঙ্ক'):'নমুনা',sig:S=>{qin(S);return JSON.stringify([S.k,S.qn,S.si,S.tr])},
 seed:S=>({vf:25,curve:false,...(S.si+1>=qk(S).length?{t8:'রিডিং শেষ, হিসাব নিচে দেখো',nx:'আবার করো'}:{t8:'ব্ল্যাঙ্ক শেষ। এবার নমুনা নাও',nx:'এবার নমুনা নাও'}),lf:qk(S).length>1&&!S.si?'ব্ল্যাঙ্ক':'নমুনা',lb:QT[S.k]?`${S.v.M} M ${QT[S.k][1]}`:''}),
 got:(S,V)=>{S.v[qk(S)[S.si||0]]=V;(S.tm=S.tm||{})[qk(S)[S.si||0]]=V;toast((S.tt.cap||'')+': '+NF(V,2)+' mL হিসাবে বসেছে')},next:S=>{const n=qk(S).length;if((S.si||0)+1<n)S.si=(S.si||0)+1;else{S.si=0;toast('রিডিং শেষ। হিসাব নিচে, আবার করতে চাইলে নতুন নমুনা নাও')}}});
/* পানির মান: তিনটা টাইট্রেশন হাতে */
const WQ={1:{n:'মোট খরতা',k:'t_edta',lb:'0.01 M EDTA',vf:50,v:x=>x*50/1000.9,r:V=>V*1000.9/50},2:{n:'ক্লোরাইড',k:'t_mohr',lb:'0.05 M AgNO₃',vf:50,v:x=>x*50/(35450*.05),r:V=>V*.05*35450/50},7:{n:'দ্রবীভূত অক্সিজেন',k:'t_do',lb:'0.005 M থায়ো',vf:50,v:x=>x*1.25,r:V=>V*.8}};
const wb=T.labs.find(l=>l.id==='h_water');if(wb)attach('h_water',{noseg:1,on:S=>S.ti!=null,ini:S=>{S.ti=null;S.mm={};S.ti0=1},key:S=>WQ[S.ti||S.ti0].k,vq:S=>[Math.max(.1,WQ[S.ti||S.ti0].v(T.wv({...S,mm:null},S.ti||S.ti0)))],cap:S=>WQ[S.ti||S.ti0].n,sig:S=>JSON.stringify([S.s,S.h,S.ti]),seed:S=>{const q=WQ[S.ti||S.ti0];return{vf:q.vf,curve:false,t8:'ফল তালিকায় উঠেছে',nx:'তালিকায় ফেরো',lf:'পানির নমুনা',lb:q.lb}},got:(S,V)=>{const i=S.ti;S.mm={...(S.mm||{}),[i]:+WQ[i].r(V).toFixed(2)};if(!S.d.includes(i))S.d=[...S.d,i];toast(WQ[i].n+': '+N(S.mm[i],1)+' mg/L')},next:S=>{S.ti=null}});
if(wb){const u=wb.ui;wb.ui=(k,S,api)=>{k.html('নিজের হাতে টাইট্রেশন:').btns([...Object.keys(WQ).map(i=>({t:WQ[i].n,c:'g s',f:s=>{s.ti=+i}})),{t:'তালিকায় ফেরো',c:'s',show:s=>s.ti!=null,f:s=>{s.ti=null}}]);u(k,S,api)}}
})();

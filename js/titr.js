/* টাইট্রেশন: আসল ল্যাবের মতো হাতে ধরে ব্যুরেট ভরা, পিপেট, নির্দেশক, স্টপকক, ফ্লাস্ক নাড়া, মেনিসকাস পড়া */
(function(){
'use strict';
const T=TVL,C=Chem,{G,N,NF,bd,F,FE,h,sol,toast}=T;
const rnd=(a,b)=>a+Math.random()*(b-a),INK='#12284f',cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* a=ফ্লাস্কের পদার্থের মোল, k=ব্যুরেটের পদার্থের মোল, il=আলাদা নির্দেশক */
const TI={
 sasb:{n:'HCl + NaOH (তীব্র এসিড ও তীব্র ক্ষার)',f:'HCl',b:'NaOH',a:1,k:1,ind:['ph','mo','bt'],eq:'HCl + NaOH -> NaCl + H2O'},
 wasb:{n:'CH₃COOH + NaOH (দুর্বল এসিড ও তীব্র ক্ষার)',f:'CH3COOH',b:'NaOH',a:1,k:1,ind:['ph','mo','bt'],eq:'CH3COOH + NaOH -> CH3COONa + H2O'},
 sawb:{n:'NH₃ + HCl (দুর্বল ক্ষার ও তীব্র এসিড)',f:'NH3',b:'HCl',a:1,k:1,ind:['mo','mr','ph'],eq:'NH3 + HCl -> NH4Cl'},
 h2so4:{n:'H₂SO₄ + NaOH',f:'H2SO4',b:'NaOH',a:1,k:2,ind:['ph','mo'],eq:'H2SO4 + 2 NaOH -> Na2SO4 + 2 H2O'},
 na2co3:{n:'Na₂CO₃ + HCl (HCl প্রমাণকরণ)',f:'Na2CO3',b:'HCl',a:1,k:2,ind:['mo','ph'],eq:'Na2CO3 + 2 HCl -> 2 NaCl + CO2 + H2O'},
 oxna:{n:'H₂C₂O₄ + NaOH (NaOH প্রমাণকরণ)',f:'H2C2O4',b:'NaOH',a:1,k:2,ind:['ph','mo'],eq:'H2C2O4 + 2 NaOH -> Na2C2O4 + 2 H2O'},
 kmfe:{n:'Fe²⁺ + KMnO₄',f:'FeSO4',b:'KMnO4',a:5,k:1,rx:1,c0:[[225,238,222],.32],c1:[[244,226,190],.4],ov:[[214,120,190],.5],bc:[[120,18,130],.92],ie:'KMnO₄ নিজেই নির্দেশক: প্রথম স্থায়ী হালকা গোলাপি রং শেষ বিন্দু',eq:'2 KMnO4 + 10 FeSO4 + 8 H2SO4 -> K2SO4 + 2 MnSO4 + 5 Fe2(SO4)3 + 8 H2O',E:[.77,1.51,5]},
 kmox:{n:'অক্সালিক এসিড + KMnO₄ (৬০-৭০°C)',f:'H2C2O4',b:'KMnO4',a:5,k:2,rx:1,c0:[[232,241,249],.3],c1:[[232,241,249],.3],ov:[[214,120,190],.5],bc:[[120,18,130],.92],ie:'KMnO₄ নিজেই নির্দেশক: প্রথম স্থায়ী হালকা গোলাপি রং শেষ বিন্দু',eq:'2 KMnO4 + 5 H2C2O4 + 3 H2SO4 -> K2SO4 + 2 MnSO4 + 10 CO2 + 8 H2O',hot:1,E:[-.49,1.51,5]},
 crfe:{n:'Fe²⁺ + K₂Cr₂O₇ (ডাইফিনাইল অ্যামিন)',f:'FeSO4',b:'K2Cr2O7',a:6,k:1,rx:1,c0:[[225,238,222],.32],c1:[[96,160,110],.6],ov:[[92,44,140],.85],bc:[[255,125,20],.8],ie:'সবুজ থেকে বেগুনি-নীল হলে শেষ বিন্দু',eq:'K2Cr2O7 + 6 FeSO4 + 7 H2SO4 -> K2SO4 + Cr2(SO4)3 + 3 Fe2(SO4)3 + 7 H2O',E:[.77,1.33,6]},
 fe3:{n:'মোট Fe (SnCl₂ বিজারণের পর) + K₂Cr₂O₇',f:'FeSO4',b:'K2Cr2O7',a:6,k:1,rx:1,c0:[[225,238,222],.32],c1:[[96,160,110],.6],ov:[[92,44,140],.85],bc:[[255,125,20],.8],ie:'আগে SnCl₂ দিয়ে Fe³⁺ → Fe²⁺ করা হয়, বাড়তি SnCl₂ HgCl₂ দিয়ে সরানো হয়; Fe³⁺ = মোট Fe − Fe²⁺',eq:'K2Cr2O7 + 6 FeSO4 + 7 H2SO4 -> K2SO4 + Cr2(SO4)3 + 3 Fe2(SO4)3 + 7 H2O',E:[.77,1.33,6]},
 iod:{n:'I₂ + Na₂S₂O₃ (স্টার্চ)',f:'I2',b:'Na2S2O3',a:1,k:2,rx:1,c0:[[150,80,20],.85],c1:[[245,232,170],.35],ov:[[236,243,248],.25],bc:[[232,241,249],.3],starch:1,ie:'হালকা হলুদ হলে স্টার্চ দাও; গাঢ় নীল রং চলে গেলে শেষ বিন্দু',eq:'I2 + 2 Na2S2O3 -> 2 NaI + Na2S4O6'},
 edta:{n:'পানির খরতা + EDTA (EBT, pH 10)',f:'Ca²⁺/Mg²⁺',b:'EDTA',a:1,k:1,rx:1,c0:[[190,30,70],.7],c1:[[150,50,130],.7],ov:[[40,80,190],.75],bc:[[232,241,249],.3],ie:'মদ-লাল থেকে পরিষ্কার নীল হলে শেষ বিন্দু',eq:'',hard:1},
 agcl:{n:'Cl⁻ + AgNO₃ (মোর পদ্ধতি)',f:'NaCl',b:'AgNO3',a:1,k:1,rx:1,c0:[[250,240,130],.55],c1:[[250,246,200],.75],ov:[[205,110,70],.8],bc:[[232,241,249],.3],ie:'K₂CrO₄ নির্দেশকে প্রথম স্থায়ী ইট-লাল আভা (Ag₂CrO₄) শেষ বিন্দু',eq:'AgNO3 + NaCl -> AgCl + NaNO3',mil:1}};
const IL={crfe:'ডাইফিনাইল অ্যামিন',fe3:'ডাইফিনাইল অ্যামিন',edta:'EBT',agcl:'K₂CrO₄',iod:'স্টার্চ'};
const CLR=[[232,241,249],.3];
const veq=S=>{if(S.vq!=null)return S.vq;const t=TI[S.k];return S.cf*S.vf*t.k/(t.a*S.cb)};
const tph=(S,V)=>{const t=TI[S.k],v={};const add=(f,n)=>C.SALT[f].split(' ').map(C.term).forEach(([s,c])=>v[s]=(v[s]||0)+n*c);add(t.f,S.cf*S.vf);add(t.b,S.cb*V);return C.pHof(v,S.vf+V)};
const tpot=(S,V)=>{const [e1,e2,n]=TI[S.k].E,x=V/veq(S);if(x<=1e-6)return e1-.15;if(x<.9999)return Math.max(e1-.15,e1+.059*Math.log10(x/(1-x)));if(x<=1.0001)return(e1+n*e2)/(n+1);return e2+.059/n*Math.log10(x-1)};
const mv=S=>Math.max(0,S.va-S.un);/* মিশে যাওয়া আয়তন */
const iln=S=>TI[S.k].ind?C.IND[S.ind][0]:TI[S.k].il||IL[S.k],need=S=>{const t=TI[S.k];return !!t.ind||(!!iln(S)&&!t.starch)};/* এক ফোঁটার আয়তন */const DV=S=>S.dv||.05;const fv=S=>TI[S.k].vs||'cf';const lbF=t=>t.lb||F(t.b);
/* V আয়তন মিশলে ফ্লাস্কের রং */
const tcol=(S,V)=>{const t=TI[S.k];if(t.col&&S.smp)return{solids:[],...t.col(S,V)};if(!S.smp){const b=t.bc||CLR;return{c:b[0],a:b[1],solids:[]}}
 if(!t.rx){const tot=S.vf+V,v={V:tot,sp:{},dry:{},ind:{[S.ind]:.021*Math.min(6,S.nd)*tot},pH:tph(S,V)};if(!S.nd)v.ind={};return C.colour(v)}
 const x=V/veq(S)/1.001,L=(p,q,k)=>[p[0].map((z,i)=>z+(q[0][i]-z)*k),p[1]+(q[1]-p[1])*k];let r;
 if(t.starch){if(x>=1)r=t.ov;else if(S.st)r=[[24,28,84],.35+.6*Math.min(1,(1-x)*8)];else r=L(t.c0,t.c1,Math.min(1,x*1.02))}
 else if(need(S)&&!S.nd)r=t.nc?t.nc:S.k==='edta'?CLR:S.k==='agcl'?[[240,244,248],.35]:x>=1?[[150,160,70],.65]:L(t.c0,t.c1,Math.min(1,x));
 else if(x>=1)r=t.ov;else r=L(t.c0,t.c1,Math.min(1,x));
 return{c:r[0],a:r[1],cloud:t.cl&&x<1?{col:'#ffffff',k:.75*Math.min(1,(1-x)*6+.25)}:null,solids:t.mil&&V>.5?[{f:'AgCl',n:S.cb*V,col:'#f7f7f7'}]:[]}};
/* স্টপকক কতটা খোলা (০-১০০) থেকে প্রতি সেকেন্ডে mL */
const rate=o=>o<6?0:o<50?.04*Math.pow(10,(o-6)/44):.4*Math.pow(10,(o-50)/50);
const say=(S,m)=>{if(!T.viewer())toast(m)};
/* ব্যুরেট থেকে v mL বেরোল */
const rel=(S,v)=>{const t=TI[S.k];v=Math.min(v,50-S.v);if(v<=1e-9){S.op=0;S.ac=0;if(S.va&&!S.dn&&!t.add){S.sp=2;say(S,'মাঝপথে ব্যুরেট খালি হয়ে গেছে। ফ্লাস্ক ধুয়ে, ব্যুরেট ভরে আবার শুরু করো')}else say(S,'ব্যুরেট খালি, আবার ভরো');return}if(S.at==='u'&&S.v<-.02){S.op=0;S.ac=0;say(S,`মেনিসকাস ০ দাগের ওপরে। আগে ${t.vn||'ফ্লাস্ক'} বাঁয়ে সরিয়ে বাড়তি দ্রবণ বর্জ্য বিকারে ফেলো`);return}if(S.dn&&S.at==='u'){S.op=0;S.ac=0;say(S,'রিডিং লেখা হয়ে গেছে, আগে ফ্লাস্ক ধুয়ে নাও');return}if(S.at==='u'&&S.v0==null&&!S.va&&!TI[S.k].add){S.v0=rd5(S.v);say(S,'প্রাথমিক রিডিং '+NF(S.v0,2)+' mL লেখা হলো')}S.v+=v;S.n++;
 if(S.at==='u'){if(S.dv&&(S.op>=50||S.va>22)&&!S.sp){S.sp=3;S.op=0;say(S,S.va>22?'নল ভরে গেছে। ধুয়ে আবার শুরু করো':'ধারা হয়ে গেলে ফোঁটা গোনা যায় না। ধুয়ে আবার শুরু করো')}S.va+=v;S.un+=v;if(!S.dv||S.op<50)S.dc=(S.dc||0)+Math.round(v/DV(S))}else{S.ws=Math.min(60,S.ws+v);if(S.va&&!S.dn&&!t.add){if(!S.sp){S.sp=1;say(S,'দ্রবণ ফ্লাস্কের বাইরে পড়েছে, এই রিডিং আর ঠিক হবে না। ধুয়ে আবার করো')}}else if(S.v0!=null&&!S.dn&&!t.add){S.v0=null;say(S,'দ্রবণ বর্জ্য বিকারে পড়েছে, প্রাথমিক রিডিং আবার নাও')}}};
const wash=S=>{Object.assign(S,{smp:TI[S.k].ns?S.vf:0,va:0,un:0,nd:0,st:false,at:'p',v0:null,dn:false,op:0,ac:0,ws:0,pv:0,h:null,dc:0,sp:0})};
const used=S=>S.vq!=null?Math.min(49.4,S.vq+1.5):S.rd.length?S.rd[S.rd.length-1][1]-S.rd[S.rd.length-1][0]+1:25;
const ready=S=>{if(TI[S.k].add)S.nw=2;const keep=!S.va&&S.v>=0&&50-S.v>(S.vq!=null?used(S):Math.max(20,used(S)))?S.v:0;wash(S);S.v=keep;S.v0=rd5(S.v);S.smp=S.vf;S.nd=need(S)?3:0;S.at='u'};
const rd5=v=>Math.round(Math.max(0,v)*20)/20;
const read=S=>{if(S.sp||S.va&&!S.smp)return toast('এই টাইট্রেশনটা ঠিক হয়নি, আগে ফ্লাস্ক ধুয়ে নাও');if(S.v<-.02)return toast('মেনিসকাস ০ দাগের ওপরে, স্টপকক একটু খুলে নামাও');if(S.op>=6)return toast('আগে স্টপকক বন্ধ করো');if(S.v>=49.99&&!S.va)return toast('আগে ব্যুরেট ভরো');
 if(S.v0==null||!S.va){if(S.dn)return toast('এই রিডিং লেখা হয়ে গেছে। ফ্লাস্ক ধুয়ে আবার করো');S.v0=rd5(S.v);return toast('প্রাথমিক রিডিং: '+NF(S.v0,2)+' mL')}
 if(S.dn)S.rd.pop();S.rd.push([S.v0,rd5(S.v)]);if(S.rd.length>6)S.rd.shift();S.dn=true;toast('চূড়ান্ত রিডিং: '+NF(rd5(S.v),2)+' mL')};
/* কাছাকাছি রিডিংগুলোর গড় */
const best=S=>{const v=S.rd.map(r=>+(r[1]-r[0]).toFixed(2));let b=[];for(const a of v){const g=v.filter(q=>q>=a-1e-9&&q<=a+.1001);if(g.length>b.length)b=g}return b.length>1?b:v};
const mean=S=>{const b=best(S);return b.reduce((a,q)=>a+q,0)/b.length};
/* পানি → পানির, এসিড → এসিডের, HCl → HCl-এর */
const er=s=>/[ািীুূেৈো]$/.test(s)?s+'র':/[ক-হ]$/.test(s)?s+'ের':s+'-এর';
/* এখন কোন ধাপ */
const stp=S=>{if(S.dn)return 8;if(S.sp||S.va&&!S.smp)return 11;const l=50-S.v,T0=TI[S.k];if(!S.va){if(l<used(S)-1e-6)return 0;if(S.v<-.02)return 1;if(S.v0==null&&!T0.add)return 2;if(!S.smp)return 3;if(need(S)&&!S.nd)return 4;if(S.at==='p')return 5}
 if(T0.add)return S.v>=49.99?0:S.v<-.02?1:S.at==='p'?5:10;if(need(S)&&!S.nd)return 4;const x=mv(S)/veq(S)/(TI[S.k].rx?1.001:1);if(T0.starch&&!S.st&&x>.8&&x<1)return 9;if(S.at==='p'&&x<1)return 5;return x>=1?7:6};
const tip=(S,n)=>{const t=TI[S.k],b=S.lb||lbF(t),il=iln(S),vn=t.vn||'ফ্লাস্ক';const Z=[
 (S.rn?'ব্যুরেট ধোয়া হয়েছে। ':'')+`${er(b)} বিকারটা ধরে ব্যুরেটের মাথার ফানেলে আনো, ০ দাগ পর্যন্ত ভরো`,
 S.at==='u'?`মেনিসকাস ০ দাগের ওপরে। ${vn} বাঁয়ে সরাও, তারপর স্টপকক খুলে বাড়তিটা ফেলো`:'মেনিসকাস ০ দাগের ওপরে। স্টপকক একটু খুলে ০ দাগে বা তার নিচে নামাও',
 'লেন্সে মেনিসকাসের নিচের তল দেখে প্রাথমিক রিডিং লেখো',
 `পিপেট ধরো: ${bd(S.vf)} mL দ্রবণ উঠবে, তারপর ${vn}ের মুখে নিয়ে ছাড়ো`,
 `${il}-এর ড্রপার ধরে ফ্লাস্কের ওপরে রাখো, ২-৩ ফোঁটা দাও`,
 t.t5||`${vn}টা ধরে ব্যুরেটের ঠিক নিচে আনো`,
 S.op>=6?'এবার ফ্লাস্ক ধরে ডানে-বাঁয়ে নাড়ো। রং মিলাতে দেরি হলে ফোঁটা কমাও':S.va?'রং দেরিতে মিলালে শুধু এক ফোঁটা করে দাও: স্টপককে টোকা দিলে এক ফোঁটা পড়ে':'স্টপককের হাতল ধরে নিচে ঘোরাও: অল্প ঘোরালে ফোঁটা ফোঁটা, বেশি ঘোরালে ধারা',
 S.op>=6?'রং স্থায়ী হয়েছে, এখনই স্টপকক বন্ধ করো':S.un>.02?'ফ্লাস্ক নেড়ে দেখো রংটা থাকে কিনা':'রং ৩০ সেকেন্ড থাকলে এটাই শেষ বিন্দু। চূড়ান্ত রিডিং লেখো',
 S.t8||t.t8?S.t8||t.t8:S.rd.length<3?'ফ্লাস্ক ধুয়ে আবার করো। কাছাকাছি তিনটা রিডিং লাগবে':'তিনটা রিডিং হয়েছে। নিচে হিসাব দেখো',
 'রং হালকা হলুদ হয়েছে। এবার ড্রপার ধরে স্টার্চ দাও',
 t.t10||'স্টপকক ঘুরিয়ে অল্প অল্প যোগ করো',
 S.sp===1?'দ্রবণ বাইরে পড়ে গেছে। ফ্লাস্ক ধুয়ে আবার শুরু করো':S.sp===2?'ব্যুরেট মাঝপথে শেষ। ধুয়ে, ব্যুরেট ভরে আবার শুরু করো':S.sp===3?'ফোঁটার হিসাব আর ঠিক নেই। ধুয়ে আবার শুরু করো':'নমুনা দেওয়ার আগেই দ্রবণ পড়ে গেছে। ধুয়ে আবার শুরু করো'];if(t.ds||S.k==='iod'){/* রং চলে গেলে শেষ বিন্দু */if(n===6)return S.op>=6?'ফ্লাস্ক ধরে ডানে-বাঁয়ে নাড়ো। রং ফিকে হয়ে এলে ফোঁটা কমাও':S.va?'রং ফিকে হয়ে এলে এক ফোঁটা করে দাও, প্রতিবার নাড়ো':Z[6];if(n===7)return S.op>=6?'রং চলে গেছে, এখনই স্টপকক বন্ধ করো':'রং চলে গেছে, এটাই শেষ বিন্দু। চূড়ান্ত রিডিং লেখো'}if(t.ck){/* রঙের বদলে ঘোলা থেকে পরিষ্কার */if(n===6)return S.op>=6?'ফ্লাস্ক ধরে ভালো করে ঝাঁকাও, ঘোলা ভাব দেখো':S.va?'ঘোলা কমে এলে এক ফোঁটা করে দাও, প্রতিবার ঝাঁকাও':Z[6];if(n===7)return S.op>=6?'পরিষ্কার হয়ে গেছে, স্টপকক বন্ধ করো':'ঘোলা ভাব আর নেই, এটাই শেষ বিন্দু। চূড়ান্ত রিডিং লেখো'}return Z[n]};
/* ---------- কোথায় কী আছে ---------- */
const lay=(W,H,S,api)=>{const ph=!!api.ph,cam=!!api.cam,f=G.f,sm=H<540&&!ph;const u=cl(H/(ph?830:sm?760:870),sm?.52:.62,ph?1.1:1.3),top=cam?(ph?64:20):S.tip?(ph?54*f:40):10,t=TI[S.k],crv=S.curve&&(t.hg?!ph||!!t.add:!t.rx||!!t.E);
 const x=ph?300:cam?W*.5:crv?Math.max(285*u+6,W*.3):W*.44,fy=H-(cam?(ph?H*.285:H*.2):Math.max(sm?44:58,ph?84:66*u));
 const by=fy-(sm?186:204)*u,tp=top+(sm?46:cam?70:84)*u,sy=by-38*u,bt=by-64*u,z0=tp+24*u,pm=(bt-8*u-z0)/50;
 const L={ph,cam,sm,u,x,fy,by,tp,sy,bt,z0,pm,w:Math.max(9.5,14*u),top,crv,W,H,nk:fy-170*u,
  sx:x-228*u,px:x-126*u,py:fy+36*u,bx:x+152*u,ix:x+(ph?Math.min(252*u,W-x-30*u):Math.max(276*u,152*u+100)),Y:v=>z0+v*pm};
 const cx=x+(ph?104:108)*u,cw=Math.min(ph?W-8-cx:230*Math.max(1,u),W-8-cx);L.cx=cx;L.cw=cw;
 let r=Math.min(ph?(H<700?62:92):sm?cl(H*.17,58,84):104*Math.max(.9,u),cw/2-2);if(cam&&ph||ph&&crv){r=H<700?64:84;L.lx=94;L.ly=top+r+12}else{L.lx=cx+(sm?r:cw/2);L.ly=top+r+(sm?4:14)}L.r=r;
 L.mx=sm?cx+2*r+14:6;L.gx=ph?352:sm?L.mx+186:cx+cw+14;L.gy=ph?top+8:12+(S.tip&&!cam?top-6:0);L.gw=W-L.gx-8;L.gh=ph?(H<700?170:230):Math.min(H*(sm?.6:.5),320);
 if(cam&&ph){L.gx=374;L.gy=468;L.gw=W-382;L.gh=160}L.my=cam&&!ph?L.ly+r+42:null;if(L.my!=null)L.mx=L.cx;L.bs=[];if(!cam&&!T.viewer()){const bh=ph?(H<700?48:60):sm?36:44,add=(t,fn,p)=>{let X=cx,Y,w=cw;if(sm){X=cx+2*r+14;Y=top+8;w=Math.min(174,W-X-8)}else if(ph&&crv){Y=L.gy+L.gh+14}else Y=L.ly+r+44*f;L.bs.push({x:X,y:Y+L.bs.length*(bh+10),w,h:bh,t,f:fn,p})};
  const n=stp(S);if(n===11)add('ধুয়ে আবার শুরু',s=>{wash(s);if(t.add)s.nw=1},1);else if(t.add)add(t.bt||'পাঠ নাও',s=>{s.tq=(s.tq||0)+1},n===10&&!S.ar);else if(n===8)add(S.nx||t.nx||'ফ্লাস্ক ধুয়ে আবার করো',s=>wash(s),1);else add('রিডিং লেখো',read,n===2||n===7);
  if(t.add&&n===10&&S.va>0)add('ধুয়ে আবার শুরু',s=>{wash(s);s.nw=(s.nw||0)+1});else if(!S.va&&n<5)add('সব প্রস্তুত করে দাও',s=>{ready(s)});else if(n===6||n===7)add('ফ্লাস্ক নাড়ো',s=>{s.sa=1.4})}
 return L};
const LA=(S,api)=>lay(api.W,api.H,S,api);
const knob=(S,L)=>{const a=S.op/100*Math.PI/2;return[L.x+Math.cos(a)*46*L.u,L.sy+Math.sin(a)*46*L.u]};
const fpos=(S,L)=>S.at==='u'?[L.x,L.fy]:[L.px,L.py];
/* ছোঁয়ার জায়গা: সবচেয়ে কাছেরটা ধরা পড়ে */
const seg=(x,y,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,t=cl(((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-x1-t*dx,y-y1-t*dy)};
const hit=(S,L,x,y)=>{for(const b of L.bs)if(x>b.x-6&&x<b.x+b.w+6&&y>b.y-5&&y<b.y+b.h+5)return{b};const u=L.u,m=L.cam?1.9:1,min=L.ph?34:24,k=knob(S,L),f=fpos(S,L),o=[];
 const add=(n,d,r)=>{r=Math.max(min,r)*m;if(d<r)o.push([d/r,n])};
 add('sc',seg(x,y,L.x-14*u,L.sy,k[0],k[1]),34*u);if(!TI[S.k].ns)add('pp',seg(x,y,L.sx+8*u,L.fy-40*u,L.sx+8*u,L.fy-236*u),30*u);
 if(need(S)||TI[S.k].starch)add('in',seg(x,y,L.ix,L.fy-14*u,L.ix,L.fy-96*u),38*u);add('bk',seg(x,y,L.bx,L.fy-24*u,L.bx,L.fy-86*u),46*u);add('fl',seg(x,y,f[0],f[1]-30*u,f[0],f[1]-140*u),52*u);
 o.sort((a,b)=>a[0]-b[0]);return o.length?{k:o[0][1]}:null};
/* প্রতি হাতের আলাদা ধরা: এক হাতে স্টপকক, অন্য হাতে ফ্লাস্ক */let DS={};const DG=k=>{for(const i in DS)if(DS[i]&&DS[i].k===k)return true;return false};
const zone=(S,L)=>{const H=S.h;if(!H)return;const u=L.u,x=H.x*L.W,y=H.y*L.H,f=fpos(S,L),nk=f[1]-170*u;
 if(H.k==='bk')H.z=Math.abs(x-L.x)<150*u&&y<L.tp+190*u?'fun':'';
 else if(H.k==='pp'){if(H.z==='smp'&&S.pv<S.vf-1e-6)return;if(H.z==='flk'&&S.pv>1e-6)return;const on=Math.abs(x-f[0])<72*u&&y>nk-150*u;if(on&&S.pv>1e-6){if(S.smp||S.va){if(!H.w){H.w=1;toast('ফ্লাস্কে আগের দ্রবণ আছে, আগে ধুয়ে নাও')}return}H.z='flk'}else H.z=''}
 else if(H.k==='in')H.z=Math.abs(x-f[0])<80*u&&y>nk-190*u&&y<f[1]?'flk':''};
const h1=v=>v.h/2;
const vnm=S=>TI[S.k].vn||'ফ্লাস্ক';
const EN={id:'titration',multi:1,
 what(x,y,S,api){const L=LA(S,api),q=hit(S,L,x,y);if(!q||!q.k)return null;const t=TI[S.k],u=L.u,f=fpos(S,L),k=q.k;return{k,n:{bk:bd(S.lb||lbF(t))+' বিকার',pp:'পিপেট',in:'ড্রপার',fl:vnm(S),sc:'স্টপকক'}[k],...(p=>({x:p[0],y:p[1],r:p[2]}))({bk:[L.bx,L.fy-50*u,60*u],pp:[L.sx+8*u,L.fy-150*u,56*u],in:[L.ix,L.fy-56*u,52*u],fl:[f[0],f[1]-70*u,70*u],sc:[...knob(S,L),40*u]}[k])}},
 /* থামিয়ে ধরা শুধু এই ধাপে যেটা লাগে সেটাতে, যেন ভুলে কিছু ধরা না পড়ে */dok(S,k){return({0:'bk',1:S.at==='u'?'fl':'sc',3:'pp',4:'in',5:'fl',6:'sc fl',7:S.op>=6?'sc':S.un>.02?'fl':'',9:'in',10:'sc'}[stp(S)]||'').split(' ').includes(k)},
 busy(S,id){const d=DS[id],H=S.h;if(!d)return false;return d.k==='bk'?!!H&&H.z==='fun':d.k==='pp'?!!H&&(H.z==='flk'||H.z==='smp'&&S.pv<S.vf):d.k==='in'?!!H&&H.z==='flk':d.k==='fl'?S.se>.25:false},
 held(S,id){const d=DS[id],H=S.h,v=vnm(S);if(!d)return'';if(d.k==='sc')return S.op<6?'হাত নিচে নামাও, স্টপকক খুলবে':S.op<50?'ফোঁটা ফোঁটা পড়ছে। ওপরে তুললে বন্ধ হবে':'ধারা পড়ছে। হাত একটু ওপরে তুললে ফোঁটা হবে';if(!H)return'';
  if(d.k==='bk')return H.z==='fun'?(S.v>.6?'ভরছে, এখানেই ধরে রাখো':S.v>-.02?'০ দাগ প্রায় এসে গেছে, এখন হাত সরাও':'ভরে গেছে, হাত সরিয়ে নাও'):S.v<1?'ভরা শেষ। হাত খুলে বিকার ছেড়ে দাও':'ওপরে তুলে ব্যুরেটের মাথায় নাও';
  if(d.k==='pp')return H.z==='smp'?(S.pv<S.vf?'দ্রবণ উঠছে, একটু ধরে রাখো':v+'ের মুখে নিয়ে যাও'):H.z==='flk'?(S.pv>0?'দ্রবণ নামছে, ধরে রাখো':'হয়ে গেছে, হাত খুলে ছেড়ে দাও'):S.smp&&!(S.pv>0)?'হয়ে গেছে, হাত খুলে ছেড়ে দাও':v+'ের মুখে নিয়ে যাও';
  if(d.k==='in')return H.z==='flk'?`ফোঁটা পড়ছে: ${bd(S.nd)}টি। ২-৩টা হলে সরাও`:S.nd?'হয়ে গেছে, হাত খুলে ছেড়ে দাও':v+'ের মুখের ওপরে নাও';
  return S.at==='p'?'ডানে টেনে ব্যুরেটের নিচে আনো':S.va<=0&&S.op<6?'হয়ে গেছে, হাত খুলে ছেড়ে দাও':'ডানে-বাঁয়ে দোলাও'},
 hot(S){const n=stp(S);return n===2||n===7&&S.op<6?'রিডিং লেখো':n===8?(S.nx||TI[S.k].nx||'আবার করো'):n===11?'ধুয়ে':n===10&&!S.ar?'পাঠ নাও':''},
 guide(S){const n=stp(S),q=this.hot(S);if(q&&n!==10)return(n===2?'লেন্সে মেনিসকাস দেখো। ':n===7?'শেষ বিন্দু! ':'')+`মেনুর "${q==='ধুয়ে'?'ধুয়ে নাও':q}" বোতামে হাত নাও`;if(n===6&&S.op>=6)return'অন্য হাতে, বা এই হাত ছেড়ে, '+vnm(S)+' ধরে ডানে-বাঁয়ে দোলাও';return(S.cap?bd(S.cap)+': ':'')+bd(tip(S,n))},
 path(S,api){const L=LA(S,api),u=L.u,n=stp(S),k=knob(S,L),bk=[L.bx,L.fy-52*u],f=fpos(S,L),dn=[k,[k[0]-10*u,k[1]+34*u]];if(S.h||DG('sc')&&!(S.op>=6))return null;
  if(n===6&&(S.op>=6||S.un>.02)||n===7&&S.un>.02&&S.op<6)return[[L.x,L.fy-60*u],[L.x-46*u,L.fy-60*u],[L.x+46*u,L.fy-60*u],[L.x,L.fy-60*u]];if(n===7&&S.op>=6)return[k,[k[0]+20*u,k[1]-40*u]];
  return[[bk,[L.x+44*u,L.tp+20*u]],S.at==='u'?[[L.x,L.fy-60*u],[L.px,L.py-60*u]]:dn,null,[[L.sx+8*u,L.fy-150*u],[L.sx+20*u,L.fy-250*u],[f[0]+8*u,f[1]-230*u]],[[L.ix,L.fy-60*u],[L.ix-20*u,L.fy-230*u],[f[0],f[1]-230*u]],[[L.px,L.py-60*u],[L.x,L.fy-60*u]],dn,null,null,[[L.ix,L.fy-60*u],[f[0],f[1]-230*u]],dn,null][n]},camFull:1,tall:1,always:1,camMenu:['op','@১ ফোঁটা','@রিডিং লেখো|আবার করো','@ফ্লাস্ক নাড়ো','@সব প্রস্তুত','@ধুয়ে','k','ind','curve','mag','show'],title:'টাইট্রেশন',desc:'ব্যুরেট ভরো, পিপেট করো, স্টপকক হাতে ঘুরিয়ে ফোঁটা ফোঁটা ঢালো',sub:'chem',lv:['SSC','HSC','HON'],ic:'buret',tags:'titration acid base KMnO4 K2Cr2O7 EDTA iodometry hardness খরতা প্রশমন মোর Fe 317L ascorbic ব্যুরেট পিপেট',
 g:{SSC:'মূল ল্যাব',HSC:'মূল ল্যাব',HON:'বিশ্লেষণী রসায়ন (117L, 317L)'},ch:{SSC:'অধ্যায় ৭, ৯',HSC:'২য় পত্র ৩'},
 init:()=>({k:'sasb',ind:'ph',cf:.1,vf:25,cb:.1,v:50,v0:null,smp:0,pv:0,nd:0,at:'p',va:0,un:0,op:0,ac:0,n:0,ni:0,ws:0,sw:0,se:0,sa:0,h:null,dn:false,hid:true,rd:[],show:false,st:false,ans:'',curve:false,mag:false,tip:true,dig:true}),
 on(S,k){if(k==='k'){S.rd=[];S.ans='';wash(S);S.v=50;const t=TI[S.k];S.ind=t.ind?t.ind[0]:'';S.vf=S.k==='edta'?50:25;S.cb={kmfe:.02,kmox:.02,crfe:.0167,fe3:.0167,edta:.01}[S.k]||.1;S.cf={edta:.0032,iod:.05,kmox:.05,na2co3:.05,oxna:.05,h2so4:.05}[S.k]||.1}
  if(['cf','cb','vf','ind'].includes(k)){if(k!=='ind'){S.rd=[];S.ans=''}if(S.va||S.smp)wash(S)}
  if(k==='op'&&S.op<6)S.op=0},
 ui(k,S,api){k.sel('k','কোন টাইট্রেশন',Object.entries(TI).filter(e=>!e[1].hid).map(e=>[e[0],e[1].n]));
  const is=h('div');let lk='';const up=()=>{const t=TI[S.k],key=S.k+S.ind;if(key===lk)return;lk=key;is.innerHTML='';if(t.ind)is.append(h('div',{cls:'fld'},h('label',{},'নির্দেশক')),h('div',{cls:'row'},t.ind.map(i=>h('button',{cls:'btn s '+(S.ind===i?'on':''),onclick(){S.ind=i;api.touch('ind')}},C.IND[i][0]))));else is.append(h('div',{cls:'box'},bd(t.ie)))};up();k.node(is,up);
  k.reg.push({k:'opt',key:'ind',l:'নির্দেশক',get opts(){return(TI[S.k].ind||[]).map(i=>[i,C.IND[i][0]])},get:()=>S.ind,set:v=>{S.ind=v;api.touch('ind')},show:s=>!!TI[s.k].ind});
  k.btns([{t:s=>stp(s)===8?'আবার করো':'রিডিং লেখো',c:'g',f:s=>stp(s)===8?wash(s):read(s)},{t:'সব প্রস্তুত করে দাও',f:s=>ready(s)},{t:'ফ্লাস্ক ধুয়ে নাও',c:'s',f:s=>wash(s)}]);
  k.live(s=>s.rd.length?`<table class="t"><tr><th>নং</th><th>প্রাথমিক</th><th>চূড়ান্ত</th><th>আয়তন (mL)</th></tr>${s.rd.map((r,i)=>`<tr><td>${bd(i+1)}</td><td>${NF(r[0],2)}</td><td>${NF(r[1],2)}</td><td>${NF(r[1]-r[0],2)}</td></tr>`).join('')}</table>`:'');
  k.h('স্টপকক');k.num('op','কতটা খোলা',0,100,1,'%');
  k.btns([{t:'১ ফোঁটা',c:'s',f:s=>{T.snd.init();rel(s,DV(s))}},{t:'১ mL',c:'s',f:s=>rel(s,1)},{t:s=>s.op>=6?'স্টপকক বন্ধ':'ফোঁটা ফোঁটা ছাড়ো',c:'p s',f:s=>{T.snd.init();s.op=s.op>=6?0:26}},{t:'ফ্লাস্ক নাড়ো',c:'s',f:s=>{s.sa=1.4}},{t:'স্টার্চ দাও',c:'g s',show:s=>s.k==='iod',f:s=>{s.st=true;s.nd++;s.ni++}}]);
  k.tog('mag','চুম্বক দিয়ে নিজে নিজে নাড়ো').tog('tip','ধাপের নির্দেশনা দেখাও').tog('dig','রিডিং সংখ্যায় দেখাও').tog('curve','লেখচিত্র দেখাও').tog('show','pH মিটার',{show:s=>!TI[s.k].rx});
  k.h('দ্রবণ');k.num('vf','পিপেটের আয়তন',5,50,5,'mL').num('cb','ব্যুরেটের ঘনমাত্রা',.005,1,.005,'M').tog('hid','ফ্লাস্কের ঘনমাত্রা অজানা রাখো').num('cf','ফ্লাস্কের ঘনমাত্রা',.001,1,.001,'M',{show:s=>!s.hid});
  k.btns([{t:'নতুন অজানা নমুনা',c:'s',f:s=>{const t=TI[s.k];s.cf=+(s.cb*t.a/t.k*rnd(.6,1.6)*25/s.vf).toFixed(4);wash(s);Object.assign(s,{rd:[],hid:true,ans:''})}}])},
 steps(S){const t=TI[S.k];if(!S.rd.length)return'<p>প্রাথমিক রিডিং, তারপর শেষ বিন্দুতে চূড়ান্ত রিডিং লিখলে এখানে হিসাব আসবে। কাছাকাছি তিনটা রিডিং নেওয়া ভালো।</p>';const b=best(S),m=mean(S),Cx=t.a*S.cb*m/(t.k*S.vf),ff=t.hard?'Ca²⁺ + Mg²⁺':F(t.f),er=(m-veq(S))/veq(S)*100;
  return sol([S.rd.length>1?`${b.length>1&&b.length<S.rd.length?'কাছাকাছি '+bd(b.length)+'টা রিডিংয়ের':'রিডিংগুলোর'} গড়, V = ${NF(m,2)} mL`:`আয়তন, V = ${NF(S.rd[0][1],2)} − ${NF(S.rd[0][0],2)} = ${NF(m,2)} mL`,t.eq?`সমতা করা সমীকরণ: <span class="eq">${FE(t.eq)}</span>`:'Ca²⁺ ও Mg²⁺ EDTA-এর সাথে ১:১ মোলে যুক্ত হয়',`মোলের অনুপাত, ${ff} : ${F(t.b)} = ${bd(t.a)} : ${bd(t.k)}`,`${F(t.b)}-এর মোল = ${N(S.cb,4)} × ${NF(m,2)} ÷ ${bd(1000)} = ${N(S.cb*m/1000,6)} mol`,`${ff}-এর ঘনমাত্রা = (${bd(t.a)} × ${N(S.cb,4)} × ${NF(m,2)}) ÷ (${bd(t.k)} × ${N(S.vf,0)})`],`${ff}-এর ঘনমাত্রা = ${N(Cx,4)} M`+(t.hard?`<br>খরতা = ${N(Cx*1000*100.09,0)} mg/L (CaCO₃ হিসেবে)`:t.f==='FeSO4'?`<br>দ্রবণে Fe²⁺ = ${N(Cx*55.845,2)} g/L`:''))+(S.hid&&!S.ans?'':`<div class="box ${Math.abs(er)<1?'gn':'y'}">আসল ঘনমাত্রা ${N(S.cf,4)} M। ${Math.abs(er)<1?'চমৎকার, ভুল ১%-এর কম।':er>0?`শেষ বিন্দু পেরিয়ে গেছ, ${N(er,1)}% বেশি এসেছে।`:`শেষ বিন্দুর আগেই থেমেছ, ${N(-er,1)}% কম এসেছে।`}</div>`)},
 below(b){b.btns([{t:'আসল মান মিলিয়ে দেখো',c:'s',show:s=>s.rd.length>0,f:s=>{s.ans='1'}}])},
 theory:'<p>শেষ বিন্দুতে দুই পদার্থ ঠিক মোলের অনুপাতে বিক্রিয়া শেষ করে। নির্দেশকের রং বদলের pH সীমা লেখচিত্রের খাড়া অংশের ভেতরে থাকতে হয়। দুর্বল এসিডে মিথাইল অরেঞ্জ নিলে রং আগেই বদলে যায়, এটা নিজে চালিয়ে দেখো।</p><p>রিডিং নাও মেনিসকাসের নিচের তল বরাবর চোখ রেখে, প্রতিবার প্রাথমিক ও চূড়ান্ত দুটোই। এক ফোঁটা প্রায় 0.05 mL। ফোঁটা যেখানে পড়ে সেখানে আগে রং দেখা যায়, নাড়লে মিলিয়ে যায়; মিলাতে দেরি হলে বুঝবে শেষ বিন্দু কাছে।</p>',
 quiz:[['CH₃COOH ও NaOH টাইট্রেশনে কোন নির্দেশক ঠিক?','মিথাইল অরেঞ্জ','ফেনলফথ্যালিন','কোনোটাই নয়',1,'শেষ বিন্দুর pH প্রায় 8.7, যা ফেনলফথ্যালিনের সীমায় পড়ে।'],['KMnO₄ টাইট্রেশনে আলাদা নির্দেশক লাগে না কেন?','এটা বর্ণহীন','এটা নিজেই রঙিন','এটা এসিড',1,'এক ফোঁটা বেশি KMnO₄-ই গোলাপি রং দেয়।'],['ফোঁটা পড়ার জায়গায় রং এসে নাড়লে মিলিয়ে যায়। এর মানে কী?','শেষ বিন্দু পেরিয়ে গেছে','শেষ বিন্দু এখনো আসেনি','নির্দেশক নষ্ট',1,'পুরো দ্রবণে রং স্থায়ী হলে তবেই শেষ বিন্দু।']],
 stop(){DS={};T.snd.set(0,0,0)},
 hover(x,y,S,api){const q=hit(S,LA(S,api),x,y);return q?q.b?'pointer':'grab':'default'},
 down(x,y,S,api){const L=LA(S,api),q=hit(S,L,x,y);const id=api.hid||0;T.snd.init();if(!q)return false;if(q.b){q.b.f(S);DS[id]={k:'b'};return}if(q.k!=='sc'&&S.h||DG(q.k))return false;
  const f=fpos(S,L),dg=DS[id]={k:q.k,x0:x,y0:y,t:performance.now(),op:S.op,mv:0,sw:S.sw,lx:x};
  if(q.k==='bk'){if(S.va&&!S.dn&&!TI[S.k].add){toast(S.sp||!S.smp?'আগে ফ্লাস্ক ধুয়ে নাও':'মাঝপথে ব্যুরেট ভরলে রিডিং মেলে না। এই টাইট্রেশনটা আগে শেষ করো');DS[id]=null;return false}dg.ox=L.bx-x;dg.oy=L.fy-y}
  if(q.k==='pp'){dg.ox=L.sx+8*L.u-x;dg.oy=L.fy-10*L.u-y;S.pv=0}
  if(q.k==='in'){dg.ox=0;dg.oy=50*L.u}
  if(q.k==='fl'){dg.ox=f[0]-x;dg.oy=f[1]-y}
  if(q.k!=='sc'){S.h={k:q.k,x:(x+(dg.ox||0))/L.W,y:(y+(dg.oy||0))/L.H,z:q.k==='pp'?'smp':''};zone(S,L)}},
 move(x,y,S,api){const dg=DS[api.hid||0];if(!dg||dg.k==='b')return;const L=LA(S,api),u=L.u;if(Math.hypot(x-dg.x0,y-dg.y0)>9)dg.mv=1;
  if(dg.k==='sc'){if(!dg.mv&&!api.roll)return;const rl=api.roll||0,rr=Math.abs(rl)>.3?rl-Math.sign(rl)*.3:0;let o=dg.op+(y-dg.y0)/((api.cam?1.5:1.15)*u)+rr*55;S.op=Math.round(cl(o,0,100));if(S.op<6)S.op=0;return}
  if(!S.h)return;if(S.h.rl)return;S.h.x=(x+dg.ox)/L.W;S.h.y=(y+dg.oy)/L.H;
  if(dg.k==='fl'){const X=x+dg.ox;if(S.at==='p'){if(Math.abs(X-L.x)<58*u){S.at='u';dg.ox=L.x-x;S.h.x=L.x/L.W;S.h.y=L.fy/L.H}}else{const o=S.sw;S.sw=cl((x+dg.ox-L.x)/(58*u),-1,1);S.se=Math.min(1,S.se+Math.abs(S.sw-o)*.5);if(X<L.x-(api.cam?(S.va?340:200):135)*u&&S.op<6){S.at='p';S.sw=0}}return}
  zone(S,L)},
 up(x,y,S,api){const d=DS[api.hid||0];if(!d)return;DS[api.hid||0]=null;const tap=!d.mv&&performance.now()-d.t<450;
  if(d.k==='sc'){if(tap){if(S.op>=6)S.op=0;else rel(S,DV(S))}return}
  if(d.k==='fl'&&tap)S.sa=1.4;
  if(S.h&&S.h.k==='pp'&&S.h.z==='flk'&&S.pv>1e-6){S.h.rl=1;return}
  if(S.h&&S.h.k==='pp')S.pv=0;S.h=null;if(S.fil){S.fil=0}},
 tick(S,dt,api){let a=false;const H=S.h;
  if(H){a=true;
   if(H.k==='bk'&&H.z==='fun'){const r=S.v>4?13:S.v>.6?4:1.1;const mn=api.cam?0:-1.6;/* ক্যামেরায় ০ দাগে নিজে থামে */if(S.v>mn){S.rn=0;S.v=Math.max(mn,S.v-r*dt);S.v0=null;S.fil=r}else if(api.cam)S.fil=0;else{S.fil=1;if(!H.w){H.w=1;toast('ব্যুরেট উপচে পড়ছে, থামো')}}}else S.fil=0;
   if(H.k==='pp'){if(H.z==='smp'){if(S.pv<S.vf)S.pv=Math.min(S.vf,S.pv+S.vf/1.1*dt)}else if(H.z==='flk'){const q=Math.min(S.pv,S.vf/1.5*dt);S.pv-=q;S.smp+=q;if(S.pv<=1e-6){S.pv=0;S.smp=S.vf;if(H.rl)S.h=null}}}
   if(H.k==='in'&&H.z==='flk'){H.t=(H.t==null?.32:H.t)+dt;if(H.t>.55){H.t=0;S.nd++;S.ni++;if(TI[S.k].starch){if(!S.st&&S.smp&&S.va/veq(S)<.6)toast('স্টার্চ আগেই দিয়েছ। আসলে হালকা হলুদ হলে দিতে হয়');S.st=true}else if(S.nd===5)toast('২-৩ ফোঁটাই যথেষ্ট')}}}
  const r=rate(S.op);if(r>0){a=true;if(S.op<50){S.ac+=r*dt;const q=DV(S);while(S.ac>=q&&S.op){S.ac-=q;rel(S,q)}}else{S.ac=0;rel(S,r*dt)}}
  if(S.sa>0){a=true;S.sa-=dt;S.sw=S.sa>0?Math.sin(S.sa*10)*.8:0;S.se=Math.max(S.se,.9)}
  if(S.mag&&S.at==='u'){S.se=1}else if(S.se>0){a=true;S.se=Math.max(0,S.se-dt*.9)}
  if(S.sw&&!DG('fl')&&S.sa<=0){a=true;S.sw*=Math.exp(-dt*9);if(Math.abs(S.sw)<.02)S.sw=0}
  if(S.un>0){a=true;S.un*=Math.exp(-dt*(.22+4.2*S.se));if(S.un<.0015)S.un=0}
  return a},
 draw(c,W,H,S,api,dt){const t=TI[S.k],L=lay(W,H,S,api),{u,x,fy,by,tp,sy,bt,ph}=L,fx=api.fx,now=performance.now(),bc=t.bc||[[214,230,244],.42],E=(k,v,s)=>fx[k]=fx[k]==null||Math.abs(fx[k]-v)>400?v:fx[k]+(v-fx[k])*Math.min(1,(dt||.016)*(s||12)),hk=S.h&&S.h.k,n=stp(S);
  G.room(c,W,H,fy-70*u);
  /* স্ট্যান্ড */const ax=x-100*u;c.save();G.stand(c,ax,fy+8,fy-tp+34*u,(x-ax)-L.w,[tp+(bt-tp)*.2,tp+(bt-tp)*.74]);c.restore();
  /* সাদা টাইল */c.fillStyle='#fbfcfd';c.strokeStyle='#b9c6d6';c.lineWidth=1.4;c.beginPath();c.moveTo(x-66*u,fy-9*u);c.lineTo(x+66*u,fy-9*u);c.lineTo(x+82*u,fy+10*u);c.lineTo(x-82*u,fy+10*u);c.closePath();c.fill();c.stroke();
  /* নমুনার বিকার ও পিপেট */const s0=t.c0?t.c0:CLR,sc=t.nc?t.nc:S.k==='edta'||S.k==='agcl'?CLR:s0;const lab=(q,X,Y,m)=>G.T(c,q,X,Y,m||13.5,{a:'center',c:INK,w:700,bg:G.ar?null:'#ffffffd0'});
  if(!t.ns){if(hk!=='pp')this.pip(c,L,S,L.sx+8*u,fy-10*u,sc);G.vessel(c,'bk',{x:L.sx,y:fy,s:.6*u,V:165,c:sc[0],a:sc[1]});if(hk==='pp'&&S.h.z==='smp')this.pip(c,L,S,L.sx+8*u,fy-10*u,sc);}
  /* ব্যুরেট */this.bur(c,L,S,bc);
  /* ফ্লাস্ক */const under=S.at==='u',held=hk==='fl'&&!under,T0=held?[S.h.x*W,Math.min(S.h.y*H,H-4)]:fpos(S,L);const X0=E('X',T0[0],held?40:14),Y0=E('Y',T0[1],held?40:14),sw=E('sw',S.sw,22),VT=fv(S),VS=G.V[VT],th=-sw*(VT==='cf'?.2:.07),cs=(t.sc||.98)*u,PD=h1(VS);
  const V=S.smp||S.va?t.lv?t.lv(S):Math.min(235,S.smp*1.5+(S.smp?12:0)+S.va*1.2):0,z=tcol(S,mv(S)),lev=VS.lev(V/VS.cap)*cs+(t.up||0)*u;
  const wst=!under;if(wst){G.vessel(c,'bk',{x,y:fy,s:.72*u,V:20+S.ws,c:[226,236,244],a:.4});if(!held&&!G.ar)G.T(c,'বর্জ্য',x,fy-20*u,12,{a:'center',c:'#56657f'})}
  const fl=()=>{const X=X0-PD*cs*Math.sin(th),Yb=Y0-(under?(t.up||0)*u:0);if(t.back&&under)t.back(c,X0,Y0,u,S);G.vessel(c,VT,{x:X,y:Yb,s:cs,V,c:z.c,a:z.a,solids:z.solids,cloud:z.cloud,tilt:Math.abs(th)>.004?th:0});
   /* ফোঁটা পড়ার জায়গার রং */if(t.prb&&under)t.prb(c,X0,Yb,u,cs,S);if(S.un>.002&&V>0&&S.smp&&!t.add&&!t.cl){const e=tcol(S,veq(S)*1.35+.5),k=cl(S.un/.09,0,1)*(.35+.65*cl(mv(S)/veq(S),0,1)),R=(20+34*Math.min(1,S.un*2)+46*S.se)*1;c.save();c.translate(X,Y0-85*cs);c.rotate(th);c.scale(cs,cs);c.translate(0,85);c.beginPath();G.V.cf.path(c);c.closePath();c.clip();const ly=-lev/cs;c.beginPath();c.rect(-90,ly,180,-ly+4);c.clip();const g=c.createRadialGradient(sw*14,ly+8,2,sw*14,ly+14,R);const al=Math.max(.35,Math.min(.9,e.a+.1))*k*(1-.5*S.se);g.addColorStop(0,G.rgba(e.c,al));g.addColorStop(.55,G.rgba(e.c,al*.55));g.addColorStop(1,G.rgba(e.c,0));c.fillStyle=g;c.fillRect(-90,ly,180,120);c.restore()}
   if(S.mag&&under){const w=22*Math.cos(now/60);c.fillStyle='#fff';c.strokeStyle='#8fa0b4';c.lineWidth=1.2;G.rr(c,X-Math.abs(w)-3,Y0-9*u,2*Math.abs(w)+6,7*u,3);c.fill();c.stroke()}
   (fx.rp=(fx.rp||[]).filter(r=>(r.t+=dt||0)<.55)).forEach(r=>{if(r.w!==wst&&!wst){const m=VS.hw(Math.max(9,lev/cs))*cs*.85*r.t/.55;c.globalAlpha=1-r.t/.55;c.beginPath();c.ellipse(X0-sw*20*u,Y0-lev,m,m*.16,0,0,7);c.strokeStyle='#ffffff';c.lineWidth=2;c.stroke();c.globalAlpha=1}})};
  if(under)fl();
  /* ফোঁটা ও ধারা */const top=S.v<49.999&&1,r=rate(S.op),surf=wst?fy-(G.V.bk.lev((20+S.ws)/250)*.72*u):fy-Math.max(lev,6*u),dc=bc[1]<.6?'rgba(128,178,222,.92)':G.rgba(bc[0],.95),q=fx.dr||(fx.dr=[]);
  if(fx.n==null)fx.n=S.n;if(S.n!==fx.n){const m=S.op>=50?0:Math.min(3,S.n-fx.n);for(let i=0;i<m;i++)q.push({y:by+8*u-i*26*u,v:40});fx.n=S.n}
  if(top){if(S.op>=50){const w=(1.6+2.6*(S.op-50)/50)*u;c.fillStyle=dc;c.beginPath();c.moveTo(x-w,by);c.lineTo(x+w,by);c.lineTo(x+w*.6,surf);c.lineTo(x-w*.6,surf);c.closePath();c.fill();if(Math.random()<.3)(fx.rp=fx.rp||[]).push({t:0,w:wst});if(T.snd.x)T.snd.set(6+r*5,.5,0);fx.sn=1}
   else{const pd=E('ac',cl(S.ac/DV(S),0,1),30);if(pd>.06||S.op>=6)G.drop(c,x,by+2+7*u*pd,(1.8+5.6*Math.min(1,pd))*u,dc)}}
  if(fx.sn&&S.op<50&&!S.fil){T.snd.set(0,0,0);fx.sn=0}
  for(const d of q){d.v+=1000*u*(dt||.016);d.y+=d.v*(dt||.016);if(d.y>=surf){d.x=1;(fx.rp=fx.rp||[]).push({t:0,w:wst});T.snd.drop()}else G.drop(c,x,d.y,8*u,dc)}fx.dr=q.filter(d=>!d.x);
  /* প্রমাণ দ্রবণের বিকার */if(hk!=='bk')G.vessel(c,'bk',{x:L.bx,y:fy,s:.66*u,V:180,c:bc[0],a:bc[1]});lab(bd(S.lb||lbF(t)),L.bx,fy+15*G.f);
  /* নির্দেশকের বোতল */const ind=need(S)||t.starch;if(ind){const ic=t.ind?(S.ind==='ph'?'#f3e9ef':S.ind==='mo'?'#f58a2a':S.ind==='mr'?'#e5304b':'#3d8b57'):{crfe:'#8a74b4',fe3:'#8a74b4',edta:'#26325e',agcl:'#f2cf2d',iod:'#eef0ee'}[S.k]||t.ic||'#f3e9ef',nm=iln(S);this.dbot(c,L.ix,fy,u,ic,hk!=='in');const m=W-6;c.font=G.font(12.5,700);const w=c.measureText(nm).width/2+7;lab(nm,Math.min(L.ix,m-w),fy+(ph?37:15)*G.f,12.5)}
  if(!under)fl();if(!t.ns){const q=bd(S.lf||t.lf||'')||(t.hard?'খর পানি':F(t.f));c.font=G.font(13.5,700);lab(q,Math.max(L.sx,c.measureText(q).width/2+8),fy+(ph?37:15)*G.f)}if(t.hot&&(S.smp||S.va))G.T(c,bd('65°C'),X0-52*u,Y0-52*u,13,{a:'center',bg:'#fff3d6',c:'#8a4b00',w:700});
  /* হাতে ধরা জিনিস */const nk=(under?fy:T0[1])-170*u,F0=under?x:T0[0];
  if(hk==='bk'){const s=.66*u;if(S.h.z==='fun'){const X=x+5*u,Y=tp-26*u;this.fun(c,L);const th=-1.02-.05*Math.sin(now/300),vx=-62*s,vy=-75*s,lx=vx*Math.cos(th)-vy*Math.sin(th),ly=vx*Math.sin(th)+vy*Math.cos(th);const cx=X-lx,cy=Y-ly;if(S.fil){c.strokeStyle=dc;c.lineWidth=(S.fil>5?7:S.fil>2?4:2)*u;c.lineCap='round';c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X-5*u,Y+6*u,x,tp+4*u);c.stroke();T.snd.set(6+S.fil*1.6,cl(1-S.v/50,0,1),0);fx.sn=1}G.vessel(c,'bk',{x:cx,y:cy+75*s,s,V:Math.min(150,G.keep('bk',th)),c:bc[0],a:bc[1],tilt:th});if(S.v<=-1.59&&S.fil){for(let i=0;i<3;i++){const p=((now/500+i/3)%1);G.drop(c,x+(i%2?1:-1)*(L.w+3),tp+p*140*u,3*u,dc)}}}else G.vessel(c,'bk',{x:S.h.x*W,y:S.h.y*H,s,V:180,c:bc[0],a:bc[1]})}
  if(hk==='pp'&&S.h.z!=='smp'){const on=S.h.z==='flk';const X=on?F0+(under?-9*u:0):S.h.x*W,Y=on?nk+34*u:S.h.y*H;this.pip(c,L,S,X,Y,sc);if(on&&S.pv>0){c.fillStyle=G.rgba(sc[0],Math.max(.6,sc[1]));c.fillRect(X-1.6*u,Y,3.2*u,(under?fy:T0[1])-Math.max(lev,6*u)-Y)}}
  if(hk==='in'){const on=S.h.z==='flk',X=on?F0+13*u:S.h.x*W,Y=on?nk-12*u:S.h.y*H;c.save();c.translate(X,Y);if(on)c.rotate(.28);this.dro(c,u,true);c.restore();
   if(fx.ni==null)fx.ni=S.ni;}
  if(fx.ni==null)fx.ni=S.ni;if(S.ni!==fx.ni){fx.ni=S.ni;(fx.id=fx.id||[]).push({y:nk-8*u,v:30})}
  if(fx.id){const e=(under?fy:T0[1])-Math.max(lev,6*u);for(const d of fx.id){d.v+=1300*u*(dt||.016);d.y+=d.v*(dt||.016);if(d.y>=e){d.x=1;T.snd.drop()}else G.drop(c,F0+5*u,d.y,4.6*u,t.ind&&S.ind==='mo'?'#f58a2a':'#b9a7c9')}fx.id=fx.id.filter(d=>!d.x)}
  /* স্টপককের পাশে কত পড়ছে */if(S.op>=6&&S.v<49.99&&!(L.cam&&ph))G.T(c,S.op<50?NF(r/DV(S),r/DV(S)<3?1:0)+' ফোঁটা/সে':NF(r,1)+' mL/সে',x-27*u,sy+1,13.5,{a:'right',c:INK,w:700,bg:'#fff'});
  this.lens(c,L,S,bc);
  if(t.mt)t.mt(S).forEach((m,i)=>G.meter(c,L.mx,(L.my!=null?L.my:ph?(L.lx<200?L.ly+L.r+60:L.top+12):L.sm?L.top+110:L.top+12)+i*66*(ph?1.1:.95),m[0],m[1],m[2]||'',ph?1.1:.95));else if(S.show&&!t.rx&&S.smp)G.meter(c,L.mx,ph?L.ly+(L.lx<200?L.r+60:290):L.sm?L.top+110:L.top+176,'pH মিটার',NF(tph(S,mv(S)),2),'',ph?1.1:.95);
  /* রিডিংয়ের তালিকা */if(!L.cam&&!t.add&&!(ph&&L.crv)&&(S.v0!=null||S.rd.length)&&!L.sm){const z=ph?12.5:14,rh=z*G.f*1.62,cw=[ph?58:62,ph?60:64,ph?60:64],w=cw[0]+cw[1]+cw[2]+4,X=6,Y=L.top+12,rows=S.rd.map(r=>[NF(r[0],2),NF(r[1],2),NF(r[1]-r[0],2)]).slice(-4);if(S.v0!=null&&!S.dn)rows.push([NF(S.v0,2),'…','…']);c.fillStyle='#fffffff0';G.rr(c,X,Y,w,rh*(rows.length+1)+8,8);c.fill();c.strokeStyle='#c8d3e2';c.lineWidth=1;c.stroke();['শুরু','শেষ','mL'].forEach((q,i)=>G.T(c,q,X+4+cw.slice(0,i).reduce((a,b)=>a+b,0)+cw[i]/2,Y+4+rh/2,z,{a:'center',c:'#56657f',w:600}));rows.forEach((r,j)=>r.forEach((q,i)=>G.T(c,q,X+4+cw.slice(0,i).reduce((a,b)=>a+b,0)+cw[i]/2,Y+4+rh*(j+1.5),z,{a:'center',c:INK,w:i===2?700:400})))}
  if(L.crv){if(t.hg)T.titr.hg&&T.titr.hg(c,{x:L.gx,y:L.gy,w:L.gw,h:L.gh});else this.graph(c,L,S)}
  /* বোতাম */for(const b of L.bs){c.fillStyle=b.p?'#e0a526':'#fff';c.strokeStyle=b.p?'#b98412':'#9fb0c6';c.lineWidth=1.6;G.rr(c,b.x,b.y,b.w,b.h,10);c.fill();c.stroke();let z=14.5;c.font=G.font(z,700);const m=c.measureText(b.t).width;if(m>b.w-14)z*=(b.w-14)/m;G.T(c,b.t,b.x+b.w/2,b.y+b.h/2+1,z,{a:'center',c:b.p?'#241a00':INK,w:700})}
  /* ধাপের নির্দেশনা */if(S.tip&&!L.cam){const s=(S.cap?bd(S.cap)+': ':'')+bd(tip(S,n));c.fillStyle='#1d3a6e';c.fillRect(0,0,W,L.top-4);const z=ph?15.5:16;c.font=G.font(z,600);const mw=W-24,ln=[];let q='';for(const w of s.split(' ')){const e=q?q+' '+w:w;if(c.measureText(e).width>mw&&q){ln.push(q);q=w}else q=e}ln.push(q);const lh=z*G.f*1.32,k=Math.min(1,(L.top-9)/(ln.length*lh));ln.forEach((l,i)=>G.T(c,l,12,(L.top-4)/2+(i-(ln.length-1)/2)*lh*k,z*Math.min(1,k*1.1),{c:'#fff',w:600}))}
  /* কোনটা ধরতে হবে */if(S.tip&&!S.h&&!T.viewer()&&!DG('sc')&&!L.cam){const a=[[L.bx,fy-104*u],[...knob(S,L)],null,[L.sx+8*u,fy-246*u],[L.ix,fy-104*u],[L.px,L.py-178*u],S.va?null:knob(S,L),null,null,[L.ix,fy-104*u],S.va?null:knob(S,L),null][n];if(a){const o=6*Math.abs(Math.sin(now/260)),X=a[0],Y=a[1]-(n===1||n===6?14*u:6)-o,k=ph?1.25:1;c.fillStyle='#e0a526';c.strokeStyle='#7a5600';c.lineWidth=1.6;c.beginPath();c.moveTo(X,Y);c.lineTo(X-13*k,Y-17*k);c.lineTo(X-5*k,Y-17*k);c.lineTo(X-5*k,Y-34*k);c.lineTo(X+5*k,Y-34*k);c.lineTo(X+5*k,Y-17*k);c.lineTo(X+13*k,Y-17*k);c.closePath();c.fill();c.stroke()}}},
 graph(c,L,S){const t=TI[S.k],f=t.rx?tpot:tph,V=mv(S),ve=veq(S),mx=Math.max(10,Math.min(50,Math.ceil(ve*2/5)*5)),pts=[];if(S.smp){for(let i=0;i<=120;i++){const v=V*i/120;pts.push([v,f(S,v)])}if(V>ve)for(let j=-6;j<=6;j++)pts.push([ve+j*.02,f(S,ve+j*.02)]);pts.sort((a,b)=>a[0]-b[0])}
  const yr=t.rx?[t.E[0]-.2,t.E[1]+.1]:[0,14];G.graph(c,{x:L.gx,y:L.gy,w:L.gw,h:L.gh,xr:[0,mx],yr,xl:'আয়তন (mL)',yl:t.rx?'বিভব (V)':'pH',s:[{p:pts.filter(q=>q[0]<=V+1e-9)}],mark:S.smp?[V,f(S,V)]:null});
  if(!t.rx){const a=C.IND[S.ind][1],r=[a[0][0],a[a.length-1][0]],Y=v=>L.gy+L.gh-34*G.f-(v/14)*(L.gh-54*G.f);c.globalAlpha=.16;c.fillStyle=a[a.length-1][1]||'#e0257f';c.fillRect(L.gx+44*G.f,Y(r[1]),L.gw-44*G.f-10,Y(r[0])-Y(r[1]));c.globalAlpha=1;G.T(c,C.IND[S.ind][0]+'-এর সীমা',L.gx+L.gw-14,Y(r[1])-9*G.f,12,{a:'right',c:'#5b2a48'})}},
 /* ব্যুরেট, বড় স্কেল ও ঘোরানো যায় এমন স্টপকক */
 bur(c,L,S,bc){const {x,u,w,tp,bt,by,sy,Y,pm}=L,lv=Y(S.v),em=S.v>=49.99,col=G.rgba(bc[0],Math.max(.42,bc[1]));c.save();if(G.ar){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.strokeRect(x-w,tp,2*w,bt-tp)}
  c.fillStyle='rgba(238,246,252,.72)';c.fillRect(x-w,tp,2*w,bt-tp);
  if(!em){const g=c.createLinearGradient(x-w,0,x+w,0),k=bc[0],a=Math.max(.42,bc[1]);g.addColorStop(0,G.rgba(k.map(q=>q*.84),a));g.addColorStop(.35,G.rgba(k,a));g.addColorStop(1,G.rgba(k.map(q=>q*.8),a));c.fillStyle=g;c.beginPath();c.moveTo(x-w+1,lv-3*u);c.quadraticCurveTo(x,lv+3*u,x+w-1,lv-3*u);c.lineTo(x+w-1,bt);c.lineTo(x+3.4*u,bt+12*u);c.lineTo(x+3*u,by);c.lineTo(x-3*u,by);c.lineTo(x-3.4*u,bt+12*u);c.lineTo(x-w+1,bt);c.closePath();c.fill();c.beginPath();c.moveTo(x-w+1,lv-3*u);c.quadraticCurveTo(x,lv+3*u,x+w-1,lv-3*u);c.strokeStyle='rgba(30,60,100,.75)';c.lineWidth=1.8;c.stroke()}
  c.strokeStyle='#6f8fae';c.lineWidth=2;c.lineJoin='round';c.beginPath();c.moveTo(x-w-4*u,tp-4*u);c.lineTo(x-w,tp);c.lineTo(x-w,bt);c.lineTo(x-4*u,bt+13*u);c.lineTo(x-4*u,by-12*u);c.lineTo(x-2.6*u,by);c.moveTo(x+w+4*u,tp-4*u);c.lineTo(x+w,tp);c.lineTo(x+w,bt);c.lineTo(x+4*u,bt+13*u);c.lineTo(x+4*u,by-12*u);c.lineTo(x+2.6*u,by);c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.4*u;c.beginPath();c.moveTo(x-w*.5,tp+6);c.lineTo(x-w*.5,bt-6);c.stroke();
  c.strokeStyle='#2f4d70';for(let i=0;i<=50;i++){if(pm<3&&i%5)continue;const y=Y(i);c.lineWidth=i%5?.9:1.6;c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w-w*(i%5?.6:i%10?.95:1.3),y);c.stroke();if(i%10===0||(i%5===0&&pm>5.4))G.T(c,bd(i),x+w+7*u,y,i%10?11:13,{c:'#23405f',w:i%10?400:700})}
  /* স্টপকক */const a=S.op/100*Math.PI/2,on=DG('sc');c.fillStyle='#dfe9f3';c.strokeStyle='#6f8fae';c.lineWidth=1.8;G.rr(c,x-19*u,sy-9*u,38*u,18*u,5*u);c.fill();c.stroke();c.save();c.translate(x,sy);c.rotate(a);if(on||(!T.viewer()&&[1,6,10].includes(stp(S)))){c.fillStyle=on?'rgba(224,165,38,.45)':'rgba(224,165,38,.22)';G.rr(c,-24*u,-17*u,84*u,34*u,17*u);c.fill()}c.fillStyle=S.op>=6?'#2c8a4b':'#c7552b';c.strokeStyle='#5a2a12';if(S.op>=6)c.strokeStyle='#14502a';c.lineWidth=1.4;G.rr(c,-17*u,-6.5*u,66*u,13*u,6.5*u);c.fill();c.stroke();G.C(c,42*u,0,9.5*u,S.op>=6?'#37a75c':'#e0693b',c.strokeStyle,1.4);G.C(c,0,0,5.5*u,'#fff',c.strokeStyle,1.4);c.restore();
  c.restore();return col},
 fun(c,L){const {x,u,tp}=L;c.beginPath();c.moveTo(x-28*u,tp-30*u);c.lineTo(x+28*u,tp-30*u);c.lineTo(x+5*u,tp-4*u);c.lineTo(x+4*u,tp+18*u);c.lineTo(x-4*u,tp+18*u);c.lineTo(x-5*u,tp-4*u);c.closePath();c.fillStyle='rgba(214,230,244,.7)';c.fill();c.strokeStyle='#6f8fae';c.lineWidth=2;c.stroke()},
 /* পিপেট: (x,y) নিচের ডগা */
 pip(c,L,S,x,y,sc){const u=L.u,H=232*u,f=S.pv/S.vf,b0=.40,b1=.62,mk=.80,Yf=q=>y-H*q;c.save();const path=()=>{c.beginPath();c.moveTo(x-1.8*u,y);c.lineTo(x-3.4*u,Yf(.08));c.lineTo(x-3.4*u,Yf(b0-.03));c.quadraticCurveTo(x-12*u,Yf(b0),x-12*u,Yf(b0+.05));c.lineTo(x-12*u,Yf(b1-.05));c.quadraticCurveTo(x-12*u,Yf(b1),x-3.4*u,Yf(b1+.03));c.lineTo(x-3.4*u,Yf(1));c.lineTo(x+3.4*u,Yf(1));c.lineTo(x+3.4*u,Yf(b1+.03));c.quadraticCurveTo(x+12*u,Yf(b1),x+12*u,Yf(b1-.05));c.lineTo(x+12*u,Yf(b0+.05));c.quadraticCurveTo(x+12*u,Yf(b0),x+3.4*u,Yf(b0-.03));c.lineTo(x+3.4*u,Yf(.08));c.lineTo(x+1.8*u,y);c.closePath()};
  path();if(G.ar){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.stroke()}c.fillStyle='rgba(236,244,251,.8)';c.fill();if(f>0){c.save();path();c.clip();const q=f<.08?f/.08*b0:f>.94?b1+(f-.94)/.06*(mk-b1):b0+(f-.08)/.86*(b1-b0);c.fillStyle=G.rgba(sc[0].map(v=>v*.93),Math.max(.55,sc[1]));c.fillRect(x-20*u,Yf(q),40*u,H*q+4);c.restore()}path();c.strokeStyle='#6f8fae';c.lineWidth=1.8;c.stroke();c.strokeStyle='#b3261e';c.lineWidth=2;c.beginPath();c.moveTo(x-5*u,Yf(mk));c.lineTo(x+5*u,Yf(mk));c.stroke();
  /* রাবারের ফিলার */c.fillStyle='#b8402f';c.beginPath();c.ellipse(x,Yf(1)-13*u,11*u,15*u,0,0,7);c.fill();c.strokeStyle='#7d2418';c.lineWidth=1.3;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-3.5*u,Yf(1)-18*u,2.6*u,5*u,0,0,7);c.fill();c.restore()},
 dro(c,u,tipd){c.fillStyle='rgba(228,240,250,.9)';c.strokeStyle='#6f8fae';c.lineWidth=1.5;c.beginPath();c.moveTo(-1.6*u,0);c.lineTo(-4*u,-12*u);c.lineTo(-4*u,-42*u);c.lineTo(4*u,-42*u);c.lineTo(4*u,-12*u);c.lineTo(1.6*u,0);c.closePath();c.fill();c.stroke();c.fillStyle='#31435c';G.rr(c,-9*u,-50*u,18*u,10*u,3*u);c.fill();c.beginPath();c.ellipse(0,-62*u,8*u,14*u,0,0,7);c.fill()},
 dbot(c,x,y,u,col,cap){c.save();c.translate(x,y);c.scale(u,u);if(cap){c.save();c.translate(0,-22);this.dro(c,1);c.restore()}c.beginPath();c.moveTo(-9,-66);c.lineTo(-9,-58);c.quadraticCurveTo(-25,-54,-25,-42);c.lineTo(-25,-4);c.quadraticCurveTo(-25,0,-21,0);c.lineTo(21,0);c.quadraticCurveTo(25,0,25,-4);c.lineTo(25,-42);c.quadraticCurveTo(25,-54,9,-58);c.lineTo(9,-66);c.closePath();c.fillStyle='rgba(222,234,246,.72)';c.fill();c.save();c.clip();c.globalAlpha=.85;c.fillStyle=col;c.fillRect(-30,-36,60,40);c.restore();c.strokeStyle='#6f8fae';c.lineWidth=1.8;c.stroke();c.restore()},
 /* মেনিসকাস পড়ার লেন্স */
 lens(c,L,S,bc){const {lx,ly,r,x,w}=L,lv=L.Y(S.v),em=S.v>=49.99;c.save();G.L(c,[[x+w+2,lv],[lx+(lx>x?-1:1)*r*.96,ly]],'rgba(29,58,110,.45)',1.6,[5,4]);c.strokeStyle='#e0a526';c.lineWidth=2;c.strokeRect(x-w-4,lv-L.pm*1.1,2*w+8,L.pm*2.2);
  c.beginPath();c.arc(lx,ly,r,0,7);c.fillStyle='#f7fafd';c.fill();c.save();c.clip();const P=r/1.15,Y=v=>ly+(v-S.v)*P,bw=r*.42,bx=lx-r*.2;c.fillStyle='#eaf2f9';c.fillRect(bx-bw,ly-r,2*bw,2*r);
  const bot=Math.min(ly+r,Y(50.4));if(!em){c.beginPath();c.moveTo(bx-bw,ly-r*.13);c.quadraticCurveTo(bx,ly+r*.13,bx+bw,ly-r*.13);c.lineTo(bx+bw,bot);c.lineTo(bx-bw,bot);c.closePath();c.fillStyle=G.rgba(bc[0],Math.max(.5,bc[1]));c.fill();c.beginPath();c.moveTo(bx-bw,ly-r*.13);c.quadraticCurveTo(bx,ly+r*.13,bx+bw,ly-r*.13);c.strokeStyle='#1d3a6e';c.lineWidth=2.6;c.stroke()}
  for(let i=Math.ceil((S.v-1.3)*10);i<=(S.v+1.3)*10;i++){if(i<0||i>500)continue;const y=Y(i/10),m=i%10===0,h5=i%5===0;c.strokeStyle='#23405f';c.lineWidth=m?2.4:1.3;c.beginPath();c.moveTo(bx+bw,y);c.lineTo(bx+bw-bw*(m?1.25:h5?.8:.5),y);c.stroke();if(m)G.T(c,bd(i/10),bx+bw+7,y,r>75?17:14,{c:INK,w:700})}
  c.strokeStyle='#6f8fae';c.lineWidth=2.4;c.beginPath();c.moveTo(bx-bw,ly-r);c.lineTo(bx-bw,ly+r);c.moveTo(bx+bw,ly-r);c.lineTo(bx+bw,ly+r);c.stroke();if(!em)G.L(c,[[lx-r,ly],[lx+r,ly]],'rgba(192,40,30,.75)',1.4,[6,4]);c.restore();c.beginPath();c.arc(lx,ly,r,0,7);c.strokeStyle='#1d3a6e';c.lineWidth=5;c.stroke();c.strokeStyle='#fff';c.lineWidth=1.4;c.stroke();
  if(em)G.T(c,'ব্যুরেট খালি',lx,ly+r+20*G.f,14,{a:'center',c:INK,w:700,bg:'#fff'});else if(S.v<-.02)G.T(c,'০ দাগের ওপরে',lx,ly+r+20*G.f,14,{a:'center',c:'#9c2f22',w:700,bg:'#fff'});else if(S.dig)G.T(c,NF(S.v,2)+' mL',lx,ly+r+20*G.f,17,{a:'center',c:INK,w:700,bg:'#fff'});c.restore()}
};
T.add(EN);
/* অন্য ল্যাবেও একই হাতের কাজ বসানোর জন্য */
T.titr={veq,tph,tcol,mv,stp,lay,knob,fpos,rate,E:EN,TI,wash,ready,read,rel,DV,reg(k,o){TI[k]={rx:1,hid:1,a:1,k:1,f:'',b:'',c0:CLR,c1:CLR,bc:CLR,n:k,...o};return k},fresh(k,o){const t=TI[k],S=EN.init();Object.assign(S,{k,ind:'',vf:25,dc:0,tq:0,curve:true,mag:!!t.add,hid:false},o);wash(S);return S}};
})();

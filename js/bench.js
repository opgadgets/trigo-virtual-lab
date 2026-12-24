/* মুক্ত ল্যাব টেবিল */
(function(){
'use strict';
const T=TVL,C=Chem,{G,N,NF,bd,F,FE,h,toast}=T;
const AW={};D.EL.forEach(e=>AW[e[0]]=e[3]);
const mass=T.mass=f=>{let m=0;const a=C.atoms(f).a;for(const e in a)m+=a[e]*AW[e];return m};
const FO=T.FO=s=>String(s).replace(/(?:\[)?[A-Z][A-Za-z0-9()\[\]]*\d[A-Za-z0-9()\[\]]*/g,m=>F(m));
/* রিএজেন্ট তাক: [সংকেত, নাম, ধরন] ধরন: s=দ্রবণ (কঠিনও নেওয়া যায়), i=অদ্রবণীয় কঠিন, m=ধাতু, l=তরল, x=নির্দেশক, g=গ্যাস */
const RG={
 'এসিড':[['HCl','হাইড্রোক্লোরিক','l'],['H2SO4','সালফিউরিক','l'],['HNO3','নাইট্রিক','l'],['CH3COOH','ভিনেগার/এসিটিক','l'],['H3PO4','ফসফরিক','l'],['H2C2O4','অক্সালিক','s']],
 'ক্ষার':[['NaOH','কস্টিক সোডা','s'],['KOH','কস্টিক পটাশ','s'],['NH3','অ্যামোনিয়া দ্রবণ','l'],['LW','চুনের পানি','l'],['Ba(OH)2','বেরিয়াম হাইড্রোক্সাইড','l'],['Na2CO3','কাপড় কাচার সোডা','s'],['NaHCO3','খাবার সোডা','s']],
 'লবণ':['NaCl','KCl','NH4Cl','CaCl2','BaCl2','SrCl2','LiCl','MgCl2','AlCl3','ZnCl2','FeCl3','CuCl2','CoCl2','NiCl2','MnCl2','CrCl3','SnCl2','HgCl2','NaBr','KBr','KI','NaI','NaNO3','KNO3','NH4NO3','AgNO3','Pb(NO3)2','Cu(NO3)2','Zn(NO3)2','Ca(NO3)2','Ba(NO3)2','Cd(NO3)2','Fe(NO3)3','Bi(NO3)3','NaNO2','Na2SO4','K2SO4','(NH4)2SO4','MgSO4','ZnSO4','FeSO4','FeSO4.7H2O','CuSO4','CuSO4.5H2O','NiSO4','MnSO4','Al2(SO4)3','K2CO3','CH3COONa','(CH3COO)2Pb','Na3PO4'].map(f=>[f,'','s']),
 'ধাতু':[['Mg','ম্যাগনেসিয়াম','m'],['Al','অ্যালুমিনিয়াম','m'],['Zn','জিংক','m'],['Fe','লোহা','m'],['Sn','টিন','m'],['Pb','লেড','m'],['Cu','কপার','m'],['Ag','সিলভার','m'],['Na','সোডিয়াম','m'],['K','পটাশিয়াম','m'],['Ca','ক্যালসিয়াম','m']],
 'কঠিন':[['CaCO3','চুনাপাথর','i'],['CuCO3','কপার কার্বনেট','i'],['ZnCO3','জিংক কার্বনেট','i'],['PbCO3','লেড কার্বনেট','i'],['MgCO3','ম্যাগনেসিয়াম কার্বনেট','i'],['BaCO3','বেরিয়াম কার্বনেট','i'],['CuO','কপার অক্সাইড','i'],['ZnO','জিংক অক্সাইড','i'],['MgO','ম্যাগনেসিয়াম অক্সাইড','i'],['CaO','পোড়া চুন','i'],['Fe2O3','মরিচা','i'],['PbO','লেড অক্সাইড','i'],['MnO2','প্রভাবক','i'],['FeS','আয়রন সালফাইড','i'],['Mg(OH)2','এন্টাসিড','i']],
 'জারক ও বিশেষ':[['KMnO4','পারম্যাঙ্গানেট','s'],['K2Cr2O7','ডাইক্রোমেট','s'],['K2CrO4','ক্রোমেট','s'],['(NH4)2Cr2O7','','s'],['H2O2','হাইড্রোজেন পারঅক্সাইড','l'],['Na2S2O3','হাইপো','s'],['Na2SO3','সালফাইট','s'],['Na2S','সালফাইড','s'],['KSCN','থায়োসায়ানেট','s'],['K4[Fe(CN)6]','ফেরোসায়ানাইড','s'],['K3[Fe(CN)6]','ফেরিসায়ানাইড','s'],['(NH4)2C2O4','অক্সালেট','s'],['Cl2','ক্লোরিন পানি','l'],['Br2','ব্রোমিন পানি','l'],['CO2','CO2 গ্যাস চালনা','g'],['H2S','H2S গ্যাস চালনা','g'],['C2H5OH','ইথানল','l'],['C6H12O6','গ্লুকোজ','l']],
 'নির্দেশক':Object.keys(C.IND).map(k=>[k,C.IND[k][0],'x']),'পানি':[['H2O','পাতিত পানি','w']]};
const FIND={};for(const k in RG)RG[k].forEach(r=>FIND[r[0]]=r);
const CONC={HCl:12,H2SO4:18,HNO3:15,CH3COOH:17,NH3:15},DEFM={Cl2:.1,Br2:.1,KMnO4:.02,H2S:.1,'Ba(OH)2':.1};
const lbl=f=>f==='LW'?'চুনের পানি':C.IND[f]?C.IND[f][0]:F(f);
function rcol(f){if(f==='LW')return'#e7f1f8';if(C.IND[f])return{ph:'#eef3f7',mo:'#f7a52a',mr:'#d8473f',lt:'#7a5cc0',ui:'#4a9a4a',bt:'#5db36a',st:'#eef0f2'}[f];if(C.SD[f])return C.SD[f][0];if(C.SCOL[f])return C.SCOL[f];const v={V:10,sp:{},dry:{}};if(C.SALT[f])C.SALT[f].split(' ').map(C.term).forEach(([s,c])=>{if(s!=='H2O')v.sp[s]=(v.sp[s]||0)+(DEFM[f]||.5)*10*c});const k=C.colour(v);return k.a<.34?'#e6eff7':`rgb(${k.c})`}
const nv=(S,t,x)=>({id:S.nid++,t,x,V:0,T:25,sp:{},dry:{},gas:{},rg:{},gt:{},ind:{},burn:false,lab:[],cl:null,pH:null,mir:0});
/* পাত্রে যোগ: M,ml বা গ্রাম */
function put(v,f,o){const cap=G.V[v.t].cap;const r=FIND[f]||[f,'','s'];
 if(r[2]==='x'){v.ind[f]=(v.ind[f]||0)+.055*Math.max(v.V,cap*.2)}
 else if(r[2]==='w'){if(v.V+o.ml>cap)return false;v.T=(v.T*v.V+25*o.ml)/(v.V+o.ml||1);v.V+=o.ml}
 else if(r[2]==='g'){v.sp[f]=(v.sp[f]||0)+(o.ml||20)*.05}
 else if(r[2]==='m'||r[2]==='i'){const n=o.g*1000/mass(f);v.sp[f+'(s)']=(v.sp[f+'(s)']||0)+n}
 else if(o.solid){v.dry[f]=(v.dry[f]||0)+o.g*1000/mass(f)}
 else{if(v.V+o.ml>cap)return false;const T0=v.T,V0=v.V;v.V+=o.ml;v.T=(T0*V0+25*o.ml)/v.V;if(f==='LW'){v.sp['Ca^2+']=(v.sp['Ca^2+']||0)+.018*o.ml;v.sp['OH^-']=(v.sp['OH^-']||0)+.036*o.ml}else{const M=o.M;C.SALT[f].split(' ').map(C.term).forEach(([s,c])=>{if(s!=='H2O')v.sp[s]=(v.sp[s]||0)+M*o.ml*c});if(f==='H2SO4'&&M>8&&V0>5)v.T=Math.min(110,v.T+55*M*o.ml/(4.18*v.V))}}
 if(!v.lab.includes(f))v.lab.push(f);return true}
function pour(a,b,ml){const m=Math.min(ml,a.V,G.V[b.t].cap-b.V);if(m<=.01)return 0;const k=m/a.V;b.T=(b.T*b.V+a.T*m)/(b.V+m);for(const f in a.sp){if(C.phase(f)==='s')continue;const d=a.sp[f]*k;a.sp[f]-=d;b.sp[f]=(b.sp[f]||0)+d;if(a.sp[f]<1e-7)delete a.sp[f]}for(const i in a.ind){const d=a.ind[i]*k;a.ind[i]-=d;b.ind[i]=(b.ind[i]||0)+d}a.V-=m;b.V+=m;a.lab.forEach(l=>{if(!b.lab.includes(l))b.lab.push(l)});if(a.V<.05){a.V=0;a.sp=Object.fromEntries(Object.entries(a.sp).filter(e=>C.phase(e[0])==='s'));a.lab=[]}return m}
const full=(id,eq,o)=>({id,eq,obs:o,...C.parseEq(eq)}),CB3=full('cb3','CO3^2- + 2H^+ -> CO2(g) + H2O','বুদবুদ করে বর্ণহীন CO₂ বের হয়; চুনের পানি ঘোলা করে।'),CB4=full('cb4','CO3^2- + 2CH3COOH -> 2CH3COO^- + CO2(g) + H2O','বুদবুদ করে CO₂ বের হয়, ভিনেগার ও সোডার পরিচিত ফেনা।');
/* এক পাত্রের এক ধাপ, অন্য ল্যাবও ব্যবহার করে */
function vtick(v,dt,log){const g0={...v.gas};C.step(v,dt,(r,e)=>{if(r.id==='cb2')v.c3=1;if(r.id==='wa1')v.c4=1;if(r.obs&&e>1e-6&&log&&!(r.id==='am2'&&v.lab.includes('NH3')))log(v,r.id==='cb3'&&v.c3?CB3:r.id==='cb4'&&v.c4?CB4:r);const s=r.r&&r.r.find(x=>C.phase(x[0])==='s');if(s&&/^(p:|n:|h:|hc|hm|fs|dc|oxc|oxd|oxe|mg1|ag|al3|fe3|cr3|cu1|cuh|hgo|ts|x|gx|mn6)/.test(r.id)&&!r.id.startsWith('x:'))v.cl={col:(C.SD[s[0].replace(/\(s\)$/,'')]||['#eee'])[0],k:Math.min(.8,(v.cl?v.cl.k:0)+e/(v.V||1)*9)};if(r.id==='gx2')v.mir=Math.min(.95,(v.mir||0)+e*3)});
 for(const g in v.gas){const d=v.gas[g]-(g0[g]||0);v.rg[g]=(v.rg[g]||0)*Math.exp(-dt*.45)+d;v.gt[g]=(v.gt[g]||0)+d;if(v.rg[g]<1e-4&&d===0){delete v.rg[g];delete v.gas[g]}}
 if(v.cl){v.cl.k*=Math.exp(-dt*.38);if(v.cl.k<.02)v.cl=null}
 if(v.burn){if(v.V>.3){v.T=Math.min(100,v.T+dt*1500/(4.18*(v.V+9)));if(v.T>=99.5)v.V=Math.max(0,v.V-dt*(v.t==='tt'?.12:.5))}else{v.V=0;v.T=Math.min(950,v.T+dt*85);if(v.T>300)for(const f in v.sp)if(C.phase(f)==='aq')delete v.sp[f]}}else v.T+=(25-v.T)*(1-Math.exp(-dt*(v.V>0?.018:.12)));
 if(v.T>105&&v.V>0)v.T=100;v.pH=v.V>0?C.pHof(v.sp,v.V):null}
/* প্রস্তুত পরীক্ষা */
const S1=(f,M,ml)=>[f,{M,ml}],S2=(f,g)=>[f,{g,solid:true}];
const PRE=[
 ['zncu','কপার প্রতিস্থাপন','Zn কি CuSO₄ থেকে কপার বের করতে পারে?',[['bk',S1('CuSO4',.5,100)],['bk',S2('Zn',4)]],'বাম বিকার বেছে ধাতু > Zn যোগ করো, অথবা বাম বিকার টেনে ডানটার ওপর ঢালো।'],
 ['agcl','সিলভার ক্লোরাইড','দুটি বর্ণহীন দ্রবণ মেশালে কী হবে?',[['tt',S1('AgNO3',.1,6)],['tt',S1('NaCl',.1,6)]],'একটা নল টেনে অন্যটার ওপর ছাড়ো।'],
 ['pbi2','সোনালি বৃষ্টি','হলুদ অধঃক্ষেপ গরম করলে কী হয়?',[['tt',S1('Pb(NO3)2',.015,8)],['tt',S1('KI',.03,8)]],'মেশাও, তারপর বার্নার জ্বালাও, শেষে নেভাও। গরম পানিতে PbI₂ দ্রবীভূত হয়, ঠান্ডায় সোনালি কেলাস ফিরে আসে।'],
 ['cuoh','কপার হাইড্রোক্সাইড','নীল জেলি কীভাবে হয়?',[['tt',S1('CuSO4',.2,8)],['tt',S1('NaOH',.5,8)]],'মেশানোর পর গরম করলে কালো CuO হবে।'],
 ['cunh','কপার ও অ্যামোনিয়া','অল্প আর বেশি অ্যামোনিয়ায় তফাত কী?',[['bk',S1('CuSO4',.1,60)],['bk',S1('NH3',2,100)]],'ঢালার পরিমাণ ১০ mL রেখে একটু একটু করে ঢালো।'],
 ['feoh','আয়রন(III) হাইড্রোক্সাইড','কোন রঙের অধঃক্ষেপ?',[['tt',S1('FeCl3',.1,8)],['tt',S1('NaOH',.5,8)]],'ঢেলে দেখো।'],
 ['blood','রক্তলাল দ্রবণ','Fe³⁺ আছে কি না কীভাবে বুঝবে?',[['bk',S1('FeCl3',.01,80)],['tt',S1('KSCN',.1,10)]],'KSCN ঢালো।'],
 ['co2','চুনাপাথর ও এসিড','বুদবুদটা কোন গ্যাসের?',[['cf',S1('HCl',1,100)],['bk',S2('CaCO3',4)]],'কনিকেল বেছে কঠিন > CaCO₃ যোগ করো, তারপর "গ্যাস পরীক্ষা" চালাও।'],
 ['h2','ধাতু ও এসিড','কোন ধাতু H₂ দেয়, কোনটা দেয় না?',[['tt',S1('HCl',1,12)],['tt',S1('HCl',1,12)],['tt',S1('HCl',1,12)],['tt',S1('HCl',1,12)]],'চার নলে Mg, Zn, Fe আর Cu যোগ করে তুলনা করো।'],
 ['neut','প্রশমন','গোলাপি রং কখন চলে যাবে?',[['cf',S1('NaOH',.1,50),['ph',{}]],['bk',S1('HCl',.1,100)]],'এসিড ঢালার পরিমাণ ১০ mL করে দাও। pH মিটার চালু রাখো।'],
 ['redox','KMnO₄ ও Fe²⁺','বেগুনি রং কোথায় গেল?',[['bk',S1('FeSO4',.1,60),S1('H2SO4',1,30)],['tt',S1('KMnO4',.02,20)]],'বেগুনি দ্রবণ একটু একটু ঢালো।'],
 ['nocu','কপার ও লঘু HCl','বুদবুদ উঠবে কি?',[['bk',S1('HCl',1,100)],['bk',S2('Cu',4)]],'বাম বিকারে Cu যোগ করো। বিক্রিয়া হবে না: কপার হাইড্রোজেনের চেয়ে কম সক্রিয়।'],
 ['lime','চুনের পানি ও CO₂','ঘোলা হয়ে আবার স্বচ্ছ হয় কেন?',[['bk',['LW',{ml:100}]]],'জারক ও বিশেষ > CO₂ বারবার চালনা করো।'],
 ['blue','তুঁতের কেলাস পানি','নীল কেলাস সাদা হয় কেন?',[['ds',S2('CuSO4.5H2O',5)]],'বার্নার জ্বালাও। সাদা হলে নিভিয়ে পানি দাও।'],
 ['volc','রাসায়নিক আগ্নেয়গিরি','কমলা কেলাস গরম করলে?',[['ds',S2('(NH4)2Cr2O7',6)]],'বার্নার জ্বালাও। আসল ল্যাবে এটা শুধু শিক্ষক ফিউম হুডে করেন: ধুলা বিষাক্ত।'],
 ['mirror','রুপার আয়না (টলেন)','কাচে আয়না বানানো যায়?',[['tt',S1('AgNO3',.1,6),S1('NH3',2,2),S1('NaOH',.5,2)],['tt',S1('C6H12O6',.5,8)]],'গ্লুকোজ ঢেলে বার্নার জ্বালাও।'],
 ['chro','ক্রোমেট ও ডাইক্রোমেট','হলুদ থেকে কমলা, আবার হলুদ',[['bk',S1('K2CrO4',.1,80)],['bk',S1('HCl',.5,80)],['bk',S1('NaOH',1,80)]],'প্রথমে এসিড, পরে ক্ষার ঢালো।'],
 ['cold','ঠান্ডা ও গরম দ্রবণ','লবণ গলালে তাপমাত্রা বদলায়?',[['bk',['H2O',{ml:80}]],['bk',['H2O',{ml:80}]]],'থার্মোমিটার চালু করো। একটায় কঠিন NaOH, অন্যটায় কঠিন NH₄NO₃ দাও।']];
const mkPre=k=>{const p=PRE.find(x=>x[0]===k);const S=base();S.ves=[];S.pre=k;p[3].forEach((q,i)=>{const v=nv(S,q[0],0);q.slice(1).forEach(([f,o])=>put(v,f,o));S.ves.push(v)});spread(S);S.sel=S.ves[0].id;S.ph=k==='neut';S.th=k==='cold'||k==='blue';if(k==='neut'||k==='cunh'||k==='chro')S.pml=10;return S};
const spread=S=>{const n=S.ves.length;S.ves.forEach((v,i)=>v.x=(i+1)/(n+1))};
const base=()=>{const S={ves:[],sel:1,nid:1,cat:'এসিড',M:.5,ml:20,g:2,form:'aq',conc:false,pml:250,ph:false,th:false,part:false,log:[],pre:'',add:null,pour:null,shake:0,gt:'none',gres:''};S.ves=[nv(S,'bk',.33),nv(S,'bk',.67)];return S};
const cur=S=>S.ves.find(v=>v.id===S.sel)||S.ves[0];
function addLog(S){return(v,r)=>{const now=S.log[0];const id=v.id+r.id;if(S.log.slice(0,6).some(l=>l.id===id&&S.tm-l.t<9))return;const m=C.molecular(r,v.sp).trim();const ion=/\^/.test(r.eq)?r.eq.replace(/\((s|g|m)\)/g,(x,p)=>p==='g'?'↑':p==='s'?'↓':''):'';S.log.unshift({id,t:S.tm,v:S.ves.indexOf(v)+1,m:m||(ion||/^(am3|sl2)$/.test(r.id)?'':r.eq.replace(/\((s|g|m)\)/g,'')),i:ion,o:r.obs});S.log.length=Math.min(S.log.length,24)}}
const GT={none:'গ্যাস পরীক্ষা বেছে নাও',red:'ভেজা লাল লিটমাস',blue:'ভেজা নীল লিটমাস',fire:'জ্বলন্ত কাঠি',glow:'শিখাহীন জ্বলন্ত কাঠি',lime:'চুনের পানিতে চালনা',lead:'লেড এসিটেট কাগজ',dic:'অম্লীয় ডাইক্রোমেট কাগজ'};
function gasTest(rg,k){const has=g=>(rg[g+'(g)']||0)>.004;const any=Object.keys(rg).some(g=>rg[g]>.004&&g!=='H2O(g)');if(!any)return'এখন কোনো গ্যাস বের হচ্ছে না।';
 if(k==='red')return has('NH3')?'লাল লিটমাস নীল হলো: ক্ষারীয় গ্যাস, NH₃।':'লাল লিটমাস লালই থাকল।';
 if(k==='blue')return has('Cl2')?'লিটমাস লাল হয়ে সাদা হয়ে গেল: Cl₂ বিরঞ্জন করে।':['CO2','SO2','H2S','NO2','HCl','SO3'].some(has)?'নীল লিটমাস লাল হলো: অম্লীয় গ্যাস।':'নীল লিটমাস নীলই থাকল।';
 if(k==='fire')return has('H2')?"'পপ' শব্দে জ্বলে উঠল: H₂।":has('O2')?'কাঠি আরও উজ্জ্বল হয়ে জ্বলল: O₂।':has('H2S')?'নীলচে শিখায় জ্বলল: H₂S দাহ্য।':'কাঠি নিভে গেল।';
 if(k==='glow')return has('O2')?'কাঠি দপ করে জ্বলে উঠল: O₂।':'কাঠি জ্বলল না।';
 if(k==='lime')return has('CO2')?'চুনের পানি ঘোলা হলো: CO₂।':has('SO2')?'চুনের পানি ঘোলা হলো, সাথে ঝাঁঝালো গন্ধ: SO₂।':'চুনের পানি স্বচ্ছই থাকল।';
 if(k==='lead')return has('H2S')?'কাগজ কালো হলো: H₂S (কালো PbS তৈরি হয়)।':'কাগজের রং বদলাল না।';
 if(k==='dic')return has('SO2')||has('H2S')?'কমলা কাগজ সবুজ হলো: বিজারক গ্যাস (SO₂ বা H₂S)।':'কাগজ কমলাই থাকল।';return''}
const scl=(api,n)=>Math.min(api.ph?1.05:1.28,(api.W/(n+.4))/150);
const geo=(v,S,api)=>{const s=scl(api,Math.max(S.ves.length,api.ph?2.6:4));const yb=api.H*.9;return{x:Math.max(70*s,Math.min(api.W-70*s,v.x*api.W)),y:yb-(v.burn?96*s:0),s:v.t==='tt'?s*1.05:s,yb}};
let drag=null;
T.add({id:'bench',title:'ল্যাব টেবিল',desc:'৮০টির বেশি দ্রবণ, ধাতু ও কঠিন ইচ্ছেমতো মেশাও, গরম করো, ছেঁকে নাও',sub:'chem',lv:['SSC','HSC','HON'],ic:'beaker',ar:.95,tags:'মেশানো reaction bench বিক্রিয়া অধঃক্ষেপ আয়ন mix precipitate acid base',
 g:{SSC:'মূল ল্যাব',HSC:'মূল ল্যাব',HON:'মূল ল্যাব'},ch:{SSC:'অধ্যায় ৭, ৯, ১০',HSC:'১ম পত্র ২, ৪'},
 init:()=>({...base(),tm:0}),
 ui(k,S,api){
  k.h('তৈরি পরীক্ষা');const sel=h('select',{'aria-label':'তৈরি পরীক্ষা',onchange(){if(!sel.value)return;const n={...mkPre(sel.value),tm:0};for(const q in S)delete S[q];Object.assign(S,n);api.touch()}},h('option',{value:''},'নিজে বানাও, অথবা একটা বেছে নাও'),PRE.map(p=>h('option',{value:p[0]},p[1])));k.node(h('div',{cls:'fld'},sel),()=>{if(sel.value!==(S.pre||''))sel.value=S.pre||''});
  k.live(S=>{const p=PRE.find(x=>x[0]===S.pre);return p?`<b>আগে ভাবো: ${p[2]}</b><br>${bd(p[4])}`:''},'box y');
  k.h('রিএজেন্ট তাক');k.live(S=>{const v=cur(S);return v?`যোগ হবে <b>${bd(S.ves.indexOf(v)+1)} নম্বর</b> পাত্রে (${G.V[v.t].n})। পাত্রে চাপ দিলে বাছাই হয়।`:'আগে একটা পাত্র নাও।'});
  k.sel('cat',"কোন তাক",Object.keys(RG).map(x=>[x,x]));
  const q=h('input',{type:'text',placeholder:'সংকেত বা নাম লিখে খুঁজো: CuSO4','aria-label':'রিএজেন্ট খুঁজুন',oninput:()=>fill()});k.node(h('div',{cls:'fld'},q));
  const sh=h('div',{cls:'shelf'});let last='';const fill=()=>{const w=q.value.trim().toLowerCase();const key=S.cat+w;last=key;const ls=w?Object.values(RG).flat().filter(r=>(r[0]+' '+r[1]).toLowerCase().includes(w)):RG[S.cat];sh.innerHTML='';ls.forEach(r=>sh.append(h('button',{title:r[1]||r[0],onclick(){addTo(S,r[0],api)}},h('b',{},lbl(r[0])),r[2]==='x'||r[0]==='LW'?'':(r[1]||''),h('i',{style:{background:rcol(r[0])}}))));if(!ls.length)sh.append(h('p',{},'তাকে নেই'))};fill();k.node(sh,()=>{const w=q.value.trim().toLowerCase();if(S.cat+w!==last)fill()});
  k.seg('form',[['aq','দ্রবণ'],['s','কঠিন']]);
  k.num('ml','দ্রবণের আয়তন',1,100,1,'mL',{show:s=>s.form==='aq'});k.num('M','ঘনমাত্রা',.01,2,.01,'M',{show:s=>s.form==='aq'&&!s.conc});k.tog('conc','গাঢ় এসিড বা অ্যামোনিয়া নাও (HCl 12 M, H₂SO₄ 18 M)',{show:s=>s.form==='aq'});k.num('g','কঠিন বা ধাতুর ভর',.1,10,.1,'g');
  k.h('পাত্রের কাজ');
  k.btns([{t:s=>cur(s)&&cur(s).burn?'বার্নার নেভাও':'বার্নার জ্বালাও',c:'g s',f:s=>{const v=cur(s);if(v){if(!v.burn&&['cy','vf'].includes(v.t))return toast('মাপার পাত্র গরম করা যায় না: কাচ ফেটে যেতে পারে');v.burn=!v.burn}}},{t:'ঝাঁকাও',c:'s',f:s=>{s.shake=.8;const v=cur(s);if(v&&v.cl)v.cl.k=Math.min(.7,v.cl.k+.3);else if(v){const z=C.colour(v).solids.find(z=>!z.metal&&!z.dry);if(z)v.cl={col:z.col,k:.6}}}},{t:'ছেঁকে নাও',c:'s',f:s=>{const v=cur(s);if(!v||!C.colour(v).solids.length||v.V<1)return toast('ছাঁকার মতো কঠিন আর তরল একসাথে নেই');if(s.ves.length>=6)return toast('টেবিলে জায়গা নেই, একটা পাত্র সরাও');const n=nv(s,v.t==='tt'?'tt':'bk',Math.min(.95,v.x+.15));s.ves.push(n);pour(v,n,v.V);n.lab=['পরিস্রুত'];spread(s);toast('কঠিন অংশ রয়ে গেল, পরিস্রুত নতুন পাত্রে')}},{t:'ধুয়ে ফেলো',c:'s',f:s=>{const v=cur(s);if(v)Object.assign(v,nv({nid:v.id},v.t,v.x))}},{t:'পাত্র সরাও',c:'s',f:s=>{const v=cur(s);if(v){s.ves=s.ves.filter(x=>x!==v);s.sel=s.ves[0]?s.ves[0].id:0}}}]);
  k.num('pml','এক পাত্র থেকে অন্যটায় ঢালবে',1,250,1,'mL');
  k.html('<b>নতুন পাত্র</b>');k.btns(['bk','cf','tt','rb','cy','ds'].map(t=>({t:G.V[t].n,c:'s',f:s=>{if(s.ves.length>=6)return toast('একসাথে ৬টা পর্যন্ত পাত্র রাখা যায়');const v=nv(s,t,.5);s.ves.push(v);s.sel=v.id;spread(s)}})));
  k.h('যন্ত্র');k.tog('ph','pH মিটার');k.tog('th','থার্মোমিটার');k.tog('part','কণার লেভেলে দেখো');
  k.sel('gt','গ্যাস পরীক্ষা',Object.entries(GT));k.btns([{t:'পরীক্ষা করো',c:'s',f:s=>{const v=cur(s);if(!v||s.gt==='none')return;s.gres=`<b>${GT[s.gt]}:</b> ${gasTest(v.rg,s.gt)}`}}]);k.live(s=>s.gres,'box gn')},
 below(b,S){b.h('কী ঘটল').live(S=>S.log.length?'<div class="log">'+S.log.map(l=>`<div><b>${bd(l.v)} নম্বর পাত্র:</b> ${bd(FO(l.o))}${l.m?`<br><span class="eq">${FE(l.m)}</span>`:''}${l.i?`<br><small>আয়নিক: ${FE(l.i)}</small>`:''}</div>`).join('')+'</div>':'এখনো কিছু ঘটেনি। একটা পাত্র বেছে তাক থেকে রিএজেন্ট যোগ করো। বিক্রিয়া হলে সমীকরণ এখানে আসবে। দুটি জিনিস মেশানোর পর কিছু না এলে: হয় এই অবস্থায় বিক্রিয়া হয় না, নয়তো বিক্রিয়াটা অ্যাপের তালিকায় নেই।','');
  b.h('পাত্রে এখন যা আছে').live(S=>'<div class="scroll"><table class="t"><tr><th>পাত্র</th><th>আয়তন</th><th>তাপমাত্রা</th><th>pH</th><th>উপাদান (mmol)</th></tr>'+S.ves.map((v,i)=>`<tr><td>${bd(i+1)}</td><td>${N(v.V,1)} mL</td><td>${N(v.T,0)}°C</td><td>${v.pH==null?'':NF(Math.max(-1,Math.min(15,v.pH)),1)}</td><td>${[...Object.entries(v.sp),...Object.entries(v.dry)].filter(e=>e[1]>5e-3).sort((a,b)=>b[1]-a[1]).map(([f,n])=>F(f.replace(/\((s|m)\)$/,''))+(C.phase(f)==='s'?'↓':'')+' '+N(n,2)).join(', ')||'খালি'}</td></tr>`).join('')+'</table></div>','')},
 theory:'<p>এই টেবিল মুখস্থ তালিকা থেকে চলে না। প্রতিটা দ্রবণকে আয়নে ভেঙে দ্রাব্যতা গুণফল (Ksp), এসিড-ক্ষার সাম্য, জারণ-বিজারণ আর ধাতুর সক্রিয়তা দিয়ে হিসাব করে, তাই তাকের প্রায় যেকোনো দুটি লবণ মেশানো যায়।</p><p><b>মনে রেখো:</b> রং আর গতি বোঝার জন্য সহজ করা। জৈব বিক্রিয়া আর কিছু বিশেষ বিক্রিয়া এখানে নেই; তালিকায় না থাকলে অ্যাপ বানিয়ে কিছু দেখায় না। আসল ল্যাবে শিক্ষকের অনুমতি ছাড়া কিছু মেশাবে না।</p>',
 quiz:[['AgNO₃ দ্রবণে NaCl দিলে কী দেখা যায়?','সাদা অধঃক্ষেপ','হলুদ অধঃক্ষেপ','বুদবুদ',0,'Ag⁺ ও Cl⁻ মিলে অদ্রবণীয় সাদা AgCl হয়।'],['কোনটা লঘু HCl থেকে H₂ দেয় না?','Zn','Mg','Cu',2,'সক্রিয়তা সিরিজে Cu হাইড্রোজেনের নিচে।'],['CuSO₄-এ বেশি NH₃ দিলে রং কী হয়?','বর্ণহীন','গাঢ় নীল','সবুজ',1,'[Cu(NH₃)₄]²⁺ জটিল আয়ন গাঢ় নীল।']],
 on(){},
 tick(S,dt,api){S.tm+=dt;api.fx.ac=(api.fx.ac||0)+dt;const lg=addLog(S);S.ves.forEach(v=>vtick(v,dt,lg));if(S.shake>0)S.shake-=dt;if(S.add){S.add.t+=dt;if(S.add.t>.45&&!S.add.d){S.add.d=1;const v=S.ves.find(x=>x.id===S.add.v);if(v&&!put(v,S.add.f,S.add.o))toast('পাত্রে আর জায়গা নেই। পরিমাণ কমাও বা বড় পাত্র নাও')}if(S.add.t>.95)S.add=null}
  if(S.pour){const p=S.pour,a=S.ves.find(v=>v.id===p.a),b=S.ves.find(v=>v.id===p.b);p.t+=dt;if(!a||!b)S.pour=null;else if(p.t>.35&&p.m<p.ml){const m=pour(a,b,Math.min(p.ml/1.1*dt,p.ml-p.m));p.m+=m;if(m<=0)p.m=p.ml}else if(p.t>1.65){a.x=p.x0;S.pour=null}}
  return true},
 draw(c,W,H,S,api,dt){const fx=api.fx,tt=performance.now()/1000;const yt=H*.70;G.room(c,W,H,yt);
  if(!S.ves.length)G.T(c,'নতুন পাত্র নাও',W/2,H*.4,20,{a:'center',c:'#56657f'});
  const ord=S.ves.slice().sort((a,b)=>(S.pour&&S.pour.a===a.id)-(S.pour&&S.pour.a===b.id));
  for(const v of ord){const g=geo(v,S,api);let x=g.x,y=g.y,tilt=0;const vd=G.V[v.t];
   if(S.pour&&S.pour.a===v.id){const b=S.ves.find(q=>q.id===S.pour.b);if(b){const gb=geo(b,S,api),p=S.pour,k=Math.min(1,p.t/.35,Math.max(0,(1.65-p.t)/.3));const dir=g.x<=gb.x?-1:1;const tx=gb.x+dir*(vd.h*.5+18)*g.s,ty=gb.y-G.V[b.t].h*gb.s-20;x=x+(tx-x)*k;y=y+(ty-y)*k;tilt=-dir*1.25*k;if(p.t>.35&&p.m<p.ml){const cc=C.colour(v);c.strokeStyle=G.rgba(cc.c,Math.max(.6,cc.a));c.lineWidth=5;c.beginPath();c.moveTo(gb.x+dir*10,ty-6);c.quadraticCurveTo(gb.x,ty,gb.x,gb.y-Math.max(12,vd.lev(b.V/G.V[b.t].cap)*gb.s*.6));c.stroke()}}}
   if(S.shake>0&&v.id===S.sel)tilt+=Math.sin(tt*38)*.09;
   if(drag&&drag.id===v.id&&drag.moved){y=Math.min(g.y,drag.y+vd.h*g.s*.5);x=drag.x}
   if(v.burn&&!(S.pour&&S.pour.a===v.id)){if(v.t==='tt'){G.stand(c,g.x+70*g.s,g.yb,vd.h*g.s+130*g.s,-52*g.s,y-120*g.s)}else G.tripod(c,g.x,g.yb,92*g.s,g.s);G.burner(c,g.x,g.yb+4,true,g.s*(v.t==='tt'?.95:.62),tt)}
   if(v.id===S.sel&&!v.burn){c.beginPath();c.ellipse(x,g.yb+3,vd.w*.62*g.s,10*g.s,0,0,7);c.strokeStyle='#e0a526';c.lineWidth=4;c.stroke()}
   const k=C.colour(v);let rate=0,smk=null,sr=0;for(const q in v.rg){if(q==='H2O(g)')continue;rate+=v.rg[q];if(C.GASC[q]&&v.rg[q]>.02){smk=C.GASC[q];sr+=v.rg[q]}}
   const boil=v.V>0&&v.T>=99;const lv=v.V>0?vd.lev(v.V/vd.cap):0;const bub=v.V>0?G.fizz(fx,'b'+v.id,Math.min(90,rate*22)+(boil?45:0),lv,dt):null;
   G.vessel(c,v.t,{x,y,s:g.s,V:v.V,c:k.c,a:k.a,solids:k.solids,tilt,bub,cloud:v.cl,mirror:v.mir});
   const top=y-vd.h*g.s;if(smk)G.smoke(c,fx,'s'+v.id,x,top+8,smk,Math.min(26,6+sr*16),dt,smk==='#a5521c'?.5:.36);else if(boil)G.smoke(c,fx,'w'+v.id,x,top+8,'#ffffff',9,dt,.3);
   if(v.dry['(NH4)2Cr2O7']&&v.T>180)for(let i=0;i<8;i++){const a=Math.random()*3.14;G.C(c,x+Math.cos(a)*Math.random()*46,y-20-Math.sin(a)*Math.random()*70,1.6,'#ff9a2a')}
   if(v.lab.includes('Na')&&(v.sp['Na(s)']||0)>.05&&lv)G.ball(c,x+Math.sin(tt*5+v.id)*34*g.s,y-lv*g.s-3,7,'#d6dade');if((v.sp['K(s)']||0)>.05&&lv){const q=x+Math.sin(tt*8)*34*g.s;G.ball(c,q,y-lv*g.s-3,6,'#d6dade');G.C(c,q,y-lv*g.s-14,9+3*Math.sin(tt*30),'rgba(190,120,230,.6)')}
   const nm=v.lab.map(lbl).slice(0,api.ph?2:3).join(' + ')+(v.lab.length>(api.ph?2:3)?' …':'');G.T(c,bd(S.ves.indexOf(v)+1)+(nm?'  '+nm:''),g.x,g.yb+22*G.f,14,{a:'center',c:'#12284f',w:600});
   let my=top-16;if(S.th){G.T(c,N(v.T,0)+'°C',x,my,15,{a:'center',bg:'#fff3d6',c:'#8a4b00',w:700});my-=28*G.f}if(S.ph&&v.V>0&&v.pH!=null)G.T(c,'pH '+NF(Math.max(0,Math.min(14,v.pH)),1),x,my,15,{a:'center',bg:'#dff0da',c:'#16451b',w:700})}
  if(S.add){const v=S.ves.find(q=>q.id===S.add.v);if(v){const g=geo(v,S,api),vd=G.V[v.t],t=S.add.t,k=Math.min(1,t/.25,(.95-t)/.2),x=g.x+46*g.s,y=g.y-vd.h*g.s-26*g.s;G.bottle(c,x,y,g.s*1.05,rcol(S.add.f),lbl(S.add.f),-1.9*Math.max(0,k));if(t>.25&&t<.8){const r=FIND[S.add.f];const col=rcol(S.add.f);if(r&&(r[2]==='m'||r[2]==='i'||S.add.o.solid))for(let i=0;i<5;i++){c.fillStyle=col;c.fillRect(g.x+Math.sin(i*9+t*20)*7,y+20+((t*400+i*37)%90)*g.s,7,5)}else{c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(g.x+6,y+6);c.lineTo(g.x,g.y-14);c.stroke()}}}}
  if(S.part){const v=cur(S);if(v)lens(c,W,H,v,tt,api)}},
 down(x,y,S,api){let best=null;for(const v of S.ves){const g=geo(v,S,api),vd=G.V[v.t];if(Math.abs(x-g.x)<Math.max(34,vd.w*.55*g.s)&&y<g.yb+30&&y>g.y-vd.h*g.s-24)best=v}if(!best||S.pour)return false;S.sel=best.id;drag={id:best.id,x,y,x0:best.x,sx:x,sy:y,moved:false};return true},
 move(x,y,S,api){if(!drag)return;if(Math.hypot(x-drag.sx,y-drag.sy)>9)drag.moved=true;drag.x=x;drag.y=y},
 up(x,y,S,api){if(!drag)return;const v=S.ves.find(q=>q.id===drag.id);const d=drag;drag=null;if(!v||!d.moved)return;const tg=S.ves.find(q=>q!==v&&Math.abs(geo(q,S,api).x-x)<62*geo(q,S,api).s);if(tg){if(v.V<.05){S.sel=tg.id;const mv=Object.keys(v.sp).concat(Object.keys(v.dry));if(!mv.length)return toast('এই পাত্র খালি');for(const f in v.sp){tg.sp[f]=(tg.sp[f]||0)+v.sp[f];delete v.sp[f]}for(const f in v.dry){tg.dry[f]=(tg.dry[f]||0)+v.dry[f];delete v.dry[f]}v.lab.forEach(l=>{if(!tg.lab.includes(l))tg.lab.push(l)});v.lab=[];return}v.burn=false;S.sel=tg.id;S.pour={a:v.id,b:tg.id,ml:Math.min(S.pml,v.V),m:0,t:0,x0:d.x0}}else v.x=Math.max(.06,Math.min(.94,x/api.W))}
});
function addTo(S,f,api){const v=cur(S);if(!v)return toast('আগে একটা পাত্র নাও');if(S.add)return;const r=FIND[f],solid=S.form==='s'&&r[2]==='s';const M=S.conc&&CONC[f]?CONC[f]:(DEFM[f]?Math.min(S.M,DEFM[f]):S.M);S.add={v:v.id,f,o:{M,ml:S.ml,g:S.g,solid},t:0,d:0};api.touch()}
function lens(c,W,H,v,t,api){const r=(api.ph?104:112),x=W-r-14,y=r+14;c.save();G.C(c,x,y,r+5,'#12284f');G.C(c,x,y,r,'#eaf4fd');c.beginPath();c.arc(x,y,r,0,7);c.clip();if(v.V>0){c.fillStyle=G.rgba(C.colour(v).c,.18);c.fillRect(x-r,y-r,2*r,2*r)}
 const L=Object.entries(v.sp).filter(e=>C.phase(e[0])==='aq'&&e[1]>1e-3).sort((a,b)=>b[1]-a[1]).slice(0,6),tot=L.reduce((q,e)=>q+e[1],0);let i=0;const PC={'H^+':'#e0442e','OH^-':'#2b62d9','Na^+':'#c9a227','K^+':'#8a5ac8','Cl^-':'#3f9d4b','NO3^-':'#5876a3','SO4^2-':'#d9952b','NH4^+':'#4aa3a0','I^-':'#7b4b94','CO3^2-':'#777'};
 L.forEach(([f,n])=>{const m=Math.max(1,Math.round(n/tot*17));for(let j=0;j<m;j++,i++){const a=i*2.399,q=r*.86*Math.sqrt((i+.5)/21),px=x+Math.cos(a+t*.12)*q+Math.sin(t*1.7+i)*7,py=y+Math.sin(a+t*.12)*q+Math.cos(t*1.3+i*2)*7;const nm=F(f);const col=PC[f]||(C.AQ[f]?C.AQ[f][0]:'#8a97a8');const R=(nm.length>4?17:13)*(api.ph?1.15:1);G.ball(c,px,py,R,col);G.T(c,nm,px,py+1,nm.length>7?7:nm.length>4?9:11.500,{a:'center',c:'#0d1a33',w:700})}});
 C.colour(v).solids.slice(0,1).forEach(z=>{for(let q=0;q<10;q++)G.ball(c,x-54+(q%5)*27,y+r-18-Math.floor(q/5)*20,12,z.col);G.T(c,F(z.f),x,y+r-26,12,{a:'center',c:'#0d1a33',w:700,bg:'#ffffffcc'})});
 if(!L.length&&!C.colour(v).solids.length)G.T(c,'খালি পাত্র',x,y,14,{a:'center'});c.restore();G.T(c,'কণার রং ও আকার আসল নয়',W-14,y+r+18*G.f,11.5,{a:'right',c:'#3c4d68'})}
Object.assign(T,{put,pour,vtick,nv,gasTest,RG,FINDR:FIND,rcol,rlbl:lbl,CONC});
/* ---------- হোমের জীবন্ত টেস্টটিউব ---------- */
let hs=null;
T.heroStop=()=>{hs&&(hs.on=false);hs=null};
T.hero=cv=>{const st=hs={on:true};const sets=[['CuSO4',.15,'NH3',2],['Pb(NO3)2',.1,'KI',.3],['FeCl3',.01,'KSCN',.1],['NaOH',.05,'ph',0],['K2CrO4',.08,'HCl',.6]];const S={nid:1};const mk=q=>{const v=nv(S,'tt',0);put(v,q[0],{M:q[1],ml:9});return{v,q,t:-1,b:[]}};let a=sets.map(mk),fx={},first=true;
 const c=cv.getContext('2d');let W=0,H=0,s=1;const size=()=>{const w=cv.clientWidth||500;H=Math.min(400,w*.62);W=w;const d=Math.min(2.5,devicePixelRatio||1);cv.width=w*d;cv.height=H*d;cv.style.height=H+'px';s=d};size();const ro=new ResizeObserver(()=>{if(cv.clientWidth&&Math.abs(cv.clientWidth-W)>1)size()});ro.observe(cv);
 const go=i=>{const q=a[i];if(q.t>=0&&q.t<1)return;if(q.t>=1){a[i]=mk(q.q);return}q.t=0};
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();go(Math.max(0,Math.min(4,Math.floor((e.clientX-r.left)/r.width*5))));first=false});
 cv.tabIndex=0;cv.addEventListener('keydown',e=>{const n='12345'.indexOf(e.key);if(n>=0)go(n);if(e.key==='Enter')go(a.findIndex(q=>q.t<0)<0?0:a.findIndex(q=>q.t<0))});
 let last=performance.now(),el=0;const loop=now=>{if(!st.on||!cv.isConnected){ro.disconnect();return}requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden)return;el+=dt;if(first&&el>1.1){first=false;go(0)}
  c.setTransform(s,0,0,s,0,0);const of=G.f;G.f=1;G.room(c,W,H,H*.72);const k=Math.min(W/5/72,H/290),yb=H*.86;
  /* র‍্যাক */
  c.fillStyle='#9a6b3b';G.rr(c,W*.03,yb-4,W*.94,20*k,5);c.fill();
  a.forEach((q,i)=>{const x=W*(i+.5)/5;if(q.t>=0){const p=q.t;q.t+=dt;if(p<.5&&q.t>=.5)put(q.v,q.q[2],{M:q.q[3],ml:9})}vtick(q.v,dt,null);const z=C.colour(q.v);if(q.t>=0&&q.t<1){const u=Math.min(1,q.t/.25,(1-q.t)/.2);G.bottle(c,x+36*k,yb-186*k,k*.8,rcol(q.q[2]),lbl(q.q[2]).slice(0,6),-1.9*u);if(q.t>.3&&q.t<.85){c.strokeStyle=rcol(q.q[2]);c.lineWidth=3;c.beginPath();c.moveTo(x+4,yb-176*k);c.lineTo(x,yb-24*k);c.stroke()}}G.vessel(c,'tt',{x,y:yb,s:k*1.02,V:q.v.V,c:z.c,a:z.a,solids:z.solids,cloud:q.v.cl});
   c.fillStyle='#b07c46';c.fillRect(x-30*k,yb-62*k,60*k,9*k);G.T(c,q.t<0?lbl(q.q[0]):lbl(q.q[0])+' + '+(q.q[2]==='ph'?'নির্দেশক':lbl(q.q[2])),x,yb+30*k+4,Math.max(10,Math.min(13.5,W/46)),{a:'center',c:'#12284f',w:600})});
  c.fillStyle='#b07c46';c.fillRect(W*.03,yb-62*k,W*.94,9*k);a.forEach((q,i)=>{});G.T(c,'নলে চাপ দাও',W/2,20,14,{a:'center',c:'#3c4d68',w:600});G.f=of};requestAnimationFrame(loop)};
})();

/* Trigo Virtual Lab: কাঠামো, UI কিট, রাউটার */
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const store={get(k,d){try{const v=localStorage.getItem('tvl:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tvl:'+k,JSON.stringify(v))}catch(e){}}};
const TVL=window.TVL={labs:[],store,cfg:{dg:store.get('dg','bn')},cur:null,clk:0};
/* ---------- সংখ্যা ---------- */
const BD='০১২৩৪৫৬৭৮৯';
/* অরবিটালের নাম (1s, 3d, 4p) ইংরেজি অঙ্কেই থাকে, বইয়ের মতো; বাংলা ৪ আর ইংরেজি 8 দেখতে এক */
const bd=s=>TVL.cfg.dg==='bn'?String(s).replace(/<[a-z\/][^>]*>|CD[48]|\d{2,}|[1-7](?=[spdf](?:[xyz⁰¹²³⁴⁵⁶⁷⁸⁹<\s,।):-]|$))|\d/g,(d,i,t)=>d[0]==='<'||d[0]==='C'||d.length===1&&/[spdf]/.test(t[i+1]||'')&&/^[spdf](?:[xyz⁰¹²³⁴⁵⁶⁷⁸⁹<\s,।):-]|$)/.test(t.slice(i+1))&&d<8&&!/[\d.]/.test(t[i-1]||'')?d:d.replace(/\d/g,q=>BD[q])):String(s);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',SUBS='₀₁₂₃₄₅₆₇₈₉';
const sup=n=>String(n).replace(/-/g,'⁻').replace(/\d/g,d=>SUP[d]);
/* N(x,d): d দশমিক পর্যন্ত, অনর্থক শূন্য বাদ; খুব বড়/ছোট হলে 10-এর ঘাত */
function N(x,d){
  if(x==null||Number.isNaN(x))return '?'; if(!Number.isFinite(x))return '∞';
  if(d==null)d=2; if(Math.abs(x)<1e-300)return bd('0');
  const a=Math.abs(x);
  if(d>=2&&a<1&&a>=.001)d=Math.max(d,2-Math.floor(Math.log10(a)+1e-9));
  if(a>=1e6||d>=2&&a<.001||d>0&&a<Math.pow(10,-d)*0.95&&a<0.01){let e=Math.floor(Math.log10(a)),m=x/Math.pow(10,e);m=+m.toFixed(2);if(Math.abs(m)>=10){m/=10;e++}return bd(String(m).replace('-','−'))+'×'+bd('10')+sup(e)}
  let s=x.toFixed(d); if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,''); if(s==='-0')s='0';
  return bd(s.replace('-','−'));
}
const NF=(x,d)=>x==null||!Number.isFinite(x)?'?':bd(x.toFixed(d==null?2:d).replace('-','−'));
/* রাসায়নিক সংকেত: H2SO4 → H₂SO₄, Fe^3+ → Fe³⁺ */
function F(s){return String(s).replace(/\^(\d*)([+-])/g,(m,n,c)=>(n?sup(n):'')+(c==='+'?'⁺':'⁻')).replace(/([A-Za-z\)\]])(\d+)/g,(m,a,n)=>a+n.replace(/\d/g,d=>SUBS[d])).replace(/([A-Z][a-z]?|[\)\]₀-₉])\.(\d*)(?=[A-Z])/g,'$1·$2')}
const FE=s=>String(s).replace(/<->/g,'⇌').replace(/->/g,'→').split(' ').map(t=>/^[A-Z\[\(]/.test(t)||/^\d*[A-Z\[\(]/.test(t)?t.replace(/^(\d*)(.*)$/,(m,c,b)=>(c?bd(c)+' ':'')+F(b)):(/^\d+$/.test(t)?bd(t):/^\d*e\^-$/.test(t)?bd(t.slice(0,-3))+'e⁻':t)).join(' ');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- DOM ---------- */
function h(tag,at,...kids){const e=document.createElement(tag);for(const k in at||{}){const v=at[k];if(v==null||v===false)continue;if(k==='html')e.innerHTML=v;else if(k==='cls')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='style'&&typeof v==='object')Object.assign(e.style,v);else e.setAttribute(k,v===true?'':v)}kids.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c))});return e}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const e=h('div',{cls:'toast',role:'status'},t);(document.querySelector('dialog[open]')||document.body).append(e);setTimeout(()=>e.remove(),2600)}
/* ---------- আইকন ---------- */
const I={play:'M7 4.5v15l12-7.5z',pause:'M8 5v14M16 5v14',prev:'M15 5l-7 7 7 7M5 5v14',next:'M9 5l7 7-7 7M19 5v14',start:'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.500h4.500',more:'M5 12h.01M12 12h.01M19 12h.01',back:'M15 5l-7 7 7 7',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c1-5 4-7 8-7s7 2 8 7',live:'M12 12h.01M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13',board:'M3 4h18v12H3zM8 21l4-5 4 5M7 12l3-3 3 2 4-4',expand:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',camera:'M3 7h12v11H3zM15 11l6-3v9l-6-3',flask:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',beaker:'M5 4h13M7 4v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4M7 11h10M7 15h4',buret:'M10 2v12M14 2v12M10 14h4M12 14v3M9 15.5h6M12 19v2M5 21h14',flame:'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 2 4 1-2 1-5 1-8z',cell:'M5 9v9h5V9M14 9v9h5V9M7.5 4v9M16.5 4v9M7.5 4h9',atom:'M12 12h.01M12 5c5 0 9 3 9 7s-4 7-9 7-9-3-9-7 4-7 9-7M7 3c4-1 8 3 10 9s1 10-2 9-8-4-9-9-2-8 1-9',mol:'M7 8a3 3 0 1 0 0-.01M17 7a2.5 2.5 0 1 0 0-.01M13 18a3 3 0 1 0 0-.01M9.5 9.5l3 5.5M10 7.5h4.5M16 9.5l-2 5.5',table:'M3 5h4v14H3zM7 9h10v10H7zM17 5h4v14h-4M3 12h18',gas:'M4 4h16v16H4zM8 8h.01M14 7h.01M11 12h.01M16 13h.01M8 16h.01M14 17h.01',rate:'M4 20V4M4 20h16M5 18c3-9 7-12 14-12',eq:'M4 9h15l-4-4M20 15H5l4 4',mole:'M4 20h16M6 20V9l3-4 3 4v11M14 20v-7h4v7',ph:'M5 4h14v16H5zM5 8h14M5 12h14M5 16h14',organic:'M12 3l7 4v8l-7 4-7-4V7zM12 7l4 2v4l-4 2',car:'M3 15v-3l3-5h9l4 5h2v3zM7 17a1.5 1.5 0 1 0 0-.01M17 17a1.5 1.5 0 1 0 0-.01',ball:'M3 20C6 8 12 4 20 14M20 14l-1-5M20 14l-5-2M5 20a2 2 0 1 0 0-.01',block:'M3 20h18L3 9zM9 9l5 2-2 5-5-2z',hit:'M7 13a4 4 0 1 0 0-.01M18 13a3 3 0 1 0 0-.01M12 4v4M9 5l1 3M15 5l-1 3',bars:'M5 20V9M10 20V4M15 20v-7M20 20V7M3 20h19',circuit:'M3 6h5M8 4v4M10 3v6M10 6h11v12h-6l-1-2-2 4-2-4-1 2H3V6',lens:'M12 3c3 5 3 13 0 18-3-5-3-13 0-18M2 8l10 0 9 6M2 12h20',prism:'M12 4l8 15H4zM2 12l7-1M15 11l7 3M15 12l6 5',wave:'M2 12c2-8 5-8 7 0s5 8 7 0 4-7 6-3',pend:'M4 3h16M12 3l5 13M18 18a2.5 2.5 0 1 0 0-.01',float:'M3 11h18v10H3zM8 7h7v8H8z',caliper:'M3 6h18v4H3zM5 10v8l3-4v-4M12 10v8l-3-4v-4M15 6v4M18 6v4',charge:'M7 12a4 4 0 1 0 0-.01M5.5 12h3M7 10.5v3M17 12a4 4 0 1 0 0-.01M15.5 12h3',coil:'M3 12h2c0-6 4-6 4 0s4 6 4 0 4-6 4 0h4M4 20h6v-4H4z',slit:'M7 3v6M7 11v2M7 15v6M12 6a8 8 0 0 1 0 12M16 4a12 12 0 0 1 0 16',light:'M3 5l6 6M9 11l-1-4M9 11L5 10M6 20h14v-4H6zM14 16v-5M14 11l-2 2M14 11l2 2',calc:'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',spect:'M3 7h18v12H3zM7 11h5v4H7zM15 11h3M15 15h3',therm:'M10 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v8',visc:'M8 3v8a4 4 0 0 0 8 0V3M8 6h0M7 14a3 3 0 0 0 2 6h6a3 3 0 0 0 2-6',tlc:'M7 3h10v18H7zM7 18h10M10 13h.01M12 9h.01M14 6h.01',plant:'M3 20V9l5 3V9l5 3V5h4v15zM16 5V3',search:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6',scale:'M12 4v16M6 20h12M4 8h16M4 8l-2 6h5zM20 8l-2 6h5z',funnel:'M4 4h16l-6 8v8l-4-2v-6z'};
const icon=(n,c)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c||'#1d3a6e'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]||I.flask}"/></svg>`;
/* ---------- ক্যানভাস সাহায্য ---------- */
const G={f:1,
 font:(z,w)=>`${w||400} ${Math.round(z*G.f*10)/10}px HS,"Noto Sans Bengali",sans-serif`,
 T(c,s,x,y,z,o){o=o||{};c.font=(o.i?'italic ':'')+G.font(z||15,o.w);c.textAlign=o.a||'left';c.textBaseline=o.b||'middle';if(o.bg){const m=c.measureText(s).width,H=(z||15)*G.f*1.5,p=7;const X=c.textAlign==='center'?x-m/2:c.textAlign==='right'?x-m:x;c.fillStyle=o.bg;G.rr(c,X-p,y-H/2,m+2*p,H,6);c.fill()}else if(G.ar&&!G.nt&&!/^(#f|#e|#d|rgba\(2|white)/i.test(o.c||'')){c.lineJoin='round';c.lineWidth=(z||15)*G.f*.3;c.strokeStyle='rgba(255,255,255,.92)';c.strokeText(s,x,y)}c.fillStyle=o.c||'#15233d';c.fillText(s,x,y);return c.measureText(s).width},
 rr(c,x,y,w,hh,r){c.beginPath();if(w<0){x+=w;w=-w}if(hh<0){y+=hh;hh=-hh}r=Math.min(r,w/2,hh/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+hh,r);c.arcTo(x+w,y+hh,x,y+hh,r);c.arcTo(x,y+hh,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()},
 L(c,pts,col,w,dash){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=w||2;c.setLineDash(dash||[]);c.stroke();c.setLineDash([])},
 A(c,x1,y1,x2,y2,col,w,lab){const d=Math.hypot(x2-x1,y2-y1);if(d<2)return;const a=Math.atan2(y2-y1,x2-x1),s=Math.min(6+(w||3)*2.4,d*.6);G.L(c,[[x1,y1],[x2-Math.cos(a)*s*.8,y2-Math.sin(a)*s*.8]],col,w||3);c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(a-.42)*s,y2-Math.sin(a-.42)*s);c.lineTo(x2-Math.cos(a+.42)*s,y2-Math.sin(a+.42)*s);c.closePath();c.fillStyle=col;c.fill();if(lab)G.T(c,lab,x2+Math.cos(a)*14*G.f,y2+Math.sin(a)*14*G.f,15,{c:col,w:600,a:Math.cos(a)>.3?'left':Math.cos(a)<-.3?'right':'center'})},
 C(c,x,y,r,fill,st,w){c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=w||2;c.stroke()}},
 ball(c,x,y,r,col){const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.3,col);g.addColorStop(1,shade(col,-.35));c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fillStyle=g;c.fill()},
 /* ক্যামেরা মোডে দেয়ালের বদলে স্বচ্ছ টেবিল */
 desk(c,W,H,yb,col){G.rm=1;const g=c.createLinearGradient(0,yb,0,H);g.addColorStop(0,col+',.30)');g.addColorStop(.35,col+',.62)');g.addColorStop(1,col+',.72)');c.fillStyle=g;c.fillRect(0,yb,W,H-yb);c.fillStyle='rgba(255,255,255,.75)';c.fillRect(0,yb,W,3)},
 room(c,W,H,yb){if(G.ar)return G.desk(c,W,H,yb,'rgba(214,226,240');let g=c.createLinearGradient(0,0,0,yb);g.addColorStop(0,'#e3ebf4');g.addColorStop(1,'#f2f6fb');c.fillStyle=g;c.fillRect(0,0,W,yb);c.strokeStyle='#d3deea';c.lineWidth=1;const s=70;c.beginPath();for(let y=yb-s;y>0;y-=s){c.moveTo(0,y);c.lineTo(W,y)}for(let x=((W/2)%(s*1.6));x<W;x+=s*1.6){c.moveTo(x,0);c.lineTo(x,yb)}c.stroke();g=c.createLinearGradient(0,yb,0,H);g.addColorStop(0,'#b4c2d2');g.addColorStop(.1,'#d3dde8');g.addColorStop(1,'#c2cedc');c.fillStyle=g;c.fillRect(0,yb,W,H-yb);c.fillStyle='#93a5ba';c.fillRect(0,yb,W,3)},
 sky(c,W,H,yb){if(G.ar)return G.desk(c,W,H,yb,'rgba(125,163,106');let g=c.createLinearGradient(0,0,0,yb);g.addColorStop(0,'#cfe3f7');g.addColorStop(1,'#f3f9ff');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#7da36a';c.fillRect(0,yb,W,H-yb);c.fillStyle='#5f8550';c.fillRect(0,yb,W,4)},
 /* গ্রাফ */
 graph(c,o){const {x,y,w,h:hh}=o,z=o.z||13,ml=44*G.f,mb=34*G.f,mt=20*G.f,mr=10;c.save();c.fillStyle='#ffffffee';G.rr(c,x,y,w,hh,8);c.fill();c.strokeStyle='#c8d3e2';c.lineWidth=1;c.stroke();
  let [x0,x1]=o.xr,[y0,y1]=o.yr;if(!(x1>x0))x1=x0+1;if(!(y1>y0))y1=y0+1;const X=v=>x+ml+(v-x0)/(x1-x0)*(w-ml-mr),Y=v=>y+hh-mb-(v-y0)/(y1-y0)*(hh-mb-mt);
  const tk=(a,b,n)=>{const r=(b-a)/n,p=Math.pow(10,Math.floor(Math.log10(r))),m=r/p,s=(m<1.5?1:m<3.5?2:m<7.5?5:10)*p,t=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+s*1e-6;v+=s)t.push(Math.abs(v)<s*1e-6?0:+v.toPrecision(12));return t};
  c.lineWidth=1;const dp=(a,b)=>{const r=Math.abs(b-a);return r>20?0:r>2?1:r>.2?2:r>.02?3:4};
  for(const v of tk(x0,x1,w>300?6:4)){G.L(c,[[X(v),y+mt],[X(v),y+hh-mb]],'#e6ecf4',1);G.T(c,N(v,dp(x0,x1)),X(v),y+hh-mb+10*G.f,z-1,{a:'center',c:'#56657f'})}
  for(const v of tk(y0,y1,hh>200?5:3)){G.L(c,[[x+ml,Y(v)],[x+w-mr,Y(v)]],'#e6ecf4',1);G.T(c,N(v,dp(y0,y1)),x+ml-5,Y(v),z-1,{a:'right',c:'#56657f'})}
  G.L(c,[[x+ml,y+mt],[x+ml,y+hh-mb],[x+w-mr,y+hh-mb]],'#56657f',1.5);
  if(y0<0&&y1>0)G.L(c,[[x+ml,Y(0)],[x+w-mr,Y(0)]],'#8b98ad',1.2);
  G.T(c,o.xl||'',x+w-mr,y+hh-8*G.f,z,{a:'right',c:'#15233d',w:600});G.T(c,o.yl||'',x+8,y+10*G.f,z,{c:'#15233d',w:600});
  c.beginPath();c.rect(x+ml,y+mt-4,w-ml-mr+4,hh-mb-mt+8);c.clip();
  (o.s||[]).forEach(s=>{const p=s.p;if(s.area&&p.length>1){c.beginPath();c.moveTo(X(p[0][0]),Y(Math.max(0,y0)));p.forEach(q=>c.lineTo(X(q[0]),Y(q[1])));c.lineTo(X(p[p.length-1][0]),Y(Math.max(0,y0)));c.fillStyle=s.area;c.fill()}if(s.line!==0&&p.length>1){c.beginPath();let m=0;p.forEach(q=>{if(q[1]==null||!Number.isFinite(q[1])){m=0;return}const a=X(q[0]),b=Math.max(-1e4,Math.min(1e4,Y(q[1])));m?c.lineTo(a,b):c.moveTo(a,b);m=1});c.strokeStyle=s.c||'#1d3a6e';c.lineWidth=s.w||2.4;c.setLineDash(s.d||[]);c.stroke();c.setLineDash([])}if(s.dot)p.forEach(q=>G.C(c,X(q[0]),Y(q[1]),s.dot,s.c||'#b3261e','#fff',1));});
  if(o.mark)G.C(c,X(o.mark[0]),Y(o.mark[1]),6,'#e0a526','#12284f',2);c.restore();return{X,Y}}
};
function shade(hex,k){let n=hexrgb(hex);n=n.map(v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))));return`rgb(${n})`}
function hexrgb(s){if(s[0]==='#'){if(s.length===4)s='#'+[...s.slice(1)].map(x=>x+x).join('');return[1,3,5].map(i=>parseInt(s.slice(i,i+2),16))}const m=s.match(/[\d.]+/g);return m.slice(0,3).map(Number)}
const mixc=(a,b,t)=>{a=hexrgb(a);b=hexrgb(b);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`};
/* ---------- প্যানেল কিট ---------- */
class Panel{
 constructor(el,S,api){this.reg=[];this.el=el;this.S=S;this.api=api;this.sync=[];this.t=el}
 _a(e){this.t.append(e);return this}
 h(t){return this._a(h('h3',{},t))}
 html(s,cls){return this._a(h('div',{cls:cls||'',html:s}))}
 num(k,l,min,max,st,u,o){o=o||{};const S=this.S,id='f_'+k+Math.random().toString(36).slice(2,6);
  const dec=(String(st).split('.')[1]||'').length;
  const set=(v,src)=>{v=Number(v);if(!Number.isFinite(v))return;v=Math.max(o.hmin!=null?o.hmin:min,Math.min(o.hmax!=null?o.hmax:max,v));S[k]=v;if(src!==r)r.value=v;if(src!==n)n.value=+v.toFixed(Math.max(dec,4));o.on&&o.on(v);this.api.touch(k)};
  const n=h('input',{type:'number',id,step:'any',inputmode:'decimal','aria-label':l,onchange:()=>{set(n.value,null);n.value=S[k]},oninput:()=>{if(n.value!==''&&Number(n.value)>=min&&Number(n.value)<=max)set(n.value,n)}});
  const r=h('input',{type:'range',min,max,step:st,'aria-label':l,oninput:()=>set(r.value,r)});
  const fill=()=>r.style.setProperty('--p',((r.value-min)/(max-min)*100)+'%');r.value=S[k];n.value=S[k];fill();r.addEventListener('input',fill);this.sync.push(()=>{if(r._v!==r.value){r._v=r.value;fill()}});this.reg.push({k:'num',key:k,l,min,max,st,u,get:()=>S[k],set:v=>set(v,null),show:o.show});
  this.sync.push(()=>{if(document.activeElement!==n&&Number(n.value)!==S[k])n.value=+Number(S[k]).toFixed(Math.max(dec,4));if(document.activeElement!==r&&Number(r.value)!==S[k])r.value=S[k]});
  const f=h('div',{cls:'fld','data-k':k},h('label',{for:id},h('span',{},l),h('span',{},n,h('i',{},' '+(u||'')))),r);if(o.show){this.sync.push(()=>{f.hidden=!o.show(S)});f.hidden=!o.show(S)}return this._a(f)}
 sel(k,l,opts,o){o=o||{};const S=this.S;this.reg.push({k:'opt',key:k,l,opts,get:()=>S[k],set:v=>{S[k]=v;o.on&&o.on(v);this.api.touch(k)},show:o.show});const id='s_'+k+Math.random().toString(36).slice(2,6);const s=h('select',{id,onchange:()=>{const v=s.value;S[k]=typeof opts[0][0]==='number'?Number(v):v;o.on&&o.on(S[k]);this.api.touch(k)}},opts.map(p=>h('option',{value:p[0]},p[1])));s.value=S[k];this.sync.push(()=>{if(String(s.value)!==String(S[k]))s.value=S[k]});const f=h('div',{cls:'fld'},h('label',{for:id},l),s);if(o.show){this.sync.push(()=>{f.hidden=!o.show(S)});f.hidden=!o.show(S)}return this._a(f)}
 seg(k,opts,o){o=o||{};const S=this.S;this.reg.push({k:'opt',key:k,l:'',opts,get:()=>S[k],set:v=>{S[k]=v;o.on&&o.on(v);this.api.touch(k)},show:o.show});const b=opts.map(p=>h('button',{cls:'btn s',onclick:()=>{S[k]=p[0];o.on&&o.on(p[0]);this.api.touch(k);up()}},p[1]));const up=()=>b.forEach((e,i)=>{const on=S[k]===opts[i][0];e.classList.toggle('on',on);e.setAttribute('aria-pressed',on)});up();this.sync.push(up);const f=h('div',{cls:'row',style:{margin:'8px 0'}},b);if(o.show){const q=()=>{f.style.display=o.show(S)?'':'none'};this.sync.push(q);q()}return this._a(f)}
 tog(k,l,o){o=o||{};const S=this.S;this.reg.push({k:'tog',key:k,l,get:()=>S[k],set:v=>{S[k]=v;o.on&&o.on(v);this.api.touch(k)},show:o.show});const i=h('input',{type:'checkbox',onchange:()=>{S[k]=i.checked;o.on&&o.on(i.checked);this.api.touch(k)}});i.checked=!!S[k];this.sync.push(()=>{if(i.checked!==!!S[k])i.checked=!!S[k]});const f=h('label',{cls:'tog'},i,l);if(o.show){this.sync.push(()=>{f.hidden=!o.show(S)});f.hidden=!o.show(S)}return this._a(f)}
 btns(a){const bs=a.map(b=>{this.reg.push({k:'btn',l:b.t,c:b.c,f:b.f,show:b.show,dis:b.dis});const e=h('button',{cls:'btn '+(b.c||''),onclick:()=>{const p=TVL.cur&&TVL.cur.pl;/* বার দিয়ে থামানো থাকলে একই বোতাম আবার চালায় */if(p&&p.held()&&typeof b.t==='function'&&/^থামাও/.test(b.t(this.S))){p.toggle();return}p&&p.wake();b.f(this.S);this.api.touch()}},typeof b.t==='function'?b.t(this.S):b.t);if(typeof b.t==='function')this.sync.push(()=>{const p=TVL.cur&&TVL.cur.pl;let t=b.t(this.S);if(p&&p.held()&&/^থামাও/.test(t))t='চালাও';if(e.textContent!==t)e.textContent=t});if(b.show)this.sync.push(()=>{e.hidden=!b.show(this.S)});if(b.dis)this.sync.push(()=>{e.disabled=!!b.dis(this.S)});return e});return this._a(h('div',{cls:'row',style:{margin:'9px 0'}},bs))}
 live(fn,cls){const e=h('div',{cls:cls||'box'});let last=null;const up=()=>{const s=fn(this.S)||'';if(s!==last){last=s;e.innerHTML=s;e.hidden=!s}};up();this.sync.push(up);return this._a(e)}
 node(e,up){if(up)this.sync.push(up);return this._a(e)}
}
/* কুইজ */
function quiz(qs){const w=h('div',{cls:'quiz'});qs.forEach((q,i)=>{const o=q.slice(1,-2),a=q[q.length-2],ex=q[q.length-1];const e=h('div',{cls:'box',hidden:true},bd(ex));const bs=o.map((t,j)=>h('button',{cls:'o',onclick(){if(e.hidden===false)return;bs[a].classList.add('ok');if(j!==a)bs[j].classList.add('no');e.hidden=false}},bd(t)));w.append(h('p',{},h('b',{},bd((i+1)+'. '+q[0]))),...bs,e)});return w}
/* সমাধানের ধাপ */
const sol=(steps,ans)=>`<ol class="sol">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>${ans?`<div class="ans">${ans}</div>`:''}`;
/* ---------- ল্যাব চালানো ---------- */
let raf=0;
function mount(lab,host){const T0=TVL;
 const S=JSON.parse(JSON.stringify(lab.init?lab.init():{}));
 const L=TVL.cur={lab,S,fx:{},alive:true,dirty:true};
 const api=L.api={touch(k){L.dirty=true;L.chg=true;lab.on&&lab.on(S,k,api)},fx:L.fx,W:1000,H:600,redraw(){L.dirty=true},reset(){L.pl&&L.pl.clear();const n=JSON.parse(JSON.stringify(lab.init()));for(const k in S)delete S[k];Object.assign(S,n);L.fx={};api.fx=L.fx;api.touch()},canvas:null};
 L.load=o=>{for(const k in S)if(!(k in o))delete S[k];Object.assign(S,o);L.dirty=true;L.remote=true};
 const cv=h('canvas',{role:'img','aria-label':lab.title+' এর দৃশ্য'}),dv=h('canvas',{cls:'draw'}),stage=h('div',{cls:'stage'},cv,dv),panel=h('div',{cls:'panel'}),below=h('div',{cls:'below'});
 L.pl=T0.play?T0.play(L,lab,S,api):null;const box=h('div',{cls:'stagebox'},stage,L.pl&&L.pl.el);const main=h('div',{cls:'main'},h('div',{cls:'title'},h('h1',{},lab.title),h('span',{},bd(lab.desc||'')),lab.noStage?null:h('button',{cls:'btn s cambtn',onclick:()=>TVL.cam.open()},h('span',{html:icon('camera','currentColor')}),'ক্যামেরা ও হাতের ইশারা'),lab.noStage?null:h('button',{cls:'btn s fullbtn',onclick:()=>full(true)},h('span',{html:icon('expand','currentColor')}),'বড় করে দেখো')),box,below);
 const fbar=h('div',{cls:'fbar'},h('b',{},lab.title),h('button',{cls:'fset',onclick:()=>{document.body.classList.toggle('fpan')}},'সেটিং'),h('button',{onclick:()=>full(false)},'ছোট করো'));host.append(h('div',{cls:'lab'+(lab.tall?' tall':'')},fbar,main,panel));
 panel.append(h('div',{cls:'phd'},h('b',{},lab.title),h('small',{},bd(lab.desc||''))));const P=L.P=new Panel(panel,S,api);if(TVL.info&&TVL.info[lab.id])TVL.now(P,lab,S,api);
 if(lab.noStage)box.hidden=true;['pointerdown','keydown'].forEach(n=>panel.addEventListener(n,e=>{if(L.pl&&/^(INPUT|SELECT)$/.test(e.target.tagName))L.pl.user()}));
 lab.ui&&lab.ui(P,S,api);
 if(!lab.noReset)P.btns([{t:'শুরু থেকে',f:()=>api.reset()}]);
 const B=new Panel(below,S,api);
 if(lab.steps){B.h('ধাপে ধাপে সমাধান').live(s=>{try{return lab.steps(s,api)}catch(e){console.error(e);return''}},'')}
 if(lab.below)lab.below(B,S,api);
 if(lab.theory)B.node(h('details',{open:lab.steps||lab.below?null:true},h('summary',{},'মূল কথা'),h('div',{html:bd(lab.theory)})));
 if(lab.quiz)B.node(h('details',{},h('summary',{},'নিজেকে যাচাই করো'),quiz(lab.quiz)));
 below.querySelectorAll('h3').forEach(e=>e.style.cssText='font-size:18px;color:var(--navy2);margin:4px 0 6px');
 if(!below.children.length)below.hidden=true;
 const c=cv.getContext('2d');api.canvas=cv;L.dv=dv;L.stage=stage;L.cv=cv;
 function size(){const FV=TVL.viewer()&&TVL.fv;document.body.classList.toggle('fvon',!!FV);if(L.bg&&!FV){L.bg.remove();L.bg=null;cv.style.cssText=dv.style.cssText='';stage.style.background=''}
  if(FV){/* শিক্ষকের ক্যামেরার ছবি পেছনে, ল্যাবটা ওপরে ঠিক তাঁর মতো জায়গায় */const w=stage.clientWidth||400,hm=Math.max(240,innerHeight-(w<700?64:120)),bw=Math.min(w,hm*FV.o[0]/FV.o[1]),k=bw/FV.o[0],x0=(w-bw)/2,[rx,ry,rw,rh]=FV.r;stage.style.height=Math.round(FV.o[1]*k)+'px';stage.style.background='#0b1424';if(!L.bg){L.bg=h('canvas',{role:'img','aria-label':'শিক্ষকের ক্যামেরা'});stage.prepend(L.bg)}L.bg.style.cssText=`position:absolute;top:0;left:${x0}px;width:${bw}px;height:${FV.o[1]*k}px`;const p=`position:absolute;left:${x0+rx*k}px;top:${ry*k}px;width:${rw*k}px;height:${rh*k}px;`;cv.style.cssText=p+(FV.cl?'':'background:rgba(255,255,255,.86);border-radius:12px');dv.style.cssText=p;const d=Math.min(TVL.dq||2.5,devicePixelRatio||1);cv.width=dv.width=Math.round(rw*k*d);cv.height=dv.height=Math.round(rh*k*d);api.W=FV.vp[0];api.H=FV.vp[1];api.ph=!!FV.vp[2];api.cam=!!FV.vp[3];G.f=api.ph?1.32:w<700?1.4:1.1;L.s=cv.width/api.W;c.setTransform(L.s,0,0,L.s,0,0);L.dirty=true;TVL.pen&&TVL.pen.paint();return}
  if(TVL.cam&&TVL.cam.on){const r=TVL.cam.R=TVL.cam.region(lab);cv.width=dv.width=r.w;cv.height=dv.height=r.h;api.W=r.W;L.s=r.w/r.W;api.H=Math.round(r.h/L.s);G.f=r.ph?1.32:1.1;api.ph=r.ph;api.cam=true;c.setTransform(L.s,0,0,L.s,0,0);L.dirty=true;TVL.pen&&TVL.pen.paint();return}const w=stage.clientWidth||800,vp=TVL.viewer()&&TVL.room.tv&&TVL.room.vp;if(vp){/* শিক্ষকের দাগ ঠিক জায়গায় বসাতে তাঁর পর্দার মাপেই আঁকা */const hh=Math.round(w*vp[1]/vp[0]);stage.style.height=hh+'px';const d=Math.min(TVL.dq||2.5,devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(hh*d);api.W=vp[0];api.H=vp[1];L.s=cv.width/vp[0];G.f=vp[2]?1.32:w<700?1.25:1;api.ph=!!vp[2];api.cam=!!vp[3];c.setTransform(L.s,0,0,L.s,0,0);L.dirty=true;dv.width=cv.width;dv.height=cv.height;TVL.pen&&TVL.pen.paint();return}const cls=document.body.classList.contains('class');const ph=w<700;let hh=ph?(lab.tall?Math.min(innerHeight*(innerHeight<700?.64:.61),w*1.6):Math.min(innerHeight*.5,w*(lab.ar||.86))):Math.min(innerHeight-(innerHeight<520?(cls?74:w<=900?70:14):cls?110:lab.tall?72:104),w*(lab.tall?.86:.62));if(document.body.classList.contains('full')){const av=innerHeight-(innerHeight<520&&!ph?0:48)-(cls?74:0);hh=ph&&!lab.tall?Math.min(av*.62,w*1.1):av}if(L.pl){const B=document.body.classList.contains('full');if(B)hh-=innerHeight<520?42:50;else if(!ph)hh-=innerHeight<520?(w<=900?44:14):46;else if(lab.tall)hh-=20}hh=Math.max(240,Math.round(hh));stage.style.height=hh+'px';const d=Math.min(TVL.dq||2.5,devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(hh*d);api.cam=false;api.W=ph?600:Math.max(780,Math.min(1000,w));/* পাশ ফেরানো ফোনে নতুন ল্যাবের পুরো দৃশ্য আঁটানো */if(!ph&&lab.nw&&hh/w*api.W<500)api.W=Math.round(500*w/hh);const s=cv.width/api.W;api.H=Math.round(cv.height/s);L.s=s;G.f=ph?1.32:lab.fz||1;api.ph=ph;c.setTransform(s,0,0,s,0,0);L.dirty=true;dv.width=cv.width;dv.height=cv.height;TVL.pen&&TVL.pen.paint()}
 L.size=size;const rs=()=>{if(L.alive&&document.body.classList.contains('full'))size()};addEventListener('resize',rs);L.off=()=>removeEventListener('resize',rs);const ro=new ResizeObserver(()=>{if(L.alive&&stage.clientWidth!==L.lw){L.lw=stage.clientWidth;size()}});ro.observe(stage);L.lw=stage.clientWidth;size();L.ro=ro;
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*api.W,(e.clientY-r.top)/r.height*api.H]};
 if(lab.down){stage.style.touchAction='none';let id=null;cv.addEventListener('pointerdown',e=>{if(TVL.viewer())return;L.pl&&L.pl.hands();const p=pos(e);if(lab.down(p[0],p[1],S,api)!==false){id=e.pointerId;try{cv.setPointerCapture(id)}catch(_){}e.preventDefault()}api.touch()});cv.addEventListener('pointermove',e=>{const p=pos(e);if(id===e.pointerId){lab.move&&lab.move(p[0],p[1],S,api);api.touch()}else if(lab.hover){cv.style.cursor=lab.hover(p[0],p[1],S,api)||'default'}});const up=e=>{if(id===e.pointerId){id=null;const p=pos(e);lab.up&&lab.up(p[0],p[1],S,api);api.touch()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
 let last=performance.now(),ps=0;
 function frame(now){if(!L.alive)return;raf=requestAnimationFrame(frame);const rd=Math.min(.1,(now-last)/1000);let dt=Math.min(.05,rd);last=now;if(document.hidden)return;
  let anim=false;try{const vw=TVL.viewer(),k=vw?(S._v==null?1:S._v):L.pl?L.pl.rate():1;TVL.clk+=dt*k;if(lab.tick&&!vw){if(k>0){const m=Math.ceil(k);for(let i=0;i<m;i++)anim=lab.tick(S,dt*k/m,api)!==false||anim}}else if(lab.tick)anim=k>0;if(vw&&lab.vtick&&k>0)lab.vtick(S,dt*k,api);if(L.pl&&!vw){L.pl.tick(dt,now);if(L.pl.dot())anim=true}dt*=Math.min(1,k);
  const CM=TVL.cam&&TVL.cam.on,FV=L.bg&&TVL.fv;if(FV||anim||L.dirty||lab.always||CM){c.setTransform(L.s,0,0,L.s,0,0);c.clearRect(0,0,api.W,api.H);G.ar=!!(CM||FV);G.rm=0;G.nt=0;try{lab.draw&&lab.draw(c,api.W,api.H,S,api,dt)}finally{G.ar=false}if(CM)TVL.cam.clear=!!G.rm;L.dirty=false;if(anim)L.chg=true;/* ধীর ফোনে ছবির ঘনত্ব একটু কমিয়ে চলাটা মসৃণ রাখা */if(anim&&!CM&&!FV){L.ft=L.ft==null?.016:L.ft*.95+rd*.05;L.fn=L.ft>.026?(L.fn||0)+1:0;const q=Math.min(TVL.dq||2.5,devicePixelRatio||1);if(L.fn>45&&q>1.25){TVL.dq=Math.max(1.25,q*.78);L.fn=0;L.ft=.016;size();c.setTransform(L.s,0,0,L.s,0,0)}}}
  if(now-ps>140){ps=now;L.pl&&L.pl.sync();P.sync.forEach(f=>f());B.sync.forEach(f=>f());if(L.chg){L.chg=false;TVL.room&&TVL.room.push(lab.id,S)}}}catch(err){if(!L.err){L.err=1;console.error(lab.id,err)}}}
 raf=requestAnimationFrame(frame);return L}
/* পুরো পর্দা: ফোনে পাশ ফিরিয়ে, লম্বা ল্যাব সোজা রেখে */
function full(on){const L=TVL.cur,B=document.body.classList,D=document;if(on===B.contains('full')||on&&!L)return;B.toggle('full',on);B.toggle('fpan',on&&innerWidth<700&&!L.lab.tall);if(on){const e=D.documentElement;try{e.requestFullscreen&&e.requestFullscreen({navigationUI:'hide'}).then(()=>{full.fs=1;if(!L.lab.tall&&innerWidth<900&&screen.orientation&&screen.orientation.lock)return screen.orientation.lock('landscape').then(()=>B.remove('fpan'))}).catch(()=>{})}catch(_){}}else{full.fs=0;try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(_){}if(D.fullscreenElement)D.exitFullscreen().catch(()=>{})}scrollTo(0,0);L&&setTimeout(()=>L.alive&&L.size(),30)}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full.fs)full(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('full')&&!document.querySelector('dialog[open]'))full(false)});
function unmount(){full(false);document.body.classList.remove('fvon');TVL.cur&&TVL.cur.off&&TVL.cur.off();if(TVL.cam&&TVL.cam.on)TVL.cam.stop();if(TVL.cur){TVL.cur.alive=false;TVL.cur.ro&&TVL.cur.ro.disconnect();TVL.cur.lab.stop&&TVL.cur.lab.stop(TVL.cur.api);cancelAnimationFrame(raf);TVL.cur=null}}
TVL.viewer=()=>!!(TVL.room&&TVL.room.role==='student'&&TVL.room.follow);
/* হোমের তালিকা (meta) আগে আসে, ল্যাবের আসল কোড পরে; তাই একই id থাকলে জায়গায় বসে */
TVL.add=l=>{const i=TVL.labs.findIndex(q=>q.id===l.id&&q.stub);i<0?TVL.labs.push(l):TVL.labs[i]=l};
TVL.full=!0;const wq=[];TVL.ready=f=>TVL.full?f():wq.push(f);TVL.loaded=()=>{if(TVL.full)return;TVL.full=!0;wq.splice(0).forEach(f=>f())};
/* ---------- রাউটার ও হোম ---------- */
const LV=[['SSC','SSC'],['HSC','HSC'],['HON','Honours'],['TOOL','টুলস']];
const thumb=l=>{const e=h('span',{cls:'th'});if(l.noStage||l.noThumb)e.append(h('span',{cls:'ph',html:icon(l.ic)}));else{const m=h('img',{src:'img/t/'+l.id+'.webp',alt:'',loading:'lazy',decoding:'async',width:400,height:300});m.onerror=()=>m.replaceWith(h('span',{cls:'ph',html:icon(l.ic)}));e.append(m)}return e};
const SN={phys:'ফিজিক্স',bio:'বায়োলজি',both:'কেমিস্ট্রি ও ফিজিক্স'},sn=l=>SN[l.sub]||'কেমিস্ট্রি';
const tile=(l,lv)=>{const t=thumb(l);if(l.nb)t.append(h('span',{cls:'nw'},'নতুন'));if(TVL.acct&&TVL.acct.locked(l))t.append(h('span',{cls:'lk',html:icon('lock','#fff')}));return h('a',{cls:'tile',href:'#/'+l.id},t,h('b',{},l.title),h('small',{},bd((l.sub==='bio'&&l.ch&&l.ch[lv]?'বায়োলজি, ':'')+(l.ch&&l.ch[lv]||sn(l)))))};
function home(host){
 const st={lv:store.get('lv','SSC'),sub:store.get('sub','all'),q:TVL._q||''},nd=s=>s.toLowerCase().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
 const hc=h('canvas',{'aria-label':'টেস্টটিউবে চাপলে বিক্রিয়া হয়'});
 const list=h('div'),tabs=h('div',{cls:'tabs',role:'tablist'}),sb=h('div',{cls:'subs'});
 const inp=h('input',{type:'search',placeholder:'কী দেখতে চাও? যেমন: যোজ্যতা, প্রাস','aria-label':'ল্যাব খুঁজুন',value:TVL._iq||'',oninput(){TVL._iq=inp.value;st.q=TVL._q=nd(inp.value.trim());ren()},onkeydown(e){if(e.key==='Enter'){inp.blur();list.scrollIntoView({behavior:'smooth'})}}});
 const nt=TVL.acct&&TVL.acct.note();if(nt)host.append(nt);host.append(h('div',{cls:'homewrap'},h('section',{cls:'hero'},h('div',{},h('h1',{},'ল্যাবটা এখন তোমার হাতে'),h('p',{},'কেমিক্যাল মেশাও, অঙ্কের মান বসাও, কোষের ভেতরে ঢোকো, আর চোখের সামনে ঘটতে দেখো।'),h('label',{cls:'srch',html:icon('search')},inp)),hc),h('div',{cls:'lvl'},tabs,sb),list));
 TVL.ready(()=>{if(hc.isConnected||!TVL._hr)TVL.hero&&TVL.hero(hc)});TVL._hr=1;TVL.findLab=()=>{scrollTo({top:0,behavior:'smooth'});inp.focus()};
 LV.forEach(([k,t])=>tabs.append(h('button',{role:'tab','data-k':k,onclick(){st.lv=k;store.set('lv',k);inp.value=TVL._iq=TVL._q=st.q='';ren()}},t)));
 [['all','সব'],['chem','কেমিস্ট্রি'],['phys','ফিজিক্স'],['bio','বায়োলজি']].forEach(([k,t])=>sb.append(h('button',{'data-k':k,onclick(){st.sub=k;store.set('sub',k);ren()}},t)));
 function ren(){
  tabs.childNodes.forEach(b=>{const on=!st.q&&b.dataset.k===st.lv;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});sb.childNodes.forEach(b=>b.classList.toggle('on',b.dataset.k===st.sub));
  list.innerHTML='';const hay=l=>(l.title+' '+(l.desc||'')+' '+(l.tags||'')+' '+Object.values(l.ch||{}).join(' ')+' '+Object.values(l.g||{}).join(' '));
  const ls=TVL.labs.filter(l=>(st.sub==='all'||l.sub===st.sub||l.sub==='both'&&st.sub!=='bio')&&(st.q?st.q.split(/\s+/).every(w=>nd(hay(l)).includes(w)):l.lv.includes(st.lv)));
  const gs=new Map();ls.forEach(l=>{const g=st.q?(l.sub==='both'?'কেমিস্ট্রি':sn(l)):l.nw&&st.lv!=='HON'?TVL.HOT:(l.g&&l.g[st.lv])||sn(l);if(!gs.has(g))gs.set(g,[]);gs.get(g).push(l)});
  if(!ls.length)list.append(h('div',{cls:'box'},st.sub==='all'?'এই নামে কিছু পাওয়া যায়নি। অন্য শব্দে খুঁজুন, অথবা ওপরের ট্যাব থেকে বেছে নিন।':`শুধু ${{chem:'কেমিস্ট্রিতে',phys:'ফিজিক্সে',bio:'বায়োলজিতে'}[st.sub]} খোঁজা হয়েছে, কিছু পাওয়া যায়নি। "সব" বেছে আবার দেখুন।`));
  const rc=store.get('rec',[]).map(i=>TVL.labs.find(l=>l.id===i)).filter(Boolean);
  const wt=q=>q[0]===TVL.HOT?2:q[0]==='বায়োলজি'?1:0,E=[...gs].sort((a,b)=>wt(b)-wt(a));
  E.forEach(([g,a],i)=>{const hot=g===TVL.HOT;if(hot)a.sort((x,y)=>y.nw-x.nw);list.append(h('section',{cls:'grp'+(hot?' hot':'')},h('h2',{},bd(g),h('span',{},bd(a.length+'টি'))),h('div',{cls:hot?'rail':'tiles'},a.map(l=>tile(l,st.lv)))));if(i===0&&!st.q&&rc.length>1)list.append(h('section',{cls:'grp'},h('h2',{},'সম্প্রতি দেখা'),h('div',{cls:'rail rec'},rc.map(l=>tile(l,st.lv)))))});
 }
 ren();host.append(h('footer',{},'Trigo Academy, ১ নং গেট, ক্যান্টনমেন্ট, কুমিল্লা'));
}
function go(id){location.hash='#/'+id}
/* পাতা বদলের সময় মসৃণ মেলানো */
const routeV=()=>{const D=document;if(D.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!(TVL.room&&TVL.room.role)&&!D.hidden){try{D.startViewTransition(route)}catch(e){route()}}else route()};
function route(){
 unmount();TVL.heroStop&&TVL.heroStop();let id='';try{id=decodeURIComponent(location.hash.replace(/^#\/?/,'')).split('?')[0]}catch(e){}const v=$('#view');v.innerHTML='';
 const lab=TVL.labs.find(l=>l.id===id),pg=!lab&&TVL.acct&&(id==='me'||id==='admin')?id:'';const wasHome=!document.body.classList.contains('inlab');if(wasHome&&TVL._r)TVL._sy=scrollY;TVL._r=1;document.body.classList.toggle('inlab',!!lab);window.scrollTo(0,0);
 TVL.pen&&TVL.pen.clear(true);
 document.body.classList.toggle('inpg',!!pg);TVL.shell&&TVL.shell(lab,pg);
 if(pg){document.title='আমার অ্যাকাউন্ট | Trigo Virtual Lab';TVL.acct.page(v,pg)}else if(lab&&TVL.acct&&TVL.acct.locked(lab)){document.title=lab.title+' | Trigo Virtual Lab';TVL.acct.wall(v,lab)}else if(lab){if(!TVL.viewer())store.set('rec',[lab.id,...store.get('rec',[]).filter(x=>x!==lab.id)].slice(0,8));document.title=lab.title+' | Trigo Virtual Lab';if(lab.stub){v.append(h('div',{cls:'wait',role:'status'},h('i'),'ল্যাব খুলছে'));TVL.ready(()=>{if(location.hash.includes(lab.id))route()})}else{mount(lab,v);TVL.pen&&TVL.pen.arm()}}else{document.title='Trigo Virtual Lab';home(v);if(!wasHome&&TVL._sy)window.scrollTo(0,TVL._sy)}
 $('#clsbtn').hidden=!lab;if(!lab&&document.body.classList.contains('class'))TVL.classMode(false);TVL.room&&TVL.room.nav(lab?lab.id:'');
}
TVL.digits=()=>{TVL.cfg.dg=TVL.cfg.dg==='bn'?'en':'bn';store.set('dg',TVL.cfg.dg);document.body.classList.toggle('en',TVL.cfg.dg!=='bn');const L=TVL.cur,k=L&&{id:L.lab.id,S:JSON.parse(JSON.stringify(L.S)),st:TVL.pen.st,b:TVL.pen.board,p:L.pl&&L.pl.keep()};route();if(k&&TVL.cur&&TVL.cur.lab.id===k.id){TVL.cur.load(k.S);if(k.p&&TVL.cur.pl)TVL.cur.pl.put(k.p);TVL.pen.st=k.st;TVL.pen.board=k.b;TVL.pen.paint();TVL.room.nav(k.id)}};
TVL.start=()=>{
 document.getElementById('app').innerHTML='';
 const ib=(ic,t,f,c,o)=>h('button',{cls:'ib '+(c||''),title:t,'aria-label':t,onclick:f,...o},h('span',{html:icon(ic,'currentColor'),style:{display:'contents'}}),h('span',{},t));
 const more=()=>{const D=h('dialog',{cls:'sheet','aria-label':'আরও'}),r=(i,t,f)=>h('button',{cls:'ib',onclick(){D.close();f()}},h('span',{html:icon(i,'currentColor'),style:{display:'contents'}}),h('b',{},t));D.append(r('board','ক্লাস মোড (আঁকা, লেজার, টাইমার)',()=>TVL.classMode(true)),r('live','অনলাইন ক্লাস',()=>TVL.room.dialog()),r('calc','সংখ্যা: বাংলা বা ইংরেজি',()=>TVL.digits()),r('user','আমার অ্যাকাউন্ট',()=>go('me')),h('button',{cls:'btn',onclick:()=>D.close()},'বন্ধ করো'));D.addEventListener('close',()=>D.remove());document.body.append(D);D.showModal()};
 const lt=h('h1'),ld=h('small'),me=h('button',{cls:'ib',id:'mebtn','aria-label':'আমার অ্যাকাউন্ট',onclick:()=>go('me')});
 $('#app').append(h('header',{cls:'top'},ib('back','হোমে ফেরো',()=>go(''),'inl',{id:'backbtn'}),h('button',{cls:'home',onclick:()=>go(''),'aria-label':'হোম পাতা'},h('img',{cls:'logo',src:'img/logo.png',alt:''}),h('span',{},h('b',{},'Trigo Virtual Lab'),h('small',{},'কেমিস্ট্রি, ফিজিক্স ও বায়োলজির বাংলা ল্যাব'))),h('div',{cls:'labt'},lt,ld),h('span',{cls:'sp'}),
  ib('camera','ক্যামেরা',()=>TVL.cam.open(),'inl cambtn'),ib('expand','বড় করো',()=>full(true),'inl fullb fullbtn'),ib('more','আরও',more,'inl mob',{id:'morebtn'}),ib('board','ক্লাস মোড',()=>TVL.classMode(true),'',{id:'clsbtn'}),h('button',{cls:'hb',id:'roombtn',onclick:()=>TVL.room.dialog()},'অনলাইন ক্লাস'),me),
  h('main',{id:'view',style:{flex:1,display:'flex',flexDirection:'column'}}),
  h('nav',{cls:'dock','aria-label':'মূল মেনু'},[['home','হোম',()=>{if(location.hash.length>2)go('');else scrollTo({top:0,behavior:'smooth'})}],['search','খোঁজো',()=>{if(location.hash.length>2){go('');setTimeout(()=>TVL.findLab&&TVL.findLab(),350)}else TVL.findLab()}],['live','ক্লাস',()=>TVL.room.dialog()],['user','আমি',()=>go('me')]].map(([i,t,f])=>h('button',{'data-i':i,onclick:f},h('span',{html:icon(i,'currentColor'),style:{display:'contents'}}),t))));
 TVL.shell=(lab,pg)=>{lt.textContent=lab?lab.title:'';ld.textContent=lab?bd(lab.desc||''):'';document.querySelectorAll('.inl.cambtn,.inl.fullb').forEach(b=>{b.hidden=!lab||!!lab.noStage||!!(TVL.acct&&TVL.acct.locked(lab))});const a=TVL.acct&&TVL.acct.name();me.innerHTML='';me.append(a?h('span',{cls:'ava'},a.trim()[0]||'আ'):h('span',{html:icon('user','currentColor'),style:{display:'contents'}}));document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('on',b.dataset.i===(pg?'user':'home')))};
 document.body.classList.toggle('en',TVL.cfg.dg!=='bn');addEventListener('hashchange',routeV);route();
 let ih=innerHeight;const rs=()=>{const L=TVL.cur;if(L&&innerHeight!==ih&&L.stage.clientWidth>=700)L.size();ih=innerHeight};addEventListener('resize',rs);document.addEventListener('fullscreenchange',()=>setTimeout(()=>TVL.cur&&TVL.cur.size(),80));
 if('serviceWorker'in navigator&&location.protocol==='https:'){/* নতুন সংস্করণ এলে শুরুতেই একবার নিজে রিলোড হয়; ক্লাস বা কাজের মাঝে নয় */const had=!!navigator.serviceWorker.controller;let used=false;addEventListener('pointerdown',()=>{used=true},{once:true});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!used&&!TVL.room.role&&!document.querySelector('dialog[open]'))location.reload()});navigator.serviceWorker.register('sw.js').catch(()=>{})}
};
Object.assign(TVL,{$,h,N,NF,bd,F,FE,esc,G,shade,hexrgb,mixc,Panel,quiz,sol,toast,icon,go,route,sup});
})();

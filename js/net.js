/* লাইভ ক্লাসের সংযোগ: MQTT রিলে (WebSocket)। দুই সার্ভারে একসাথে যায়, তাই একটা বন্ধ থাকলেও চলে। বার্তা ক্লাস কোড দিয়ে এনক্রিপ্ট করা।
   শিক্ষকের প্রতিটা বার্তায় ডিজিটাল সই থাকে, আর ক্লাসের কোডটাই সেই সইয়ের চাবি থেকে বানানো। তাই কোড জানা কোনো ছাত্রও শিক্ষক সেজে কিছু পাঠাতে পারে না।
   ছাত্রদের বার্তাতেও সই থাকে, আর ছাত্রের আইডি তার চাবি থেকে বানানো, তাই এক ছাত্র আরেকজন সেজেও কিছু পাঠাতে পারে না। */
(function(){
'use strict';
const T=TVL,E8=new TextEncoder(),D8=new TextDecoder();
T.brokers=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const hex=a=>[...a].map(x=>x.toString(16).padStart(2,'0')).join(''),rid=()=>hex(crypto.getRandomValues(new Uint8Array(6))),cat=(...a)=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
const kdf=async(raw,salt,it,bits)=>new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:E8.encode(salt),iterations:it},await crypto.subtle.importKey('raw',raw,'PBKDF2',false,['deriveBits']),bits));
const EC={name:'ECDSA',namedCurve:'P-256'},SG={name:'ECDSA',hash:'SHA-256'};
/* সইয়ের চাবি থেকে ১২ সংখ্যার কোড */
const codeOf=async pub=>{const b=await kdf(pub,'tvl-code-2',120000,64);let n=0n;for(const x of b)n=n<<8n|BigInt(x);return String(n%1000000000000n).padStart(12,'0')};
/* ছাত্রের চাবি থেকে তার আইডি */const idOf=async p=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',p)).slice(0,8));
T.newRoom=async()=>{const k=await crypto.subtle.generateKey(EC,true,['sign','verify']),pub=new Uint8Array(await crypto.subtle.exportKey('raw',k.publicKey));return{code:await codeOf(pub),k:await crypto.subtle.exportKey('jwk',k.privateKey),e:0}};
const str=s=>{const b=E8.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,body)=>{let n=body.length;const l=[];do{let d=n%128;n=n>>7;if(n)d|=128;l.push(d)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);return o};
/* একটা সার্ভারের সাথে সংযোগ; কেটে গেলে নিজে আবার জোড়া লাগে */
class Link{
 constructor(url,sub,onmsg,onup){Object.assign(this,{url,sub,onmsg,onup,up:false,dead:false,back:1000,buf:new Uint8Array(0)});this.open()}
 open(){if(this.dead)return;let w;try{w=new WebSocket(this.url,'mqtt')}catch(e){return this.retry()}this.ws=w;this.sk=0;w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
  w.onopen=()=>{const id='tvl'+rid();w.send(pkt(16,[0,4,77,81,84,84,4,2,0,50,...str(id)]))};
  w.onmessage=e=>{let a=new Uint8Array(e.data);/* খুব বড় প্যাকেট পড়া হয় না, সংযোগও কাটে না */if(this.sk>0){const z=Math.min(this.sk,a.length);this.sk-=z;a=a.subarray(z);if(!a.length)return}const b=new Uint8Array(this.buf.length+a.length);b.set(this.buf);b.set(a,this.buf.length);this.buf=b;this.parse()};
  w.onclose=()=>{if(this.ws!==w)return;const u=this.up;this.up=false;clearInterval(this.ka);if(u&&this.onup)this.onup();this.retry()};w.onerror=()=>{};
  clearTimeout(this.to);this.to=setTimeout(()=>{if(!this.up)try{w.close()}catch(_){}},9000)}
 retry(){if(this.dead)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.open(),this.back);this.back=Math.min(12000,this.back*1.7)}
 parse(){for(;;){const b=this.buf;if(b.length<2)return;let n=0,m=1,i=1;for(;;){if(i>=b.length)return;const d=b[i++];n+=(d&127)*m;m*=128;if(!(d&128))break;if(i>4){this.ws.close();return}}if(n>1500000){const z=i+n-b.length;if(z>0){this.sk=z;this.buf=new Uint8Array(0);return}this.buf=b.slice(i+n);continue}if(b.length<i+n)return;const h=b[0]>>4,p=b.subarray(i,i+n);this.buf=b.slice(i+n);
   if(h===2){if(p[1]!==0){this.ws.close();return}this.ws.send(pkt(130,[0,1,...str(this.sub),0]));this.ka=setInterval(()=>{if(this.ws.readyState===1)this.ws.send(new Uint8Array([192,0]))},30000)}
   else if(h===9){this.up=true;this.back=1000;if(this.onup)this.onup()}
   else if(h===3){const t=(p[0]<<8)|p[1];this.onmsg(p.slice(2+t))}}}
 pub(topic,data){if(!this.up||this.ws.readyState!==1||this.ws.bufferedAmount>262144)return false;const t=str(topic),o=new Uint8Array(t.length+data.length);o.set(t);o.set(data,t.length);this.ws.send(pkt(48,o));return true}
 close(){this.dead=true;clearTimeout(this.rt);clearTimeout(this.to);clearInterval(this.ka);try{this.ws.send(new Uint8Array([224,0]))}catch(_){}try{this.ws.close()}catch(_){}}
}
/* এক কোডের চ্যানেল। me: 't' (শিক্ষক) বা 's' (স্টুডেন্ট) */
T.Channel=class{
 constructor(code,me,onmsg,onup,room){this.me=me;this.code=code;this.links=[];this.n=0;this.sid=rid();this.seen=new Map();this.q=Promise.resolve();this.rq=Promise.resolve();this.ep=0;this.no=new Set();this.pn=0;this.pin=me==='s'&&room&&room.pk||'';this.lb=E8.encode('tvl2|'+code+'|');
  this.ready=(async()=>{const bits=await kdf(E8.encode('trigo-virtual-lab:'+code),'tvl-room-2',250000,384);this.key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
   if(me==='t'){this.e=Math.max(Date.now(),(room.e||0)+1);const {x,y}=room.k,u=q=>Uint8Array.from(atob(q.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));this.pub=cat([4],u(x),u(y));this.sk=await crypto.subtle.importKey('jwk',room.k,EC,false,['sign'])}
   else{const k=await crypto.subtle.generateKey(EC,false,['sign','verify']);this.pub=new Uint8Array(await crypto.subtle.exportKey('raw',k.publicKey));this.sk=k.privateKey;this.sid=await idOf(this.pub);if(this.pin)try{const p=Uint8Array.from(this.pin.match(/../g),q=>parseInt(q,16));if(await codeOf(p)===code)this.pk=await crypto.subtle.importKey('raw',p,EC,false,['verify'])}catch(e){this.pin=''}}
   const base='tvl2/'+hex(bits.slice(32));this.out=base+'/'+me;const inn=base+'/'+(me==='t'?'s':'t');if(this.dead)return;
   const got=d=>{if(d.length<29||d.length>(me==='t'?6000:1200000)||this.pn>(me==='s'&&!this.pk?40:400))return;this.pn++;this.rq=this.rq.then(async()=>{let m,sd='';try{let b=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},this.key,d.slice(12)));if(me==='s')b=await this.check(b);else{const p=b.slice(1,66);b=b[0]===1?await this.ver(await crypto.subtle.importKey('raw',p,EC,false,['verify']),b.slice(66)):null;sd=await idOf(p)}if(!b)return;if(b[0]===1){/* ছবি: ১ বাইট চিহ্ন, ২ বাইট মাপ, JSON, তারপর JPEG */const n=(b[1]<<8)|b[2];m=JSON.parse(D8.decode(b.subarray(3,3+n)));if(m&&m.m&&typeof m.m==='object')m.m.d=b.slice(3+n)}else m=JSON.parse(D8.decode(b))}catch(e){return}if(!m||typeof m.i!=='string'||m.i.length>20||!Number.isSafeInteger(m.n)||me==='t'&&m.i!==sd)return;
     /* পুরনো বার্তা আবার পাঠালে বাদ */if(me==='s'){if(typeof m.e!=='number'||m.e<this.ep)return;if(m.e>this.ep){this.ep=m.e;this.seen.clear()}}if(m.n<=(this.seen.get(m.i)||0))return;if(this.seen.size>2000)this.seen.clear();this.seen.set(m.i,m.n);try{onmsg(m.m,m.i)}catch(e){console.error(e)}}).finally(()=>{this.pn--})};
   T.brokers.forEach(u=>this.links.push(new Link(u,inn,got,()=>onup&&onup(this.up()))))})()}
 /* শিক্ষকের সই মেলানো: [চাবি আছে কি না][চাবি ৬৫][সই ৬৪][বার্তা] */
 async ver(k,b){const body=b.slice(64);return await crypto.subtle.verify(SG,k,b.slice(0,64),cat(this.lb,body))?body:null}
 async check(b){let i=1;if(b[0]===1){i=66;if(!this.pk){const p=b.slice(1,66),h=hex(p);if(this.no.has(h))return null;const k=await crypto.subtle.importKey('raw',p,EC,false,['verify']);if(!await this.ver(k,b.slice(66))||await codeOf(p)!==this.code){if(this.no.size>500)this.no.clear();this.no.add(h);return null}this.pk=k;this.pin=h}}return this.pk?this.ver(this.pk,b.slice(i)):null}
 async seal(body,wp){{const sg=new Uint8Array(await crypto.subtle.sign(SG,this.sk,cat(this.lb,body)));body=wp?cat([1],this.pub,sg,body):cat([0],sg,body)}const iv=crypto.getRandomValues(new Uint8Array(12));return cat(iv,new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,body)))}
 up(){return this.links.some(l=>l.up)}
 busy(){return this.links.length>0&&this.links.every(l=>!l.up||l.ws.bufferedAmount>65536)}
 send(m){const n=++this.n,c=JSON.stringify(m);this.q=this.q.then(async()=>{if(this.dead)return;await this.ready;const j=`{"i":"${this.sid}","n":${n},${this.me==='t'?`"e":${this.e},`:''}"m":${c}}`;const o=await this.seal(E8.encode(j),this.me==='s'||'fbnx'.includes(m.t));this.links.forEach(l=>l.pub(this.out,o))}).catch(()=>{});return this.q}
 /* কোন সার্ভার চালু */
 ups(){return this.links.map(l=>l.up?1:0)}
 vbusy(){return !this.links.some(l=>l.up&&l.ws.bufferedAmount<24000)}
 /* ক্যামেরার ছবি: k = কোন সার্ভার দিয়ে যাবে, -1 মানে দুটোই। আলাদা ক্রমিক, তাই ল্যাবের বার্তার আগে-পরে হলেও সমস্যা নেই */
 sendv(m,bin,k){this.vn=(this.vn||0)+1;const n=this.vn;return(async()=>{await this.ready;if(this.dead)return;const j=E8.encode(JSON.stringify({i:this.sid+'v',n,e:this.e,m})),o=await this.seal(cat([1,j.length>>8,j.length&255],j,bin),false);this.links.forEach((l,i)=>{if(k<0||i===k)l.pub(this.out,o)})})().catch(()=>{})}
 close(){this.dead=true;this.links.forEach(l=>l.close())}
};
})();

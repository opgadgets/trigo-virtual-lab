/* লাইভ ক্লাসের সংযোগ: MQTT রিলে (WebSocket)। দুই সার্ভারে একসাথে যায়, তাই একটা বন্ধ থাকলেও চলে। বার্তা ক্লাস কোড দিয়ে এনক্রিপ্ট করা। */
(function(){
'use strict';
const T=TVL,E8=new TextEncoder(),D8=new TextDecoder();
T.brokers=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const str=s=>{const b=E8.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,body)=>{let n=body.length;const l=[];do{let d=n%128;n=n>>7;if(n)d|=128;l.push(d)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);return o};
/* একটা সার্ভারের সাথে সংযোগ; কেটে গেলে নিজে আবার জোড়া লাগে */
class Link{
 constructor(url,sub,onmsg,onup){Object.assign(this,{url,sub,onmsg,onup,up:false,dead:false,back:1000,buf:new Uint8Array(0)});this.open()}
 open(){if(this.dead)return;let w;try{w=new WebSocket(this.url,'mqtt')}catch(e){return this.retry()}this.ws=w;w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
  w.onopen=()=>{const id='tvl'+Math.random().toString(36).slice(2,14);w.send(pkt(16,[0,4,77,81,84,84,4,2,0,50,...str(id)]))};
  w.onmessage=e=>{const a=new Uint8Array(e.data),b=new Uint8Array(this.buf.length+a.length);b.set(this.buf);b.set(a,this.buf.length);this.buf=b;this.parse()};
  w.onclose=()=>{if(this.ws!==w)return;const u=this.up;this.up=false;clearInterval(this.ka);if(u&&this.onup)this.onup();this.retry()};w.onerror=()=>{};
  clearTimeout(this.to);this.to=setTimeout(()=>{if(!this.up)try{w.close()}catch(_){}},9000)}
 retry(){if(this.dead)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.open(),this.back);this.back=Math.min(12000,this.back*1.7)}
 parse(){for(;;){const b=this.buf;if(b.length<2)return;let n=0,m=1,i=1;for(;;){if(i>=b.length)return;const d=b[i++];n+=(d&127)*m;m*=128;if(!(d&128))break;if(i>4){this.ws.close();return}}if(b.length<i+n)return;const h=b[0]>>4,p=b.subarray(i,i+n);this.buf=b.slice(i+n);
   if(h===2){if(p[1]!==0){this.ws.close();return}this.ws.send(pkt(130,[0,1,...str(this.sub),0]));this.ka=setInterval(()=>{if(this.ws.readyState===1)this.ws.send(new Uint8Array([192,0]))},30000)}
   else if(h===9){this.up=true;this.back=1000;if(this.onup)this.onup()}
   else if(h===3){const t=(p[0]<<8)|p[1];this.onmsg(p.slice(2+t))}}}
 pub(topic,data){if(!this.up||this.ws.readyState!==1||this.ws.bufferedAmount>262144)return false;const t=str(topic),o=new Uint8Array(t.length+data.length);o.set(t);o.set(data,t.length);this.ws.send(pkt(48,o));return true}
 close(){this.dead=true;clearTimeout(this.rt);clearTimeout(this.to);clearInterval(this.ka);try{this.ws.send(new Uint8Array([224,0]))}catch(_){}try{this.ws.close()}catch(_){}}
}
/* এক কোডের চ্যানেল। me: 't' (শিক্ষক) বা 's' (স্টুডেন্ট) */
T.Channel=class{
 constructor(code,me,onmsg,onup){this.me=me;this.links=[];this.n=0;this.sid=Math.random().toString(36).slice(2,10);this.seen=new Map();this.q=Promise.resolve();this.rq=Promise.resolve();
  this.ready=(async()=>{const raw=await crypto.subtle.importKey('raw',E8.encode('trigo-virtual-lab:'+code),'PBKDF2',false,['deriveBits']),bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:E8.encode('tvl-room-1'),iterations:60000},raw,384));this.key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);const base='tvl1/'+[...bits.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');this.out=base+'/'+me;const inn=base+'/'+(me==='t'?'s':'t');if(this.dead)return;
   const got=d=>{this.rq=this.rq.then(async()=>{let m;try{const b=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},this.key,d.slice(12)));if(b[0]===1){/* ছবি: ১ বাইট চিহ্ন, ২ বাইট মাপ, JSON, তারপর JPEG */const n=(b[1]<<8)|b[2];m=JSON.parse(D8.decode(b.subarray(3,3+n)));if(m&&m.m&&typeof m.m==='object')m.m.d=b.slice(3+n)}else m=JSON.parse(D8.decode(b))}catch(e){return}if(!m||typeof m.i!=='string'||typeof m.n!=='number')return;if(m.n<=(this.seen.get(m.i)||0))return;if(this.seen.size>500)this.seen.clear();this.seen.set(m.i,m.n);try{onmsg(m.m,m.i)}catch(e){console.error(e)}})};
   T.brokers.forEach(u=>this.links.push(new Link(u,inn,got,()=>onup&&onup(this.up()))))})()}
 up(){return this.links.some(l=>l.up)}
 busy(){return this.links.length>0&&this.links.every(l=>!l.up||l.ws.bufferedAmount>65536)}
 send(m){const j=JSON.stringify({i:this.sid,n:++this.n,m});this.q=this.q.then(async()=>{if(this.dead)return;await this.ready;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,E8.encode(j))),o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);this.links.forEach(l=>l.pub(this.out,o))}).catch(()=>{});return this.q}
 /* কোন সার্ভার চালু */
 ups(){return this.links.map(l=>l.up?1:0)}
 vbusy(){return !this.links.some(l=>l.up&&l.ws.bufferedAmount<24000)}
 /* ক্যামেরার ছবি: k = কোন সার্ভার দিয়ে যাবে, -1 মানে দুটোই। আলাদা ক্রমিক, তাই ল্যাবের বার্তার আগে-পরে হলেও সমস্যা নেই */
 sendv(m,bin,k){this.vn=(this.vn||0)+1;const j=E8.encode(JSON.stringify({i:this.sid+'v',n:this.vn,m})),b=new Uint8Array(3+j.length+bin.length);b[0]=1;b[1]=j.length>>8;b[2]=j.length&255;b.set(j,3);b.set(bin,3+j.length);return(async()=>{await this.ready;if(this.dead)return;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,b)),o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);this.links.forEach((l,i)=>{if(k<0||i===k)l.pub(this.out,o)})})().catch(()=>{})}
 close(){this.dead=true;this.links.forEach(l=>l.close())}
};
})();

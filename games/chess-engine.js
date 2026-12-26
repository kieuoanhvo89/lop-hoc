/* Bộ luật + máy chơi cờ vua, tự viết cho Lớp học. Bàn 0x88; quân: 1 tốt 2 mã 3 tượng 4 xe 5 hậu 6 vua, trắng dương, đen âm. */
(function(root){
"use strict";
const N=[-33,-31,-18,-14,14,18,31,33],B=[-17,-15,15,17],R=[-16,-1,1,16],K=[-17,-16,-15,-1,1,15,16,17];
const VAL=[0,100,320,330,500,900,0];
const PST=[null,
[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]];
const KE=[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
/* ô: hàng 0 = hàng 8 (phía đen), sq = r*16+c */
let seed=20261222;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;let x=seed;x^=x>>>15;x=Math.imul(x,0x2c1b3c6d);x^=x>>>12;return x|0};
const ZA=[],ZB=[];for(let p=0;p<13;p++){ZA[p]=new Int32Array(128);ZB[p]=new Int32Array(128);for(let s=0;s<128;s++){ZA[p][s]=rnd();ZB[p][s]=rnd()}}
const ZS=[rnd(),rnd()],ZC=[],ZE=[];for(let i=0;i<16;i++)ZC.push([rnd(),rnd()]);for(let i=0;i<128;i++)ZE.push([rnd(),rnd()]);
const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const CH=".pnbrqk";
const sqn=s=>"abcdefgh"[s&7]+(8-(s>>4)),nsq=t=>(8-+t[1])*16+"abcdefgh".indexOf(t[0]);
const F=m=>m&127,T=m=>(m>>7)&127,P=m=>(m>>14)&7;
const mk=(f,t,p)=>f|(t<<7)|((p||0)<<14);
const uci=m=>sqn(F(m))+sqn(T(m))+(P(m)?CH[P(m)]:"");
const CM=new Uint8Array(128).fill(15);CM[nsq("a1")]=13;CM[nsq("h1")]=14;CM[nsq("e1")]=12;CM[nsq("a8")]=7;CM[nsq("h8")]=11;CM[nsq("e8")]=3;/* 1 K,2 Q,4 k,8 q */
class Chess{
 constructor(fen){this.load(fen||START)}
 load(fen){const[a,s,c,e,h,n]=fen.split(" ");this.b=new Int8Array(128);this.k=[0,0];a.split("/").forEach((row,r)=>{let x=0;for(const ch of row){if(ch>="1"&&ch<="8"){x+=+ch;continue}const p=CH.indexOf(ch.toLowerCase()),v=ch===ch.toLowerCase()?-p:p;this.b[r*16+x]=v;if(p===6)this.k[v>0?0:1]=r*16+x;x++}});
  this.s=s==="w"?1:-1;this.c=0;if(c.includes("K"))this.c|=1;if(c.includes("Q"))this.c|=2;if(c.includes("k"))this.c|=4;if(c.includes("q"))this.c|=8;this.e=e&&e!=="-"?nsq(e):-1;this.h=+h||0;this.n=+n||1;this.st=[];this.rehash();this.hs=[this.key()]}
 rehash(){let a=0,b=0;for(let s=0;s<128;s++)if(!(s&0x88)&&this.b[s]){a^=ZA[this.b[s]+6][s];b^=ZB[this.b[s]+6][s]}if(this.s<0){a^=ZS[0];b^=ZS[1]}a^=ZC[this.c][0];b^=ZC[this.c][1];if(this.e>=0){a^=ZE[this.e][0];b^=ZE[this.e][1]}this.ha=a;this.hb=b}
 key(){/* ô bắt tốt qua đường chỉ tính khi thật sự bắt được, để đếm lặp thế cờ đúng luật */
  if(this.e<0)return this.ha+":"+this.hb;const d=this.s>0?16:-16;let ok=false;for(const x of[-1,1]){const f=this.e+d+x;if(!(f&0x88)&&this.b[f]===this.s){const m=mk(f,this.e);this.make(m);if(!this.att(this.k[this.s<0?0:1],this.s))ok=true;this.undo()}}
  return ok?this.ha+":"+this.hb:(this.ha^ZE[this.e][0])+":"+(this.hb^ZE[this.e][1])}
 att(q,by){const b=this.b,d=by>0?16:-16;for(const x of[-1,1]){const f=q+d+x;if(!(f&0x88)&&b[f]===by)return true}
  for(const o of N){const f=q+o;if(!(f&0x88)&&b[f]===2*by)return true}for(const o of K){const f=q+o;if(!(f&0x88)&&b[f]===6*by)return true}
  for(const o of B){let f=q+o;while(!(f&0x88)){const v=b[f];if(v){if(v===3*by||v===5*by)return true;break}f+=o}}
  for(const o of R){let f=q+o;while(!(f&0x88)){const v=b[f];if(v){if(v===4*by||v===5*by)return true;break}f+=o}}return false}
 check(){return this.att(this.k[this.s>0?0:1],-this.s)}
 pseudo(cap){const b=this.b,s=this.s,o=[],add=(f,t)=>o.push(mk(f,t));
  for(let f=0;f<128;f++){if(f&0x88){f+=7;continue}const v=b[f]*s;if(v<=0)continue;
   if(v===1){const d=-16*s,r=f>>4,last=s>0?1:6,home=s>0?6:1;let t=f+d;const pr=(t)=>{if(r===last){for(const p of[5,4,3,2])o.push(mk(f,t,p))}else add(f,t)};
    if(!b[t]){if(!cap||r===last)pr(t);if(!cap&&r===home&&!b[t+d])add(f,t+d)}
    for(const x of[-1,1]){t=f+d+x;if(t&0x88)continue;if(b[t]*s<0)pr(t);else if(t===this.e)add(f,t)}}
   else if(v===2||v===6){for(const x of v===2?N:K){const t=f+x;if(t&0x88)continue;const w=b[t]*s;if(w<0||(!w&&!cap))add(f,t)}
    if(v===6&&!cap){const kr=s>0?1:4,qr=s>0?2:8;if((this.c&(kr|qr))&&!this.att(f,-s)){
     if((this.c&kr)&&!b[f+1]&&!b[f+2]&&!this.att(f+1,-s)&&!this.att(f+2,-s))add(f,f+2);
     if((this.c&qr)&&!b[f-1]&&!b[f-2]&&!b[f-3]&&!this.att(f-1,-s)&&!this.att(f-2,-s))add(f,f-2)}}}
   else{const L=v===3?B:v===4?R:K;for(const x of L){let t=f+x;while(!(t&0x88)){const w=b[t]*s;if(w>0)break;if(w<0){add(f,t);break}if(!cap)add(f,t);t+=x}}}}
  return o}
 _x(s,p){this.ha^=ZA[p+6][s];this.hb^=ZB[p+6][s]}
 make(m){const b=this.b,f=F(m),t=T(m),p=b[f],s=this.s,pr=P(m);let cp=b[t],cs=t;const u={m,cp,cs,c:this.c,e:this.e,h:this.h,a:this.ha,b:this.hb};
  this._x(f,p);if(cp)this._x(t,cp);b[f]=0;const np=pr?pr*s:p;b[t]=np;this._x(t,np);
  if(p===s&&t===this.e){cs=t+16*s;u.cs=cs;u.cp=b[cs];this._x(cs,b[cs]);b[cs]=0}
  if(p===6*s){this.k[s>0?0:1]=t;if(Math.abs(t-f)===2){const a=t>f?t+1:t-2,z=t>f?t-1:t+1;b[z]=b[a];b[a]=0;this._x(a,4*s);this._x(z,4*s);u.ra=a;u.rz=z}}
  if(this.e>=0){this.ha^=ZE[this.e][0];this.hb^=ZE[this.e][1]}this.e=(p===s&&Math.abs(t-f)===32)?(f+t)/2:-1;if(this.e>=0){this.ha^=ZE[this.e][0];this.hb^=ZE[this.e][1]}
  const nc=this.c&CM[f]&CM[t];if(nc!==this.c){this.ha^=ZC[this.c][0]^ZC[nc][0];this.hb^=ZC[this.c][1]^ZC[nc][1];this.c=nc}
  this.h=(p===s||u.cp)?0:this.h+1;if(s<0)this.n++;this.s=-s;this.ha^=ZS[0];this.hb^=ZS[1];this.st.push(u)}
 undo(){const u=this.st.pop(),b=this.b,m=u.m,f=F(m),t=T(m);this.s=-this.s;const s=this.s;if(s<0)this.n--;const p=P(m)?s:b[t];b[f]=p;b[t]=0;if(u.cp)b[u.cs]=u.cp;
  if(p===6*s){this.k[s>0?0:1]=f;if(u.ra!==undefined){b[u.ra]=b[u.rz];b[u.rz]=0}}this.c=u.c;this.e=u.e;this.h=u.h;this.ha=u.a;this.hb=u.b;return u}
 legal(){return this.pseudo(false).filter(m=>{this.make(m);const ok=!this.att(this.k[this.s<0?0:1],this.s);this.undo();return ok})}
 perft(d){if(!d)return 1;let n=0;for(const m of this.pseudo(false)){this.make(m);if(!this.att(this.k[this.s<0?0:1],this.s))n+=this.perft(d-1);this.undo()}return n}
 /* nước đi thật (có ghi lịch sử lặp) */
 play(m){this.make(m);this.hs.push(this.key())}
 back(){this.hs.pop();return this.undo()}
 find(u){return this.legal().find(m=>uci(m)===u)}
 san(m){const p=Math.abs(this.b[F(m)]),t=T(m),f=F(m);let r;if(p===6&&Math.abs(t-f)===2)r=t>f?"O-O":"O-O-O";else{const cap=this.b[t]||(p===1&&t===this.e);if(p===1)r=(cap?sqn(f)[0]+"x":"")+sqn(t)+(P(m)?"="+CH[P(m)].toUpperCase():"");
   else{const L=this.legal().filter(x=>x!==m&&T(x)===t&&Math.abs(this.b[F(x)])===p);let d="";if(L.length){const sf=L.some(x=>(F(x)&7)===(f&7)),sr=L.some(x=>(F(x)>>4)===(f>>4));d=!sf?sqn(f)[0]:!sr?sqn(f)[1]:sqn(f)}r=CH[p].toUpperCase()+d+(cap?"x":"")+sqn(t)}}
  this.make(m);if(this.check())r+=this.legal().length?"+":"#";this.undo();return r}
 thin(){const a=[];for(let i=0;i<128;i++)if(!(i&0x88)&&this.b[i]&&Math.abs(this.b[i])!==6)a.push([Math.abs(this.b[i]),((i>>4)+(i&7))&1]);if(!a.length)return true;if(a.length===1)return a[0][0]===2||a[0][0]===3;return a.every(x=>x[0]===3&&x[1]===a[0][1])}
 /* null = chưa hết; {w:1/-1/0, why} */
 over(){if(!this.legal().length)return this.check()?{w:-this.s,why:"mate"}:{w:0,why:"stale"};if(this.thin())return{w:0,why:"thin"};if(this.h>=100)return{w:0,why:"fifty"};const k=this.hs[this.hs.length-1];if(this.hs.filter(x=>x===k).length>=3)return{w:0,why:"rep"};return null}
 ev(){const b=this.b;let v=0,ph=0,bw=0,bb=0;for(let i=0;i<128;i++){if(i&0x88){i+=7;continue}const p=b[i];if(!p)continue;const a=p>0?p:-p;if(a>1&&a<6)ph+=a===5?4:a===4?2:1;if(a===6)continue;const r=i>>4,c=i&7;if(p>0){v+=VAL[a]+PST[a][r*8+c];if(a===3)bw++}else{v-=VAL[a]+PST[a][(7-r)*8+c];if(a===3)bb++}}
  if(bw>1)v+=30;if(bb>1)v-=30;ph=Math.min(24,ph);const w=this.k[0],z=this.k[1],wi=(w>>4)*8+(w&7),zi=(7-(z>>4))*8+(z&7);v+=(ph*(PST[6][wi]-PST[6][zi])+(24-ph)*(KE[wi]-KE[zi]))/24;
  if(ph<10&&Math.abs(v)>250){const dist=Math.max(Math.abs((w>>4)-(z>>4)),Math.abs((w&7)-(z&7)));v+=(v>0?1:-1)*(14-dist)*5}
  return(v|0)*this.s}
}
class Stop extends Error{}
function think(g,o){/* o:{depth,ms,noise} → nước đi */
 const t0=Date.now(),end=t0+(o.ms||1000),tt=new Map();let nodes=0,kill=[],hist=new Int32Array(1<<14);
 const seen={};g.hs.forEach(k=>seen[k]=(seen[k]||0)+1);const path=[];
 const ord=(L,best,ply)=>{const sc=L.map(m=>{if(m===best)return 1e9;const c=Math.abs(g.b[T(m)]);if(c)return 1e6+VAL[c]*10-VAL[Math.abs(g.b[F(m)])]/10;if(P(m)===5)return 9e5;if(kill[ply]===m)return 8e5;return hist[m&16383]});return L.map((m,i)=>[sc[i],m]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])};
 const legalAfter=()=>!g.att(g.k[g.s<0?0:1],g.s);
 function qs(a,b,d){if((++nodes&1023)===0&&Date.now()>end)throw new Stop;const s=g.ev();if(s>=b)return s;if(s>a)a=s;if(d<=0)return a;for(const m of ord(g.pseudo(true),0,99)){const c=Math.abs(g.b[T(m)]);if(!P(m)&&s+VAL[c||1]+200<a)continue;g.make(m);if(!legalAfter()){g.undo();continue}let v;try{v=-qs(-b,-a,d-1)}finally{g.undo()}if(v>=b)return v;if(v>a)a=v}return a}
 function ab(d,a,b,ply){if((++nodes&1023)===0&&Date.now()>end)throw new Stop;const k=g.ha+":"+g.hb;if(ply&&(seen[k]||path.includes(k)||g.h>=100||g.thin()))return 0;const chk=g.check();if(chk)d++;if(d<=0)return qs(a,b,8);
  const e=tt.get(k);if(e&&e.d>=d&&ply){if(e.f===0)return e.v;if(e.f===1&&e.v>=b)return e.v;if(e.f===2&&e.v<=a)return e.v}
  let best=-1e7,bm=0,n=0;const a0=a;path.push(k);try{for(const m of ord(g.pseudo(false),e?e.m:0,ply)){const cap=g.b[T(m)];g.make(m);if(!legalAfter()){g.undo();continue}n++;let v;try{if(n===1)v=-ab(d-1,-b,-a,ply+1);else{const red=(n>4&&d>2&&!cap&&!chk&&!P(m))?1:0;v=-ab(d-1-red,-a-1,-a,ply+1);if(v>a&&(red||v<b))v=-ab(d-1,-b,-a,ply+1)}}finally{g.undo()}
   if(v>best){best=v;bm=m}if(v>a)a=v;if(a>=b){if(!cap){kill[ply]=m;hist[m&16383]+=d*d}break}}}finally{path.pop()}
  if(!n)return chk?-900000+ply:0;if(Math.abs(best)<800000)tt.set(k,{d,v:best,f:best>=b?1:best<=a0?2:0,m:bm});if(tt.size>400000)tt.clear();return best}
 let L=g.legal();if(!L.length)return 0;if(L.length===1)return L[0];let best=L[0],info=[];
 try{for(let d=1;d<=(o.depth||30);d++){let a=-1e7,bm=0;const cur=[];L=ord(L,best,0);for(const m of L){g.make(m);let v;try{v=-ab(d-1,-1e7,o.noise?1e7:-a,1)}finally{g.undo()}cur.push([v,m]);if(v>a){a=v;bm=m;if(!o.noise)best=m}}best=bm;info=cur;if(a>800000)break}}catch(x){if(!(x instanceof Stop))throw x}
 if(o.noise){let bv=-1e9;for(const[v,m]of info){if(v>800000)return m;const w=v+Math.random()*o.noise;if(w>bv){bv=w;best=m}}}
 return best}
const LV=[{depth:1,ms:400,noise:260},{depth:2,ms:800,noise:90},{depth:4,ms:1200,noise:0},{depth:30,ms:2200,noise:0}];
const api={Chess,think,LV,uci,sqn,nsq,F,T,P,START};
if(typeof module!=="undefined")module.exports=api;else root.CHESS=api;
if(typeof importScripts==="function"&&root.WorkerGlobalScope)root.addEventListener("message",e=>{const d=e.data,g=new Chess();for(const u of d.mv)g.play(g.find(u));const m=think(g,LV[d.lv]);root.postMessage({id:d.id,m:m?uci(m):""})});
})(typeof self!=="undefined"?self:globalThis);

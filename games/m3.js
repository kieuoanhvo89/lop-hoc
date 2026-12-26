/* Bộ máy "đổi chỗ 3 viên thẳng hàng" dùng chung cho Kẹo ngọt và Nối kim cương. Phần luật chạy được cả trong Node để kiểm thử. */
(function(root){
"use strict";
/* s: 0 thường, 1 nổ hàng ngang, 2 nổ hàng dọc, 3 nổ vùng 3×3, 4 cầu vồng */
class M3{
 constructor(o){Object.assign(this,{R:8,C:8,K:6,rnd:Math.random},o);this.id=0;this.n=this.R*this.C;this.hole=o.hole||new Set();this.jel=new Int8Array(this.n);if(o.jelly)o.jelly.forEach((v,i)=>this.jel[i]=v);this.fill()}
 mk(c,s){return{id:++this.id,c:c===undefined?this.rnd()*this.K|0:c,s:s||0}}
 fill(){do{this.g=[];for(let i=0;i<this.n;i++){if(this.hole.has(i)){this.g.push(null);continue}let t,k=0;do{t=this.mk()}while(k++<50&&this._t(i,t.c));this.g.push(t)}}while(!this.moves().length)}
 _t(i,c){const C=this.C,x=i%C,q=j=>this.g[j]&&this.g[j].c===c;return(x>1&&q(i-1)&&q(i-2))||(i>=2*C&&q(i-C)&&q(i-2*C))}
 adj(a,b){const C=this.C;return(Math.abs(a-b)===1&&(a/C|0)===(b/C|0))||Math.abs(a-b)===C}
 runs(){const{R,C,g}=this,o=[];const sc=(len,cnt,at,dir)=>{for(let a=0;a<cnt;a++){let s=0;for(let b=1;b<=len;b++){const p=g[at(a,s)],q=b<len?g[at(a,b)]:null;if(b<len&&p&&q&&p.c>=0&&p.c===q.c)continue;if(b-s>=3&&p&&p.c>=0)o.push({d:dir,c:p.c,L:Array.from({length:b-s},(_,k)=>at(a,s+k))});s=b}}};sc(C,R,(a,b)=>a*C+b,"h");sc(R,C,(a,b)=>b*C+a,"v");return o}
 swp(a,b){const t=this.g[a];this.g[a]=this.g[b];this.g[b]=t}
 can(a,b){const p=this.g[a],q=this.g[b];if(!p||!q||!this.adj(a,b))return false;if(p.s===4||q.s===4||(p.s&&q.s))return true;this.swp(a,b);const ok=this._at(a)||this._at(b);this.swp(a,b);return ok}
 _at(i){const{R,C,g}=this,t=g[i];if(!t||t.c<0)return false;const r=i/C|0,x=i%C,q=(a,b)=>a>=0&&b>=0&&a<R&&b<C&&g[a*C+b]&&g[a*C+b].c===t.c;let h=1,v=1;for(let k=1;q(r,x-k);k++)h++;for(let k=1;q(r,x+k);k++)h++;for(let k=1;q(r-k,x);k++)v++;for(let k=1;q(r+k,x);k++)v++;return h>2||v>2}
 moves(){const o=[];for(let i=0;i<this.n;i++){if((i%this.C)<this.C-1&&this.can(i,i+1))o.push([i,i+1]);if(i+this.C<this.n&&this.can(i,i+this.C))o.push([i,i+this.C])}return o}
 /* đổi hai viên → danh sách sự kiện để vẽ; [] nếu không hợp lệ */
 swap(a,b){if(!this.can(a,b))return null;const ev=[],p=this.g[a],q=this.g[b];this.swp(a,b);let first=null;
  if(p.s===4||q.s===4||(p.s&&q.s))first=this.combo(b,a,p,q);
  let k=0;for(;;){k++;let hit;if(first){hit=first;first=null}else{const R=this.runs();if(!R.length)break;hit=this.group(R,k===1?[b,a]:[])}ev.push(this.blast(hit,k));ev.push(this.fall())}
  if(!this.moves().length)ev.push(this.shuffle());return ev}
 combo(i,j,p,q){/* p nằm ở i, q nằm ở j sau khi đổi */const{C,R}=this,set=new Set([i,j]),fx=[],r=i/C|0,x=i%C,row=y=>{if(y>=0&&y<R){fx.push({t:"h",i:y*C+x});for(let z=0;z<C;z++)set.add(y*C+z)}},col=z=>{if(z>=0&&z<C){fx.push({t:"v",i:r*C+z});for(let y=0;y<R;y++)set.add(y*C+z)}};
  if(p.s===4&&q.s===4){for(let z=0;z<this.n;z++)set.add(z);fx.push({t:"r",i,to:[...set]})}
  else if(p.s===4||q.s===4){const o=p.s===4?q:p,to=[];for(let z=0;z<this.n;z++)if(this.g[z]&&this.g[z].c===o.c){if(o.s)this.g[z].s=o.s===3?3:1+(z%2);set.add(z);to.push(z)}fx.push({t:"r",i,to});if(p.s===4)p.s=0;if(q.s===4)q.s=0;return{set,fx,made:[]}}
  else if(p.s===3&&q.s===3){for(let y=-2;y<3;y++)for(let z=-2;z<3;z++)if(r+y>=0&&r+y<R&&x+z>=0&&x+z<C)set.add((r+y)*C+x+z);fx.push({t:"b",i,k:2.5})}
  else if(p.s===3||q.s===3){for(let k=-1;k<2;k++){row(r+k);col(x+k)}}else{row(r);col(x)}p.s=0;q.s=0;return{set,fx,made:[]}}
 group(R,pref){const set=new Set(),made=[],used=new Set();R.forEach(r=>r.L.forEach(i=>set.add(i)));const at=L=>{const p=pref.find(i=>L.includes(i));return p!==undefined?p:L[L.length>>1]},add=(i,s,c)=>{if(!made.some(m=>m.i===i))made.push({i,s,c})};
  for(const r of R)if(r.L.length>=5){used.add(r);add(at(r.L),4,-1)}
  for(const h of R)if(h.d==="h"&&!used.has(h))for(const v of R)if(v.d==="v"&&!used.has(v)&&!used.has(h)&&v.c===h.c){const i=h.L.find(z=>v.L.includes(z));if(i!==undefined){used.add(h);used.add(v);add(i,3,h.c)}}
  for(const r of R)if(r.L.length===4&&!used.has(r))add(at(r.L),r.d==="h"?2:1,r.c);return{set,fx:[],made}}
 blast(h,k){const{C,R,g}=this,set=h.set,fx=h.fx,Q=[...set],done=new Set();while(Q.length){const i=Q.pop();if(done.has(i))continue;done.add(i);const t=g[i];if(!t||!t.s)continue;const r=i/C|0,x=i%C,ad=j=>{if(!set.has(j)){set.add(j)}if(!done.has(j))Q.push(j)};if(t.s===1){fx.push({t:"h",i});for(let z=0;z<C;z++)ad(r*C+z)}else if(t.s===2){fx.push({t:"v",i});for(let y=0;y<R;y++)ad(y*C+x)}else if(t.s===3){fx.push({t:"b",i,k:1.5});for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)if(r+y>=0&&r+y<R&&x+z>=0&&x+z<C)ad((r+y)*C+x+z)}else if(t.s===4){const c=this.rnd()*this.K|0,to=[];for(let z=0;z<this.n;z++)if(g[z]&&g[z].c===c){ad(z);to.push(z)}fx.push({t:"r",i,to})}}
  const cells=[],col={},jelly=[];for(const i of set){const t=g[i];if(!t)continue;cells.push({i,id:t.id,c:t.c});if(t.c>=0)col[t.c]=(col[t.c]||0)+1;g[i]=null;if(this.jel[i]){this.jel[i]--;jelly.push(i)}}
  const made=h.made.map(m=>{const t=this.mk(m.c,m.s);g[m.i]=t;return{...m,id:t.id}});return{t:"clear",cells,col,jelly,made,fx,k,pts:(cells.length*10+Math.max(0,cells.length-3)*5+fx.length*30+made.length*40)*k}}
 fall(){const{C,R,g}=this,mv=[],nw=[];for(let x=0;x<C;x++){const S=[];for(let y=R-1;y>=0;y--)if(!this.hole.has(y*C+x))S.push(y*C+x);let w=0;for(const i of S)if(g[i]){if(S[w]!==i){g[S[w]]=g[i];g[i]=null;mv.push({id:g[S[w]].id,to:S[w]})}w++}const m=S.length-w,top=S.length?(S[S.length-1]/C|0):0;for(let k=0;w<S.length;w++,k++){const t=this.mk();g[S[w]]=t;nw.push({id:t.id,c:t.c,s:0,to:S[w],y:top-1-k})}}return{t:"fall",mv,nw}}
 shuffle(){const I=[];for(let i=0;i<this.n;i++)if(this.g[i])I.push(i);let n=0;do{const T=I.map(i=>this.g[i]);for(let i=T.length-1;i>0;i--){const j=this.rnd()*(i+1)|0;[T[i],T[j]]=[T[j],T[i]]}I.forEach((i,k)=>this.g[i]=T[k]);if(++n>200){I.forEach(i=>this.g[i]=this.mk());}}while(this.runs().length||!this.moves().length);return{t:"mix",mv:I.map(i=>({id:this.g[i].id,to:i,c:this.g[i].c,s:this.g[i].s}))}}
}
if(typeof module!=="undefined"){module.exports={M3};return}
/* ===== Phần vẽ ===== */
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function View(cv,m,draw,o){const x=cv.getContext("2d"),{R,C}=m;let S=60,dpr=1,sp=new Map(),fx=[],par=[],sel=-1,hint=null,busy=false,alive=true,on=true,tex={},last=0;
 function size(){const w=cv.clientWidth;if(!w)return;dpr=Math.min(3,devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(w*R/C*dpr);S=cv.width/C;tex={}}
 const T=(c,s)=>{const k=c+"_"+s;if(tex[k])return tex[k];const t=document.createElement("canvas"),q=Math.max(8,Math.ceil(S));t.width=t.height=q;const g=t.getContext("2d");g.scale(q/100,q/100);draw(g,c,s);return tex[k]=t};
 const X=i=>i%C,Y=i=>i/C|0,reset=()=>{sp.clear();m.g.forEach((t,i)=>{if(t)sp.set(t.id,{c:t.c,s:t.s,x:X(i),y:Y(i),k:1})})};reset();
 const ease=t=>1-Math.pow(1-t,3),bounce=t=>t<.72?Math.pow(t/.72,2):1-Math.sin((t-.72)/.28*Math.PI)*.045;
 const tw=(ms,f)=>new Promise(r=>{if(rm)ms=Math.min(ms,60);const t0=performance.now();(function q(n){if(!alive)return r();const t=Math.min(1,(n-t0)/ms);f(Math.max(0,t));if(t<1)requestAnimationFrame(q);else r()})(t0)});
 function frame(n){if(!alive)return;if(!cv.isConnected){alive=false;return}requestAnimationFrame(frame);const dt=Math.min(50,n-last);last=n;if(cv.clientWidth&&Math.abs(cv.width-Math.round(cv.clientWidth*dpr))>1)size();x.clearRect(0,0,cv.width,cv.height);
  for(let i=0;i<m.n;i++){if(m.hole.has(i))continue;x.fillStyle=(X(i)+Y(i))%2?o.a:o.b;x.fillRect(X(i)*S,Y(i)*S,S+.5,S+.5);if(m.jel[i]){x.fillStyle=m.jel[i]>1?"#ff5fa2d9":"#ff9cc6b3";const p=S*.035;x.beginPath();x.roundRect(X(i)*S+p,Y(i)*S+p,S-2*p,S-2*p,S*.18);x.fill();x.fillStyle="#ffffff55";x.beginPath();x.roundRect(X(i)*S+S*.12,Y(i)*S+S*.1,S*.5,S*.09,S*.04);x.fill()}}
  if(sel>=0){x.strokeStyle=o.sel;x.lineWidth=S*.07;x.beginPath();x.roundRect(X(sel)*S+S*.05,Y(sel)*S+S*.05,S*.9,S*.9,S*.18);x.stroke()}
  for(const[id,p]of sp){let dx=0;if(hint&&(hint.a===id||hint.b===id))dx=Math.sin(n/110)*S*.045;const k=p.k*(sel>=0&&m.g[sel]&&m.g[sel].id===id?1+Math.sin(n/140)*.05:1);if(k<=0)continue;const w=S*k;x.drawImage(T(p.c,p.s),p.x*S+(S-w)/2+dx,p.y*S+(S-w)/2,w,w)}
  fx=fx.filter(f=>{f.a+=dt/f.ms;if(f.a>=1)return false;const q=1-f.a;x.globalAlpha=q;x.fillStyle=x.strokeStyle="#fff";const cx=(X(f.i)+.5)*S,cy=(Y(f.i)+.5)*S;if(f.t==="h")x.fillRect(0,cy-S*.17*q,cv.width,S*.34*q);if(f.t==="v")x.fillRect(cx-S*.17*q,0,S*.34*q,cv.height);if(f.t==="b"){x.lineWidth=S*.2*q;x.beginPath();x.arc(cx,cy,S*f.k*ease(f.a),0,7);x.stroke()}if(f.t==="r"){x.lineWidth=S*.05;f.to.forEach(j=>{x.beginPath();x.moveTo(cx,cy);x.lineTo((X(j)+.5)*S,(Y(j)+.5)*S);x.stroke()})}if(f.t==="p"){x.globalAlpha=Math.min(1,q*2);x.font=`800 ${S*(.42+Math.min(.3,f.v/1500))}px Baloo,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.lineWidth=S*.09;x.strokeStyle="#000a";const px=Math.max(S,Math.min(cv.width-S,cx)),py=Math.max(S*.5,cy-S*.7*ease(f.a));x.lineJoin="round";x.strokeText("+"+f.v,px,py);x.fillText("+"+f.v,px,py)}x.globalAlpha=1;return true});
  par=par.filter(p=>{p.a+=dt/520;if(p.a>=1)return false;p.x+=p.u*dt;p.y+=p.v*dt;p.v+=.000018*dt;x.globalAlpha=1-p.a;x.fillStyle=p.c;x.beginPath();x.arc(p.x*S,p.y*S,S*p.r*(1-p.a*.6),0,7);x.fill();x.globalAlpha=1;return true})}
 async function play(ev,cb){for(const e of ev){if(!alive)return;if(e.t==="clear"){cb&&cb(e);e.fx.forEach(f=>fx.push({...f,a:0,ms:420}));GX.snd[e.fx.length?"boom":"pop"]((e.k-1)*2);let sx=0,sy=0;for(const c of e.cells){sx+=X(c.i);sy+=Y(c.i);if(!rm&&par.length<260)for(let j=0;j<4;j++)par.push({x:X(c.i)+.5,y:Y(c.i)+.5,u:(Math.random()-.5)*.006,v:(Math.random()-.7)*.006,r:.05+Math.random()*.06,c:o.col[c.c]||"#fff",a:0})}const L=e.cells.length||1;fx.push({t:"p",i:Math.round(sy/L)*C+Math.round(sx/L),v:e.pts,a:0,ms:800});
    const D=e.cells.map(c=>sp.get(c.id)).filter(Boolean);await tw(e.fx.length?230:170,t=>D.forEach(p=>p.k=t<.3?1+t*.4:Math.max(0,1.12*(1-(t-.3)/.7))));e.cells.forEach(c=>sp.delete(c.id));e.made.forEach(q=>sp.set(q.id,{c:q.c,s:q.s,x:X(q.i),y:Y(q.i),k:1}))}
   else if(e.t==="fall"){const A=[];e.nw.forEach(q=>sp.set(q.id,{c:q.c,s:q.s,x:X(q.to),y:q.y,k:1}));[...e.mv,...e.nw].forEach(q=>{const p=sp.get(q.id);if(p)A.push({p,y0:p.y,y1:Y(q.to)})});const mx=Math.max(1,...A.map(q=>q.y1-q.y0)),ms=190+mx*42;await tw(ms,t=>A.forEach(q=>{const d=(190+(q.y1-q.y0)*42)/ms;q.p.y=q.y0+(q.y1-q.y0)*bounce(Math.min(1,t/d))}));A.forEach(q=>q.p.y=q.y1)}
   else if(e.t==="mix"){GX.toast("Hết nước đi, xáo lại bàn!");const A=e.mv.map(q=>{let p=sp.get(q.id);if(!p){p={x:3.5,y:3.5,k:1};sp.set(q.id,p)}p.c=q.c;p.s=q.s;return{p,x0:p.x,y0:p.y,x1:X(q.to),y1:Y(q.to)}});const ids=new Set(e.mv.map(q=>q.id));[...sp.keys()].forEach(k=>ids.has(k)||sp.delete(k));await tw(520,t=>{t=ease(t);A.forEach(q=>{q.p.x=q.x0+(q.x1-q.x0)*t;q.p.y=q.y0+(q.y1-q.y0)*t})})}}}
 async function trySwap(a,b){if(busy||!on||!m.g[a]||!m.g[b])return;busy=true;sel=-1;hint=null;const p=sp.get(m.g[a].id),q=sp.get(m.g[b].id),mvp=(t)=>{p.x=X(a)+(X(b)-X(a))*t;p.y=Y(a)+(Y(b)-Y(a))*t;q.x=X(b)+(X(a)-X(b))*t;q.y=Y(b)+(Y(a)-Y(b))*t};if(!m.can(a,b)){GX.snd.bad();await tw(110,t=>mvp(ease(t)*.6));await tw(110,t=>mvp(.6*(1-ease(t))));busy=false;return}
  await tw(140,t=>mvp(ease(t)));const ev=m.swap(a,b);if(o.onMove)o.onMove();/* cầu vồng ghép kẹo đặc biệt: cập nhật dấu hiệu trước khi nổ */await play(ev,o.onClear);busy=false;idle();if(o.onDone)o.onDone()}
 let it;const idle=()=>{clearTimeout(it);it=setTimeout(()=>{if(alive&&!busy&&on&&!document.hidden)showHint()},o.idle||7000)};
 const showHint=()=>{const M=m.moves();if(!M.length)return;M.sort((p,q)=>score(q)-score(p));const[a,b]=M[0];hint={a:m.g[a].id,b:m.g[b].id}};
 const score=([a,b])=>{const p=m.g[a],q=m.g[b];let v=(p.s?20:0)+(q.s?20:0);m.swp(a,b);m.runs().forEach(r=>v+=r.L.length*r.L.length);m.swp(a,b);return v};
 const at=e=>{const r=cv.getBoundingClientRect(),c=Math.floor((e.clientX-r.left)/r.width*C),y=Math.floor((e.clientY-r.top)/r.height*R);return c<0||y<0||c>=C||y>=R||!m.g[y*C+c]?-1:y*C+c};let dn=null;
 cv.onpointerdown=e=>{if(busy||!on)return;const i=at(e);idle();if(i<0){sel=-1;return}if(sel>=0&&m.adj(sel,i)){trySwap(sel,i);return}sel=sel===i?-1:i;GX.snd.tap();dn={i,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(z){}};
 cv.onpointermove=e=>{if(!dn||busy)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y,w=cv.clientWidth/C;if(Math.max(Math.abs(dx),Math.abs(dy))<w*.38)return;const i=dn.i;dn=null;let j=-1;if(Math.abs(dx)>Math.abs(dy)){const c=X(i)+(dx>0?1:-1);if(c>=0&&c<C)j=Y(i)*C+c}else{const y=Y(i)+(dy>0?1:-1);if(y>=0&&y<R)j=y*C+X(i)}if(j>=0)trySwap(i,j)};
 cv.onpointerup=cv.onpointercancel=()=>dn=null;size();idle();requestAnimationFrame(frame);
 return{play,reset,hint:showHint,busy:()=>busy,set on(v){on=v;if(!v){sel=-1;hint=null}},kill(){alive=false;clearTimeout(it)},trySwap,async run(ev){busy=true;await play(ev,o.onClear);busy=false}}}
root.M3=M3;root.M3View=View;
})(typeof self!=="undefined"?self:globalThis);

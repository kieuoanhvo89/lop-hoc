/* Luật + máy chơi cờ caro cho Lớp học. n = cỡ bàn; bl = true: 5 quân bị chặn hai đầu không tính thắng. */
(function(root){
"use strict";
const D=[[0,1],[1,0],[1,1],[1,-1]],W=[0,1,14,150,2200,2e6];
class Caro{
 constructor(n,bl){this.n=n;this.bl=!!bl;this.b=new Int8Array(n*n);this.mv=[];this.win=[];this.of=Array.from({length:n*n},()=>[]);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)for(const[x,y]of D){const er=r+4*x,ec=c+4*y;if(er>=n||ec<0||ec>=n)continue;const id=this.win.length/1;this.win.push(1);for(let i=0;i<5;i++)this.of[(r+i*x)*n+c+i*y].push(id)}
  this.c1=new Int8Array(this.win.length);this.c2=new Int8Array(this.win.length);this.sc=0}
 at(r,c){return r<0||c<0||r>=this.n||c>=this.n?9:this.b[r*this.n+c]}
 put(i,p){const A=p===1?this.c1:this.c2,O=p===1?this.c2:this.c1;for(const w of this.of[i]){this.sc-=W[this.c2[w]?0:this.c1[w]]-W[this.c1[w]?0:this.c2[w]];A[w]++;this.sc+=W[this.c2[w]?0:this.c1[w]]-W[this.c1[w]?0:this.c2[w]]}this.b[i]=p;this.mv.push(i)}
 pop(){const i=this.mv.pop(),p=this.b[i],A=p===1?this.c1:this.c2;for(const w of this.of[i]){this.sc-=W[this.c2[w]?0:this.c1[w]]-W[this.c1[w]?0:this.c2[w]];A[w]--;this.sc+=W[this.c2[w]?0:this.c1[w]]-W[this.c1[w]?0:this.c2[w]]}this.b[i]=0;return i}
 /* đường thắng qua ô i, hoặc null */
 line(i){const n=this.n,p=this.b[i],r=i/n|0,c=i%n;if(!p)return null;for(const[x,y]of D){let a=0,z=0;while(this.at(r-(a+1)*x,c-(a+1)*y)===p)a++;while(this.at(r+(z+1)*x,c+(z+1)*y)===p)z++;const k=a+z+1;if(k<5)continue;if(this.bl&&k===5){const o=3-p;if(this.at(r-(a+1)*x,c-(a+1)*y)===o&&this.at(r+(z+1)*x,c+(z+1)*y)===o)continue}const L=[];for(let j=-a;j<=z;j++)L.push((r+j*x)*n+c+j*y);return L}return null}
 full(){return this.mv.length>=this.n*this.n}
 cand(){const n=this.n,s=new Set();if(!this.mv.length)return[(n>>1)*n+(n>>1)];for(const i of this.mv){const r=i/n|0,c=i%n;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const x=r+a,y=c+b;if(x>=0&&y>=0&&x<n&&y<n&&!this.b[x*n+y])s.add(x*n+y)}}return s.size?[...s]:[...this.b.keys()].filter(i=>!this.b[i])}
 pt(i,p){let v=0;const A=p===1?this.c1:this.c2,O=p===1?this.c2:this.c1;for(const w of this.of[i]){const a=A[w],o=O[w];if(!o)v+=W[a+1]-W[a];if(!a)v+=(W[o+1]-W[o])*.85}return v}
}
function think(g,p,lv){const E=Date.now()+[150,500,1500][lv],width=[8,9,12][lv],maxd=[1,3,8][lv];
 const wins=(i,q)=>{g.put(i,q);const l=g.line(i);g.pop();return!!l};
 const top=(q,k)=>g.cand().map(i=>[g.pt(i,q),i]).sort((a,b)=>b[0]-a[0]).slice(0,k);
 const all=g.cand();for(const i of all)if(wins(i,p))return i;const must=all.filter(i=>wins(i,3-p));
 if(lv===0){if(must.length&&Math.random()<.8)return must[0];const L=top(p,6);const m=L[0][0]||1;const K=L.filter(x=>x[0]>=m*.45);return K[Math.random()*K.length|0][1]}
 if(must.length===1)return must[0];
 let T=0;class Stop extends Error{}
 function ab(q,d,a,b){if((++T&63)===0&&Date.now()>E)throw new Stop;if(d===0)return(q===1?g.sc:-g.sc);let L=top(q,width);if(!L.length)return 0;
  /* có nước thắng ngay thì thắng; đối phương sắp thắng thì chỉ xét các nước chặn */
  const c=g.cand();for(const i of c)if(g.pt(i,q)>1e6&&wins(i,q))return 1e8+d;const ms=c.filter(i=>g.pt(i,q)>1e6&&wins(i,3-q));if(ms.length>1)return-(1e8+d-2);if(ms.length===1)L=[[0,ms[0]]];
  let best=-1e12;for(const[,i]of L){g.put(i,q);let v;try{v=-ab(3-q,d-1,-b,-a)}finally{g.pop()}if(v>best)best=v;if(v>a)a=v;if(a>=b)break}return best}
 let L=(must.length?must.map(i=>[0,i]):top(p,width+4)).map(x=>x[1]),best=L[0];
 try{for(let d=1;d<=maxd;d++){let a=-1e12,bm=best;const R=[];for(const i of L){g.put(i,p);let v;try{v=-ab(3-p,d,-1e12,-a)}finally{g.pop()}R.push([v,i]);if(v>a){a=v;bm=i}}best=bm;R.sort((x,y)=>y[0]-x[0]);L=R.map(x=>x[1]);if(Math.abs(a)>9e7)break}}catch(x){if(!(x instanceof Stop))throw x}
 return best}
const api={Caro,think};if(typeof module!=="undefined")module.exports=api;else root.CARO=api;
if(typeof importScripts==="function"&&root.WorkerGlobalScope)root.addEventListener("message",e=>{const d=e.data,g=new Caro(d.n,d.bl);d.mv.forEach((i,k)=>g.put(i,k%2?2:1));root.postMessage({id:d.id,m:think(g,d.mv.length%2?2:1,d.lv)})});
})(typeof self!=="undefined"?self:globalThis);

/* Nối Firebase của Lớp học: nhận đăng nhập sẵn có, bảng điểm cao (gtop), phòng đấu (grooms), bạn đang online (gpres). */
const NET=(()=>{
 const CFG={"apiKey":"AIzaSyA5rsBYJRyrdKZbrTAbo5XN-AB_urSLlSo","authDomain":"lop-toan-co-oanh.firebaseapp.com","projectId":"lop-toan-co-oanh","storageBucket":"lop-toan-co-oanh.firebasestorage.app","messagingSenderId":"681397017588","appId":"1:681397017588:web:348431d89f1b6cc7d837a1"};
 const V="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
 const js=s=>new Promise((r,j)=>{const e=document.createElement("script");e.src=s;e.onload=r;e.onerror=()=>j(new Error("mang"));document.head.appendChild(e)});
 let be=null,me=null,p0=null,why="";
 async function real(){await js(V+"app-compat.js");await Promise.all([js(V+"auth-compat.js"),js(V+"firestore-compat.js")]);firebase.initializeApp(CFG);const fs=firebase.firestore(),FV=firebase.firestore.FieldValue,dd=s=>({...s.data({serverTimestamps:"estimate"}),id:s.id,_pw:s.metadata.hasPendingWrites}),q=(c,w)=>w.reduce((a,x)=>a.where(...x),fs.collection(c));
  return{user:()=>new Promise(r=>{const u=firebase.auth().onAuthStateChanged(x=>{u();r(x&&!x.isAnonymous?x.uid:null)})}),get:async p=>{const s=await fs.doc(p).get();return s.exists?dd(s):null},set:(p,d,m)=>fs.doc(p).set(d,m?{merge:true}:{}),upd:(p,d)=>fs.doc(p).update(d),del:p=>fs.doc(p).delete(),onDoc:(p,cb,er)=>fs.doc(p).onSnapshot(s=>cb(s.exists?dd(s):null),er),onList:(c,w,cb,er)=>q(c,w).onSnapshot(s=>cb(s.docs.map(dd)),er),list:async(c,w)=>(await q(c,w).get()).docs.map(dd),ts:()=>FV.serverTimestamp(),uni:x=>FV.arrayUnion(x),rm:()=>FV.delete()}}
 const ms=t=>!t?0:t.toMillis?t.toMillis():+t;
 const err=e=>{const c=String(e&&(e.code||e.message)||"");return/permission/.test(c)?"Phần chơi online chưa được bật. Giáo viên cần dán luật Firestore mới.":/exhaust/.test(c)?"Hôm nay hệ thống đã hết lượt miễn phí. Em chơi với máy nhé.":"Không nối được mạng. Em kiểm tra mạng rồi thử lại."};
 function init(){return p0=p0||(async()=>{try{be=window.__GNET?window.__GNET():await real()}catch(e){why="mang";return null}try{const u=await be.user();if(!u){why="login";return null}const d=await be.get("users/"+u);if(!d||!d.teacherId){why="login";return null}me={uid:u,n:d.name,tid:d.teacherId,role:d.role};return me}catch(e){why="mang";return null}})()}
 const need=()=>why==="login"?'Em <a href="../index.html">đăng nhập Lớp học</a> rồi mở lại trò chơi này để lưu điểm và chơi với bạn.':"Chưa nối được mạng nên điểm chỉ lưu trên máy này.";
 const tp=g=>"gtop/"+me.tid+"_"+g;
 async function rows(g){const d=await be.get(tp(g));return d?Object.entries(d.m||{}).map(([u,x])=>({u,...x})):[]}
 /* điểm cao: chỉ ghi khi vượt kỷ lục của chính em → rất ít lượt ghi */
 async function submit(g,s,l){const k="hi_"+g,loc=GX.ls.get(k,0),rec=s>loc;if(rec)GX.ls.set(k,s);if(!(await init())||s<=0)return{rec,on:false};try{const R=await rows(g),o=R.find(x=>x.u===me.uid);let nr=rec;if(!o||s>o.s){await be.set(tp(g),{tid:me.tid,m:{[me.uid]:{n:me.n,s:Math.round(s),l:l||0,at:be.ts()}}},true);nr=true}const best=Math.max(s,o?o.s:0);return{rec:nr&&(!o||s>o.s),on:true,best,rank:R.filter(x=>x.u!==me.uid&&x.s>best).length+1}}catch(e){return{rec,on:false,e:err(e)}}}
 async function board(g,title,elo){const o=GX.box(`<h2>${GX.esc(title)}</h2><div class="tb"><p class="n">Đang tải…</p></div><button class="b s" data-x>Đóng</button>`),t=GX.$(".tb",o);
  if(!(await init())){t.innerHTML=`<p>${need()}</p>${elo?"":`<p>Kỷ lục trên máy này: <b>${GX.fmt(GX.ls.get("hi_"+g,0))}</b></p>`}`;return}
  const draw=async()=>{let R;try{R=await rows(g)}catch(e){t.innerHTML=`<p>${err(e)}</p>`;return}R.sort((a,b)=>elo?b.e-a.e:b.s-a.s);if(!R.length){t.innerHTML="<p>Chưa có ai trên bảng. Em là người đầu tiên nhé!</p>";return}
   const T=me.role==="teacher",i=R.findIndex(x=>x.u===me.uid);const row=(x,k)=>`<div class="tr${x.u===me.uid?" me":""}"><span>${["🥇","🥈","🥉"][k]||k+1}</span><span>${GX.esc(x.n)}${elo?` <span class="n">${x.w||0} thắng, ${x.l||0} thua, ${x.d||0} hòa</span>`:x.l?` <span class="n">cấp ${x.l}</span>`:""}</span><b>${GX.fmt(elo?x.e:x.s)}</b>${T?`<button class="x" data-u="${GX.esc(x.u)}" aria-label="Xóa ${GX.esc(x.n)}">✕</button>`:"<i></i>"}</div>`;
   t.innerHTML=R.slice(0,30).map(row).join("")+(i>=30?row(R[i],i):"");GX.$$("[data-u]",t).forEach(b=>b.onclick=async()=>{const x=R.find(r=>r.u===b.dataset.u);if(!await GX.ask("Xóa "+x.n+" khỏi bảng này?","Xóa","Giữ lại"))return;try{await be.upd(tp(g),{["m."+x.u]:be.rm()});draw()}catch(e){GX.toast(err(e))}})};draw()}
 return{init,submit,board,rows,err,ms,need,tp,get be(){return be},get me(){return me}};
})();

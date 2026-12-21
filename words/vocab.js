/* Grumbleflake's Frozen Words — turns the Christmas game into a Monkey List vocabulary review.
   Loaded after content.js, audiotext.js, words_*.js and audio/manifest.js, before engine.js. */
(function(){
const Q=new URLSearchParams(location.search);
const LV=(Q.get("l")||"").toLowerCase();
const VOC=window.VOC={teacher:!WL[LV],level:WL[LV]?LV:"starters"};
const D=WL[VOC.level],W=D.words;
Object.assign(EMO,window.WPICS||{});

/* ---- selection <-> link ---- */
function enc(sel,n){const b=new Uint8Array(Math.ceil(n/8));sel.forEach(i=>b[i>>3]|=1<<(i&7));let s="";b.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function dec(str,n){try{const s=atob(str.replace(/-/g,"+").replace(/_/g,"/"));const out=[];for(let i=0;i<n;i++)if(s.charCodeAt(i>>3)&(1<<(i&7)))out.push(i);return out}catch(e){return null}}
VOC.enc=enc;VOC.dec=dec;
let sel=Q.get("w")?dec(Q.get("w"),W.length):null;
if(!sel||!sel.length)sel=D.def.slice();
sel=sel.filter(i=>W[i]&&!W[i].nm);
VOC.sel=sel;
let h=2166136261;for(const i of sel){h^=i;h=Math.imul(h,16777619)}h>>>=0;
VOC.savekey="grumbleflake-words-"+VOC.level+"-"+h.toString(36);
VOC.title=D.name+" review";
VOC.player="You";
VOC.file=D.file;

/* ---- seeded random so the bank is identical on every visit (saved games stay valid) ---- */
let seed=h||1;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- audio: one clip per word ---- */
AUDM.files[D.file]="audio/"+D.file+".mp3";
for(const k in AUDM.clips)if(k.startsWith("nar|"))delete AUDM.clips[k];
const clip=(text,w)=>{if(w&&w.a)AUDM.clips["nar|"+text]=[[D.file,w.a[0],w.a[1]]]};
W.forEach(w=>clip(w.en,w));

/* ---- helpers ---- */
const ord=w=>/^\d+(st|nd|rd|th)$/.test(w.p||"");
const esParts=w=>w.es.toLowerCase().split(/\s*[\/(),]\s*/).map(s=>s.trim()).filter(Boolean);
const GROUPS=[["doctor","nurse","dentist"],["ill","sick","cold","temperature"],["blond(e)","fair"],["tooth / teeth","toothache","dentist"],["dad","father","man","grandfather"],["mum","mother","grandmother"],["house","home"],["bath","bathroom"],["bed","bedroom"],["sofa","living room","armchair"],["television","living room"],["garden","tree","flower"],["kitten","cat"],["puppy","dog","pet"],["big","elephant","huge"],["boy","brother","kids","children"],["girl","sister"],["tall","neck","giraffe"],["happy","funny","smile"],["afraid","frightened","scary"],["sad","cry"],["mouse","mice"],["fish","dolphin","shark","whale"],["coat","jacket"],["sweater","jumper"]];
const GRP={};GROUPS.forEach((g,k)=>g.forEach(w=>(GRP[w]=GRP[w]||[]).push(k)));
function clash(a,b){
  if(a===b||a.en.toLowerCase()===b.en.toLowerCase())return true;
  const ga=GRP[a.en.toLowerCase()],gb=GRP[b.en.toLowerCase()];if(ga&&gb&&ga.some(x=>gb.includes(x)))return true;
  if(a.p&&a.p===b.p)return true;
  if(a.k==="emoji"&&b.k==="emoji"&&a.em.some(e=>b.em.includes(e)))return true;
  const ea=esParts(a),eb=esParts(b);if(ea.some(x=>eb.includes(x)))return true;
  return false;
}
const S=sel.map(i=>W[i]);
const usable=w=>!w.nm;
function dist(w,n,needPic){
  const ok=c=>usable(c)&&!clash(w,c)&&(!needPic||c.pic)&&((w.k==="num")===(c.k==="num"))&&(w.k!=="num"||ord(w)===ord(c));
  let c=sh(S.filter(ok));if(c.length<n)c=c.concat(sh(W.filter(x=>ok(x)&&!c.includes(x))));
  // never two distractors that clash with each other
  const out=[];for(const x of c){if(out.every(y=>!clash(x,y)))out.push(x);if(out.length===n)break}
  return out;
}
VOC.byEn={};W.forEach(w=>{VOC.byEn[w.en.toLowerCase()]=w});
VOC.es=en=>{const w=VOC.byEn[String(en).toLowerCase()];return w?w.es:""};
VOC.esTag=en=>{const e=VOC.es(en);return e?` = ${esc(e)}`:""};
VOC.rdist=(v,n)=>{const w=VOC.byEn[v[0].toLowerCase()];return w?dist(w,n,true).map(x=>[x.en,x.p]):[]};

/* ---- the bank (used as grade 3) ---- */
const P=S.filter(w=>w.pic),B={vocab:[],listen:[],spell:[],gram:[],boss:[]};
sh(P).forEach(w=>{B.vocab.push([w.en,w.p]);const d=dist(w,2,true);if(d.length===2)B.listen.push([w.en,null,w.p,d[0].p,d[1].p])});
sh(S.filter(w=>/^[a-z]{3,11}$/.test(w.en))).forEach(w=>B.spell.push([w.en.toUpperCase(),w.pic?w.p:"",w.en]));
sh(S.filter(w=>usable(w)&&w.es.toLowerCase()!==w.en.toLowerCase()&&!/[{}]/.test(w.en))).forEach(w=>{const d=dist(w,2,false);if(d.length<2)return;
  const s=`${w.es} = {${w.en}}`;B.gram.push([s,d[0].en,d[1].en]);clip(w.es+" = "+w.en,w)});
const A=(()=>{const a=sh(P),nn=a.filter(w=>w.k!=="num"),nu=a.filter(w=>w.k==="num");return nn.length>=8?nn.concat(nu):a})(),Bw=sh(S.filter(w=>usable(w)&&w.es.toLowerCase()!==w.en.toLowerCase()));
for(let k=0;B.boss.length<18&&k<40;k++){
  const t=k%3,w=t===1?Bw[k%Bw.length]:A[k%A.length];if(!w)continue;
  if(B.boss.some(b=>b[1]===w.en||b[5]===w.en))continue;
  const d=dist(w,2,t!==1);if(d.length<2)continue;
  if(t===0)B.boss.push(["What is it?",w.en,d[0].en,d[1].en,w.p]);
  else if(t===1)B.boss.push(["How do you say it in English?",w.en,d[0].en,d[1].en,w.es]);
  else B.boss.push(["Listen. Which picture is it?",w.p,d[0].p,d[1].p,null,w.en]);
}
VOC.bank=B;BANK[3]=B;
VOC.ok=B.vocab.length>=3&&B.listen.length>=1&&B.spell.length>=1&&B.gram.length>=1&&B.boss.length>=3;

/* ---- narration: the narrator only says the word ---- */
T.reveal=(g,v)=>v[0];
T.spell=(g,s)=>s[2]||s[0].toLowerCase();

/* ---- story without Christmas ---- */
Object.assign(PIP,{intro:"Oh no! Grumbleflake froze the Monkey's words in five ice crystals! Please help me! Let's melt them with English!",
  free:"Hooray! We melted a crystal!",win:"We did it! All the words are free!",end:"Yes! Let's be friends, Grumbleflake!"});
Object.assign(VIL,{intro:"[mischievously] Brrr-ha-ha-ha! I am Grumbleflake! I froze ALL the Monkey's English words! [laughs] Now nobody can speak English!",
  end:"[sad] I'm sorry, friend. I was cold... and I was alone. [hopeful] Can I learn English with you? Please?"});
VOC.mis={sky:{k:"Translate",es:"Traducción"}};

/* ---- teacher page: choose words, get the link ---- */
VOC.link=(lv,s)=>location.origin+location.pathname+"?l="+lv+(s?"&w="+enc(s,WL[lv].words.length):"");
VOC.drawTeacher=function(){
  setBg("cover");
  let lv=VOC.level;const chosen={starters:new Set(WL.starters.def),movers:new Set(WL.movers.def)};
  try{const sv=JSON.parse(localStorage.getItem("grumbleflake-words-teacher")||"null");if(sv)for(const k in chosen)if(Array.isArray(sv[k]))chosen[k]=new Set(sv[k])}catch(e){}
  const keep=()=>{try{localStorage.setItem("grumbleflake-words-teacher",JSON.stringify({starters:[...chosen.starters],movers:[...chosen.movers]}))}catch(e){}};
  L.innerHTML=`<style>
  .tp{position:absolute;inset:3% 3%;padding:1.4cqw 2cqw;display:flex;flex-direction:column;gap:.6cqw}
  .tp h1{margin:0;font-size:3cqw;color:var(--red);line-height:1}
  .tp h1 small{font-size:1.6cqw;color:#2b5fa8;margin-left:1cqw}
  .tp .bar2{display:flex;gap:.8cqw;align-items:center;flex-wrap:wrap;font-size:1.45cqw}
  .tp .tabs button{font-size:1.8cqw;font-weight:800;padding:.2cqw 1.4cqw;border-radius:1cqw;border:.25cqw solid #9cc9e6;background:#fff}
  .tp .tabs button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
  .tp .list{flex:1;overflow:auto;border-radius:1cqw;background:#f3f8ff;padding:.6cqw 1cqw}
  .tp .top{margin:.4cqw 0 .8cqw}
  .tp .top label{font-weight:800;font-size:1.6cqw;display:flex;gap:.6cqw;align-items:center}
  .tp .top input{width:1.6cqw;height:1.6cqw}
  .tp .ws{display:flex;flex-wrap:wrap;gap:.4cqw;margin-top:.3cqw}
  .tp .ws button{font-size:1.3cqw;padding:.05cqw .7cqw;border-radius:.8cqw;border:.18cqw solid #c9dcef;background:#fff;color:#7a8aa0}
  .tp .ws button.on{background:#d9f2e2;border-color:#22a052;color:#123}
  .tp .lnk{font-size:1.2cqw;word-break:break-all;background:#fff;border-radius:.8cqw;padding:.3cqw .8cqw;flex:1;min-width:30cqw}
  .tp .btn{font-size:1.7cqw}
  </style>
  <div class="tp panel">
   <h1 class="t">Grumbleflake's Frozen Words<small>Elige las palabras y comparte el enlace</small></h1>
   <div class="bar2"><span class="tabs pick" id="lvt"><button data-l="starters">Starters</button> <button data-l="movers">Movers</button></span>
     <span id="cnt"></span><button class="btn ghost" id="all">Todas</button><button class="btn ghost" id="none">Ninguna</button><button class="btn ghost" id="def">Mis palabras</button></div>
   <div class="list" id="lst"></div>
   <div class="bar2"><span class="lnk" id="lk"></span><button class="btn" id="cp">Copiar enlace</button><button class="btn gold" id="try">Probar</button></div>
  </div>`;
  const draw=()=>{const Dl=WL[lv],set=chosen[lv];
    $$("#lvt button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lv));
    $("#lst").innerHTML=Dl.topics.map((t,ti)=>{const ws=t.w.filter(i=>!Dl.words[i].nm);if(!ws.length)return"";const n=ws.filter(i=>set.has(i)).length;
      return `<div class="top"><label><input type="checkbox" data-t="${ti}" ${n===ws.length?"checked":""}>${esc(t.t)} <small style="font-weight:600;color:#2b5fa8">${n}/${ws.length}</small></label><div class="ws">${ws.map(i=>`<button data-i="${i}" class="${set.has(i)?"on":""}" title="${esc(Dl.words[i].es)}">${esc(Dl.words[i].en)}</button>`).join("")}</div></div>`}).join("");
    $$("#lst input").forEach(x=>{const t=Dl.topics[+x.dataset.t],ws=t.w.filter(i=>!Dl.words[i].nm);const n=ws.filter(i=>set.has(i)).length;x.indeterminate=n>0&&n<ws.length});
    const s=[...set].sort((a,b)=>a-b),same=s.length===Dl.def.length&&s.every((v,k)=>v===Dl.def[k]);
    const url=VOC.link(lv,same?null:s);$("#lk").textContent=s.length?url:"Elige al menos unas palabras";
    $("#cnt").innerHTML=`<b>${s.length}</b> palabras`;keep();
  };
  $("#lvt").onclick=e=>{const b=e.target.closest("button");if(b){lv=b.dataset.l;draw()}};
  $("#lst").onclick=e=>{const set=chosen[lv],Dl=WL[lv];const b=e.target.closest("button[data-i]");
    if(b){const i=+b.dataset.i;set.has(i)?set.delete(i):set.add(i);draw();return}
    const c=e.target.closest("input[data-t]");if(c){const ws=Dl.topics[+c.dataset.t].w.filter(i=>!Dl.words[i].nm);const all=ws.every(i=>set.has(i));ws.forEach(i=>all?set.delete(i):set.add(i));draw()}};
  $("#all").onclick=()=>{WL[lv].words.forEach((w,i)=>{if(!w.nm)chosen[lv].add(i)});draw()};
  $("#none").onclick=()=>{chosen[lv].clear();draw()};
  $("#def").onclick=()=>{chosen[lv]=new Set(WL[lv].def);draw()};
  $("#cp").onclick=()=>{const t=$("#lk").textContent;if(!/^http/.test(t))return;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Enlace copiado"),()=>{const r=document.createRange();r.selectNodeContents($("#lk"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast("Selecciona y copia el enlace")})};
  $("#try").onclick=()=>{const t=$("#lk").textContent;if(/^http/.test(t))location.href=t};
  draw();
};

VOC.guide=`<h2 class="t">Cómo se juega</h2><div style="text-align:left;font-size:1.55cqw;line-height:1.35">
  <p style="font-size:1.55cqw">Grumbleflake ha congelado las palabras de la Monkey List en cinco cristales de hielo. Para derretirlos hay que superar cinco retos en inglés con las palabras que ha elegido tu profe. Cada partida saca palabras distintas, así que se puede jugar muchas veces.</p>
  <ul style="margin:.4cqw 0;padding-left:2.4cqw">
  <li><b>Snowboard:</b> mira el dibujo y lleva a Pip por la puerta con la palabra correcta (toca el carril o usa las flechas).</li>
  <li><b>Bolas de nieve:</b> escucha la palabra y lanza la bola al dibujo correcto.</li>
  <li><b>Cueva de hielo:</b> escucha la palabra y rompe las letras en orden. «💡 Pista» enseña la siguiente.</li>
  <li><b>Trineo volador:</b> lee la palabra en español y atrapa el globo con la palabra en inglés.</li>
  <li><b>Castillo:</b> preguntas mezcladas contra Grumbleflake.</li></ul>
  <p style="font-size:1.55cqw">Las voces de las palabras son las mismas de la Monkey List. El botón ⚙ permite repetir el audio, pausar, cambiar el volumen o jugar sin prisas. La partida se guarda sola en este navegador.</p></div>
  <button class="btn" id="gc">Cerrar</button>`;
})();

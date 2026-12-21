/* Grumbleflake v4 — core engine */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stage=$("#stage"),L=$("#layer");
const RES=p=>window.__R?window.__R(p):p;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const SPK='<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* ---------- pictures / option specs ---------- */
const COLS={red:"#e0283f",green:"#22a052",blue:"#2b6fd6",yellow:"#ffd02a",white:"#ffffff",black:"#1d2230",pink:"#ff8fc0",brown:"#8a5a2b",orange:"#ff8a1f",grey:"#9aa3ad"};
const isText=s=>/[A-Za-z0-9]/.test(s)&&!/^(\d+x|big:|small:|col:)/.test(s)&&s!=="yes"&&s!=="no";
function emoImg(e,cls){const u=EMO[e];return u?`<img class="${cls||"emo"}" src="${u}" alt="">`:`<span>${esc(e)}</span>`}
function optHTML(s){
  let m;
  if(s==="yes")return `<span class="yn yes">✓ Yes</span>`;
  if(s==="no")return `<span class="yn no">✗ No</span>`;
  if(m=s.match(/^col:(\w+)$/))return `<span class="sw" style="--c:${COLS[m[1]]||m[1]}"></span><em class="cn">${m[1]}</em>`;
  if(m=s.match(/^(\d+)x(.+)$/))return `<span class="cnt">${Array.from({length:+m[1]},()=>emoImg(m[2],"emo")).join("")}</span>`;
  if(m=s.match(/^(big|small):(.+)$/))return `<span class="sz ${m[1]}">${emoImg(m[2],"emo")}</span>`;
  if(EMO[s])return emoImg(s,"emo");
  return esc(s);
}
const IMGCACHE={};
function emoBitmap(e){if(!IMGCACHE[e]){const i=new Image();i.src=EMO[e]||"";IMGCACHE[e]=i}return IMGCACHE[e]}

/* ---------- images ---------- */
const IMGS=["cover","map","slope","village","cave","night","castle"].map(n=>`img/${n}.jpg`).concat(["villain","hit","happy","cast","pip","pipthrow","pipcheer","pipfrozen","board","sleigh","minion","tree","team_elves","team_reindeer","team_snowmen","team_penguins","team_class"].map(n=>`img/${n}.webp`));
const SPR={};
function loadImages(onp){let n=0;return Promise.all(IMGS.map(src=>new Promise(res=>{const i=new Image();i.onload=i.onerror=()=>{n++;onp&&onp(n/IMGS.length);res()};i.src=src;SPR[src.replace(/^img\/|\.\w+$/g,"")]=i})))}

/* ---------- audio engine ---------- */
const AUDM=window.AUDM||{files:{},clips:{}};
let AC=null;const G={};
function audioInit(){
  if(AC)return;
  try{AC=new(window.AudioContext||window.webkitAudioContext)();
    G.master=AC.createGain();G.voice=AC.createGain();G.sfx=AC.createGain();G.music=AC.createGain();G.musicDuck=AC.createGain();
    G.voice.connect(G.master);G.sfx.connect(G.master);G.music.connect(G.musicDuck);G.musicDuck.connect(G.master);G.master.connect(AC.destination);
    applyVolumes();
    // keep the output device awake (HDMI/Bluetooth): inaudible constant tone
    const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=20;g.gain.value=.0008;o.connect(g).connect(G.master);o.start();
  }catch(e){AC=null}
}
function applyVolumes(){if(!AC)return;const v=st.vol;G.master.gain.value=v.master;G.voice.gain.value=v.voice*1.0;G.sfx.gain.value=v.sfx*.8;G.music.gain.value=v.music*.45}
const BUF=new Map();
function loadFile(key){
  const url=AUDM.files[key];if(!url)return Promise.resolve(null);
  if(!BUF.has(url))BUF.set(url,fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((res,rej)=>AC.decodeAudioData(a,res,rej))).catch(()=>null));
  return BUF.get(url);
}
function clipFor(v,text){const c=AUDM.clips[v+"|"+text];if(!c)return null;const g=`nar_g${st.grade}`;return c.find(x=>x[0]===g)||c[0]}
const VQ={q:[],cur:null,gen:0,
  say(who,text,o={}){return new Promise(res=>{
    const it={who,text,mask:o.mask,nosub:o.nosub,mode:o.mode||"queue",pri:o.pri??({nar:2,pip:1,vil:0}[who]),t:performance.now(),ttl:o.ttl??15000,res,gap:o.gap??160};
    if(it.mode==="bark"&&(this.cur||this.q.length))return res(false);
    if(it.mode==="replace"){this.q=this.q.filter(x=>x.pri>it.pri);if(this.cur)this.stop()}
    this.q.push(it);this.q.sort((a,b)=>b.pri-a.pri||a.t-b.t);this.pump()})},
  async pump(){
    if(this.cur||!this.q.length||paused)return;
    const it=this.q.shift(),g=this.gen;
    if(performance.now()-it.t>it.ttl){it.res(false);return this.pump()}
    this.cur=it;
    const c=AC?clipFor(it.who,it.text):null;
    const buf=c?await loadFile(c[0]):null;
    if(g!==this.gen){it.res(false);return}
    let disp=T.clean(it.text);$("#subs").classList.toggle("force",!buf&&it.who==="nar");
    if(it.nosub&&buf)disp="🎧 …";else if(it.mask){const re=new RegExp(it.mask.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");disp=disp.replace(re,"＿".repeat(Math.min(it.mask.length,10)))}
    showLine(it.who,disp,true);
    if(buf){
      const s=AC.createBufferSource(),gn=AC.createGain();s.buffer=buf;s.connect(gn).connect(G.voice);it.src=s;it.gn=gn;
      G.musicDuck.gain.setTargetAtTime(.35,AC.currentTime,.06);
      const dur=c[2];s.start(0,c[1],dur);this.arm(it,dur*1000+it.gap);
    }else{
      const dur=Math.min(5000,500+disp.length*55);this.arm(it,dur);
    }},
  arm(it,ms){clearTimeout(it.end);it.endAt=performance.now()+ms;it.rem=null;if(paused){it.rem=ms;return}it.end=setTimeout(()=>this.finish(it),ms)},
  hold(){const it=this.cur;if(it&&it.endAt&&it.rem==null){clearTimeout(it.end);it.rem=Math.max(0,it.endAt-performance.now())}this.pausedAt=performance.now()},
  unhold(){const d=performance.now()-(this.pausedAt||performance.now());this.q.forEach(x=>x.t+=d);const it=this.cur;if(it&&it.rem!=null){const r=it.rem;it.rem=null;it.endAt=performance.now()+r;it.end=setTimeout(()=>this.finish(it),r)}},
  finish(it){if(this.cur!==it)return;showLine(it.who,"",false);this.cur=null;if(!this.q.length&&AC)G.musicDuck.gain.setTargetAtTime(1,AC.currentTime,.3);it.res(true);this.pump()},
  stop(){const it=this.cur;if(!it)return;clearTimeout(it.end);try{it.gn.gain.setTargetAtTime(0,AC.currentTime,.02);it.src.stop(AC.currentTime+.08)}catch(e){}showLine(it.who,"",false);this.cur=null;it.res(false)},
  flush(){this.gen++;this.q.forEach(x=>x.res(false));this.q=[];this.stop();if(AC)G.musicDuck.gain.setTargetAtTime(1,AC.currentTime,.3)}
};
const say=(who,text,o)=>VQ.say(who,text,o);
function taunt(){if(st.opt.taunt!==false)say("vil",pick(VIL.laugh),{mode:"bark"});else anim(vil,"hop")}
let lastNar=null,lastNarO={};
function sayNar(text,o){lastNar=text;lastNarO=o&&(o.mask||o.nosub)?{mask:o.mask,nosub:o.nosub}:{};return say("nar",text,o)}
function showLine(who,text,on){
  if(who==="nar"){const s=$("#subs");s.textContent=text;s.classList.toggle("on",on&&!!text);return}
  const b=who==="vil"?$("#vb"):$("#pb");if(on){b.textContent=text;b.classList.add("on")}else b.classList.remove("on");
}

/* procedural sound effects */
function noiseBuf(d){const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;return b}
let NB=null;
function env(g,t0,a,d,v){g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+a);g.gain.exponentialRampToValueAtTime(.0005,t0+a+d)}
function tone(f,d,type,vol,when,slideTo){if(!AC)return;const t=AC.currentTime+(when||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+d);env(g,t,.005,d,vol||.2);o.connect(g).connect(G.sfx);o.start(t);o.stop(t+d+.05)}
function noise(d,f1,f2,vol,type,when,q){if(!AC)return;NB=NB||noiseBuf(1.5);const t=AC.currentTime+(when||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;fl.type=type||"bandpass";fl.Q.value=q||1;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2||f1,t+d);env(g,t,.01,d,vol||.3);s.connect(fl).connect(g).connect(G.sfx);s.start(t,Math.random());s.stop(t+d+.05)}
const PENTA=[523,587,659,784,880,1047,1175,1319,1568,1760,2093];
const sfx={
  ok(){[784,988,1319].forEach((f,i)=>{tone(f,.35,"triangle",.16,i*.07);tone(f*2,.25,"sine",.05,i*.07)})},
  bad(){tone(330,.22,"square",.07,0,250);tone(247,.38,"square",.07,.18,180)},
  whoosh(){noise(.45,400,3200,.35,"bandpass",0,1.2)},
  splat(){noise(.25,1800,300,.5,"lowpass");tone(140,.18,"sine",.3,0,60)},
  crack(){noise(.06,4000,4000,.35,"highpass");noise(.12,2500,900,.25,"bandpass",.03,3)},
  shatter(){for(let i=0;i<7;i++)tone(2000+Math.random()*3000,.12,"triangle",.05,i*.025);noise(.25,6000,2000,.2,"highpass")},
  pop(){tone(600,.08,"sine",.25,0,1400);noise(.05,3000,3000,.15,"highpass")},
  bonk(){tone(220,.25,"sine",.35,0,90)},
  ding(i){const f=PENTA[clamp(i||0,0,PENTA.length-1)];tone(f,.5,"sine",.18);tone(f*2.01,.3,"sine",.05)},
  click(){tone(900,.04,"square",.05)},
  beep(hi){tone(hi?1320:660,hi?.4:.18,"square",.07)},
  bells(){for(let i=0;i<6;i++)tone(2400+Math.random()*1600,.3,"sine",.06,i*.05)},
  raspberry(){noise(.5,180,120,.35,"lowpass",0,4);tone(90,.5,"sawtooth",.06,0,70)},
  freeze(){noise(.8,800,6000,.25,"highpass");for(let i=0;i<5;i++)tone(1500+i*400,.4,"sine",.04,i*.06)},
  star(i){tone(PENTA[(i||0)%PENTA.length]*1.5,.2,"sine",.12)},
  tumble(){noise(.6,300,120,.3,"lowpass",0,1)},
  whee(){tone(500,.5,"sine",.1,0,1200)},
  fanfare(){[523,659,784,1047].forEach((f,i)=>tone(f,.4,"triangle",.14,i*.12));tone(1047,.9,"triangle",.14,.5)}
};

/* music */
let musicSrc=null,musicName=null;
async function music(name){
  if(!AC||musicName===name)return;musicName=name;
  if(musicSrc){const m=musicSrc;try{m.g.gain.setTargetAtTime(0,AC.currentTime,.4);m.s.stop(AC.currentTime+1.5)}catch(e){}musicSrc=null}
  if(!name||!AUDM.files["music_"+name])return;
  const buf=await loadFile("music_"+name);if(!buf||musicName!==name)return;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;s.loop=name!=="win";g.gain.value=0;s.connect(g).connect(G.music);s.start();g.gain.setTargetAtTime(1,AC.currentTime,.8);musicSrc={s,g};
}

/* ---------- state ---------- */
const SAVEKEY="grumbleflake-v4";
const MIS=[
 {id:"slope",n:"Snowy Slopes",k:"Vocabulary",es:"Vocabulario",bg:"slope",x:14,y:76},
 {id:"village",n:"Frosty Village",k:"Listening",es:"Listening",bg:"village",x:41,y:64},
 {id:"cave",n:"Ice Cave",k:"Spelling",es:"Spelling",bg:"cave",x:55,y:46},
 {id:"sky",n:"Night Sky",k:"Grammar",es:"Gramática",bg:"night",x:69,y:27},
 {id:"castle",n:"Ice Castle",k:"Final battle",es:"Batalla final",bg:"castle",x:88,y:16}];
const TN=["Elves","Reindeer","Snowmen","Penguins"],TI=["🧝","🦌","⛄","🐧"],TF=["elves","reindeer","snowmen","penguins"];
const teamImg=(n,c)=>{const i=TN.indexOf(n);const f=i<0?"class":TF[i];return `<img class="tbadge ${c||""}" src="${RES(`img/team_${f}.webp`)}" alt="">`};
const S0=()=>({v:4,grade:3,nT:2,len:1,how:{},teams:[],done:[0,0,0,0,0],stars:[0,0,0,0,0],hp:100,mi:0,M:{},used:[],intro:0,pipAt:-1,unlock:0,words:[],scr:"start",
  vol:{master:.9,music:.6,voice:1,sfx:.8},opt:{subs:true,timers:true,mode:"normal",low:false,taunt:true,big:false,collab:false},seen:{}});
let st=S0(),paused=false,cleanupFns=[];
let draft={grade:3,nT:2,len:1};
function save(){try{
  if(st.scr!=="start"&&validGame(st)){localStorage.setItem(SAVEKEY,JSON.stringify(st));return}
  /* start screen (or no game): only preferences and history are written, never the game itself */
  const prev=loadSave();
  if(validGame(prev)){prev.vol=st.vol;prev.opt=st.opt;prev.seen=st.seen;localStorage.setItem(SAVEKEY,JSON.stringify(prev))}
  else if(prev&&prev.teams&&prev.teams.length){prev.vol=st.vol;prev.opt=st.opt;localStorage.setItem(SAVEKEY,JSON.stringify(prev))}
  else localStorage.setItem(SAVEKEY,JSON.stringify({v:4,vol:st.vol,opt:st.opt,seen:st.seen,grade:draft.grade,nT:draft.nT,len:draft.len}))
}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEKEY)||"null");return s&&s.v===4?s:null}catch(e){return null}}
function validGame(s){return !!(s&&Array.isArray(s.teams)&&s.teams.length&&s.teams.every(t=>t&&typeof t.n==="string"&&typeof t.s==="number")&&Array.isArray(s.done)&&s.done.length===5&&s.M&&typeof s.M==="object"&&s.grade>=1&&s.grade<=6&&s.nT===s.teams.length&&picksOK(s))}
function picksOK(s){const B=BANK[s.grade];if(!B)return false;for(const k in s.M){const M=s.M[k];if(!M||!Array.isArray(M.picks))return false;for(const p of M.picks)if(!p||!B[p.key]||!B[p.key][p.i])return false}return true}
const LENQ={1:[3,5,8],2:[2,6,10],3:[3,6,9],4:[4,8,12]};
const nQ=()=>(LENQ[st.nT]||LENQ[1])[st.len??1];
const modeMul=()=>({calm:1.35,normal:1,hard:.8})[st.opt.mode]||1;
const curTeam=()=>{const M=st.M[st.mi]||{};return st.teams[M.tOv!=null?M.tOv:teamFor(st.mi,M.qi||0)]};
function teamFor(mi,qi){return (mi+qi)%st.nT}
function award(pts,x,y,ti){const t=ti!=null?st.teams[ti]:curTeam();t.s+=pts;if(pts>0){floatPts(x??50,y??45,"+"+pts)}hud();save()}
function floatPts(x,y,t){const d=document.createElement("div");d.className="pts";d.textContent=t;d.style.left=x+"%";d.style.top=y+"%";stage.appendChild(d);setTimeout(()=>d.remove(),1300)}
function hitVillainHP(){st.hp=Math.max(0,st.hp-3);hud()}

/* ---------- characters ---------- */
const vil=$("#vil"),pip=$("#pip"),vilI=$("#vilI"),pipI=$("#pipI");
function anim(el,c){el.classList.remove("shake","hop");void el.offsetWidth;el.classList.add(c)}
function vMood(m){vilI.src=`img/${({hit:"hit",happy:"happy",cast:"cast"})[m]||"villain"}.webp`}
function pMood(m){pipI.src=`img/${({throw:"pipthrow",cheer:"pipcheer",frozen:"pipfrozen"})[m]||"pip"}.webp`}
function place(el,x,y,h){el.style.display="block";el.style.left=x+"%";el.style.top=y+"%";if(h)el.style.height=h+"%"}
function hideChr(){[vil,pip].forEach(e=>{e.style.display="none";e.style.transition=""})}
function bubbleAt(id,x,y){const b=$(id);b.style.left=x==null?"":x+"%";b.style.top=y==null?"":y+"%";b.style.right=x==null?"":"auto"}
function cheer(){pMood("cheer");anim(pip,"hop");setTimeout(()=>pMood(),1300)}

/* ---------- screens ---------- */
const setBg=n=>{$("#bg").style.backgroundImage=`url(${RES(`img/${n}.jpg`)})`};
function cleanup(){VQ.flush();nxResolve=null;{const M=st.M&&st.M[st.mi];if(M)delete M.tOv}lastNar=null;$("#turn").classList.remove("on");cleanupFns.splice(0).forEach(f=>{try{f()}catch(e){}});L.innerHTML="";L.onclick=null;L.onpointerdown=null;GAME=null;vil.style.zIndex="";pip.style.zIndex="";vil.classList.remove("melt");$("#res").classList.remove("on");$("#ov").classList.remove("on")}
function show(s,arg){
  if(s==="start"&&st.scr!=="start"&&validGame(st)){try{localStorage.setItem(SAVEKEY,JSON.stringify(st))}catch(e){}}
  cleanup();st.scr=s;stage.dataset.scr=s;hideChr();vMood();pMood();bubbleAt("#vb");bubbleAt("#pb");
  $("#bg").classList.toggle("drift",s==="start"||s==="map"||s==="win");
  $("#hud").style.display=(s==="map"||s.startsWith("m-"))?"flex":"none";
  $("#corner").style.display=(s==="win")?"flex":"none";
  if(s==="start")drawStart();else if(s==="map")drawMap();else if(s==="win")drawWin();else startMission(arg);
  save();
}
function hud(){
  $("#teams").innerHTML=st.teams.map((t,i)=>`<div class="team ${st.scr.startsWith("m-")&&st.teams.length>1&&t===curTeam()?"now":""}">${teamImg(t.n)}${esc(t.n)} <b>${t.s}</b></div>`).join("");
  $("#hp").style.width=st.hp+"%";$("#hpl").style.width=st.hp+"%";
  const M=st.M[st.mi];
  $("#hname").textContent=st.scr==="map"?`${st.grade}.º Primaria`:`${MIS[st.mi].n}${M&&st.mi!==4?` · ${Math.min(M.qi+1,M.picks.length)}/${M.picks.length}`:""}`;
}

/* start */
let introPlayed=0,introDone=0;
function drawStart(){
  setBg("cover");music("map");
  const sv=loadSave();
  L.innerHTML=`<style>
  .stp{position:absolute;left:3%;top:4%;width:46%;padding:1.8cqw 2.3cqw;display:flex;flex-direction:column;gap:.55cqw}
  .stp h1{margin:0;font-size:4.6cqw;line-height:.98;color:var(--red)}
  .stp h1 span{display:block;color:#2b5fa8;font-size:3cqw}
  .stp p{margin:0;font-size:1.55cqw}
  .lab{font-size:1.5cqw;font-weight:800;margin-top:.3cqw}
  .pick{display:flex;gap:.6cqw;flex-wrap:wrap}
  .pick button{background:#fff;border:.25cqw solid #9cc9e6;border-radius:1cqw;font-size:1.9cqw;font-weight:800;min-width:5.2cqw;padding:.1cqw 1cqw;display:flex;align-items:center;gap:.4cqw}
  .pick button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
  .stp .go{margin-top:.5cqw;font-size:3cqw}
  .stp .row2{display:flex;gap:.8cqw;align-items:stretch}
  .stp .row2 #go{flex:1.55}
  .stp .row2 #cont{flex:1;font-size:2.4cqw;padding-left:1cqw;padding-right:1cqw;white-space:nowrap}
  .sndon{position:absolute;right:3%;bottom:5%;z-index:30;font-size:1.7cqw;font-weight:800;background:rgba(255,255,255,.95);border-radius:2cqw;padding:.6cqw 1.4cqw;box-shadow:0 .3cqw 0 rgba(0,0,0,.2);animation:pulse 1.4s ease-in-out infinite}
  @keyframes pulse{50%{transform:scale(1.06)}}
  .stfoot{display:flex;justify-content:space-between;align-items:center;font-size:1.35cqw}
  .stfoot b{color:var(--red)}
  .stfoot button{text-decoration:underline;font-weight:800;font-size:1.35cqw}
  </style>
  <div class="stp panel">
    <h1 class="t">Grumbleflake's<span>Frozen Christmas</span></h1>
    <p>The ice goblin Grumbleflake has frozen every present! Help Pip the penguin cross the map, win five English challenges and save Christmas.</p>
    <div class="lab">Curso</div><div class="pick" id="grades">${[1,2,3,4,5,6].map(g=>`<button aria-pressed="${draft.grade===g}" data-g="${g}">${g}.º</button>`).join("")}</div>
    <div class="lab">Equipos</div><div class="pick" id="tn">${[1,2,3,4].map(n=>`<button aria-pressed="${draft.nT===n}" data-n="${n}">${n===1?"Toda la clase":n}</button>`).join("")}</div>
    <div class="lab">Duración</div><div class="pick" id="ln">${["Exprés (~20 min)","Normal (~35 min)","Larga (~50 min)"].map((n,i)=>`<button aria-pressed="${draft.len===i}" data-l="${i}">${n}</button>`).join("")}</div>
    <div class="row2"><button class="btn go" id="go">Start the adventure!</button>${validGame(sv)&&sv.scr!=="win"?`<button class="btn gold go" id="cont">Continuar</button>`:""}</div>${sv&&sv.teams&&sv.teams.length&&!validGame(sv)?`<p style="font-size:1.3cqw;margin:.4cqw 0 0">La partida guardada no es compatible con esta versión y no se puede continuar. Sigue guardada hasta que empecéis una aventura nueva.</p>`:""}
    <div class="stfoot"><span>Un juego de <b>@dosvecesmaestro</b></span><span><button id="fs">Pantalla completa</button> · <button id="gd">Guía docente</button> · <button id="cr">Créditos</button></span></div>
  </div>${introPlayed?"":`<button class="sndon" id="snd">🔊 Toca para escuchar</button>`}`;
  place(vil,66,22,72);place(pip,50,56,40);bubbleAt("#vb",58,9);bubbleAt("#pb",43,44);
  $("#vb").textContent=T.clean(VIL.intro);$("#vb").classList.add("on");
  $("#pb").textContent="Please help me save Christmas!";setTimeout(()=>$("#pb").classList.add("on"),900);
  const startIntro=()=>{if(introPlayed)return;introPlayed=1;audioInit();if(AC&&AC.state!=="running")AC.resume().catch(()=>{});
    const b=$("#snd");if(b)b.remove();music("map");
    say("vil",VIL.intro,{ttl:30000});say("pip",PIP.intro,{ttl:30000}).then(ok=>{if(ok)introDone=1})};
  L.addEventListener("pointerdown",startIntro,{once:true});
  $("#grades").onclick=e=>{const b=e.target.closest("button");if(!b)return;draft.grade=+b.dataset.g;$$("#grades button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  $("#tn").onclick=e=>{const b=e.target.closest("button");if(!b)return;draft.nT=+b.dataset.n;$$("#tn button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  $("#ln").onclick=e=>{const b=e.target.closest("button");if(!b)return;draft.len=+b.dataset.l;$$("#ln button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  $("#go").onclick=()=>begin(false);
  if($("#cont"))$("#cont").onclick=()=>begin(true);
  $("#fs").onclick=fullscreen;$("#gd").onclick=guide;$("#cr").onclick=credits;
}
async function begin(resume){
  audioInit();if(AC&&AC.state!=="running")AC.resume().catch(()=>{});
  const prev=loadSave();
  if(resume){if(!validGame(prev)){show("start");return}const vol=st.vol,opt=st.opt;st=prev;st.vol=vol;st.opt=opt;st.opt=Object.assign(S0().opt,st.opt);st.how=st.how||{};st.len=st.len??1}
  else{const g=draft.grade,n=draft.nT,l=draft.len,vol=st.vol,opt=st.opt;st=S0();st.grade=g;st.nT=n;st.len=l;st.vol=vol;st.opt=opt;st.seen=(prev&&prev.seen)||{};Object.keys(st.seen).forEach(k=>{if(k.startsWith("how-"))delete st.seen[k]});st.teams=n===1?[{n:"The class",s:0}]:TN.slice(0,n).map(x=>({n:x,s:0}))}
  for(const k in st.M){const M=st.M[k];if(M){delete M.tOv;delete M.busy}}
  applyOpts();
  // loading
  $("#ovc").innerHTML=`<h2 class="t">Loading...</h2><div class="bar" style="width:40cqw;height:2.4cqw"><i class="val" id="ld" style="width:0"></i></div>`;$("#ov").classList.add("on");
  let p1=0,p2=0;const upd=()=>{const e=$("#ld");if(e)e.style.width=((p1+p2)/2*100)+"%"};
  const files=[`nar_g${st.grade}`,"pip","vil",...Object.keys(AUDM.files).filter(k=>k.startsWith("music_"))];
  let n=0;
  await Promise.all([loadImages(p=>{p1=p;upd()}),AC?Promise.all(files.map(f=>loadFile(f).then(()=>{n++;p2=n/files.length;upd()}))):Promise.resolve(p2=1)]);
  $("#ov").classList.remove("on");sfx.fanfare();
  show(resume&&st.done.every(Boolean)?"win":(resume&&st.scr==="win"?"win":"map"));
}

/* map */
function drawMap(){
  setBg("map");music("map");hud();
  const nx=st.done.indexOf(0);
  L.innerHTML=`<style>
  .stn{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;z-index:10}
  .ring{width:6.4cqw;height:6.4cqw;border-radius:50%;border:.5cqw solid #fff;background:rgba(10,40,80,.6);display:grid;place-items:center;font:2.8cqw "Lilita One",sans-serif;color:#fff;box-shadow:0 0 0 .3cqw rgba(0,0,0,.2)}
  .stn.next .ring{background:var(--red);border-color:var(--gold);animation:pulse 1.2s ease-in-out infinite}
  .stn.done .ring{background:var(--ok)}
  .stn:disabled{cursor:default}.stn:disabled:not(.done) .ring{opacity:.7}
  @keyframes pulse{50%{box-shadow:0 0 0 1.4cqw rgba(255,198,41,.35);transform:scale(1.1)}}
  .plate{margin-top:.4cqw;background:rgba(255,255,255,.94);border-radius:.9cqw;padding:.1cqw 1cqw;text-align:center;font-size:1.6cqw;font-weight:800;white-space:nowrap;line-height:1.1}
  .plate small{display:block;font-size:1.3cqw;color:#2b5fa8}
  .stn.next .plate{background:var(--gold)}
  .maptitle{position:absolute;left:3%;top:10%;padding:.8cqw 1.6cqw;max-width:34cqw}
  .maptitle h2{margin:0;font-size:2.8cqw;color:var(--red);line-height:1}
  .maptitle p{margin:.2cqw 0 0;font-size:1.5cqw}
  </style>`+MIS.map((m,i)=>{const open=i===nx||st.unlock||st.M[i]&&!st.done[i];const stars=st.done[i]?`<span class="stars">${[0,1,2].map(k=>`<img src="${EMO["⭐"]}" class="${k<st.stars[i]?"on":""}" alt="">`).join("")}</span>`:m.es;
    return `<button class="stn ${st.done[i]?"done":i===nx?"next":""}" style="left:${m.x}%;top:${m.y}%" data-m="${i}" ${open&&!st.done[i]?"":"disabled"} aria-label="${m.n}"><span class="ring">${st.done[i]?"✓":i+1}</span><span class="plate">${m.n}<small>${stars}</small></span></button>`}).join("")+
    (st.done.every(Boolean)?`<div class="maptitle panel"><h2 class="t">All 5 presents saved!</h2><button class="btn gold" id="toWin" style="font-size:2cqw;margin-top:.5cqw">🏆 Ver resultados</button></div>`:`<div class="maptitle panel"><h2 class="t">${st.done.filter(Boolean).length} of 5 presents saved</h2><p>Touch the glowing place to start the next challenge.</p></div>`);
  const to=MIS[nx<0?4:nx],from=st.pipAt<0?{x:5,y:82}:MIS[st.pipAt];
  pip.style.transition="none";place(pip,from.x-3,from.y-18,15);void pip.offsetWidth;pip.style.transition="left 1.4s ease-in-out,top 1.4s ease-in-out";
  setTimeout(()=>place(pip,to.x-3,to.y-18,15),250);st.pipAt=nx<0?4:nx;
  place(vil,86,46,34);bubbleAt("#vb",64,36);bubbleAt("#pb",clamp(to.x-6,2,70),clamp(to.y-34,12,70));
  $("#vb").classList.remove("on");$("#pb").classList.remove("on");
  if(!st.intro){st.intro=1;if(introDone){say("vil",pick(VIL.map),{ttl:15000});say("pip",PIP.go,{ttl:15000})}else{say("vil",VIL.intro,{ttl:30000});say("pip",PIP.intro,{ttl:30000})}}else say("vil",pick(VIL.map),{mode:"bark"});
  L.onclick=e=>{if(e.target.closest("#toWin")){show("win");return}const b=e.target.closest(".stn");if(!b||b.disabled)return;sfx.ok();st.mi=+b.dataset.m;show("m-"+MIS[st.mi].id,st.mi)};
}

/* ---------- missions ---------- */
function poolFor(mi){
  const B=BANK[st.grade],key=[ "vocab","listen","spell",B.qa?"qa":"gram","boss"][mi];
  return B[key].map((x,i)=>({x,i,key}));
}
function headword(it){const x=it.x;return it.key==="vocab"?x[0].toLowerCase():it.key==="spell"?x[0].toLowerCase():null}
function buildPicks(mi){
  const pool=shuffle(poolFor(mi)),used=new Set(st.used),seen=st.seen[st.grade+"-"+mi]||[];
  // prefer items not seen in previous games, and headwords not used in this game
  pool.sort((a,b)=>(seen.includes(a.i)-seen.includes(b.i))||((used.has(headword(a)))-(used.has(headword(b)))));
  const n=mi===4?pool.length:Math.min(pool.length,nQ());
  const picks=pool.slice(0,n);
  picks.forEach(p=>{const h=headword(p);if(h)st.used.push(h)});
  st.seen[st.grade+"-"+mi]=[...new Set(seen.concat(picks.map(p=>p.i)))].slice(-Math.floor(pool.length*.7));
  return picks.map(p=>({key:p.key,i:p.i}));
}
function item(M,k){const p=M.picks[k];return {key:p.key,x:BANK[st.grade][p.key][p.i]}}
function startMission(mi){
  const m=MIS[mi];setBg(m.bg);
  if(!st.M[mi]||st.M[mi].fin)st.M[mi]={picks:buildPicks(mi),qi:0,ok:0,help:0,n:0,tries:0};
  hud();
  const g=GAMES[m.id];g.start(st.M[mi]);
}
function nextTurnBanner(){
  if(st.nT<2)return Promise.resolve();
  const t=curTeam();const b=$("#turn");b.innerHTML=`${teamImg(t.n,"big")} ${esc(t.n)}`;b.classList.remove("on");void b.offsetWidth;b.classList.add("on");
  hud();return say("pip",PIP.teams[t.n]);
}
/* result panel: returns a promise resolved by the Next button (or N/Enter) */
let nxResolve=null;
function showResult(ok,html){
  $("#rt").innerHTML=html;$("#res").className="panel "+(ok?"ok":"no")+" on";
  return new Promise(r=>{nxResolve=r;setTimeout(()=>$("#nx").focus(),300)});
}
$("#nx").onclick=()=>{if(nxResolve){const r=nxResolve;nxResolve=null;$("#res").classList.remove("on");sfx.click();r()}};
function feedback(ok,right,opts={}){
  // voice: villain bark + Pip, queued (never cut). Returns promise when Next is pressed.
  if(ok){sfx.ok();say("vil",pick(VIL.ouch),{mode:"bark"});const p=pick(PIP.ok);say("pip",p);cheer();if(opts.after)opts.after()}
  else{sfx.bad();taunt();const p=pick(PIP.no);if(opts.after)opts.after();say("pip",p);}
  const who=opts.team!=null?st.teams[opts.team]:lastTeamIdx!=null&&st.teams[lastTeamIdx]?st.teams[lastTeamIdx]:curTeam();
  const ex=opts.explain?`<div class="why">${opts.explain}</div>`:"";
  const msg=ok?`${opts.help?"Correct, with a little help!":pick(["Brilliant!","Well done!","Great job!","Fantastic!","Correct!"])}${st.nT>1&&opts.pts?` <small>+${opts.pts} for the ${esc(who.n)}</small>`:""}${ex}`:`The answer is: <b>${right}</b>${ex}<small>${pick(["Never mind!","Good try!","Keep going!"])}</small>`;
  return showResult(ok,msg);
}
/* record one answered question atomically: points, counters and progress together (#5) */
let lastTeamIdx=null;
function record(M,res,pts,x,y){if(M.busy===M.qi)return false;M.busy=M.qi;lastTeamIdx=st.teams.indexOf(curTeam());if(pts)award(pts,x,y);M.n=(M.n||0)+1;if(res==="ok")M.ok++;else if(res==="help")M.help=(M.help||0)+1;M.qi++;save();hud();return true}
async function missionComplete(mi){
  const M=st.M[mi];
  if(mi<4&&!M.rescued&&(M.ok||0)+(M.help||0)===0){const done=await rescueRound(mi);if(!done)return;M.rescued=done==="skip"?"skip":1}
  M.fin=1;st.done[mi]=1;
  const n=Math.max(1,M.n||M.picks.length),ratio=(M.ok+(M.help||0)*.5)/n;st.stars[mi]=Math.max(st.stars[mi],ratio>=.99?3:ratio>=.6?2:ratio>0?1:0);
  st.hp=Math.max(0,100-st.done.filter(Boolean).length*20);hud();save();
  const last=!st.done.includes(0);
  sfx.fanfare();say("pip",last?PIP.win:PIP.free);
  $("#ovc").innerHTML=`<img class="big" src="${RES("img/pipcheer.webp")}" alt=""><h2 class="t">${last?"All presents are saved!":"We saved a present!"}</h2><p>${MIS[mi].n}: ${M.ok}/${M.n||M.picks.length} correct${M.help?` · ${M.help} with help`:""}${mi===4?` · ${emoImg("❤️","emo")} ${M.hearts} left`:""}${M.rescued==="skip"?` · rescue round skipped (teacher)`:M.rescued?` · rescue round ✓`:""}</p><span class="stars" style="font-size:4cqw">${[0,1,2].map(k=>`<img src="${EMO["⭐"]}" class="${k<st.stars[mi]?"on":""}" alt="">`).join("")}</span><button class="btn gold" id="ovb">${last?"Save Christmas!":"Back to the map"}</button>`;
  $("#ov").classList.add("on");
  $("#ovb").onclick=()=>{$("#ov").classList.remove("on");show(last?"win":"map")};
}

/* ---------- rescue round (#16): 2 guided questions before the present is freed ---------- */
function rescueRound(mi){return new Promise(async res=>{
  const g=st.grade,listenOK=v=>g<=2&&!!clipFor("nar",T.find(g,v));
  let pool=BANK[g].vocab.filter(v=>v[1]&&EMO[v[1]]);if(g<=2){const a=pool.filter(listenOK);if(a.length>=2)pool=a}
  const V=shuffle(pool).slice(0,2);let k=0,finished=false;
  say("pip",PIP.rescue);
  const askR=()=>{const v=V[k],lis=listenOK(v),opts=shuffle([v,...shuffle(BANK[g].vocab.filter(o=>o[0]!==v[0]&&o[1]&&EMO[o[1]]&&o[1]!==v[1])).slice(0,2)]);let miss=0;
    $("#ovc").innerHTML=`<h2 class="t">Rescue round ${k+1}/2</h2><p style="font-size:1.8cqw">${lis?"Listen and touch the picture.":"What is it?"}</p>${lis?`<button class="say" id="rl">${SPK} Listen</button>`:`<div class="qe">${emoImg(v[1])}</div>`}
      <div class="row" id="ro">${opts.map((o,i)=>`<button class="cry" data-i="${i}" style="min-width:16cqw">${lis?emoImg(o[1]):esc(o[0])}</button>`).join("")}</div>
      <button class="btn ghost" id="rs" style="font-size:1.3cqw">Saltar (docente)</button>`;
    $("#ov").classList.add("on");
    const pr=lis?T.find(g,v):null;if(pr){sayNar(pr);$("#rl").onclick=()=>sayNar(pr,{mode:"replace"})}
    let locked=false;const myK=k;
    $("#ro").onclick=async e=>{const b=e.target.closest(".cry");if(!b||locked||b.disabled)return;const i=+b.dataset.i;
      if(opts[i][0]===v[0]){locked=true;$$("#ro .cry").forEach(x=>x.disabled=true);b.classList.add("okk");sfx.ok();cheer();say("pip",pick(PIP.ok));await sleep(1100);if(finished||k!==myK)return;k++;if(k<V.length)askR();else{finished=true;$("#ov").classList.remove("on");res(true)}}
      else{miss++;b.classList.add("bad");b.disabled=true;sfx.bonk();const c=[...$$("#ro .cry")].find(x=>opts[+x.dataset.i][0]===v[0]);c&&c.classList.add("hintb")}};
    $("#rs").onclick=()=>{if(finished)return;finished=true;$("#ov").classList.remove("on");res("skip")}};
  askR()})}

/* ---------- win ---------- */
function drawWin(){
  setBg("cover");music("win");vMood("happy");
  const r=st.teams.slice().sort((a,b)=>b.s-a.s),top=r.filter(t=>t.s===r[0].s);
  const words=[...new Set(st.used)].slice(0,40);
  L.innerHTML=`<style>
  .wp{position:absolute;left:3%;top:5%;width:47%;max-height:90%;overflow:auto;padding:1.8cqw 2.4cqw;display:flex;flex-direction:column;gap:.7cqw}
  .wp h1{margin:0;font-size:4.8cqw;line-height:1;color:var(--red)}
  .rank div{display:flex;justify-content:space-between;align-items:center;background:#eef7ff;border-radius:1cqw;padding:.2cqw 1.4cqw;font-size:2.4cqw;font-weight:800;margin:.35cqw 0}
  .rank div.lead{background:var(--gold)}
  .wp p{margin:0;font-size:1.7cqw}
  .wrd{font-size:1.5cqw;color:#2b5fa8}
  .conf{position:absolute;top:-4%;width:1.2cqw;height:1.8cqw;z-index:31;animation:cf linear forwards}
  @keyframes cf{to{transform:translateY(62cqw) rotate(720deg)}}
  .mst{display:flex;gap:.8cqw;flex-wrap:wrap;font-size:1.4cqw}
  .mst span{background:#f3f8ff;border-radius:.8cqw;padding:.1cqw .7cqw}
  </style>
  <div class="wp panel"><h1 class="t">Christmas is saved!</h1>
   <div class="rank">${r.map((t,i)=>`<div class="${t.s===r[0].s?"lead":""}"><span style="display:flex;align-items:center;gap:.8cqw">${t.s===r[0].s&&st.teams.length>1?"🏆 ":""}${teamImg(t.n,"rk")}${esc(t.n)}</span><span>${t.s}</span></div>`).join("")}</div>
   <p>${st.teams.length>1?(top.length===st.teams.length?"It's a tie! Everybody wins!":top.length>1?`It's a tie! The ${top.map(t=>esc(t.n)).join(" and the ")} win!`:`The ${esc(r[0].n)} win!`):"Well done, everybody!"} Grumbleflake is not grumpy any more.</p>
   <div class="mst">${MIS.map((m,i)=>`<span>${m.n} ${"★".repeat(st.stars[i])}${"☆".repeat(3-st.stars[i])}</span>`).join("")}</div>
   <details class="wrd"><summary>Palabras practicadas (${words.length})</summary>${esc(words.join(", "))}</details>
   <div style="display:flex;gap:1cqw;align-items:center"><button class="btn gold" id="again">Play again</button><span style="font-size:1.4cqw">Un juego de <b style="color:var(--red)">@dosvecesmaestro</b></span></div></div>`;
  place(vil,52,24,72);place(pip,76,46,50);pMood("cheer");bubbleAt("#vb",56,10);bubbleAt("#pb",74,34);
  const cols=["#d01f3c","#ffc629","#1f8a5b","#2b6fd6","#fff"];
  if(!st.opt.low)for(let i=0;i<70;i++){const c=document.createElement("i");c.className="conf";c.style.left=Math.random()*100+"%";c.style.background=cols[i%5];c.style.animationDuration=(2.5+Math.random()*3)+"s";c.style.animationDelay=Math.random()*2+"s";L.appendChild(c)}
  sfx.fanfare();say("vil",VIL.end);say("pip",PIP.end);
  $("#again").onclick=()=>{if(confirmBox("¿Empezar una partida nueva? Se borrarán los puntos.",()=>show("start")));};
}

/* ---------- overlays: guide, credits, confirm ---------- */
function confirmBox(msg,yes){
  $("#ovc").innerHTML=`<p style="font-size:2.2cqw">${esc(msg)}</p><div class="row"><button class="btn" id="cy">Sí</button><button class="btn ghost" id="cn">No</button></div>`;
  $("#ov").classList.add("on");$("#cy").onclick=()=>{$("#ov").classList.remove("on");yes()};$("#cn").onclick=()=>$("#ov").classList.remove("on");
}
function guide(){
  $("#ovc").innerHTML=`<h2 class="t">Guía para el docente</h2><div style="text-align:left;font-size:1.55cqw;line-height:1.35">
  <p style="font-size:1.55cqw">Proyecta el juego en la pizarra digital, elige curso y equipos y pulsa «Start». Los equipos responden por turnos (empieza un equipo distinto en cada misión). En cada partida salen preguntas al azar de un banco de unas 15 por misión, sin repetir palabras.</p>
  <ul style="margin:.4cqw 0;padding-left:2.4cqw">
  <li><b>Snowboard (vocabulario):</b> Pip baja la pista. Tocad el carril (izquierda, centro, derecha) o usad las flechas para pasar por la puerta correcta. Las tres opciones también aparecen arriba con su color y forma.</li>
  <li><b>Bolas de nieve (listening):</b> escuchad la frase. Después, tocad la ventana correcta o, desde 3.º, arrastrad hacia atrás desde Pip como un tirachinas y soltad.</li>
  <li><b>Cueva de hielo (spelling):</b> escuchad la palabra y romped los bloques en orden (también con el teclado: en esta prueba las letras escriben, usad Esc para el menú). La palabra no aparece escrita: el botón «💡 Pista» ilumina el bloque siguiente. Desde 3.º hay letras trampa.</li>
  <li><b>Trineo (gramática):</b> moved el trineo arriba y abajo (tocando la pantalla o con las flechas) para atrapar el globo con la palabra que falta.</li>
  <li><b>Castillo (batalla final):</b> responded antes de que Grumbleflake lance su bola de hielo. Todos los equipos juegan el mismo número de turnos. Si os quedáis sin corazones, recuperáis los corazones y Grumbleflake recupera un poco de energía.</li></ul>
  <p style="font-size:1.55cqw">Si una misión termina sin ningún acierto, hay una <b>ronda de rescate</b> guiada de 2 preguntas antes de liberar el regalo. «Aciertos» cuentan solo a la primera; lo resuelto tras un fallo aparece como «con ayuda». En la escucha, la frase no sale en los subtítulos: el botón «Text» la muestra si el docente lo decide.</p>
  <p style="font-size:1.55cqw">El botón ⚙ abre el menú del docente: pausa, volumen, saltar pregunta, repetir audio, sumar o quitar puntos, dificultad, modo sin prisas (pistas y globos quietos hasta que pulséis ▶), burlas del villano, letra grande para proyectar y subtítulos. Idea para que participen todos: que cada alumno escriba su respuesta en una pizarrita antes de que el portavoz la diga. La partida se guarda sola en este navegador.</p></div>
  <button class="btn" id="gc">Cerrar</button>`;
  $("#ov").classList.add("on");$("#gc").onclick=()=>$("#ov").classList.remove("on");
}
function credits(){
  $("#ovc").innerHTML=`<h2 class="t">Créditos</h2><div style="text-align:left;font-size:1.45cqw;line-height:1.35">
  <p style="font-size:1.45cqw"><b>Grumbleflake's Frozen Christmas</b> · un juego de @dosvecesmaestro para repasar inglés en Primaria. Uso libre en el aula, sin fines comerciales.</p>
  <p style="font-size:1.45cqw">Ilustraciones generadas con IA (Canva). Voces y música generadas con IA (ElevenLabs). Iconos: Twemoji (CC BY 4.0). Tipografías: Baloo 2 y Lilita One (SIL Open Font License).</p>
  <p style="font-size:1.45cqw">Privacidad: el juego no recoge ningún dato. El progreso solo se guarda en este navegador.</p></div><button class="btn" id="gc">Cerrar</button>`;
  $("#ov").classList.add("on");$("#gc").onclick=()=>$("#ov").classList.remove("on");
}
function fullscreen(){try{const p=document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen();p&&p.catch&&p.catch(()=>{})}catch(e){}}

/* ---------- teacher menu ---------- */
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;stage.appendChild(d);setTimeout(()=>d.remove(),3200)}
function applyOpts(){stage.classList.toggle("bigtxt",!!st.opt.big);stage.classList.toggle("collab",!!st.opt.collab);stage.classList.toggle("nosubs",!st.opt.subs);stage.classList.toggle("lowfx",!!st.opt.low);applyVolumes()}
function openMenu(){
  $("#vMaster").value=st.vol.master;$("#vMusic").value=st.vol.music;$("#vVoice").value=st.vol.voice;$("#vSfx").value=st.vol.sfx;
  $("#oSubs").checked=st.opt.subs;$("#oTaunt").checked=st.opt.taunt!==false;$("#oBig").checked=!!st.opt.big;$("#oCol").checked=!!st.opt.collab;$("#oTimers").checked=st.opt.timers;$("#oMode").value=st.opt.mode;$("#oLow").checked=st.opt.low;
  $("#mTeams").innerHTML=st.teams.map((t,i)=>`<div>${esc(t.n)} <b>${t.s}</b><button data-t="${i}" data-d="-10">−10</button><button data-t="${i}" data-d="10">+10</button></div>`).join("")||"—";
  $("#mPause").textContent=userPause?"Reanudar":"Pausar";
  $("#menu").classList.add("on");setPaused(true,true);
}
let userPause=false;
function closeMenu(){$("#menu").classList.remove("on");if(!userPause)setPaused(false);else $("#paused").classList.add("on")}
function setPaused(p,silent){const was=paused;paused=p;$("#paused").classList.toggle("on",p&&!silent);if(AC){p?AC.suspend():AC.resume()}if(p&&!was)VQ.hold();if(!p&&was){VQ.unhold();VQ.pump()}}
["vMaster","vMusic","vVoice","vSfx"].forEach(id=>$("#"+id).oninput=e=>{st.vol[{vMaster:"master",vMusic:"music",vVoice:"voice",vSfx:"sfx"}[id]]=+e.target.value;applyVolumes();save()});
$("#oSubs").onchange=e=>{st.opt.subs=e.target.checked;applyOpts();save()};
$("#oTimers").onchange=e=>{st.opt.timers=e.target.checked;save();if(st.scr.startsWith("m-"))toast("El modo sin prisas se aplicará al empezar la siguiente misión.")};
$("#oMode").onchange=e=>{st.opt.mode=e.target.value;save();if(st.scr.startsWith("m-"))toast("La dificultad se aplicará al empezar la siguiente misión.")};
$("#oTaunt").onchange=e=>{st.opt.taunt=e.target.checked;save()};
$("#oBig").onchange=e=>{st.opt.big=e.target.checked;applyOpts();save()};
$("#oCol").onchange=e=>{st.opt.collab=e.target.checked;applyOpts();save()};
$("#mResetSeen").onclick=()=>{st.seen={};save();toast("Historial de preguntas borrado.")};
$("#oLow").onchange=e=>{st.opt.low=e.target.checked;applyOpts();save()};
$("#mTeams").onclick=e=>{const b=e.target.closest("button");if(!b)return;st.teams[+b.dataset.t].s+=+b.dataset.d;hud();save();openMenu()};
$("#mClose").onclick=closeMenu;
$("#mPause").onclick=()=>{userPause=!userPause;$("#menu").classList.remove("on");if(userPause)setPaused(true);else setPaused(false)};
$("#paused").onclick=()=>{userPause=false;setPaused(false)};
$("#mReplay").onclick=()=>{closeMenu();replay()};
$("#mSkip").onclick=()=>{closeMenu();if(GAME&&GAME.skip)GAME.skip()};
$("#mRestart").onclick=()=>{closeMenu();if(st.scr.startsWith("m-")){delete st.M[st.mi];show(st.scr,st.mi)}};
$("#mUnlock").onclick=()=>{st.unlock=1;closeMenu();if(st.scr==="map")show("map")};
$("#mFull").onclick=()=>{fullscreen()};
$("#mExit").onclick=()=>{$("#menu").classList.remove("on");setPaused(false);confirmBox("¿Salir al inicio? La partida queda guardada y podrás continuarla.",()=>show("start"))};
$("#gear").onclick=openMenu;$("#gear2").onclick=openMenu;
$("#toMap").onclick=()=>{if(st.scr==="map")return;confirmBox("¿Volver al mapa? La misión queda guardada donde la dejasteis.",()=>show("map"))};
function replay(){if(lastNar)say("nar",lastNar,Object.assign({mode:"replace"},lastNarO))}
let muted=false;
document.addEventListener("keydown",e=>{
  if(e.target.tagName==="INPUT"||e.target.tagName==="SELECT")return;
  const k=e.key.toLowerCase();
  if(GAME&&GAME.letters&&GAME.letters()&&/^[a-z]$/.test(k)&&!e.ctrlKey&&!e.altKey&&!e.metaKey){if(!paused)GAME.key(e);return}
  if(k==="escape"){$("#menu").classList.contains("on")?closeMenu():openMenu();return}
  if(k==="p"){userPause=!paused;setPaused(userPause);return}
  if(k==="m"){muted=!muted;if(G.master)G.master.gain.value=muted?0:st.vol.master;return}
  if(k==="r"){replay();return}
  if((k==="n"||k==="enter")&&nxResolve){e.preventDefault();$("#nx").click();return}
  if(k==="enter"&&$("#ov").classList.contains("on")){const b=$("#ovc .btn");if(b&&document.activeElement!==b){e.preventDefault();b.click()}return}
  if(GAME&&GAME.key&&!paused)GAME.key(e);
});
let GAME=null;const GAMES={};

/* audio safety net: browsers can leave the audio context suspended; any touch or key wakes it up */
/* iPhone/iPad: Web Audio only starts inside a real tap (touchend/click), and the silent switch mutes it
   unless the page also plays an <audio> element. Unlock on every gesture until it runs. */
let silentEl=null;
function wakeAudio(){
  try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}
  if(!silentEl){try{silentEl=new Audio("data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAVAAAJSAAeHh4eKioqKio1NTU1NUBAQEBAS0tLS1dXV1dXYmJiYmJtbW1tbXh4eHiEhISEhI+Pj4+PmpqampqlpaWlsbGxsbG8vLy8vMfHx8fH0tLS0t7e3t7e6enp6en09PT09P////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAYeAAAAAAAACUieDypYAAAAAAD/+xDEAAPAAAGkAAAAIAAANIAAAARMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EsQpg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EMRTg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//sSxH0DwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//sQxKcDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFX/+xLE0IPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFX/+xDE1gPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EsTVg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EMTWA8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//sSxNWDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//sQxNYDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFX/+xLE1YPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFX/+xDE1gPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EsTVg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EMTWA8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//sSxNWDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQxNYDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xLE1YPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xDE1gPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EsTVg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EMTWA8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");silentEl.loop=true;silentEl.setAttribute("playsinline","");silentEl.volume=0.01}catch(e){}}
  if(silentEl&&silentEl.paused){const p=silentEl.play();p&&p.catch&&p.catch(()=>{})}
  if(!AC)audioInit();
  if(AC&&AC.state!=="running"&&!paused){AC.resume().catch(()=>{});try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}
}
["pointerdown","touchstart","touchend","mousedown","click","keydown"].forEach(ev=>document.addEventListener(ev,wakeAudio,true));
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&silentEl&&!paused){const p=silentEl.play();p&&p.catch&&p.catch(()=>{})}});
setInterval(()=>{const chip=$("#sndchip");const bad=AC&&AC.state!=="running"&&!paused&&st.scr!=="start";if(bad&&!chip){const c=document.createElement("button");c.id="sndchip";c.className="sndon";c.style.cssText="position:absolute;right:3%;bottom:5%;z-index:45";c.textContent="🔇 Toca aquí para activar el sonido";c.onclick=()=>{AC.resume().catch(()=>{});c.remove()};stage.appendChild(c)}else if(!bad&&chip)chip.remove()},1000);
/* snow */
$("#snow").innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${(i*2.83)%100}%;animation-duration:${8+(i*1.7)%9}s;animation-delay:-${(i*1.3)%14}s;transform:scale(${.5+(i%4)*.25})"></i>`).join("");

/* boot */
window.addEventListener("load",()=>{
  const sv=loadSave();if(sv){st.vol=sv.vol||st.vol;st.opt=Object.assign(S0().opt,sv.opt||{});st.seen=sv.seen||{};draft={grade:sv.grade||3,nT:sv.nT||2,len:sv.len??1}}
  applyOpts();loadImages();show("start");
  if(innerWidth<700){$("#ovc").innerHTML=`<p style="font-size:3cqw">Este juego está pensado para la pizarra digital o un ordenador. Gira el móvil o usa una pantalla grande.</p><button class="btn" id="gc">Vale</button>`;$("#ov").classList.add("on");$("#gc").onclick=()=>$("#ov").classList.remove("on")}
});

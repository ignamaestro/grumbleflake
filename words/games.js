/* Grumbleflake v4 — minigames */
const LANEC=["#e0283f","#22a052","#2b6fd6"],LANES=["▲","●","■"];
const GSTYLE=document.createElement("style");GSTYLE.textContent=`
.esw{font-size:2.2cqw;font-weight:800;color:#2b5fa8;background:#eef7ff;border-radius:1cqw;padding:.1cqw 1cqw}
.qe span{font-size:3.2cqw;font-weight:800}

.gcv{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.qc{position:absolute;left:50%;top:8.5%;transform:translateX(-50%);width:60%;padding:.9cqw 1.8cqw;text-align:center;z-index:12;display:flex;flex-direction:column;align-items:center;gap:.3cqw}
.qm{font-size:1.35cqw;color:#2b5fa8;font-weight:800}
.qp{font-size:2.7cqw;font-weight:800;line-height:1.12;display:flex;align-items:center;justify-content:center;gap:1cqw;flex-wrap:wrap}
.qe{font-size:6cqw;line-height:1}
.qe .emo{height:7cqw}
.say{display:inline-flex;align-items:center;gap:.5cqw;background:var(--gold);color:#3a2600;border-radius:1cqw;font-size:1.8cqw;font-weight:800;padding:.15cqw 1.2cqw;box-shadow:0 .35cqw 0 var(--gold2)}
.say.sm{font-size:1.4cqw;padding:.05cqw .8cqw;background:#e8f1fb;color:var(--ink);box-shadow:0 .3cqw 0 #b8cbe0}
.gap{display:inline-block;min-width:6cqw;border-bottom:.35cqw solid var(--ink);color:transparent;transition:all .3s}
.gap.fill{color:var(--ok);border-color:var(--ok)}
.strip{display:flex;gap:.8cqw;justify-content:center;margin-top:.2cqw}
.strip span{display:flex;align-items:center;gap:.5cqw;border-radius:.9cqw;padding:.1cqw .9cqw;font-size:2cqw;font-weight:800;color:#fff;background:var(--c);white-space:nowrap}
.strip span i{font-style:normal;font-size:1.5cqw}
.strip .emo{height:2.4cqw}
.yn{display:inline-flex;align-items:center;gap:.3em;padding:.05em .5em;border-radius:.5em;font-weight:800;color:#fff}
.yn.yes{background:var(--ok)}.yn.no{background:var(--red)}
.sw{display:inline-block;width:1.6em;height:1.6em;border-radius:50%;background:var(--c);border:.18em solid #fff;box-shadow:0 0 0 .12em rgba(0,0,0,.35)}
.cnt{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:.05em;max-width:7em}
.sz.big .emo{height:2.2em}.sz.small .emo{height:.9em}
.banner{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:25;font:4.6cqw "Lilita One",sans-serif;color:#fff;text-shadow:0 .35cqw 0 rgba(0,0,0,.35),0 0 1.5cqw rgba(0,0,0,.4);pointer-events:none;animation:bn 1.6s forwards;white-space:nowrap;text-align:center}
.banner small{display:block;font-size:2.6cqw}
.banner.ok{color:#fff;-webkit-text-stroke:.12cqw var(--ok2)}
.banner.no{color:#ffe3e8}
@keyframes bn{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}25%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-70%)}}
.count{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);z-index:25;font:12cqw "Lilita One",sans-serif;color:#fff;text-shadow:0 .6cqw 0 var(--red2);pointer-events:none;animation:cnt .9s forwards}
@keyframes cnt{0%{opacity:0;transform:translate(-50%,-50%) scale(1.8)}30%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(.8)}}
.ctl{position:absolute;bottom:3%;z-index:14;width:9cqw;height:9cqw;border-radius:50%;background:rgba(255,255,255,.85);font:4.6cqw "Lilita One",sans-serif;color:var(--ink);box-shadow:0 .4cqw 0 rgba(0,0,0,.25)}
.ctl.l{left:1.5%}.ctl.r{right:1.5%}.ctl.u{left:1.5%;bottom:auto;top:30%}.ctl.d{left:1.5%;bottom:8%}
/* village */
.win{position:absolute;width:14cqw;height:14cqw;transform:translate(-50%,-50%);z-index:8;border-radius:50%}
.mn{position:absolute;height:40%;transform:translate(-50%,-60%) scale(.2);transform-origin:50% 100%;z-index:9;opacity:0;transition:transform .35s cubic-bezier(.3,1.6,.6,1),opacity .2s;pointer-events:none}
.mn.on{transform:translate(-50%,-60%) scale(1);opacity:1;pointer-events:auto;cursor:pointer}
.mn img{height:100%;display:block}
.mn .sg{position:absolute;left:8%;right:8%;top:1.5%;height:27%;display:grid;place-items:center;font:800 2.2cqw/1.05 "Baloo 2",sans-serif;color:#3b2513;text-align:center;padding:0 .4cqw}
.mn .sg .emo{height:5cqw}.mn .sg .cnt .emo{height:2.6cqw}.mn .sg .sw{font-size:2.4cqw}
.mn .sg .sz.big img.emo{height:5.4cqw!important}.mn .sg .sz.small img.emo{height:2cqw!important}
.mn .sg.long{font-size:1.75cqw}
.mn:focus-visible{outline:.4cqw solid var(--gold);outline-offset:.3cqw}
.strip span[data-l]{cursor:pointer}
.target{position:absolute;width:5cqw;height:5cqw;border:.35cqw dashed #fff;border-radius:50%;transform:translate(-50%,-50%);z-index:22;pointer-events:none;display:none}
.gobtn{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);z-index:26;font-size:3.4cqw;padding:.6cqw 3cqw}
.mn.bye{animation:bye .9s forwards}
@keyframes bye{to{transform:translate(-50%,-60%) translate(30cqw,-30cqw) rotate(720deg) scale(.2);opacity:0}}
.mn.dodge{animation:dodge .7s forwards}
@keyframes dodge{30%{transform:translate(-50%,-60%) translateX(-4cqw) rotate(-12deg)}60%{transform:translate(-50%,-60%) translateX(3cqw) rotate(10deg)}100%{transform:translate(-50%,-60%) translateY(40%) scale(.2);opacity:0}}
.mn.glow img{filter:drop-shadow(0 0 1.5cqw #7dff9a)}
.ball{position:absolute;width:3.6cqw;height:3.6cqw;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#d8ecff 60%,#9cc5ec);transform:translate(-50%,-50%);z-index:24;box-shadow:0 .3cqw .6cqw rgba(0,0,0,.3);pointer-events:none}
.splat{position:absolute;width:11cqw;height:11cqw;transform:translate(-50%,-50%);z-index:23;background:radial-gradient(circle,#fff 30%,rgba(255,255,255,.85) 45%,transparent 62%);border-radius:50%;animation:splat .9s forwards;pointer-events:none}
@keyframes splat{0%{transform:translate(-50%,-50%) scale(.2)}30%{transform:translate(-50%,-50%) scale(1.2)}100%{transform:translate(-50%,-50%) scale(1.3);opacity:0}}
.aim{position:absolute;inset:0;z-index:22;pointer-events:none;overflow:visible}
.shk{animation:shk .25s}
@keyframes shk{25%{transform:translate(.6cqw,-.4cqw)}50%{transform:translate(-.6cqw,.3cqw)}75%{transform:translate(.3cqw,.4cqw)}}
.pipz{position:absolute;left:0;bottom:0;width:22%;height:46%;z-index:21;cursor:grab}
/* cave */
.slots{position:absolute;left:50%;top:31%;transform:translateX(-50%);display:flex;gap:.7cqw;z-index:10;padding:.7cqw 1.3cqw;background:rgba(10,40,80,.5);border-radius:1.4cqw}
.slot{width:5cqw;height:6cqw;border-bottom:.5cqw solid #fff;font:4.6cqw/6cqw "Lilita One",sans-serif;color:#fff;text-align:center;text-shadow:0 .2cqw .4cqw rgba(0,0,0,.4);position:relative}
.slot .gh{position:absolute;inset:0;opacity:.28}
.slot.f{animation:sl .35s}
.slots.done .slot{animation:flashs .5s}
@keyframes sl{50%{transform:scale(1.3)}}
@keyframes flashs{50%{color:var(--gold);transform:translateY(-.8cqw)}}
.blk{position:absolute;transform:translate(-50%,-50%) rotate(var(--r));z-index:9;border-radius:1.4cqw;background:linear-gradient(140deg,rgba(255,255,255,.96),rgba(170,225,255,.85) 55%,rgba(120,190,240,.9));border:.3cqw solid #fff;box-shadow:inset -.6cqw -.6cqw 0 rgba(90,160,220,.45),0 .6cqw 1cqw rgba(0,40,90,.35);font-family:"Lilita One",sans-serif;color:#1b4f8a;display:grid;place-items:center}
.blk::after{content:"";position:absolute;left:14%;top:10%;width:30%;height:14%;border-radius:1cqw;background:rgba(255,255,255,.9)}
.blk.gone{visibility:hidden;pointer-events:none}
.blk.no{animation:nope .45s;background:linear-gradient(140deg,#fff,#cfe7f7)}
.blk.hint{animation:hint 1s infinite;border-color:var(--gold)}
@keyframes hint{50%{box-shadow:0 0 0 .8cqw rgba(255,198,41,.6)}}
@keyframes nope{25%{transform:translate(-60%,-50%) rotate(var(--r))}75%{transform:translate(-40%,-50%) rotate(var(--r))}}
.shard{position:absolute;width:2.4cqw;height:2.4cqw;background:linear-gradient(135deg,#fff,#9fd6ff);clip-path:polygon(50% 0,100% 100%,0 70%);z-index:24;pointer-events:none}
.fly{position:absolute;z-index:25;font:4.6cqw "Lilita One",sans-serif;color:#fff;text-shadow:0 .2cqw .5cqw #000;pointer-events:none;transform:translate(-50%,-50%)}
.lives{display:inline-flex;gap:.4cqw;margin-left:1cqw;vertical-align:middle}
.lives i{width:1.4cqw;height:1.4cqw;border-radius:.3cqw;background:#7fd3ff;transform:rotate(45deg)}
.lives i.x{background:#c9d3dc;opacity:.5}
/* castle */
.cry{min-height:9cqw;border-radius:1.6cqw;background:linear-gradient(160deg,#f4fbff,#bfe6ff 60%,#8fcdf3);border:.35cqw solid #fff;box-shadow:0 .5cqw 0 #5aa3d6,0 0 1.6cqw rgba(140,210,255,.6);font:800 2.5cqw/1.1 "Baloo 2",sans-serif;color:var(--ink);padding:.6cqw;display:grid;place-items:center}
.cry .emo{height:5.5cqw}
.cry:hover:not(:disabled){transform:translateY(-.3cqw)}
.cry.okk{background:var(--ok);color:#fff;border-color:var(--ok2)}.cry.bad{background:var(--red);color:#fff}
.cry:disabled{cursor:default}
.opts{position:absolute;left:21%;width:42%;bottom:4%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.1cqw;z-index:12}
.bossbar{position:absolute;left:62%;top:9.5%;width:33%;z-index:12;color:#fff;font:2cqw "Lilita One",sans-serif;text-shadow:0 .2cqw .4cqw #000}
.bossbar .bar{width:100%;height:2.4cqw;margin-top:.3cqw}
.bossbar .bar i.val{background:linear-gradient(90deg,#ff7a8a,#d01f3c)}
[data-scr=m-castle] .hpw{display:none}
.hearts{position:absolute;left:3%;top:9.5%;z-index:13;display:flex;gap:.4cqw;font-size:3.2cqw}
.hearts span{filter:drop-shadow(0 .2cqw .2cqw rgba(0,0,0,.4));transition:transform .3s,opacity .3s}
.hearts span.lost{opacity:.25;transform:scale(.7);filter:grayscale(1)}
.fuse{position:absolute;left:62%;top:17%;width:33%;height:1.4cqw;border-radius:1cqw;background:rgba(255,255,255,.25);overflow:hidden;z-index:12;border:.15cqw solid #fff}
.fuse i{display:block;height:100%;background:linear-gradient(90deg,#9fe7ff,#fff);width:100%}
.iceball{position:absolute;width:7cqw;height:7cqw;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#9fdfff 50%,#3a8fd6);box-shadow:0 0 2cqw #9fdfff;transform:translate(-50%,-50%);z-index:24;pointer-events:none}
.melt{animation:melt 1.6s forwards}
@keyframes melt{to{transform:scale(.55) translateY(30%)}}
`;document.head.appendChild(GSTYLE);

/* ---- shared helpers ---- */
function makeCanvas(){
  const c=document.createElement("canvas");c.className="gcv";L.prepend(c);const ctx=c.getContext("2d");
  const o={c,ctx,W:0,H:0};
  const rs=()=>{const d=Math.min(devicePixelRatio||1,1.5);o.W=stage.clientWidth;o.H=stage.clientHeight;c.width=o.W*d;c.height=o.H*d;ctx.setTransform(d,0,0,d,0,0)};
  rs();const ro=new ResizeObserver(rs);ro.observe(stage);cleanupFns.push(()=>ro.disconnect());return o;
}
function loop(fn){let last=performance.now(),id,alive=true;const f=t=>{if(!alive)return;const dt=paused?0:Math.min(.05,(t-last)/1000);last=t;fn(dt,t);id=requestAnimationFrame(f)};id=requestAnimationFrame(f);cleanupFns.push(()=>{alive=false;cancelAnimationFrame(id)});}
function banner(html,cls){const b=document.createElement("div");b.className="banner "+(cls||"");b.innerHTML=html;L.appendChild(b);setTimeout(()=>b.remove(),1700)}
async function countdown(){for(const n of ["3","2","1","GO!"]){const d=document.createElement("div");d.className="count";d.textContent=n;L.appendChild(d);sfx.beep(n==="GO!");setTimeout(()=>d.remove(),900);await sleep(750)}}
function drawSpec(ctx,s,cx,cy,h,maxW,color){
  let m;ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";
  const em=(e,x,y,sz)=>{const i=emoBitmap(e);if(i.complete&&i.naturalWidth)ctx.drawImage(i,x-sz/2,y-sz/2,sz,sz)};
  if(s==="yes"||s==="no"){ctx.fillStyle=s==="yes"?"#18a058":"#d01f3c";const w=h*1.9;roundRect(ctx,cx-w/2,cy-h*.45,w,h*.9,h*.25);ctx.fill();ctx.fillStyle="#fff";ctx.font=`800 ${h*.6}px "Baloo 2",sans-serif`;ctx.fillText(s==="yes"?"✓ Yes":"✗ No",cx,cy+h*.04)}
  else if(m=s.match(/^col:(\w+)$/)){const lab=st.opt.collab,r=h*(lab?.3:.42),yy=lab?cy-h*.12:cy;ctx.fillStyle=COLS[m[1]]||m[1];ctx.beginPath();ctx.arc(cx,yy,r,0,7);ctx.fill();ctx.lineWidth=h*.1;ctx.strokeStyle="#12233d";ctx.stroke();ctx.lineWidth=h*.04;ctx.strokeStyle="#fff";ctx.stroke();
    if(lab){ctx.fillStyle="#12233d";ctx.font=`800 ${h*.26}px "Baloo 2",sans-serif`;ctx.fillText(m[1],cx,cy+h*.33)}}
  else if(m=s.match(/^(\d+)x(.+)$/)){const n=+m[1],per=n>3?Math.ceil(n/2):n,rows=Math.ceil(n/per),sz=Math.min(h/rows*.95,maxW/per);for(let i=0;i<n;i++){const r=Math.floor(i/per),c=i%per,cnt=Math.min(per,n-r*per);em(m[2],cx+(c-(cnt-1)/2)*sz,cy+(r-(rows-1)/2)*sz,sz*.92)}}
  else if(m=s.match(/^(big|small):(.+)$/)){em(m[2],cx,cy,h*(m[1]==="big"?1.1:.5))}
  else if(EMO[s])em(s,cx,cy,h*.95);
  else{let fs=h*.62;ctx.font=`800 ${fs}px "Baloo 2",sans-serif`;let w=ctx.measureText(s).width;if(w>maxW){fs*=maxW/w;ctx.font=`800 ${fs}px "Baloo 2",sans-serif`}ctx.fillStyle=color||"#12233d";ctx.fillText(s,cx,cy+fs*.06)}
  ctx.restore();
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function qcard(html){let c=$("#qc");if(!c){c=document.createElement("div");c.id="qc";c.className="qc panel";L.appendChild(c)}c.innerHTML=html;return c}
function meta(M){return `<div class="qm">${MIS[st.mi].k}${M.picks&&st.mi!==4?` · ${Math.min(M.qi+1,M.picks.length)}/${M.picks.length}`:""}${st.nT>1?` · ${esc(curTeam().n)}`:""}</div>`}
function shakeStage(){stage.classList.remove("shk");void stage.offsetWidth;stage.classList.add("shk")}
function particles(x,y,n,col,spread){for(let i=0;i<n;i++){const p=document.createElement("i");p.className="shard";p.style.left=x+"%";p.style.top=y+"%";if(col)p.style.background=col;L.appendChild(p);const a=Math.random()*6.28,d=(spread||8)*(0.4+Math.random());p.animate([{transform:"translate(-50%,-50%) rotate(0)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}cqw),calc(-50% + ${Math.sin(a)*d+6}cqw)) rotate(${rnd(-400,400)}deg)`,opacity:0}],{duration:700+Math.random()*400,easing:"cubic-bezier(.2,.6,.4,1)"}).onfinish=()=>p.remove()}}
function addKeyHandler(fn){GAME.key=fn}
function whyGram(x){const ans=x[0].match(/\{(.+?)\}/)[1],ds=[x[1],x[2]],full=`“${esc(T.full(x[0]))}”`;let r="";
  const bad=ds.find(d=>/ed$/.test(d)&&!/ed$/.test(ans));
  if(bad)r=` <b>${esc(ans)}</b> is irregular: we don't say “${esc(bad)}”.`;
  else if(/^(more|most) /.test(ans)||/(est|iest)$/.test(ans)&&ds.some(d=>/^(more|most) |er$/.test(d)))r=" Short adjectives: -er / -est. Long adjectives: more / the most.";
  else if(ds.some(d=>/s$/.test(d)&&d.slice(0,-1)===ans)&&/^(should|must|can|might|will)$/.test(ans))r=` After <b>${esc(ans)}</b> nothing changes: no -s, no “to”.`;
  return full+r}
function finishGame(){GAME=null}

/* =========================================================
   1. SNOWY SLOPES — continuous downhill runner (canvas)
   ========================================================= */
GAMES.slope={start(M){
  const g=st.grade,cv=makeCanvas(),ctx=cv.ctx;GAME=this;
  const ZMAX=14,F=1.7,PIPZ=.32,TT=[0,9.5,9,8.5,8,7.5,7][g]*modeMul(),V=ZMAX/TT;
  let speed=0,target=0,dist=0,pipX=0,lane=1,tilt=0,tumble=0,slow=0,phase="count";
  const trees=Array.from({length:30},(_,i)=>({lx:(i%2?1:-1)*(1.95+Math.random()*2.6),z:Math.random()*ZMAX,sc:.8+Math.random()*.5}));
  const bumps=Array.from({length:14},()=>({lx:rnd(-1.4,1.4),z:Math.random()*ZMAX}));
  const flakes=[],sparks=[],stars=[],obst=[];
  let gate=null,queue=M.picks.slice(M.qi).map((p,k)=>({k:M.qi+k,retry:0,team:teamFor(st.mi,M.qi+k)})),finish=null,starCount=0,lastSpawn=0,goBtn=null;
  const proj=(lx,z)=>{const s=F/(F+Math.max(z,-1.2)),HOR=cv.H*.42;return {x:cv.W/2+lx*cv.W*.3*s,y:HOR+(cv.H*1.04-HOR)*s,s}};
  L.insertAdjacentHTML("beforeend",`<button class="ctl l" id="cl" aria-label="Left">‹</button><button class="ctl r" id="cr" aria-label="Right">›</button>`);
  const setLane=l=>{if(tumble>0)return;const n=clamp(l,0,2);if(n!==lane){lane=n;sfx.click()}};
  $("#cl").onpointerdown=e=>{e.stopPropagation();setLane(lane-1)};$("#cr").onpointerdown=e=>{e.stopPropagation();setLane(lane+1)};
  let drag=false;
  cv.c.onpointerdown=e=>{drag=true;const r=cv.c.getBoundingClientRect();setLane(Math.floor((e.clientX-r.left)/r.width*3))};
  cv.c.onpointermove=e=>{if(!drag)return;const r=cv.c.getBoundingClientRect();setLane(Math.floor((e.clientX-r.left)/r.width*3))};
  window.addEventListener("pointerup",()=>drag=false);
  this.key=e=>{if(e.key==="ArrowLeft")setLane(lane-1);if(e.key==="ArrowRight")setLane(lane+1);if(e.key==="1")setLane(0);if(e.key==="2")setLane(1);if(e.key==="3")setLane(2);if(e.key===" "&&goBtn){e.preventDefault();goBtn.onpointerdown(new Event("x"))}};
  this.dbg=()=>gate&&!gate.done?{ci:gate.ci,z:gate.z}:{fin:!!finish};
  this.skip=()=>{if(gate&&!gate.done){gate.done=true;gate.skipped=true;afterGate(gate,false,true)}};
  music("action");
  place(vil,86,10,24);vil.style.zIndex=11;bubbleAt("#vb",62,12);bubbleAt("#pb",3,30);

  async function spawn(){
    const q=queue.shift();if(!q){finish={z:ZMAX};return}
    const it=item(M,q.k),v=it.x;
    const opts=shuffle([v[0],...VOC.rdist(v,2).map(o=>o[0])]);
    const correct=g===1?v[1]:v[0];
    gate={z:ZMAX,opts,ci:opts.indexOf(correct),q,v,correct,done:false,go:st.opt.timers!==false};
    target=V*.42;M.tOv=q.team;
    await nextTurnBanner();
    const prompt=g===1?T.find(g,v):g>=5?T.def(g,v):null;
    qcard(meta(M)+(g===1?`<div class="qp"><button class="say" id="lis">${SPK} Listen</button><span style="font-size:2.2cqw">${esc(prompt)}</span></div>`:g>=5?`<div class="qp"><span>${esc(prompt)}</span><button class="say sm" id="lis">${SPK}</button></div>`:`<div class="qp"><span class="qe">${emoImg(v[1])}</span><span style="font-size:2.4cqw">What is it?</span></div>`)+
      `<div class="strip" id="strip">${opts.map((o,i)=>`<span style="--c:${LANEC[i]}" data-l="${i}" role="button" tabindex="0" aria-label="Lane ${i+1}"><i>${LANES[i]}</i>${optHTML(o)}</span>`).join("")}</div>`);
    $("#strip").onpointerdown=e=>{const b=e.target.closest("[data-l]");if(b){e.stopPropagation();setLane(+b.dataset.l)}};
    const lis=$("#lis");if(lis)lis.onclick=()=>sayNar(prompt,{mode:"replace"});
    if(prompt)await sayNar(prompt);
    target=V;
  }
  async function afterGate(gt,ok,skipped){
    const k=gt.q.k,pts=gt.q.retry?5:10;if(goBtn){goBtn.remove();goBtn=null}
    if(!skipped){
      if(ok){slow=.4;sfx.ok();for(let i=0;i<40;i++)sparks.push(spark(cv.W/2+(lane-1)*cv.W*.3,cv.H*.62,true));award(pts,50,40,gt.q.team);banner(`${pick(["Brilliant!","Great!","Yes!","Super!"])}<small>+${pts}</small>`,"ok");
        say("vil",pick(VIL.ouch),{mode:"bark"});cheer();if(g>=2)sayNar(T.reveal(g,gt.v));else say("pip",pick(PIP.ok));}
      else{tumble=1.1;sfx.bad();sfx.tumble();banner(`Oops!<small>It's: ${esc(gt.correct)}${VOC.esTag(gt.correct)}</small>`,"no");taunt();if(g>=2)sayNar(T.reveal(g,gt.v));else sayNar(T.find(g,gt.v));
        if(g<=2&&!gt.q.retry)queue.push({k,retry:1});}
    }
    if(!skipped){if(!gt.q.retry){M.n=(M.n||0)+1;if(ok)M.ok++}else if(ok)M.help=(M.help||0)+1}
    if(!gt.q.retry)M.qi=Math.max(M.qi,k+1);delete M.tOv;save();hud();
    $("#qc")&&$("#qc").remove();
    lastSpawn=dist;setTimeout(()=>{if(GAME===GAMES.slope&&!gate?.pending)gate=null},10);
    await sleep(1800);gate=null;if(GAME===GAMES.slope)spawn();
  }
  function spark(x,y,conf){return {x,y,vx:rnd(-260,260),vy:rnd(-420,-80),life:1,c:conf?pick(["#ffc629","#d01f3c","#22a052","#2b6fd6","#fff"]):"#fff",r:conf?rnd(3,7):rnd(2,4)}}

  loop((dt0,t)=>{
    const W=cv.W,H=cv.H,HOR=H*.42;
    if(slow>0){slow-=dt0;}
    const dt=dt0*(slow>0?.3:1);
    speed+=(target-speed)*Math.min(1,dt*2.2);if(tumble>0){tumble-=dt;speed*=.985}
    const dz=speed*dt;dist+=dz;
    // world update
    for(const o of trees){o.z-=dz;if(o.z<-1){o.z+=ZMAX+1;o.lx=(Math.random()<.5?1:-1)*(1.95+Math.random()*2.6)}}
    for(const o of bumps){o.z-=dz;if(o.z<-1){o.z+=ZMAX+1;o.lx=rnd(-1.4,1.4)}}
    if(phase==="run"&&!finish&&(!gate||gate.z<ZMAX-4)&&Math.random()<dt*.9&&stars.length<6){stars.push({l:Math.floor(Math.random()*3),z:ZMAX,got:0})}
    if(phase==="run"&&g>=3&&!finish&&Math.random()<dt*.18&&obst.length<2&&(!gate||Math.abs(gate.z-ZMAX)>3)){obst.push({l:Math.floor(Math.random()*3),z:ZMAX})}
    for(const s of stars){s.z-=dz;if(!s.got&&s.z<PIPZ+.15&&s.z>PIPZ-.3&&s.l===lane&&tumble<=0){s.got=1;starCount++;sfx.star(starCount);for(let i=0;i<10;i++)sparks.push(spark(W/2+(s.l-1)*W*.3,H*.8,true))}}
    for(const s of obst){s.z-=dz;if(!s.hit&&s.z<PIPZ+.15&&s.z>PIPZ-.3&&s.l===lane&&tumble<=0){s.hit=1;tumble=.8;sfx.tumble();shakeStage()}}
    while(stars.length&&stars[0].z<-1)stars.shift();while(obst.length&&obst[0].z<-1)obst.shift();
    pipX+=((lane-1)-pipX)*Math.min(1,dt*10);tilt+=(((lane-1)-pipX)*55-tilt)*Math.min(1,dt*12);
    if(gate&&!gate.done){
      if(!gate.go&&gate.z<=2.3){gate.z=2.3;target=0;speed=Math.min(speed,.01);if(!goBtn){goBtn=document.createElement("button");goBtn.className="btn gold gobtn";goBtn.style.top="82%";goBtn.textContent="▶ GO!";L.appendChild(goBtn);goBtn.onpointerdown=e=>{e.stopPropagation();gate.go=true;target=V;goBtn.remove();goBtn=null}}}
      else gate.z-=dz;
      if(gate.z<=PIPZ){gate.done=true;const ok=lane===gate.ci;afterGate(gate,ok)}}
    else if(gate&&gate.done)gate.z-=dz;
    if(finish){finish.z-=dz;if(finish.z<=PIPZ&&!finish.done){finish.done=true;target=V*.3;sfx.fanfare();say("pip",PIP.whee);setTimeout(()=>missionComplete(0),1300)}}
    // spray
    if(speed>V*.3&&!st.opt.low){const p=proj(pipX,PIPZ);for(let i=0;i<(Math.abs(tilt)>6?3:1);i++)flakes.push({x:p.x+rnd(-20,20),y:H*.96,vx:-tilt*rnd(4,9)+rnd(-40,40),vy:rnd(-140,-40),life:.7})}
    // ---- draw ----
    const img=SPR.slope;ctx.save();ctx.beginPath();ctx.rect(0,0,W,HOR+2);ctx.clip();
    if(img&&img.naturalWidth){const iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(W/iw,HOR/(.6*ih))*1.08;ctx.drawImage(img,(W-iw*sc)/2-pipX*W*.012,HOR-.6*ih*sc,iw*sc,ih*sc)}
    ctx.restore();
    let gr=ctx.createLinearGradient(0,HOR,0,H);gr.addColorStop(0,"#dceefa");gr.addColorStop(.35,"#f2f9ff");gr.addColorStop(1,"#ffffff");ctx.fillStyle=gr;ctx.fillRect(0,HOR,W,H-HOR);
    // slope edges (piste borders)
    ctx.fillStyle="rgba(120,160,200,.22)";for(const sd of [-1,1]){const a=proj(sd*1.75,ZMAX),b=proj(sd*1.75,-1.2);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(sd<0?0:W,H);ctx.lineTo(sd<0?0:W,HOR);ctx.closePath();ctx.fill()}
    // lane stripes
    ctx.fillStyle="rgba(140,180,215,.45)";
    for(const lx of [-.5,.5]){for(let z=-((dist)%1.6);z<ZMAX;z+=1.6){const z1=Math.max(z,-1),z2=Math.min(z+.8,ZMAX);if(z2<=z1)continue;const a=proj(lx,z1),b=proj(lx,z2),w1=a.s*W*.006,w2=b.s*W*.006;ctx.beginPath();ctx.moveTo(a.x-w1,a.y);ctx.lineTo(a.x+w1,a.y);ctx.lineTo(b.x+w2,b.y);ctx.lineTo(b.x-w2,b.y);ctx.fill()}}
    // bumps
    ctx.fillStyle="rgba(170,200,230,.35)";for(const o of bumps){if(o.z<0)continue;const p=proj(o.lx,o.z);ctx.beginPath();ctx.ellipse(p.x,p.y,p.s*W*.03,p.s*W*.006,0,0,7);ctx.fill()}
    // sortable objects
    const objs=[];
    for(const o of trees)if(o.z>-.6)objs.push({z:o.z,d:()=>{const p=proj(o.lx,o.z),h=p.s*H*.75*o.sc,ti=SPR.tree;if(ti&&ti.naturalWidth){const w=h*ti.naturalWidth/ti.naturalHeight;ctx.fillStyle="rgba(40,70,110,.18)";ctx.beginPath();ctx.ellipse(p.x,p.y,w*.45,h*.05,0,0,7);ctx.fill();ctx.drawImage(ti,p.x-w/2,p.y-h,w,h)}}});
    for(const s of stars)if(!s.got&&s.z>-.3)objs.push({z:s.z,d:()=>{const p=proj(s.l-1,s.z),sz=p.s*H*.09,bob=Math.sin(t/200+s.z)*sz*.15;drawSpec(ctx,"⭐",p.x,p.y-sz*.9+bob,sz,sz)}});
    for(const s of obst)if(s.z>-.3)objs.push({z:s.z,d:()=>{const p=proj(s.l-1,s.z),sz=p.s*H*.16;drawSpec(ctx,"⛄",p.x,p.y-sz*.45,sz,sz)}});
    if(gate&&gate.z>-1.2)objs.push({z:gate.z,d:()=>drawGate(gate,t)});
    if(finish&&finish.z>-1.2)objs.push({z:finish.z,d:()=>drawFinish(finish)});
    objs.sort((a,b)=>b.z-a.z).forEach(o=>{if(o.z>PIPZ)o.d()});
    // pip
    const pp=proj(pipX,PIPZ),bi=SPR.board;
    if(bi&&bi.naturalWidth){const h=H*.3,w=h*bi.naturalWidth/bi.naturalHeight;ctx.save();ctx.translate(pp.x,H*.99+Math.sin(t/140)*H*.004);ctx.rotate((tumble>0?(1.1-tumble)*Math.PI*2.4:tilt*Math.PI/180));ctx.fillStyle="rgba(40,70,110,.22)";ctx.beginPath();ctx.ellipse(0,-h*.04,w*.42,h*.07,0,0,7);ctx.fill();ctx.drawImage(bi,-w/2,-h,w,h);ctx.restore()}
    objs.forEach(o=>{if(o.z<=PIPZ)o.d()});
    // particles
    for(let i=flakes.length-1;i>=0;i--){const f=flakes[i];f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=300*dt;if(f.life<=0){flakes.splice(i,1);continue}ctx.fillStyle=`rgba(255,255,255,${f.life})`;ctx.beginPath();ctx.arc(f.x,f.y,3.5,0,7);ctx.fill()}
    for(let i=sparks.length-1;i>=0;i--){const f=sparks[i];f.life-=dt*.8;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=500*dt;if(f.life<=0){sparks.splice(i,1);continue}ctx.globalAlpha=f.life;ctx.fillStyle=f.c;ctx.fillRect(f.x,f.y,f.r,f.r*1.6);ctx.globalAlpha=1}
    // speed lines
    if(speed>V*.8&&!st.opt.low){ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2;for(let i=0;i<6;i++){const a=(t/90+i*1.7)%6.28,r1=W*.45,r2=W*.62;const cx=W/2,cy=HOR;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.abs(Math.sin(a))*r1*.5);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.abs(Math.sin(a))*r2*.5);ctx.stroke()}}
    // star counter
    ctx.save();ctx.font=`800 ${H*.04}px "Baloo 2",sans-serif`;ctx.fillStyle="#fff";ctx.strokeStyle="rgba(0,0,0,.4)";ctx.lineWidth=4;ctx.textAlign="left";drawSpec(ctx,"⭐",W*.03,H*.12,H*.05,H*.05);ctx.strokeText("× "+starCount,W*.05,H*.125);ctx.fillText("× "+starCount,W*.05,H*.125);ctx.restore();
  });
  function drawGate(gt,t){
    for(let i=0;i<3;i++){
      const lx=i-1,p=proj(lx,gt.z),s=p.s,W=cv.W,H=cv.H,hw=s*W*.12,top=p.y-s*H*.5,bot=p.y-s*H*.2,pole=s*W*.008;
      // poles
      ctx.fillStyle="#fff";ctx.fillRect(p.x-hw-pole,top,pole*2,p.y-top);ctx.fillRect(p.x+hw-pole,top,pole*2,p.y-top);
      ctx.fillStyle=LANEC[i];for(let k=0;k<6;k++){ctx.fillRect(p.x-hw-pole,top+k*(p.y-top)/6,pole*2,(p.y-top)/12);ctx.fillRect(p.x+hw-pole,top+k*(p.y-top)/6,pole*2,(p.y-top)/12)}
      // banner
      const pass=gt.done&&!gt.skipped,isC=i===gt.ci;
      roundRect(ctx,p.x-hw,top,hw*2,bot-top,s*W*.012);ctx.fillStyle=pass&&isC?"#18a058":"#fff";ctx.fill();ctx.lineWidth=Math.max(2,s*W*.006);ctx.strokeStyle=LANEC[i];ctx.stroke();
      // shape
      ctx.fillStyle=pass&&isC?"#fff":LANEC[i];ctx.font=`800 ${s*H*.06}px sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(LANES[i],p.x-hw+s*W*.022,top+(bot-top)/2);
      drawSpec(ctx,gt.opts[i],p.x+s*W*.012,top+(bot-top)/2,(bot-top)*.86,hw*1.6,pass&&isC?"#fff":"#12233d");
    }
  }
  function drawFinish(f){const a=proj(-1.75,f.z),b=proj(1.75,f.z),s=a.s,H=cv.H,top=a.y-s*H*.55,bh=s*H*.12;ctx.fillStyle="#d01f3c";ctx.fillRect(a.x,top,b.x-a.x,bh);ctx.fillStyle="#ffc629";ctx.font=`${bh*.7}px "Lilita One",sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("FINISH",(a.x+b.x)/2,top+bh/2);ctx.fillStyle="#fff";ctx.fillRect(a.x-4,top,8,a.y-top);ctx.fillRect(b.x-4,top,8,b.y-top)}
  (async()=>{
    if(!st.how.slope){st.how.slope=1;say("pip",PIP.how.slope)}
    await countdown();phase="run";target=V;await sleep(700);spawn();
  })();
}};

/* =========================================================
   2. FROSTY VILLAGE — snowball slingshot at goblin minions
   ========================================================= */
const WIN=[[14.8,40],[49.8,32.5],[85.3,40]];
GAMES.village={start(M){
  GAME=this;const g=st.grade;music("action");
  L.innerHTML=WIN.map((w,i)=>`<div class="mn" id="mn${i}" role="button" tabindex="0" aria-label="Window ${i+1}" style="left:${w[0]}%;top:${w[1]+22}%"><img src="${RES("img/minion.webp")}" alt=""><div class="sg" id="sg${i}"></div></div>`).join("")+
    `<svg class="aim" id="aim" viewBox="0 0 100 56.25" preserveAspectRatio="none"><path id="aimp" d="" fill="none" stroke="#fff" stroke-width=".45" stroke-dasharray="1 1.2" stroke-linecap="round"/></svg><div class="pipz" id="pipz"></div><div class="target" id="tg"></div>`;
  place(pip,0,70,30);pip.style.zIndex=21;bubbleAt("#pb",14,44);bubbleAt("#vb",70,14);
  let state="wait",opts=[],ci=0,tries=0,maxT=st.opt.mode==="calm"?2:st.opt.mode==="hard"?1:(g<=3?2:1),cur=null,alive=[1,1,1];
  const ANCH=[13,70];
  async function ask(){
    if(M.qi>=M.picks.length)return missionComplete(1);
    cur=item(M,M.qi).x;state="wait";tries=0;alive=[1,1,1];
    opts=shuffle([cur[2],cur[3],cur[4]]);ci=opts.indexOf(cur[2]);
    for(let i=0;i<3;i++){const m=$("#mn"+i);m.className="mn";const sg=$("#sg"+i);sg.innerHTML=optHTML(opts[i]);sg.classList.toggle("long",isText(opts[i])&&opts[i].length>14)}
    await nextTurnBanner();if(GAME!==GAMES.village)return;
    qcard(meta(M)+`<div class="qp">${cur[1]?`<span>${esc(cur[1])}</span>`:`<span style="font-size:2.3cqw">Listen and throw!</span>`}<button class="say" id="lis">${SPK} Listen</button><button class="say sm" id="shw">💡 Text</button></div><div id="txt" hidden style="font-size:2cqw;font-style:italic">“${esc(cur[0])}”</div>`);
    $("#lis").onclick=()=>{sayNar(cur[0],{mode:"replace",nosub:true})};$("#shw").onclick=()=>{$("#txt").hidden=!$("#txt").hidden};
    if(!st.how.village){st.how.village=1;await say("pip",PIP.how.village)}
    await sayNar(cur[0],{nosub:true});if(cur[1])await sayNar(cur[1]);
    for(let i=0;i<3;i++){await sleep(160);if(GAME!==GAMES.village)return;$("#mn"+i).classList.add("on");sfx.pop()}
    state="aim";
  }
  function throwTo(x,y){
    if(state!=="aim")return;state="fly";pMood("throw");sfx.whoosh();
    const b=document.createElement("div");b.className="ball";L.appendChild(b);
    const sx=ANCH[0],sy=ANCH[1]-6,apex=Math.min(sy,y)-16;
    b.animate([{left:sx+"%",top:sy+"%",transform:"translate(-50%,-50%) scale(1.5)"},{left:(sx+x)/2+"%",top:apex+"%",transform:"translate(-50%,-50%) scale(1.1)"},{left:x+"%",top:y+"%",transform:"translate(-50%,-50%) scale(.75)"}],{duration:620,easing:"cubic-bezier(.3,.1,.6,1)"}).onfinish=()=>{b.remove();land(x,y)};
    setTimeout(()=>pMood(),600);
  }
  async function land(x,y){
    const sp=document.createElement("div");sp.className="splat";sp.style.left=x+"%";sp.style.top=y+"%";L.appendChild(sp);setTimeout(()=>sp.remove(),900);sfx.splat();
    let hit=-1,best=99;WIN.forEach((w,i)=>{const d=Math.hypot(w[0]-x,(w[1]-y)*1.6);if(alive[i]&&d<9&&d<best){best=d;hit=i}});
    if(hit<0){state="aim";return}
    const m=$("#mn"+hit);
    if(hit===ci){shakeStage();m.classList.add("bye");particles(x,y,10,"#fff",7);const pts=tries?5:10;state="done";
      if(!record(M,tries?"help":"ok",pts,x,y-8))return;await feedback(true,"",{pts,help:!!tries,explain:`“${esc(cur[0])}”`});ask()}
    else{tries++;alive[hit]=0;m.classList.add("dodge");sfx.raspberry();taunt();
      if(tries<maxT){banner("Missed! Try again!","no");state="aim"}
      else{state="done";$("#mn"+ci).classList.add("glow");if(!record(M,"no",0))return;await feedback(false,optHTML(opts[ci]),{explain:`“${esc(cur[0])}”`});ask()}}
  }
  L.onpointerdown=e=>{const m=e.target.closest(".mn.on");if(m&&state==="aim"){const i=+m.id.slice(2);if(alive[i])throwTo(WIN[i][0],WIN[i][1])}};
  L.onkeydown=e=>{const m=e.target.closest&&e.target.closest(".mn.on");if(m&&(e.key==="Enter"||e.key===" ")&&state==="aim"){e.preventDefault();e.stopPropagation();const i=+m.id.slice(2);if(alive[i])throwTo(WIN[i][0],WIN[i][1])}};
  // slingshot (3.º+): drag back from Pip
  const pz=$("#pipz");let dragging=false,tgt=null;
  const toPct=e=>{const r=stage.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
  pz.onpointerdown=e=>{if(state!=="aim")return;dragging=true;pz.setPointerCapture(e.pointerId);sfx.click()};
  pz.onpointermove=e=>{if(!dragging)return;const [x,y]=toPct(e);const dx=ANCH[0]-x,dy=ANCH[1]-y;tgt=[clamp(ANCH[0]+dx*6.4,2,98),clamp(ANCH[1]+dy*4.2,10,80)];const tg=$("#tg");tg.style.display="block";tg.style.left=tgt[0]+"%";tg.style.top=tgt[1]+"%";
    const sx=ANCH[0],sy=ANCH[1]-6,ap=Math.min(sy,tgt[1])-16;$("#aimp").setAttribute("d",`M${sx} ${sy*.5625} Q${(sx+tgt[0])/2} ${(2*ap-(sy+tgt[1])/2)*.5625} ${tgt[0]} ${tgt[1]*.5625}`)};
  pz.onpointerup=e=>{if(!dragging)return;dragging=false;$("#aimp").setAttribute("d","");$("#tg").style.display="none";if(tgt&&Math.hypot(tgt[0]-ANCH[0],tgt[1]-ANCH[1])>8)throwTo(tgt[0],tgt[1]);tgt=null};
  this.key=e=>{if(/^[123]$/.test(e.key)&&state==="aim"){const i=+e.key-1;if(alive[i])throwTo(WIN[i][0],WIN[i][1])}};
  this.dbg=()=>({state,ci});
  this.skip=async()=>{if(state==="aim"||state==="wait"){state="done";VQ.flush();M.qi++;save();ask()}};
  ask();
}};

/* =========================================================
   3. ICE CAVE — dictation + break the ice letters
   ========================================================= */
GAMES.cave={start(M){
  GAME=this;const g=st.grade;music("cave");
  place(pip,1,10,24);bubbleAt("#pb",12,12);place(vil,86,54,42);bubbleAt("#vb",66,46);
  let word="",typed=0,miss=0,state="wait",cur=null;
  const DIS=[0,0,0,1,2,3,3][g]+(st.opt.mode==="hard"?1:0),MAXM=g<=3?5:3,AUTOH=st.opt.mode==="calm"?1:st.opt.mode==="hard"?99:(g<=3?2:99);let hinted=0;
  async function ask(){
    if(M.qi>=M.picks.length)return missionComplete(2);
    cur=item(M,M.qi).x;word=cur[0];typed=0;miss=0;hinted=0;state="wait";
    L.innerHTML="";
    await nextTurnBanner();if(GAME!==GAMES.cave)return;
    const text=T.spell(g,cur);
    qcard(meta(M)+`<div class="qp">${cur[1]?`<span class="qe">${emoImg(cur[1])}</span>`:""}<span class="esw">${esc(VOC.es(cur[2]||word))}</span><button class="say" id="lis">${SPK} Listen</button><button class="say sm" id="hnt">💡 Pista</button><span class="lives" id="lv">${Array.from({length:MAXM},()=>"<i></i>").join("")}</span></div>`);
    $("#lis").onclick=()=>sayNar(text,{mode:"replace",mask:word});
    $("#hnt").onclick=()=>{if(state!=="play")return;hinted=1;const nx=$$(".blk:not(.gone)").find(x=>x.dataset.c===word[typed]);nx&&nx.classList.add("hint")};
    const letters=word.split("");const ab="ABCDEFGHIJKLMNOPRSTUWY".split("").filter(c=>!letters.includes(c));
    const all=shuffle(letters.map((c,i)=>({c,i})).concat(shuffle(ab).slice(0,DIS).map(c=>({c,i:-1}))));
    const n=all.length,cols=Math.min(n,n>8?7:6),rows=Math.ceil(n/cols),size=Math.min(8.6,62/cols);
    L.insertAdjacentHTML("beforeend",`<div class="slots" id="slots">${letters.map((c,i)=>`<div class="slot" id="sl${i}">${g===1?`<span class="gh">${c}</span>`:""}</div>`).join("")}</div>`+
      all.map((b,k)=>{const r=Math.floor(k/cols),c=k%cols,cnt=Math.min(cols,n-r*cols),x=50+(c-(cnt-1)/2)*(size+1.6),y=rows>1?56+r*(30/(rows-1)):68;
        return `<button class="blk" data-k="${k}" data-c="${b.c}" style="left:${x}%;top:${y+rnd(-1.5,1.5)}%;--r:${rnd(-7,7)}deg;width:${size}cqw;height:${size}cqw;font-size:${size*.62}cqw">${b.c}</button>`}).join(""));
    if(!st.how.cave){st.how.cave=1;await say("pip",PIP.how.cave)}
    await sayNar(text,{mask:word});state="play";
  }
  function flyTo(btn,slot,ch){
    const r=stage.getBoundingClientRect(),a=btn.getBoundingClientRect(),b=slot.getBoundingClientRect();
    const f=document.createElement("div");f.className="fly";f.textContent=ch;L.appendChild(f);
    const p=(x,y)=>[(x-r.left)/r.width*100,(y-r.top)/r.height*100];const [x1,y1]=p(a.left+a.width/2,a.top+a.height/2),[x2,y2]=p(b.left+b.width/2,b.top+b.height/2);
    f.animate([{left:x1+"%",top:y1+"%",transform:"translate(-50%,-50%) scale(1.2)"},{left:(x1+x2)/2+"%",top:Math.min(y1,y2)-10+"%",transform:"translate(-50%,-50%) scale(1.5)"},{left:x2+"%",top:y2+"%",transform:"translate(-50%,-50%) scale(1)"}],{duration:420,easing:"ease-in-out"}).onfinish=()=>{f.remove();slot.firstChild&&slot.firstChild.classList&&slot.firstChild.remove();slot.insertAdjacentText("beforeend",ch);slot.classList.add("f")};
    particles(x1,y1,9,null,7);
  }
  L.onpointerdown=async e=>{
    const b=e.target.closest(".blk");if(!b||state!=="play"||b.classList.contains("gone"))return;
    if(b.dataset.c===word[typed]){sfx.crack();setTimeout(()=>sfx.shatter(),60);b.classList.add("gone");$$(".blk.hint").forEach(x=>x.classList.remove("hint"));flyTo(b,$("#sl"+typed),word[typed]);sfx.ding(typed);typed++;
      if(typed===word.length){state="done";await sleep(500);if(GAME!==GAMES.cave)return;$("#slots").classList.add("done");const pts=miss||hinted?5:10;if(!record(M,miss||hinted?"help":"ok",pts,50,36))return;await feedback(true,"",{pts,help:!!(miss||hinted),explain:esc(T.clean(cur[2]))});ask()}}
    else{b.classList.remove("no");void b.offsetWidth;b.classList.add("no");sfx.bonk();miss++;$$("#lv i").forEach((x,k)=>x.classList.toggle("x",k<miss));anim(vil,"hop");
      if(miss>=AUTOH){const nx=$$(".blk:not(.gone)").find(x=>x.dataset.c===word[typed]);nx&&nx.classList.add("hint")}
      if(miss>=MAXM){state="done";for(let k=typed;k<word.length;k++){const s=$("#sl"+k);s.textContent=word[k]}$$(".blk").forEach(x=>x.classList.add("gone"));taunt();if(!record(M,"no",0))return;await feedback(false,word,{explain:esc(T.clean(cur[2]))});ask()}}
  };
  this.key=e=>{const k=e.key.toUpperCase();if(/^[A-Z]$/.test(k)&&state==="play"){const b=$$(".blk:not(.gone)").find(x=>x.dataset.c===k&&k===word[typed])||$$(".blk:not(.gone)").find(x=>x.dataset.c===k);if(b)b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}))}};
  this.letters=()=>state==="play"||state==="wait";
  this.dbg=()=>({state,next:word[typed]});
  this.skip=()=>{if(state!=="done"){state="done";VQ.flush();M.qi++;save();ask()}};
  ask();
}};

/* =========================================================
   4. NIGHT SKY — flying sleigh catches word balloons (canvas)
   ========================================================= */
GAMES.sky={start(M){
  GAME=this;const g=st.grade,cv=makeCanvas(),ctx=cv.ctx;music("action");
  const ROWS=[.4,.58,.76],free=g>=4,SPD=[0,.11,.12,.13,.15,.17,.19][g]/modeMul(),STATIC=st.opt.timers===false;let playBtn=null;
  let roofs=null,sy=.58,ty=.58,row=1,vy=0,dist=0,balloons=[],sparks=[],state="wait",cur=null,ci=0,tries=0,gapEl=null;
  const twk=Array.from({length:50},()=>({x:Math.random(),y:Math.random()*.6,p:Math.random()*6}));
  L.insertAdjacentHTML("beforeend",`<button class="ctl u" id="ku" aria-label="Up">˄</button><button class="ctl d" id="kd" aria-label="Down">˅</button>`);
  const move=d=>{if(free){ty=clamp(ty+d*.12,.32,.82)}else{row=clamp(row+d,0,2);ty=ROWS[row]}sfx.click()};
  $("#ku").onpointerdown=e=>{e.stopPropagation();move(-1)};$("#kd").onpointerdown=e=>{e.stopPropagation();move(1)};
  let drag=false;const setY=e=>{const r=cv.c.getBoundingClientRect(),y=(e.clientY-r.top)/r.height;if(free)ty=clamp(y,.32,.82);else{row=y<.49?0:y<.67?1:2;ty=ROWS[row]}};
  cv.c.onpointerdown=e=>{if(STATIC&&state==="play"){const r=cv.c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;const b=balloons.find(b=>b.alive&&Math.abs(px-b.x)<.08&&py>b.y-.16&&py<b.y+.1);if(b){ty=b.y;sy=b.y;caught(b);return}}drag=true;setY(e)};cv.c.onpointermove=e=>{if(drag)setY(e)};window.addEventListener("pointerup",()=>drag=false);
  this.key=e=>{if(e.key==="ArrowUp")move(-1);if(e.key==="ArrowDown")move(1);if(e.key===" "&&playBtn){e.preventDefault();playBtn.onpointerdown(new Event("x"))}if(STATIC&&state==="play"&&/^[123]$/.test(e.key)){const b=balloons[+e.key-1];if(b&&b.alive){ty=b.y;sy=b.y;caught(b)}}};
  this.dbg=()=>({state,ci,row,ty,free,bal:balloons.map(b=>({i:b.i,row:b.row,x:b.x,alive:b.alive}))});
  this.skip=()=>{if(state==="play"||state==="ready"){state="done";if(playBtn){playBtn.remove();playBtn=null}VQ.flush();balloons=[];M.qi++;save();ask()}};
  place(vil,88,14,22);bubbleAt("#vb",66,14);bubbleAt("#pb",3,22);
  async function ask(){
    if(M.qi>=M.picks.length)return missionComplete(3);
    const it=item(M,M.qi);cur=it;tries=0;state="wait";balloons=[];
    let opts,html,fullAudio=null;
    if(it.key==="qa"){const x=it.x;opts=shuffle(x.slice(2).filter(Boolean));ci=opts.indexOf(x[2]);
      html=`<div class="qp"><span>${esc(x[0])}</span>${x[1]?`<span class="qe">${optHTML(x[1])}</span>`:""}<button class="say sm" id="lis">${SPK}</button></div>`}
    else{const x=it.x,ans=x[0].match(/\{(.+?)\}/)[1];opts=shuffle([ans,x[1],x[2]]);ci=opts.indexOf(ans);fullAudio=T.full(x[0]);
      html=`<div class="qp"><span>${esc(x[0].split(/\{.+?\}/)[0])}<span class="gap" id="gap">${esc(ans)}</span>${esc(x[0].split(/\{.+?\}/)[1])}</span></div>`}
    await nextTurnBanner();if(GAME!==GAMES.sky)return;
    qcard(meta(M)+html+`<div class="strip">${opts.map((o,i)=>`<span style="--c:${LANEC[i]}">${optHTML(o)}</span>`).join("")}</div>`);gapEl=$("#gap");
    const lis=$("#lis");if(lis)lis.onclick=()=>sayNar(it.x[0],{mode:"replace"});
    if(!st.how.sky){st.how.sky=1;await say("pip",PIP.how.sky)}
    if(it.key==="qa")await sayNar(it.x[0]);
    if(GAME!==GAMES.sky)return;
    const rows=shuffle([0,1,2]);
    balloons=opts.map((o,i)=>({o,i,row:rows[i],x:STATIC?.46+i*.19:1.08+i*.36,col:LANEC[i],alive:1,pop:0}));
    cur.full=fullAudio;
    state="ready";playBtn=document.createElement("button");playBtn.className="btn gold gobtn";playBtn.textContent=STATIC?"▶ Ready!":"▶ Play!";L.appendChild(playBtn);
    playBtn.onpointerdown=e=>{e.stopPropagation();if(state!=="ready")return;playBtn.remove();playBtn=null;state="play"};
  }
  async function caught(b){
    b.alive=0;b.pop=1;sfx.pop();
    const px=b.x*cv.W,py=b.y*cv.H;for(let i=0;i<24;i++)sparks.push({x:px,y:py,vx:rnd(-300,300),vy:rnd(-300,200),life:1,c:b.i===ci?pick(["#ffc629","#22a052","#fff"]):"#cfe8ff"});
    if(b.i===ci){state="done";balloons.forEach(x=>x.alive=0);const pts=[10,5,2][tries]||2;if(gapEl)gapEl.classList.add("fill");sfx.bells();
      if(!record(M,tries?"help":"ok",pts,20,ty*100-10))return;
      if(cur.full)sayNar(cur.full);await feedback(true,"",{pts,help:!!tries,explain:tries&&cur.key==="gram"?whyGram(cur.x):""});ask()}
    else{tries++;sfx.bonk();taunt();banner("Oops! Not that one!","no");shakeStage()}
  }
  loop((dt,t)=>{
    const W=cv.W,H=cv.H;dist+=dt;
    sy+=(ty-sy)*Math.min(1,dt*6);vy=(ty-sy);
    const img=SPR.night;
    if(img&&img.naturalWidth){const iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(W/iw,H/ih);ctx.drawImage(img,0,0,iw,ih*.7,(W-iw*sc)/2,(H-ih*sc)/2,iw*sc,ih*.7*sc);
      // scrolling rooftops (mirrored tiling)
      if(!roofs){const sh=Math.round(ih*.3);roofs=document.createElement("canvas");roofs.width=iw;roofs.height=sh;const rc=roofs.getContext("2d");rc.drawImage(img,0,ih-sh,iw,sh,0,0,iw,sh);rc.globalCompositeOperation="destination-out";const gg=rc.createLinearGradient(0,0,0,sh*.45);gg.addColorStop(0,"rgba(0,0,0,1)");gg.addColorStop(1,"rgba(0,0,0,0)");rc.fillStyle=gg;rc.fillRect(0,0,iw,sh*.45)}
      {const yb=(H-ih*sc)/2+ih*.69*sc,gq=ctx.createLinearGradient(0,yb,0,H);gq.addColorStop(0,'#1b2f63');gq.addColorStop(1,'#0c1533');ctx.fillStyle=gq;ctx.fillRect(0,yb,W,H-yb)}
      const dh=roofs.height*sc,dw=iw*sc,off=(dist*W*.06)%(dw*2),y0=H-dh;
      for(let k=-1;k<3;k++){const x=k*dw*2-off;ctx.drawImage(roofs,x,y0,dw,dh);ctx.save();ctx.translate(x+dw*2,y0);ctx.scale(-1,1);ctx.drawImage(roofs,0,0,dw,dh);ctx.restore()}}
    for(const s of twk){ctx.globalAlpha=.35+.65*Math.abs(Math.sin(t/600+s.p));ctx.fillStyle="#fff";ctx.fillRect(s.x*W,s.y*H,2,2)}ctx.globalAlpha=1;
    // balloons
    for(const b of balloons){if(!b.alive)continue;b.x-=SPD*dt*(state==="play"&&!STATIC?1:0);if(b.x<-.12)b.x+=1.3;b.y=ROWS[b.row]+Math.sin(t/500+b.i)*.012;
      const x=b.x*W,y=b.y*H,r=H*.055;ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-r*.2);ctx.lineTo(x,y-r*1.1);ctx.stroke();
      ctx.fillStyle=b.col;ctx.beginPath();ctx.ellipse(x,y-r*2,r*.85,r,0,0,7);ctx.fill();ctx.fillStyle="rgba(255,255,255,.45)";ctx.beginPath();ctx.ellipse(x-r*.3,y-r*2.35,r*.2,r*.3,-.5,0,7);ctx.fill();
      const cw=W*.15,ch=H*.085;roundRect(ctx,x-cw/2,y-ch*.2,cw,ch,ch*.25);ctx.fillStyle="#fff";ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=b.col;ctx.stroke();
      drawSpec(ctx,b.o,x,y+ch*.3,ch*.85,cw*.88);
      // catch test against the sleigh's front
      const sx=W*.2,syy=sy*H;if(state==="play"&&!STATIC&&Math.abs(x-(sx+W*.05))<W*.075&&Math.abs(y-syy)<H*.08)caught(b)}
    // sleigh
    const si=SPR.sleigh;if(si&&si.naturalWidth){const h=H*.2,w=h*si.naturalWidth/si.naturalHeight,x=W*.2,y=sy*H;ctx.save();ctx.translate(x,y);ctx.rotate(clamp(vy*2.2,-.3,.3));ctx.drawImage(si,-w*.55,-h*.62,w,h);ctx.restore();
      if(!st.opt.low&&Math.random()<.8)sparks.push({x:x-w*.45,y:y+rnd(-h*.1,h*.2),vx:rnd(-160,-60),vy:rnd(-20,20),life:.8,c:pick(["#ffe9a0","#fff","#ffc629"])})}
    for(let i=sparks.length-1;i>=0;i--){const f=sparks[i];f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.life<=0){sparks.splice(i,1);continue}ctx.globalAlpha=f.life;ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,3,0,7);ctx.fill();ctx.globalAlpha=1}
  });
  (async()=>{await countdown();ask()})();
}};

/* =========================================================
   5. ICE CASTLE — boss battle with hearts, fuse and phases
   ========================================================= */
GAMES.castle={start(M){
  GAME=this;const g=st.grade;music("boss");
  const HEARTS=[0,5,5,4,3,3,3][g]+(st.opt.mode==="calm"?1:0),FUSE=([0,0,0,20,18,15,12][g])*modeMul(),nT=st.nT,HPMAX=nT<=1?5:Math.ceil(5/nT)*nT;
  M.hp=M.hp??HPMAX;M.hearts=M.hearts??HEARTS;M.hpmax=HPMAX;
  place(vil,60,18,76);vil.style.zIndex=11;place(pip,1,62,36);bubbleAt("#vb",42,46);bubbleAt("#pb",12,50);
  let state="wait",cur=null,opts=[],ci=0,fuseT=0,fuseMax=0;
  const ui=()=>{$("#bhp").style.width=(M.hp/HPMAX*100)+"%";$("#bhl").style.width=(M.hp/HPMAX*100)+"%";$("#hts").innerHTML=Array.from({length:HEARTS},(_,i)=>`<span class="${i<M.hearts?"":"lost"}">${emoImg("❤️")}</span>`).join("")};
  L.innerHTML=`<div class="hearts" id="hts"></div><div class="bossbar">Grumbleflake<div class="bar"><i class="lag" id="bhl"></i><i class="val" id="bhp"></i></div></div><div class="fuse" id="fuse" style="display:none"><i id="fi"></i></div><div class="opts" id="opts"></div>`;
    ui();
  async function ask(){
    if(M.hp<=0&&(nT<=1||M.qi%nT===0))return defeat();
    const idx=M.qi%M.picks.length;cur=item(M,idx).x;state="wait";vMood("cast");
    opts=shuffle([cur[1],cur[2],cur[3]]);ci=opts.indexOf(cur[1]);
    await nextTurnBanner();
    const card=qcard(`<div class="qm">${M.hp<=0?"Bonus question":"Final battle"}${st.nT>1?" · "+esc(curTeam().n):""}</div><div class="qp"><span>${esc(cur[0])}</span>${cur[4]?`<span class="qe">${optHTML(cur[4])}</span>`:""}<button class="say sm" id="lis">${SPK}</button></div>`);
    card.style.left="3%";card.style.transform="none";card.style.width="55%";card.style.top="17%";
    $("#lis").onclick=()=>sayNar(cur[5]||cur[0],{mode:"replace",nosub:!!cur[5]});
    $("#opts").innerHTML=opts.map((o,k)=>`<button class="cry" data-k="${k}">${optHTML(o)}</button>`).join("");
    if(!M.started){M.started=1;await say("pip",PIP.how.castle);await say("vil",VIL.boss)}
    await sayNar(cur[0]);if(cur[5])await sayNar(cur[5],{nosub:true});
    state="play";
    if(st.opt.timers&&FUSE>0){fuseMax=FUSE;fuseT=FUSE;$("#fuse").style.display="block"}
  }
  $("#opts").onclick=e=>{const b=e.target.closest(".cry");if(b&&state==="play")choose(+b.dataset.k)};
  this.key=e=>{if(/^[123]$/.test(e.key)&&state==="play")choose(+e.key-1)};
  this.dbg=()=>({state,ci,hp:M.hp,hearts:M.hearts});
  this.skip=()=>{if(state==="play"){state="done";VQ.flush();M.qi++;save();ask()}};
  function flyBall(cls,from,to,ms){return new Promise(r=>{const b=document.createElement("div");b.className=cls;L.appendChild(b);const ap=Math.min(from[1],to[1])-14;b.animate([{left:from[0]+"%",top:from[1]+"%"},{left:(from[0]+to[0])/2+"%",top:ap+"%"},{left:to[0]+"%",top:to[1]+"%"}],{duration:ms,easing:"ease-in"}).onfinish=()=>{b.remove();r()}})}
  async function choose(k){
    state="done";$("#fuse").style.display="none";
    $$(".cry").forEach((c,i)=>{c.disabled=true;if(i===ci)c.classList.add("okk");else if(i===k)c.classList.add("bad")});
    if(k===ci){pMood("throw");sfx.whoosh();await flyBall("ball",[12,64],[76,46],560);pMood();
      vMood("hit");anim(vil,"shake");shakeStage();sfx.splat();sfx.shatter();particles(76,46,16,null,10);M.hp=Math.max(0,M.hp-1);ui();if(!record(M,"ok",10,76,36))return;hitVillainHP();
      const line=M.hp===2?VIL.hp2:M.hp===1?VIL.hp1:pick(VIL.ouch);say("vil",line);
      setTimeout(()=>vMood("cast"),1200);
      await feedback(true,"",{pts:10});ask()}
    else hurt(opts[ci]);
  }
  async function hurt(right){
    state="done";sfx.whoosh();await flyBall("iceball",[72,34],[12,72],650);sfx.freeze();
    $("#flash").classList.remove("on");void $("#flash").offsetWidth;$("#flash").classList.add("on");pMood("frozen");shakeStage();
    M.hearts--;ui();say("vil",VIL.hit);if(!record(M,"no",0))return;
    if(M.hearts<=0){setTimeout(()=>pMood(),1500);await showResult(false,`The answer is: <b>${optHTML(right)}</b><small>Brrr! No hearts left. You get your hearts back, but Grumbleflake gets some energy back too!</small>`);say("pip",PIP.retry);M.hearts=HEARTS;if(M.hp>0)M.hp=Math.min(HPMAX,M.hp+Math.ceil(HPMAX*.3));ui();save();return ask()}
    await feedback(false,optHTML(right));pMood();ask();
  }
  async function defeat(){
    state="end";$("#opts").innerHTML="";$("#qc")&&$("#qc").remove();vMood("happy");vil.classList.add("melt");await say("vil",VIL.defeat);vil.classList.remove("melt");
    missionComplete(4);
  }
  loop(dt=>{if(state==="play"&&fuseMax>0&&st.opt.timers){fuseT-=dt;$("#fi").style.width=clamp(fuseT/fuseMax*100,0,100)+"%";if(fuseT<=0){fuseMax=0;$$(".cry").forEach(c=>c.disabled=true);$$(".cry")[ci].classList.add("okk");hurt(opts[ci])}}});
  ask();
}};


/* Shared by the game and the audio build: which text each voice says. */
const art=w=>/^[aeiou]/i.test(w)?"an":"a";
const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
const T={
 find:(g,v)=>v[0]==="Santa"?"Find Santa!":`Find the ${v[0]}!`,
 reveal:(g,v)=>g>=5?`${cap(v[0])}!`:(v[2]===1?`They're ${v[0]}.`:v[2]===2?`It's ${v[0]}.`:`It's ${art(v[0])} ${v[0]}.`),
 def:(g,v)=>v[3],
 spell:(g,s)=>{const w=s[0].charAt(0)+s[0].slice(1).toLowerCase();return `${w}. ${s[2]} ${w}.`},
 full:s=>s.replace(/[{}]/g,""),
 clean:s=>s.replace(/\[[^\]]+\]\s*/g,"").replace(/\s+/g," ").trim()
};
function narratorLines(BANK){
 const out=[];
 for(const g of [1,2,3,4,5,6]){const B=BANK[g];
  B.vocab.forEach(v=>{if(g===1)out.push(T.find(g,v));else{if(g>=5)out.push(T.def(g,v));out.push(T.reveal(g,v))}});
  B.listen.forEach(l=>{out.push(l[0]);if(l[1])out.push(l[1])});
  B.spell.forEach(s=>out.push(T.spell(g,s)));
  if(B.qa)B.qa.forEach(q=>out.push(q[0]));
  if(B.gram)B.gram.forEach(s=>out.push(T.full(s[0])));
  B.boss.forEach(b=>out.push(b[0]));
 }
 return [...new Set(out)];
}
function charLines(PIP,VIL){
 const flat=o=>Object.values(o).flatMap(x=>typeof x==="string"?[x]:Array.isArray(x)?x:Object.values(x));
 return {pip:[...new Set(flat(PIP))],vil:[...new Set(flat(VIL))]};
}
if(typeof module!=="undefined")module.exports={T,narratorLines,charLines};

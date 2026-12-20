import {dayNumber} from "../state/rewards";
import {cargo,settle,supply} from "../state/harbour";
import {esc} from "./text";
import {portrait} from "../adventure/byte";
import {equipment} from "../state/collection";

// The pier teaches quoted output. Expand the deck only from completed lessons.
export function deck(cards,library){
  const seen=new Set(cards),types=["message","quotes","brackets"];
  const courses=library.slice(0,2).map(c=>c.lessons.filter(r=>seen.has(r.creditKey||r.key)));
  const js=courses[1].length>courses[0].length;
  for(const row of courses[+js]){
    const clue=row.title+" "+row.group;
    if(/add|integer|math|calculat|number|price|arithmetic/i.test(clue))types.push("sum");
    if(/compar|condition|at least|greater|branch/i.test(clue))types.push("gate");
    if(/variable|assign|store a|name a value/i.test(clue))types.push("variable");
  }
  const examples=[];
  for(const c of library){
    if(!seen.size||!c.base)continue;
    for(const r of c.lessons){
      if(r.kind!=="Existing"||!seen.has(r.key))continue;
      const l=c.base.lessons[r.old];
      if(!l.view&&l.example?.length<=150&&l.options?.length===3&&new Set(l.options).size===3&&l.options.every(x=>typeof x==="string"&&x.length<=44))
        examples.push([c.name+" · Pick the output",l.example,...l.options]);
    }
  }
  return {js,types:[...new Set(types)],examples};
}
export function puzzleFor(seed,{js,types,examples=[]}){
  const name=["Pip","Noor","Mei","Sol","Zee","Kai","Luz","Ari","Ada","Indy"][seed%10];
  const call=js?"console.log":"print",line=call+'("'+name+'")',n=2+seed%17;
  const [prompt,code,...choices]=examples.length&&seed%4===0?examples[Math.floor(seed/4)%examples.length]:{
    message:["Pick the output",line,name,'"'+name+'"',call],
    quotes:["Spot the broken line","Find the missing quote.",line.replace('"',""),line,call+"('"+name+"')"],
    brackets:["Fix one line",line.slice(0,-1),line,line+")",line.slice(0,-1)+"]"],
    sum:["How many crates?",call+"("+n+" + 3)",n+3,n-3,""+n+3],
    gate:["Let "+n+" and up aboard","tickets ___ "+n,">=",">","<"],
    variable:["Pick the output",(js?"let ":"")+"crew = "+n+"\n"+call+"(crew)",n,"crew",n+1]
  }[types[seed%types.length]];
  const answer=choices[0];
  choices.unshift(...choices.splice(1+Math.floor(seed/7)%3));
  return {prompt,code,answer,choices};
}
const $=id=>document.getElementById(id);
export function harbourGames(v,library,open,refresh,sound){
  const r=v.rewards;
  function sync(){
    refresh();
    if($("mapSparks"))$("mapSparks").textContent=r.sparks;
    if($("crate"))$("crate").querySelector("span").textContent=r.supplyDay>=dayNumber()?"Supply calendar":"Daily Supply Crate";
    if($("bounty"))$("bounty").textContent=r.bountyDay>=dayNumber()?"Bounty stamped":"Glitch Bounty · 60s";
  }
  function calendar(message=""){
    const day=dayNumber(),ready=day>r.supplyDay,count=r.deliveries%7||(!ready?7:0);
    open(`<div class="overline">Pip’s supply boat</div><h2>Seven days of cargo</h2>
      <p>Come back when you like. Missed days just pause the boat.</p>
      <div class="supply">${cargo.map((n,i)=>`<div class="${i<count?"claimed":i===count?"due":""}">
      Day ${i+1}<svg viewBox="0 0 32 28" aria-hidden="true"><path fill="${i<count?"#51dfbb":"#d28345"}" d="M2 4h28v22H2z"/>
      <path stroke="#69394a" stroke-width="3" d="M4 6l24 18M28 6L4 24M1 6h30M1 24h30"/><path fill="#ffe08d" d="M12 10h8v9h-8z"/></svg>
      <b>${i<count?"Claimed":"+"+n}</b>${i===2?"Mystery":i===6?"Beacon":""}</div>`).join("")}</div>
      <p role="status">${message||"Day 3 brings a surprise. Day 7 brings a golden beacon pet!"}</p>
      <button class="primary" id="unpack" ${ready?"":"disabled"}>${ready?"Open today’s crate":"More cargo tomorrow"}</button>
      <button class="subtle" id="hunt">Daily bounty · ${r.stamps} stamps</button>`);
    $("unpack").onclick=()=>{const gift=supply(r,dayNumber());sync();calendar(gift)};
    $("hunt").onclick=()=>start("daily");
  }
  function menu(){
    open(`<h2>Bug Blitz</h2><p>Zap ten glitches. Each clean hit adds a multiplier up to ×5. A miss resets the combo.</p>
      <div class="playRow"><button class="primary" id="sprint">60 seconds · Best ${r.blitzBest}</button>
      <button class="subtle" id="relax">Relaxed · Best ${r.relaxedBest}</button></div>`);
    $("sprint").onclick=()=>start("sprint");
    $("relax").onclick=()=>start("relaxed");
  }
  function start(mode){
    const day=dayNumber(),daily=mode==="daily",timed=mode!=="relaxed",limit=daily?1:10;
    if(daily&&r.bountyDay>=day)return calendar("Already stamped! A new glitch sails in tomorrow.");
    const pool=deck(r.collection.cards,library),seed=daily?day:Math.floor(Math.random()*10000);
    const end=performance.now()+60000;
    let score=0,combo=0,hits=0,turn=0,timer,done=false;
    open('<section id="blitz"></section>');
    const host=$("blitz"),modal=$("modal");
    function stop(){done=true;clearInterval(timer);modal.removeEventListener("close",stop)}
    function finish(){
      if(done)return;
      stop();
      const bonus=settle(r,mode,day,score,hits);
      sync();
      host.innerHTML=`<h2>${daily?hits?"Bounty stamped!":"Glitch escaped!":"Bug Blitz · "+score}</h2>
        <p>${hits} / ${limit} rescued · +${bonus} Sparks</p>
        <p>${daily?r.stamps+" harbour stamps":"Personal best "+(timed?r.blitzBest:r.relaxedBest)}</p>
        <button class="primary" id="again">${daily&&hits?"Supply calendar":"Play again"}</button>`;
      $("again").onclick=daily?hits?()=>calendar():()=>start(mode):menu;
    }
    function tick(){
      if(!host.isConnected||!modal.open)return stop();
      const seconds=Math.ceil((end-performance.now())/1000);
      if(seconds<=0)return finish();
      $("clock").textContent=seconds+"s";
    }
    function draw(note=""){
      const q=puzzleFor(seed+turn*31,pool);
      host.innerHTML=`<div class="overline">${daily?"Daily Glitch Bounty":"Bug Blitz"} · ${turn+1}/${limit}　<b id="clock">∞</b></div>
        <div class="dock">${portrait(turn?combo?"cheering":"puzzled":"curious",equipment(r,v.gear))}<strong>${score} pts · ×${Math.min(5,combo+1)}　${esc(note)}</strong></div>
        <h2>${esc(q.prompt)}</h2><pre>${esc(q.code)}</pre>
        <div class="playRow">${q.choices.map((x,i)=>`<button class="subtle" data-zap="${i}">${esc(x)}</button>`).join("")}</div>`;
      if(timed)tick();
      host.querySelectorAll("[data-zap]").forEach(b=>b.onclick=()=>{
        if(done||!b.isConnected)return;
        if(timed&&performance.now()>=end)return finish();
        const ok=q.choices[b.dataset.zap]===q.answer;
        combo=ok?Math.min(5,combo+1):0;
        if(ok){hits++;score+=100*combo}
        sound.effect(ok?"win":"bonk",combo);
        if(++turn===limit){
          host.querySelectorAll("button").forEach(x=>x.disabled=true);
          host.querySelector("strong").textContent=ok?"Zap!":"Answer · "+q.answer;
          setTimeout(()=>{if(host.isConnected&&modal.open)finish()},500);
        }else draw(ok?"Zap!":"Answer · "+q.answer);
      });
    }
    modal.addEventListener("close",stop);
    if(timed)timer=setInterval(tick,200);
    draw();
  }
  return {menu,calendar,bounty:()=>start("daily")};
}

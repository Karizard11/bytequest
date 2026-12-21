import {logEvent} from "../../playtest-log";
import {dayNumber} from "../state/rewards";
import {cargo,settle,supply} from "../state/harbour";
import {esc} from "./text";
import {portrait} from "../adventure/byte";
import {equipment} from "../state/collection";
import {courseLanguage} from "./language";
import {starters} from "../adventure/starters";

function prediction(c,row){
  const l=row.kind==="Existing"&&c.base?.lessons[row.old];
  if(l?.example?.length<=150&&l.options?.length===3&&new Set(l.options).size===3&&l.options.every(x=>typeof x==="string"&&x.length<=44))
    return [c.name+" · Pick the result",l.example,...l.options];
  const t=row.foundation?.forecast;
  if(t?.source?.length<=150&&/^-?\d{1,5}$/.test(t.answer))
    return [c.name+" · Predict the value",t.source,String(t.answer),String(+t.answer+1),String(+t.answer-1)];
}

export function deck(cards,library,active,completed){
  const seen=new Set(cards),types=["message","quotes","brackets"];
  const learned=c=>c.lessons.filter(r=>seen.has(r.creditKey||r.key)||completed?.(r));
  const course=active||library.find(c=>learned(c).length)||library[0];
  const language=courseLanguage(course),js=language==="JavaScript"||(!course.id&&course===library[1]);
  const examples=[],preferred=[];
  if(seen.size||completed)for(const c of library){
    for(const row of learned(c)){
      const card=prediction(c,row);
      if(card)(c===course?preferred:examples).push(card);
      if(c!==course)continue;
      const clue=row.title+" "+row.group;
      if(/add|integer|math|calculat|number|price|arithmetic/i.test(clue))types.push("sum");
      if(/compar|condition|at least|greater|branch/i.test(clue))types.push("gate");
      if(/variable|assign|store a|name a value/i.test(clue))types.push("variable");
    }
  }
  return {js,language,id:course.id,types:[...new Set(types)],preferred,examples};
}

// Supply just enough context to solve each glitch without running an external tool.
function micro(lang,name,n,type,id){
  const colour=["gold","cyan","lime","pink"][n%4];
  const line=starters.find(t=>t.name===lang)?.line.replace("Ahoy!",name);
  const print={
    TypeScript:`const crew: string = "${name}";\nconsole.log(crew);`,
    React:`console.log("${name}");`,"Node.js":`console.log("${name}");`,
    Ruby:`puts "${name}"`,PHP:`echo "${name}";`,Shell:`echo "${name}"`,Linux:`echo "${name}"`,
    Kotlin:`println("${name}")`,Swift:`print("${name}")`,Dart:`print("${name}");`
  };
  if(lang==="Git")return [
    ["Stage this file",name+".txt","git add "+name+".txt","git status","git diff"],
    ["Show the working tree status","git ___","status","log","branch"],
    ["Create a branch called "+name,"git ___ "+name,"branch","add","show"]
  ][type];
  if(lang==="CSS")return [
    ["Which text colour?",line.replace("gold",colour),colour,"black","white"],
    ["Repair the declaration",`h1 { color ___ ${colour}; }`,":","=","=>"],
    ["Which element gets the style?",`h1 { color: ${colour}; }`,"h1","p","body"]
  ][type];
  if(lang==="HTML")return [
    ["Read the heading",line,name,"h1","<h1>"],
    ["Close the heading","<h1>"+name+"___","</h1>","<h1>","</p>"],
    ["Pick the top-level heading",name,line,"<p>"+name+"</p>","<h2>"+name+"</h2>"]
  ][type];
  if(lang==="SQL")return [
    ["Which value is returned?",line,name,"SELECT","'"+name+"'"],
    ["Return this text",`___ '${name}';`,"SELECT","FROM","WHERE"],
    ["Pick the result",`SELECT ${n} + 3;`,n+3,n-3,""+n+3]
  ][type];
  const code=line||print[lang];
  if(!code)return conceptCard(id,name,n,type);
  if(lang==="Shell"||lang==="Linux")return [
    ["Pick the output",code,name,"echo",name+".txt"],
    ["Print this message","___ "+name,"echo","cd","cat"],
    ["Which is the argument?",code,name,"echo","$"+name]
  ][type];
  const token=code.match(/^[^\s(!]+[!]?/)[0];
  return [
    ["Pick the output",code,name,'"'+name+'"',token],
    ["Restore the missing quote",code.replace('"',"___"),'"',")",";"],
    ["Restore the first word",code.replace(token,"___"),token,token.toUpperCase(),"return"]
  ][type];
}
// A short, labelled example for courses that do not teach console output.
// Rotate the missing part so each prompt has one answer.
function conceptCard(id,name,n,type){
  const samples={
    devops:["Name the job", "jobs:", "  "+name+":", "    run: echo "+n],
    containers:["Pin the base image","FROM","base:"+n,"AS "+name],
    iac:["Declare a service",'resource "service"', '"'+name+'"',"{ size = "+n+" }"],
    sre:["Filter for successful requests","requests","|","good"],
    studio33:["Match the XML tags","<name>",name,"</name>"],
    cs0:["Double the place value each step","1","2","4"],
    discrete:["Both inputs must be true","true","AND","false"],
    webnet:["Find the scheme, host and path","https://","bay.example","/"+name],
    security:["Keep user data out of SQL syntax","SELECT * FROM crew","WHERE name =","?"],
    localdev:["List the directory contents","ls","-a","./"+name],
    os:["Start two copies of one program","1 program","2 running copies","2 processes"],
    langbuild:["Read the assignment tokens",name,"=",String(n)]
  };
  const [prompt,...parts]=samples[id==="studio13"?"devops":id]||["Keep the route, mark missing data unknown and return JSON","keep route","missing unknown","format json"];
  const answer=parts[type];
  const separator=["containers","iac","sre","localdev","langbuild","discrete"].includes(id)?" ":["webnet","studio33"].includes(id)?"":"\n";
  return [prompt+" · Fill the gap",parts.map((x,i)=>i===type?"___":x).join(separator),answer,...parts.filter(x=>x!==answer)];
}
export function puzzleFor(seed,{js,types,language,id,preferred=[],examples=[]}){
  const name=["Pip","Noor","Mei","Sol","Zee","Kai","Luz","Ari","Ada","Indy"][seed%10];
  const call=js?"console.log":"print",line=call+'("'+name+'")',n=2+seed%17;
  const index=Math.floor(seed/4);
  const pool=preferred.length&&(!examples.length||index%3!==2)?preferred:examples;
  const slot=preferred.length&&examples.length?
    (pool===preferred?index-Math.floor(index/3):Math.floor(index/3)):index;
  const card=pool.length&&seed%4===0?pool[slot%pool.length]:null;
  const glitch=!js&&language!=="Python"?micro(language,name,n,seed%3,id):null;
  const [prompt,code,...choices]=card||glitch||{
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
export function harbourGames(v,library,open,refresh,sound,active,completed){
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
    const pool=deck(r.collection.cards,library,active(),completed),seed=daily?day:Math.floor(Math.random()*10000);
    const end=performance.now()+60000;
    let score=0,combo=0,hits=0,turn=0,timer,done=false;
    open('<section id="blitz"></section>');
    const host=$("blitz"),modal=$("modal");
    function stop(){done=true;clearInterval(timer);modal.removeEventListener("close",stop)}
    function finish(){
      logEvent("complete","Bug Blitz · "+mode);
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
      host.innerHTML=`<div class="overline">${daily?"Daily Glitch Bounty":"Bug Blitz"} · ${esc(pool.language)} · ${turn+1}/${limit}　<b id="clock">∞</b></div>
        <div class="dock">${portrait(turn?combo?"cheering":"puzzled":"curious",equipment(r,v.gear))}<strong>${score} pts · ×${Math.min(5,combo+1)}　${esc(note)}</strong></div>
        <h2>${esc(q.prompt)}</h2><pre>${esc(q.code)}</pre>
        <div class="playRow">${q.choices.map((x,i)=>`<button class="subtle" data-zap="${i}">${esc(x)}</button>`).join("")}</div>`;
      if(timed)tick();
      host.querySelectorAll("[data-zap]").forEach(b=>b.onclick=()=>{
        if(done||!b.isConnected)return;
        if(timed&&performance.now()>=end)return finish();
        const ok=q.choices[b.dataset.zap]===q.answer;
        logEvent(ok?"pass":"error","Bug Blitz");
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

import {haptic} from "../feedback/haptics";
import {portrait} from "../adventure/byte";
import {crew} from "../adventure/crew";
import {equipment} from "../state/collection";
import {capture} from "../lessons/replay";
import {esc} from "./text";
import {ferry,glitch} from "../adventure/props";
const openings={
  js0:["Byte Radio","Run the page, then tap Tune in."],
  rust0:["Mission control","Run the rover’s startup check."],
  go0:["Dispatch desk","Send a status code to the dispatch log."],
  lua0:["Treasure chest","Open the chest to see the loot."],
  ruby0:["Scoreboard","Lead the team chant!"],
  php0:["Registration","Send an event heading to the page."]
};
const props={
  sign:'<path fill="#674155" d="M62 19h6v36h-6zM165 19h6v36h-6z"/>',
  ticket:'<path fill="#e26b64" d="M68 4h91l6 10H62z"/><path fill="#ffe2a2" d="M70 14h86v5H70z"/>',
  gate:'<path fill="#d19467" d="M90 42h6v13h-6zM154 42h6v13h-6z"/><path class="bridge" stroke="#ffdb76" stroke-width="4" d="M93 42h64"/>',
  boss:glitch
};
export function stageType(row,task,boss){
  if(!boss&&(task.lab||task.l?.view||task.l?.model||task.spec?.browserLab||["HTML","CSS","React","Three.js"].includes(task.l?.lang)))return "creation";
  if(boss||task.repair||(boss==null&&(row.k===9||/debug|repair|bug hunt/i.test(row.kind+" "+row.title))))return "boss";
  const src=task.answer||task.l?.example||"";
  if(/\b(if|else|elif)\b/.test(src))return "gate";
  if(/receipt|ticket|calculat|variable|number|math|price/i.test(row.title+" "+row.group)||/\w\s*=\s*[^=]|\d\s*[-+*/]/.test(src))return "ticket";
  return "sign";
}
function checks(t){
  const s=t.spec;
  return s?.rows?.length||s?.stdin?.length||s?.probes?.length||s?.tests?.length||s?.inputs?.length||s?.loader?.cases?.length||s?.logCases?.rows?.length||s?.inputPrint?.[1]?.length||(s?.flags?4:s?.crewInput||s?.scoreChange?3:1);
}
export function goalPeek(title,body){
  return '<details class="goalPeek"><summary>Goal · '+esc(title)+'</summary><div>'+body+'</div></details>';
}
export function stage(host,v,row,tasks,index,boss,tone){
  host.querySelector(".reactive")?.remove();
  const task=tasks[index],type=stageType(row,task,boss);
  // Preview labs still get a visible reaction on phones. Their full rendered
  // page or model stays in Output.
  const kind=type==="creation"&&matchMedia("(max-width:900px)").matches?"sign":type;
  // Browsers recover malformed markup, and some runners allow missing punctuation.
  // A deliberately broken draft still needs a repair before it earns credit.
  let dare;
  const fault=source=>source===dare?.code?dare?.clue:"";
  if(kind==="creation"){
    host.dataset.stage=kind;
    let note;
    return {fault,edited(){},error(){if(dare)note.textContent=dare.clue},aha(text){if(note)note.textContent=text},
      dare(d,host){dare=d;note=host;note.textContent=d.prompt},
      win(){if(dare)note.textContent=dare.fixed;dare=null}};
  }
  delete host.dataset.stage;
  const dock=document.createElement("section"),battle=kind==="boss";
  dock.className="reactive dock";
  dock.dataset.stage=kind;
  host.prepend(dock);
  const total=tasks.reduce((n,t)=>n+checks(t),0),before=tasks.slice(0,index).reduce((n,t)=>n+checks(t),0);
  const [label,prompt]=openings[task.l?.key]||[];
  const sign=label||{sign:"Harbour neon",ticket:"Ferry tickets",gate:"Drawbridge"}[kind];
  let hit=false;
  function say(mood,text){
    dock.querySelector(".buddy").outerHTML=portrait(mood,equipment(v.rewards,v.gear));
    dock.querySelector(".speech").textContent=text;
  }
  function render(mood,text,result={},source="",preview=false){
    const success=mood==="cheering",failed=mood==="puzzled";
    const rows=result.observations||[], first=rows.find(x=>!x.ok)||rows[0];
    const shown=String(first?.value??result.output??"");
    const fallback=failed?"Signal lost":success?(task.l?.view?"Live preview":"No output"):sign;
    const damage=preview?0:success?checks(task):Math.min(checks(task)-1,rows.filter(x=>x.ok).length);
    const hp=total-before-damage;
    dock.dataset.state=success?"good":failed?"bad":"ready";
    dock.innerHTML=`<div class="waterfront">
      <svg class="props" viewBox="0 0 204 64" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#24609d" d="M0 51h204v13H0z"/>
      <path class="ripples" stroke="${success?"#ffe27d":"#71c5dc"}" d="M10 61h29m6-6h19m10 5h25m4-7h30m12 6h36m-93-3h15m20 5h15"/>
      ${props[kind]}${battle?'<path class="zap" d="M31 38l25-8 18 10 30-8 16 10 26-6" fill="none" stroke="#78ffff" stroke-width="3"/>':ferry}</svg>
      ${portrait(mood,equipment(v.rewards,v.gear))}
      ${battle?`<div class="health">Glitch Gremlin <b></b><progress max="${total}" aria-label="Glitch HP"></progress></div>`:
        `<output>${esc(shown.trim().slice(0,65)||fallback)}</output>`}
      </div><div class="speech" role="status">${esc(text)}</div>`;
    if(battle){
      const meter=dock.querySelector("progress"),water=dock.firstChild;
      const update=n=>{
        meter.value=n;
        dock.querySelector(".health b").textContent=n+" / "+total+" HP";
        if(!n){
          water.classList.add("cleared");
          for(let i=0;i<22;i++){
            const bit=document.createElement("i");
            bit.style.cssText=`--x:${i*53%161-112}px;--y:${i*29%95-55}px;background:hsl(${i*79} 90% 70%)`;
            water.append(bit);
          }
        }
      };
      update(hp+damage);
      for(let n=1;n<=damage;n++)setTimeout(()=>{
        if(!water.isConnected)return;
        water.classList.remove("strike");
        void water.offsetWidth;
        water.classList.add("strike");
        tone?.(430+Math.min(n,10)*65,.08);
        update(hp+damage-n);
      },(n-1)*Math.min(170,1200/damage));
      if(!success&&!failed)dock.insertAdjacentHTML("beforeend",crew(row.j));
    }
    if(kind==="gate"&&source&&["Python","JavaScript"].includes(task.l?.lang)){
      const s=task.spec, out=dock.querySelector("output");
      const sample=rows.indexOf(first),target=s?.rows?s.expr:"";
      const setup=first?.setup?(task.l.lang==="JavaScript"?"let ":"")+first.setup+"\n":"";
      capture(setup+source,task.l.lang,target,s?.rows?.[sample]?.[0],s?.stdin?.[sample]?.[0]).then(({frames=[]})=>{
        if(!out.isConnected)return;
        const lines=(setup+source).split("\n"),visited=new Set(frames.map(f=>f.line));
        const branches=lines.flatMap((line,i)=>{
          const tag=line.match(/^\s*}?\s*(if|elif|else if|else)\b/)?.[1];
          return tag&&visited.has(i+2)&&!/^\s*(?:}|else|elif)/.test(lines[i+1]||"")?[tag]:[];
        });
        if(branches.length)out.prepend(branches.join(" › ")+" · ");
      });
    }
  }
  const intro={
    boss:"Aim for the glitch! Each rescue takes a hit point.",
    ticket:"Let’s print a ticket for Pip.",
    gate:"Which way will the ferry go?",
    sign:"Run your code to light the sign."
  };
  render("curious",prompt||intro[kind]);
  return {
    edited(){dock.dataset.state="editing"},
    fault,
    dare(d){dare=d;hit=false;say("aha",d.prompt)},
    error(message,result,source){
      if(/time limit|timed out|too long/i.test(message))v.rewards.badges.survivor=true;
      if(dare)hit=true;
      render("puzzled",dare?.clue||"Bonk! Take a peek at the clue.",result,source);
    },
    win(output,result,source,preview=false){
    if(battle)haptic("hit");
      render("cheering",hit?dare.fixed:battle?(preview?"Practice shot!":index===tasks.length-1?"Glitch squashed!":"Direct hit!"):"Look what you made!",result||{output},source,preview);
      dare=null;hit=false;
    },
    aha(text){say("aha",text)}
  };
}

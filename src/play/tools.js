import {capture} from "../lessons/replay";
import {equipment} from "../state/collection";
import {portrait} from "../adventure/byte";

export function stage(host,r,boss=false,position=0){
  const dock=document.createElement("div");
  dock.className="dock";
  host.prepend(dock);
  const [prop,name]=[["⚓","sign"],["🎪","kiosk"],["🚦","signal"],["🎆","launch pad"]][Math.floor(position/10)%4];
  let editing=false;
  function react(mood,text,output){
    editing=false;
    const gear=equipment(r);
    dock.innerHTML=portrait(mood,gear)+"<span></span><output></output>";
    dock.querySelector(":scope > span:nth-child(2)").textContent=text;
    dock.querySelector("output").textContent=String(output||"").slice(0,45)||
      (mood==="cheering"?gear.emote||"🎆":mood==="puzzled"?"?!?":boss?"👾":prop);
  }
  react("curious",boss?"Bug Boss ahead! Let’s clear the glitches.":"Give it a spin. I’ll watch the "+name+".");
  return {
    edited(){if(!editing&&dock.isConnected){react("curious","Ooh, a remix!");editing=true}},
    error(message){
      if(/time limit|timed out|too long/i.test(message))r.badges.survivor=true;
      react("puzzled","Bonk! We found a clue.");
    },
    win(output){react("cheering",boss?"Glitch squashed!":"Look what you made!",output)},
    aha(text){react("aha","Aha! "+text)}
  };
}

export function fragments(answer){
  const lines=answer.split("\n");
  if(lines.length>1)return lines.map((line,i)=>line+(i===lines.length-1?"":"\n"));
  return answer.match(/"[^"]*"|'[^']*'|[\w.]+\(?|[^\w.]+/g)||[];
}
export function spotlight(ed,answer,fill=false){
  const source=ed.state.doc.toString();
  let start=0;
  while(start<source.length&&source[start]===answer[start])start++;
  if(fill){
    const tokens=[...answer.matchAll(/"[^"]*"|'[^']*'|[\w]+/g)];
    const last=tokens.at(-1);
    if(!last)return;
    const value=answer.slice(0,last.index)+"___"+answer.slice(last.index+last[0].length);
    ed.dispatch({changes:{from:0,to:source.length,insert:value},selection:{anchor:last.index,head:last.index+3}});
  }else{
    const line=ed.state.doc.lineAt(start);
    ed.dispatch({selection:{anchor:line.from,head:line.to},scrollIntoView:true});
    return line.number;
  }
  ed.focus();
}

// Both editors use the same controls. Changes go through CodeMirror, including
// undo, normal draft saving, and cancellation of a pending run.
export function toys({ed,host,lang,answer,example,replace,play,early,reduce,spec}){
  if(!early||!["Python","JavaScript"].includes(lang)||!answer)return;
  const tools=document.createElement("section");
  tools.className="toys";
  host.before(tools);
  tools.innerHTML=`<div class="playRow"><button class="snap">Snap blocks</button><button class="xray">X-Ray Mode</button><button class="breakIt">Break it on purpose</button></div><div class="pieces"></div><div class="values"></div>`;
  const pieces=tools.querySelector(".pieces"),snap=tools.querySelector(".snap"),values=tools.querySelector(".values");
  let prior=null,run=0;
  snap.onclick=()=>{
    if(prior!==null){
      if(!ed.state.doc.length)replace(prior);
      pieces.replaceChildren();prior=null;snap.textContent="Snap blocks";ed.focus();return;
    }
    prior=ed.state.doc.toString();
    snap.textContent="Type it myself";
    const parts=fragments(answer);
    // Start a new line only once the first piece is picked.
    let picked=0;
    for(const part of parts.reverse()){
      const b=document.createElement("button");
      b.textContent=part.replaceAll("\n"," ↵").replace(/^ +/,s=>"·".repeat(s.length));b.className="subtle";
      b.onclick=()=>{
        replace((picked?ed.state.doc.toString():"")+part);
        b.disabled=true;
        if(++picked===parts.length)play.aha("Run your puzzle to see if the pieces fit.");
      };
      pieces.append(b);
    }
    const again=document.createElement("button");again.textContent="Start over";
    again.onclick=()=>{picked=0;replace(prior);for(const b of pieces.children)b.disabled=false};
    pieces.append(again);
  };
  tools.querySelector(".breakIt").onclick=()=>{
    const src=example||answer;
    const damaged=src.includes(")")?src.replace(")",""):src+"(";
    replace(damaged);play.aha("I stole a bracket! Run it, then put the missing piece back.");
  };
  tools.querySelector(".xray").onclick=async()=>{
    const token=++run,src=ed.state.doc.toString();
    values.textContent="Watching each line…";
    const target=spec?.rows?.length?spec.expr:"";
    const {frames=[],error,printed,answer}=await capture(src,lang,target,target?spec.rows[0][0]:[]);
    if(!host.isConnected||token!==run||ed.state.doc.toString()!==src)return;
    const lines=src.split("\n");
    const visited=new Set();
    const flow=document.createElement("div");
    flow.className="flow";
    const branches=lines.map((line,i)=>{
      if(!/\b(if|else|elif)\b/.test(line))return;
      const tag=document.createElement("span");
      tag.textContent=line.trim();
      flow.append(tag);
      return {i,tag};
    }).filter(Boolean);
    for(const {line,vars} of frames){
      if(!host.isConnected||token!==run||ed.state.doc.toString()!==src)return;
      visited.add(line);
      for(const {i,tag} of branches){
        // The interpreter skips the else keyword itself. Mark its body when entered.
        tag.classList.toggle("taken",visited.has(i+2)&&!/^\s*(?:}|else|elif)/.test(lines[i+1]||""));
      }
      values.replaceChildren(flow);
      const marker=document.createElement("mark");
      marker.textContent="▶ "+line+"  "+lines[line-1];
      values.append(marker);
      for(const [k,v] of vars){
        const box=document.createElement("code");box.textContent=k+" = "+v;values.append(box);
      }
      if(!reduce)await new Promise(resolve=>setTimeout(resolve,400));
    }
    if(!frames.length)values.textContent="";
    values.append(error||printed||answer||"End of trace");
  };
}

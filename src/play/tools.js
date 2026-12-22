import {capture} from "../lessons/replay";
export function fragments(answer){
  const lines=answer.split("\n");
  if(lines.length>1)return lines.map((line,i)=>line+(i===lines.length-1?"":"\n"));
  return answer.match(/"[^"]*"|'[^']*'|[\w.]+\(?|[^\w.]+/g)||[];
}
export function shuffled(answer){
  const parts=fragments(answer),order=parts.map((_,i)=>i);
  let seed=17;
  for(const c of answer)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
  for(let i=order.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [order[i],order[j]]=[order[j],order[i]];
  }
  if(order.length>1&&order.every((x,i)=>x===i))order.push(order.shift());
  if(order.length>2&&order.every((x,i)=>x===order.length-1-i))order.push(order.shift());
  return order;
}
export function sabotage(src,lang){
  const make=(code,bug,clue,fixed)=>({code,prompt:bug+" Run it and catch me!",clue,fixed});
  if(["HTML","XML","React"].includes(lang)&&/<\/[\w-]+>/.test(src))
    return make(src.replace(/<\/(?=[\w-]+>)/,"<"),"Two opening tags!","Put the slash back in the closing tag.","The tags match!");
  if(lang==="HTML"&&src.includes(">"))return make(src.replace(">",""),"I clipped a tag.","End the tag with >.","Tag closed!");
  if(lang==="CSS"&&src.includes(":"))return make(src.replace(":",""),"I hid the colon.","Separate the property and its value with a colon.","Your style is back!");
  const keyword=/\b(SELECT|FROM|UPDATE|INSERT|CREATE|WITH|DELETE)\b/i;
  if(lang==="SQL"&&!src.includes("'")&&keyword.test(src))
    return make(src.replace(keyword,word=>word.slice(0,-1)),"I shortened a keyword.","Check the spelling of each SQL keyword.","Query restored!");
  if(["Shell","Linux","Bash","Git"].includes(lang)){
    if(/[ \t]+\S+$/m.test(src))return make(src.replace(/[ \t]+\S+$/m,""),"I dropped an argument.","Restore the missing part at the end of the command.","The command is whole again!");
    return make(src.slice(0,-1),"I clipped a command.","Restore the last character.","Command restored!");
  }
  if(/>=|<=/.test(src))return make(src.replace(/([<>])=/,"$1"),"I shut the gate on a tie.","Let equality back through the gate.","Even the tie made it aboard!");
  if(/^(?:if|for|while|def) .*:/m.test(src))return make(src.replace(/^(if|for|while|def)( .*?):/m,"$1$2"),"A colon fell overboard.","Put the colon before the indented block.","That block is back on deck!");
  const calls=/^([ \t]*(?:print|console\.log)\(.*\);?)\n([ \t]*(?:print|console\.log)\(.*\);?)/m;
  const pair=calls.exec(src);
  if(pair&&pair[1]!==pair[2])return make(src.replace(calls,"$2\n$1"),"I scrambled two messages.","Swap the two calls back.","Perfect order, captain!");
  if(/[\w)] [*+-] /.test(src))return make(src.replace(/([\w)] )([*+-]) /,(_,x,op)=>x+(op==="+"?"- ":"+ ")),"I changed the maths.","Check which operator belongs in the calculation.","The till balances again!");
  if(/["']/.test(src))return make(src.replace(/["']/,""),"I pinched a quote.","Find the lonely quote and give it a partner.","The quotes are a pair again!");
  if(src.includes("}"))return make(src.replace("}",""),"A brace went missing.","Close the block with }.","The block is whole!");
  if(src.includes(";"))return make(src.replace(";",""),"A semicolon vanished.","Put the semicolon back at the end of the statement.","Statement complete!");
  return make(src.includes(")")?src.replace(")",""):src+"(","One bracket went swimming.","Match every opening bracket to its partner.","Click! The brackets fit.");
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
export function toys({ed,host,lang,answer,replace,play,early,reduce,spec}){
  if(!early||!lang||lang==="Text"||typeof answer!=="string"||!answer.trim())return;
  const traced=["Python","JavaScript"].includes(lang)&&!answer.includes(".querySelector");
  const tools=document.createElement("section");
  tools.className="toys";
  host.before(tools);
  tools.innerHTML=`<div class="playRow"><button class="snap">Snap blocks</button>${traced?'<button class="xray">X-Ray Mode</button>':""}<button class="breakIt">Break it on purpose</button></div><div class="pieces"></div><div class="values" role="status"></div>`;
  const pieces=tools.querySelector(".pieces"),snap=tools.querySelector(".snap"),values=tools.querySelector(".values");
  let prior=null,run=0;
  snap.hidden=fragments(answer).length>32;
  snap.onclick=()=>{
    if(prior!==null){
      if(!ed.state.doc.length)replace(prior);
      pieces.replaceChildren();prior=null;snap.textContent="Snap blocks";ed.focus();return;
    }
    prior=ed.state.doc.toString();
    snap.textContent="Type it myself";
    const parts=fragments(answer),order=shuffled(answer),history=[];
    let picked=[],drag;
    function change(next){
      history.push(picked);picked=next;paint();
    }
    function paint(){
      replace(picked.length?picked.map(i=>parts[i]).join(""):prior);
      pieces.replaceChildren();
      const rack=document.createElement("div");rack.className="rack";
      function chip(i,placed){
        const b=document.createElement("button");
        b.textContent=parts[i].replaceAll("\n"," ↵").replace(/^ +/,s=>"·".repeat(s.length));
        b.className=placed?"placed":"subtle";b.draggable=true;b.dataset.piece=i;
        b.onclick=()=>change(placed?picked.filter(n=>n!==i):[...picked,i]);
        b.ondragstart=e=>{drag=i;e.dataTransfer.setData("text/plain",parts[i])};
        b.ondragend=()=>{drag=undefined};
        return b;
      }
      for(const i of order)if(!picked.includes(i))pieces.append(chip(i,false));
      for(const i of picked)rack.append(chip(i,true));
      if(!picked.length)rack.textContent="Tap or drop here. Dots are spaces.";
      rack.ondragover=e=>e.preventDefault();
      rack.ondrop=e=>{
        e.preventDefault();
        if(drag===undefined)return;
        const next=picked.filter(i=>i!==drag);
        const at=picked.indexOf(+e.target.dataset.piece);
        next.splice(at<0?next.length:at,0,drag);change(next);
      };
      pieces.append(rack);
      for(const title of ["Undo","Start over"]){
        const b=document.createElement("button");b.textContent=title;
        b.disabled=title==="Undo"?!history.length:!picked.length;
        b.onclick=()=>{if(title==="Undo"){picked=history.pop();paint()}else change([])};
        pieces.append(b);
      }
      if(picked.length===parts.length)play.aha("Run your puzzle to see if the pieces fit.");
    }
    paint();
  };
  tools.querySelector(".breakIt").onclick=()=>{
    if(prior!==null)snap.click();
    const dare=sabotage(answer,lang);
    replace(dare.code);play.dare(dare,values);
  };
  if(!traced)return;
  tools.querySelector(".xray").onclick=async()=>{
    const token=++run,src=ed.state.doc.toString();
    values.textContent="Watching each line…";
    const target=spec?.rows?.length?spec.expr:"";
    const {frames=[],error,printed,answer}=await capture(src,lang,target,target?spec.rows[0][0]:[],spec?.stdin?.[0]?.[0]);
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

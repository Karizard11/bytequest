import {route} from "./routes";
import {logEvent} from "../../playtest-log"
import {ferry} from "./props";
import {portrait} from "./byte";
import {synth} from "../feedback/audio";
import {starters,harbourSign} from "./starters";
const $=id=>document.getElementById(id);

export function landing(launch,enabled=true){
  const pier=$("school"),sound=synth(()=>enabled);
  logEvent("view","Sunrise Bay · Pier");
  let track;
  pier.innerHTML=`<section class="pier">
    <div class="overline">Sunrise Bay　 /　 First landing</div>
    <h1>Light the harbour!</h1>
    <div class="harbour">${portrait()}<output>…</output><span><svg viewBox="6 32 44 28" shape-rendering="crispEdges" aria-hidden="true">${ferry}</svg></span></div>
    <fieldset class="starters"><legend>Choose your first course</legend>
    ${starters.map(t=>`<button data-starter="${t.id}">${t.name}</button>`).join("")}</fieldset>
    <p role="status"></p>
    <div class="playRow"><input id="line" aria-label="Harbour code" maxlength="64" spellcheck="false" autocapitalize="off" autocomplete="off"><button class="primary" id="ignite">▶ Run</button></div>
    <div class="playRow"><button data-word="🌞">Sunrise</button><button data-word="🦀">Crab rave</button><button data-word="★">Stars</button></div>
    <button class="primary" hidden id="depart">Explore Sunrise Bay →</button>
    <button class="link" id="skip">Skip to Library · All 117 courses</button></section>`;
  const sign=pier.querySelector("output"),note=pier.querySelector("p"),line=$("line");
  const quick=pier.querySelectorAll("[data-word]");
  function paint(result,reset=false){
    pier.querySelector(".harbour").classList.toggle("lit",!!result);
    sign.textContent=result?.message||(reset?"…":"?!?");
    sign.style.color=result?.colour||"";
    pier.querySelector(".buddy").outerHTML=portrait(reset?"curious":result?"cheering":"puzzled");
    $("depart").hidden=!result;
  }
  function run(){
    const result=harbourSign(track,line.value);
    logEvent("run",track.name);
    logEvent(result?"complete":"error","Harbour sign");
    paint(result);
    note.textContent=result?(result.colour?"You styled the sign! Try another colour or hop ashore.":"We’re glowing! Try another message or hop ashore."):
      `I lost the signal! Try ${track.line}`;
    sound.effect(result?"win":"bonk");
  }
  function choose(next){
    track=next;
    for(const b of pier.querySelectorAll("[data-starter]"))b.setAttribute("aria-pressed",b.dataset.starter===track.id);
    line.dataset.language=track.name;
    line.value=track.line;
    line.oninput();
  }
  line.oninput=()=>{
    note.textContent=`I’m Byte! Run this ${track.name} line to ${track.id==="css"?"colour":"light"} the ferry sign.`;
    paint(null,true);
    quick.forEach(b=>b.setAttribute("aria-pressed",false));
  };
  $("ignite").onclick=run;
  line.onkeydown=e=>{if(e.key==="Enter")run()};
  quick.forEach((b,i)=>b.onclick=()=>{
    quick.forEach(x=>x.setAttribute("aria-pressed",x===b));
    line.value=track.line.replace("Ahoy!",b.dataset.word.repeat(3)).replace("gold",["orange","salmon","cyan"][i]);
    run();
  });
  pier.querySelectorAll("[data-starter]").forEach((b,i)=>b.onclick=()=>choose(starters[i]));
  choose(starters[0]);
  function onRoute(){
    if(route(window.location.hash))leave()
  }
  window.addEventListener("hashchange",onRoute);
  function leave(id){
    window.removeEventListener("hashchange",onRoute);
    document.removeEventListener("click",header,true);
    note.textContent="Dropping anchor…";
    sound.dispose();
    launch(id,track.id);
  }
  function header(e){const b=e.target.closest("#global11 button,.pDock button");if(b){e.stopPropagation();leave(b.id)}}
  document.addEventListener("click",header,true);
  $("skip").onclick=()=>leave("courses");
  $("depart").onclick=()=>leave("adventure");
}

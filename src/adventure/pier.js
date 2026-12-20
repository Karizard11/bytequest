import {ferry} from "./props";
import {portrait} from "./byte";
import {synth} from "../feedback/audio";
const $=id=>document.getElementById(id);

export function landing(launch,enabled=true){
  const pier=$("school");
  const sound=synth(()=>enabled);
  pier.innerHTML=`<section class="pier">
    <div class="overline">Sunrise Bay　 /　 First landing</div>
    <h1>Light the harbour!</h1>
    <div class="harbour">${portrait()}<output>…</output><span><svg viewBox="6 32 44 28" shape-rendering="crispEdges" aria-hidden="true">${ferry}</svg></span></div>
    <p role="status">Psst! I’m Byte. Our ferry can’t see the dock. Run this line to put a message on the sign.</p>
    <div class="playRow"><input id="line" aria-label="Harbour code" maxlength="48" value='print("Ahoy!")' spellcheck="false"><button class="primary" id="ignite">▶ Run</button></div>
    <div class="playRow"><button data-word="🌞">Sunrise</button><button data-word="🦀">Crab rave</button><button data-word="★">Stars</button></div>
    <button class="primary" hidden id="depart">Explore Sunrise Bay →</button>
    <button class="link" id="skip">Skip to Library · All 117 courses</button></section>`;
  // The first toy accepts exactly one print call with a quoted literal.
  const run=()=>{
    const match=/^print\(\s*(["'])([^"'\\]{1,25})\1\s*\)$/.exec($("line").value.trim());
    const lit=!!match && !!match[2].trim();
    pier.querySelector(".harbour").classList.toggle("lit",lit);
    pier.querySelector("output").textContent=lit?match[2]:"?!?";
    pier.querySelector(".buddy").outerHTML=portrait(lit?"cheering":"puzzled");
    pier.querySelector("p").textContent=lit?"We’re glowing! print shows the words inside the quotes. Try a different message or hop ashore.":'I lost the message! Try print("Ahoy!") with both quotes and brackets.';
    $("depart").hidden=!lit;
    sound.effect(lit?"win":"bonk");
  };
  $("line").oninput=()=>pier.querySelectorAll("[data-word]").forEach(x=>x.setAttribute("aria-pressed",false));
  $("ignite").onclick=run;
  $("line").onkeydown=e=>{if(e.key==="Enter")run()};
  pier.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>{pier.querySelectorAll("[data-word]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("line").value='print("'+b.dataset.word.repeat(3)+'")';run()});
  function leave(id){
    $("global11").removeEventListener("click",header,true);
    pier.querySelector("p").textContent="Dropping anchor…";
    sound.dispose();
    launch(id);
  }
  function header(e){const b=e.target.closest("button");if(b){e.stopPropagation();leave(b.id)}}
  $("global11").addEventListener("click",header,true);
  $("skip").onclick=()=>leave("courses");
  $("depart").onclick=()=>leave("adventure");
}

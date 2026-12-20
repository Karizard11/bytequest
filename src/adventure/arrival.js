import {chrome} from './chrome'
import {portrait} from "./byte";
import {gunzipSync} from "fflate";
import {decodeBytes} from "../../lab-assets";
import {synth} from "../feedback/audio";

// Keep the catalogue and editors inert until the player leaves the pier.
// An existing save goes through the normal validation and recovery path.
const $=id=>document.getElementById(id);
let loading=false;
function launch(destination) {
  if(loading)return;
  loading=true;
  window.questDestination=destination;
  const payload=$("quest-source");
  const source=new Blob([gunzipSync(decodeBytes(payload.textContent))],{type:"text/javascript"});
  payload.remove();
  const script=document.createElement("script");
  script.src=URL.createObjectURL(source);
  script.onload=()=>{URL.revokeObjectURL(script.src);script.remove()};
  document.body.append(script);
}
function arrive(){
  try { if(localStorage.getItem("bytequest.save.v1")!==null)return launch() }
  catch { return launch() }
  const pier=$("school");
  const sound=synth(()=>true);
  pier.innerHTML=`<section class="pier">
    <div class="overline">Sunrise Bay　 /　 First landing</div>
    <h1>Light the harbour!</h1>
    <div class="harbour">${portrait()}<output>…</output><span>⛵</span></div>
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
  $("ignite").onclick=run;
  $("line").onkeydown=e=>{if(e.key==="Enter")run()};
  pier.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>{$("line").value='print("'+b.dataset.word.repeat(3)+'")';run()});
  function leave(id){
    $("global11").removeEventListener("click",header);
    pier.querySelector("p").textContent="Dropping anchor…";
    sound.dispose();
    launch(id);
  }
  function header(e){const b=e.target.closest("button");if(b)leave(b.id)}
  $("global11").addEventListener("click",header);
  $("skip").onclick=()=>leave("courses");
  $("depart").onclick=()=>leave("adventure");
}
chrome();
arrive();

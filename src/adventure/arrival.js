import {installKeyboard} from "../play/keyboard";
import {startPlaytestLog} from "../../playtest-log";
import {chrome} from './chrome'
import {landing} from "./pier";
import {gunzipSync} from "fflate";
import {decodeBytes} from "../../lab-assets";
import {explorers} from "../state/profiles";

// Keep the catalogue and editors inert until the player leaves the pier.
// An existing save goes through the normal validation and recovery path.
const $=id=>document.getElementById(id);
let loading=false;
async function expand(data){
  // Use the browser's streaming decoder where available. The fallback keeps
  // older WebViews offline and uses exactly the same compressed input.
  if(typeof DecompressionStream==="function"){
    const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).blob();
  }
  return gunzipSync(data);
}
async function launch(destination,starter) {
  if(loading)return;
  loading=true;
  window.questDestination=destination;
  window.questStarter=starter;
  const payload=$("quest-source");
  const source=new Blob([await expand(decodeBytes(payload.textContent))],{type:"text/javascript"});
  payload.remove();
  const script=document.createElement("script");
  script.src=URL.createObjectURL(source);
  script.onload=()=>{URL.revokeObjectURL(script.src);script.remove()};
  document.body.append(script);
}
function arrive(){
  try { if(localStorage.getItem(explorers(localStorage).key)!==null)return launch() }
  catch { return launch() }
  landing(launch);
}
chrome();
startPlaytestLog();
installKeyboard();
arrive();

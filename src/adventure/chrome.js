export const icon=(name,color="")=>PACK.ico[name]?'<svg aria-hidden="true" style="color:'+color+'" '+PACK.ico[name]:"";
import {sprites} from "../../sprites";
export function chrome(){
  sprites(()=>document.getElementById("logo").getContext("2d")).head(0,0);
  document.querySelectorAll("[data-i]").forEach(el=>el.outerHTML=icon(el.dataset.i));
  document.documentElement.style.setProperty("--bay","url("+PACK.assets[2]+")");
}

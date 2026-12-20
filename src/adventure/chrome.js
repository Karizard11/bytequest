export const icon=(name,color="")=>PACK.ico[name]?'<svg aria-hidden="true" style="color:'+color+'" '+PACK.ico[name]:"";
export function chrome(){
  document.querySelectorAll("[data-i]").forEach(el=>el.outerHTML=icon(el.dataset.i));
  document.documentElement.style.setProperty("--bay","url("+PACK.assets[2]+")");
}

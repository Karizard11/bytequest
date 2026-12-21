export function split(root){
  const grid=root.matches("#arcade")?root:root.querySelector(".studyGrid,.grid26");
  if(!grid||grid.querySelector(".split134"))return;
  const bar=document.createElement("div");
  bar.className="split134";
  bar.tabIndex=0;
  bar.role="separator";
  bar.setAttribute("aria-label","Resize stage and editor");
  bar.setAttribute("aria-orientation","vertical");
  bar.setAttribute("aria-valuemin",30);
  bar.setAttribute("aria-valuemax",70);
  let width=grid.id==="arcade"?59:48;
  function resize(n){
    width=Math.round(Math.min(70,Math.max(30,n)));
    grid.style.setProperty("--split",width+"%");
    bar.setAttribute("aria-valuenow",width);
  }
  resize(width);
  bar.onpointerdown=e=>bar.setPointerCapture(e.pointerId);
  bar.onpointermove=e=>{
    if(!bar.hasPointerCapture(e.pointerId))return;
    const rect=grid.getBoundingClientRect();
    resize(100*(e.clientX-rect.left)/rect.width);
  };
  bar.onkeydown=e=>{
    if(["ArrowLeft","ArrowRight"].includes(e.key)){
      e.preventDefault();resize(width+(e.key==="ArrowLeft"?-2:2));
    }
  };
  grid.append(bar);
}

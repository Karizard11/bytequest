// One owner per canvas. Disconnect all observers when leaving the route.
export function visibleFrames(canvas,paint,active=()=>true){
  const modal=document.getElementById("modal");
  let id=null,visible=false;
  function tick(now){
    id=null;
    if(!visible||document.hidden||modal.open||!canvas.isConnected)return;
    paint(now);
    if(active())wake();
  }
  function wake(){
    if(id!==null)cancelAnimationFrame(id);
    id=null;
    if(visible&&!document.hidden&&!modal.open)id=requestAnimationFrame(tick);
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
  const dialog=new MutationObserver(wake);
  observer.observe(canvas);
  dialog.observe(modal,{attributes:true,attributeFilter:["open"]});
  document.addEventListener("visibilitychange",wake);
  return {wake,stop(){
    observer.disconnect();dialog.disconnect();
    document.removeEventListener("visibilitychange",wake);
    cancelAnimationFrame(id);
  }};
}

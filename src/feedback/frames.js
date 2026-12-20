// One owner per canvas. Disconnect all observers when leaving the route.
export function visibleFrames(canvas,paint,active=()=>true,pause=()=>{}){
  const modal=document.getElementById("modal");
  let id=null,visible=false,stopped=false;
  function tick(now){
    id=null;
    if(stopped||!visible||document.hidden||modal.open||!canvas.isConnected)return;
    paint(now);
    if(active())wake();
  }
  function wake(){
    if(stopped)return;
    if(visible&&!document.hidden&&!modal.open){
      if(id===null)id=requestAnimationFrame(tick);
    }else{
      cancelAnimationFrame(id);
      id=null;
      pause();
    }
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
  const dialog=new MutationObserver(wake);
  observer.observe(canvas);
  dialog.observe(modal,{attributes:true,attributeFilter:["open"]});
  document.addEventListener("visibilitychange",wake);
  return {wake,stop(){
    stopped=true;
    observer.disconnect();dialog.disconnect();
    document.removeEventListener("visibilitychange",wake);
    cancelAnimationFrame(id);
  }};
}

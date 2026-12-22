if("serviceWorker" in navigator){
  navigator.serviceWorker.register("./sw.js").then(reg=>{
    let accepted=false;
    function offer(){
      if(!navigator.serviceWorker.controller||document.getElementById("update134"))return;
      const button=document.createElement("button");
      button.id="update134";
      button.textContent="Update ready · Restart";
      button.onclick=()=>{
        accepted=true;
        reg.waiting?.postMessage("activate");
      };
      document.body.append(button);
    }
    if(reg.waiting)offer();
    reg.addEventListener("updatefound",()=>{
      const worker=reg.installing;
      worker?.addEventListener("statechange",()=>{if(worker.state==="installed")offer()});
    });
    navigator.serviceWorker.addEventListener("controllerchange",()=>{if(accepted)location.reload()});
  }).catch(()=>{/* Hosting without service workers still supports online play. */});
}

const presets=[["Phone",360],["Tablet",768],["Desktop",1200]];

// Each frame has a real CSS viewport. Only the outer display is scaled to fit.
export function cssLab(host,lesson,code,{css,preview=false,practice=false},execute){
  const screens=[...presets];
  if(!preview&&!practice)for(const point of css.breakpoints){
    screens.push(["Below",point-1],["At",point]);
  }
  const previous=host.querySelector(".cssLab");
  let selected=Number(previous?.dataset.screen||0),target=preview,full=false,large=false,canceled=false;
  // An earlier failure may have selected a breakpoint absent from this preview.
  if(!screens[selected])selected=0;
  const root=document.createElement("section");
  root.className="cssLab";
  root.innerHTML=`<div class="cssScreens" role="group" aria-label="Preview width"></div>
    <div class="cssViews"><button type="button">Target</button><button type="button">Your CSS</button><button type="button">Full size</button></div>
    <div class="cssWindow"></div><p class="cssStatus" role="status"></p>
    <details class="cssInspect"><summary>Computed styles</summary>
    <p>Compare the browser’s final values. Check the selector, then look for a more specific rule or a later declaration.</p>
    <table><thead><tr><th>Element and property</th><th>Yours</th><th>Target</th></tr></thead><tbody></tbody></table></details>`;
  host.replaceChildren(root);
  const [goal,mine,zoom]=root.querySelectorAll(".cssViews button");
  const windowBox=root.querySelector(".cssWindow"),status=root.querySelector(".cssStatus");
  const inspector=root.querySelector("details"),body=root.querySelector("tbody");
  const buttons=[],slots=[],jobs=[];
  let results;
  mine.disabled=preview;
  const enlarge=document.createElement("button");
  if(css.checks.some(row=>row[2]==="large")){
    enlarge.type="button";
    enlarge.textContent="200% text";
    enlarge.onclick=()=>{large=!large;display()};
    zoom.after(enlarge);
  }
  const size=()=>{
    const scale=full ? 1 : Math.min(1,(windowBox.clientWidth||360)/screens[selected][1]);
    const frame=slots[selected].querySelector("iframe");
    if(frame)frame.style.transform="scale("+scale+")";
    windowBox.style.overflow=full?"auto":"hidden";
    windowBox.style.height=Math.ceil(280*scale)+"px";
  };
  function display(){
    root.dataset.screen=selected;
    buttons.forEach((button,i)=>{
      button.setAttribute("aria-pressed",i===selected);
      // Hidden display would give a background iframe a zero-width viewport.
      slots[i].style.visibility=i===selected?"visible":"hidden";
      slots[i].style.overflow=i===selected?"visible":"hidden";
      slots[i].inert=i!==selected;
      slots[i].querySelector("iframe")?.contentWindow?.postMessage({cssTarget:target,large},"*");
    });
    goal.setAttribute("aria-pressed",target);
    mine.setAttribute("aria-pressed",!target);
    zoom.setAttribute("aria-pressed",full);
    enlarge.setAttribute("aria-pressed",large);
    size();
    if(!results)return;
    const {rows=[],error}=results[selected];
    status.textContent=preview?"Match this example. Run your CSS to compare all three widths.":
      error || (practice?"Draft · compare the highlighted differences in Computed styles.":"✓ "+rows.length+" checks passed here.");
    body.replaceChildren();
    for(const row of rows){
      const tr=body.insertRow();
      if(!row.pass)tr.className="cssMismatch";
      for(const text of [row.selector+" · "+row.key,preview?"—":row.actual||"unset",row.target||"unset"])
        tr.insertCell().textContent=text;
    }
  }
  goal.onclick=()=>{target=true;display()};
  mine.onclick=()=>{target=false;display()};
  zoom.onclick=()=>{full=!full;display()};
  for(const [i,[name,width]] of screens.entries()){
    const button=document.createElement("button");
    button.type="button";
    button.textContent=name+" "+width;
    if(i>=presets.length)button.hidden=true;
    button.onclick=()=>{selected=i;display()};
    root.querySelector(".cssScreens").append(button);
    buttons.push(button);
    const slot=document.createElement("div");
    slots.push(slot);
    windowBox.append(slot);
    const job=execute(slot,lesson,preview?css.target:code,{cssProbe:{...css,preview,practice},width});
    jobs.push(job);
    const frame=slot.querySelector("iframe");
    if(frame)frame.title=name+" CSS preview";
  }
  // size() writes the observed box's height. Defer the write so a viewport
  // change cannot invalidate this same ResizeObserver delivery in WebKit.
  let pendingSize;
  const resize=new ResizeObserver(()=>{
    cancelAnimationFrame(pendingSize);
    pendingSize=requestAnimationFrame(size);
  });
  resize.observe(windowBox);
  display();
  const result=Promise.all(jobs.map(job=>job.result)).then(all=>{
    if(canceled)return {canceled:true,error:"Canceled"};
    results=all;
    let first=-1;
    for(const [i,entry] of all.entries()){
      if(!entry.error && (entry.width!==screens[i][1]||!entry.rows?.length))
        entry.error="Measured "+entry.width+"px instead of "+screens[i][1]+"px. Run again.";
      if(entry.error && first<0)first=i;
      if(i>=presets.length)buttons[i].hidden=!entry.error;
      if(!preview&&!practice)buttons[i].textContent=(entry.error?"× ":"✓ ")+buttons[i].textContent;
    }
    if(first>=0){
      selected=first;
      inspector.open=true;
      large=all[first].error.includes("200% ·");
    }else if(selected>=presets.length)selected=0;
    display();
    return {error:first<0?"":screens[first].join(" ")+"px · "+all[first].error,views:all};
  });
  return {result,cancel(){
    canceled=true;
    resize.disconnect();
    cancelAnimationFrame(pendingSize);
    for(const job of jobs)job.cancel();
  }};
}

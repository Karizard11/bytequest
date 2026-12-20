import {executeLesson} from "../../runner";
const presets=[
  'count = 7\nfor i in range(count):\n    rocket("gold", "ring", i * 14 + 7)',
  'colors = ["cyan", "salmon", "violet"]\nfor i in range(12):\n    rocket(colors[i % 3], "star", 6 + i * 8)',
  'for i in range(5):\n    rocket("lime", "fan", 50 - i * 10)\n    rocket("pink", "fan", 50 + i * 10)'
];
export function rockets(output){
  const rows=output.trim().split("\n");
  if(rows.length>32)throw Error("The cannon holds 32 rockets. Try a smaller loop.");
  return rows.map(row=>{
    const [colour,shape,x,...extra]=row.split(" ");
    if(extra.length||!/^([a-z]{1,20}|#[a-f0-9]{6})$/i.test(colour)||!["ring","star","fan"].includes(shape)||!(+x>=0&&+x<=100))throw Error('Try rocket("gold", "ring", 50). Use a position from 0 to 100.');
    return {colour,shape,x:4.8*Number(x)};
  });
}
function animate(canvas,show){
  const ctx=canvas.getContext("2d"),start=performance.now();
  const still=document.body.classList.contains("still")||matchMedia("(prefers-reduced-motion:reduce)").matches;
  function draw(now){
    if(!canvas.closest("dialog[open]"))return;
    ctx.fillStyle="#091636";ctx.fillRect(0,0,480,210);
    ctx.fillStyle="#698bb8";
    for(let i=0;i<80;i++)ctx.fillRect(i*131%480,i*i*47%176,2,2);
    for(const [i,{colour,shape,x}] of show.entries()){
      const age=still?570:now-start-i*95;
      if(age<0)continue;
      const y=43+i*53%83;
      ctx.fillStyle=colour;
      if(age<300){ctx.fillRect(x,210-(210-y)*age/300,3,15);continue}
      const t=Math.min(1,(age-300)/780);
      ctx.globalAlpha=1-.8*t*t;
      for(let k=0;k<50;k++){
        const angle=shape==="fan"?Math.PI*(1+k/50):Math.PI*k/25;
        const d=(1-(1-t)**3)*(shape==="star"?31+17*Math.cos(angle*5):shape==="fan"?50+k%4*6:45);
        ctx.fillRect(x+Math.cos(angle)*d,y+Math.sin(angle)*d+29*t*t,3,3);
      }
      ctx.globalAlpha=1;
    }
    if(!still&&now-start<1100+show.length*95)requestAnimationFrame(draw);
  }
  draw(start);
}
export function sandbox(open){
  open(`<h2>Sky painter</h2><p>Write Python to launch up to 32 rockets. Pick a colour, a ring, star or fan, and a position from 0 to 100.</p>
    <div class="playRow remix">${["Gold rush","Star parade","Twin fans"].map((x,i)=>`<button data-mix="${i}">${x}</button>`).join("")}</div>
    <textarea id="pattern" spellcheck="false" rows="6" aria-label="Fireworks Python"></textarea>
    <button id="fire" class="primary">Run fireworks</button><p id="launchNote" role="status"></p><canvas id="sky" width="480" height="210"></canvas>`);
  const $=id=>document.getElementById(id),editor=$("pattern"),note=$("launchNote");
  let job;
  $("modal").addEventListener("close",()=>job?.cancel(),{once:true});
  async function launch(){
    job?.cancel();
    note.textContent="Lighting the fuse…";
    const source="def rocket(color, shape, x):\n    print(color, shape, x)\n"+editor.value;
    job=executeLesson(document.createElement("div"),{lang:"Python"},source,{});
    const {output,error,canceled}=await job.result;
    if(canceled||!editor.isConnected)return;
    try{
      if(error)throw Error(error.replace(/line (\d+)/,(_,n)=>"line "+(n-2)));
      const show=rockets(output);
      if(show.some(r=>!CSS.supports("color",r.colour)))throw Error("Try a colour like cyan or gold.");
      const canvas=$("sky").cloneNode();
      $("sky").replaceWith(canvas);
      note.textContent=show.length+" rockets launched!";
      animate(canvas,show);
    }catch(e){note.textContent=e.message}
  }
  $("fire").onclick=launch;
  document.querySelectorAll("[data-mix]").forEach(b=>b.onclick=()=>{editor.value=presets[b.dataset.mix];launch()});
  editor.value=presets[0];launch();
}

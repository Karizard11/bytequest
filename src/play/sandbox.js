import {trophy} from "./trophy";
import {executeLesson} from "../../runner";
import {courseLanguage} from "./language";
const python=[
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
const javascript=[
  'for (let i = 0; i < 7; i++) rocket("gold", "ring", i * 14 + 7);',
  'const colors = ["cyan", "salmon", "violet"];\nfor (let i = 0; i < 12; i++) rocket(colors[i % 3], "star", 6 + i * 8);',
  'for (let i = 0; i < 5; i++) {\n  rocket("lime", "fan", 50 - i * 10);\n  rocket("pink", "fan", 50 + i * 10);\n}'
];
const modes=["Python","JavaScript","HTML/CSS"];
export function sandboxMode(course){
  const lang=courseLanguage(course);
  if(/^(HTML|CSS|Web|How the Internet)/i.test(lang))return modes[2];
  if(/^(Java|TypeScript|Node|React|Game|C#|C\+\+|Rust|Go\b|PHP|Swift|Kotlin|Dart|Three\.js)/i.test(lang))return modes[1];
  return modes[0];
}
export function sandbox(open,course){
  open(`<div class="playRow toyModes" role="group" aria-label="Playground language">${modes.map(lang=>`<button data-mode="${lang}">${lang}</button>`).join("")}</div><section id="toyStudio"></section>`);
  const host=document.getElementById("toyStudio"),drafts=new Map();
  const buttons=document.querySelectorAll(".toyModes button");
  let current,cancel;
  function switchMode(lang){
    if(current===lang)return;
    if(current)drafts.set(current,host.querySelector("textarea").value);
    cancel?.();
    current=lang;
    buttons.forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===lang));
    cancel=lang===modes[2]?banner(host,drafts.get(lang)):fireworks(host,lang,drafts.get(lang));
    const download=document.createElement("button");
    download.textContent="I made this! · Save Trophy PNG";
    download.id="trophy134";
    download.onclick=()=>trophy(host.querySelector("iframe")?.dataset.message||host.querySelector("h2").textContent,lang+" · Sunrise Bay",host.querySelector("canvas"));
    host.append(download);
  }
  document.getElementById("modal").addEventListener("close",()=>cancel?.(),{once:true});
  buttons.forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));
  switchMode(sandboxMode(course));
}

function banner(host,draft){
  host.innerHTML=`<h2>Harbour Neon Banner Studio</h2><p>Edit the HTML message and CSS. Watch the sign change as you type.</p>
    <textarea id="pattern" data-language="HTML" spellcheck="false" rows="7" aria-label="Banner HTML and CSS"></textarea>
    <iframe id="banner" sandbox="" title="Live harbour sign"></iframe>`;
  const editor=host.querySelector("textarea"),frame=host.querySelector("iframe");
  editor.value=draft??`<h1>Ahoy!</h1>
<style>
h1 {
  color: gold;
  text-shadow: 0 0 18px currentColor;
}
</style>`;
  editor.oninput=()=>{
    // Keep navigation, scripts and remote resources out of this display-only frame.
    const template=document.createElement("template");
    template.innerHTML=editor.value;
    for(const el of template.content.querySelectorAll("*")){
      if(!/^(H[1-6]|DIV|P|SPAN|B|STRONG|EM|I|BR|SMALL|STYLE|MARK|U|SECTION|ARTICLE|HEADER|FOOTER|MAIN)$/.test(el.tagName))el.remove();
      else for(const attr of [...el.attributes])if(!["class","id","style"].includes(attr.name))el.removeAttribute(attr.name);
    }
    frame.dataset.message=[...template.content.children].filter(el=>el.tagName!=="STYLE").map(el=>el.textContent.trim()).join(" ").slice(0,56);
    frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>body{background:#0a1634;color:cyan;display:grid;place-items:center;min-height:90vh;margin:0;text-align:center;font:22px system-ui;overflow-wrap:anywhere}</style>`+template.innerHTML;
  };
  editor.oninput();
}
function fireworks(host,lang,draft){
  const presets=lang==="JavaScript"?javascript:python;

  host.innerHTML=`<h2>Sky painter</h2><p>Write ${lang} to launch up to 32 rockets. Pick a colour, a ring, star or fan, and a position from 0 to 100.</p>
    <div class="playRow remix">${["Gold rush","Star parade","Twin fans"].map((x,i)=>`<button data-mix="${i}">${x}</button>`).join("")}</div>
    <textarea id="pattern" data-language="${lang}" spellcheck="false" rows="6" aria-label="Fireworks ${lang}"></textarea>
    <button id="fire" class="primary">Run fireworks</button><p id="launchNote" role="status"></p><canvas id="sky" width="480" height="210"></canvas>`;
  const $=id=>document.getElementById(id),editor=$("pattern"),note=$("launchNote");
  let job;
  async function launch(){
    job?.cancel();
    note.textContent="Lighting the fuse…";
    const source=lang==="JavaScript"?'function rocket(color, shape, x) { console.log(color, shape, x); }\n'+editor.value:
      "def rocket(color, shape, x):\n    print(color, shape, x)\n"+editor.value;
    job=executeLesson(document.createElement("div"),{lang},source,{});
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
  editor.value=draft??presets[0];launch();
  return ()=>job?.cancel();
}

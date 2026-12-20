import {projectKey,projectFor,gates} from '../../project-briefs'
import {dayNumber} from '../state/rewards'
import {glitch} from "./props";
import {crew} from './crew'
import {portrait} from "./byte";
import {equipment,rank} from "../state/collection";
import {cleared,resumeAt} from "../curriculum/catalogue";
import {dockSummary} from "../lessons/review";

export function adventure({state,v,games,library,mount,show,home,open,xp,reviews,review,esc,route,commit,capstone,build},course,chapter){
  const r=v.rewards, current=resumeAt(state,v,course), rows=course.lessons.slice(0,course.mainCount);
  const start=chapter??Math.floor(Math.min(current,rows.length-1)/10);
  const trail=rows.slice(start*10,start*10+10);
  const gear=equipment(r,v.gear);
  const next=course.lessons[current],gate=capstone(course);
  const nodes=trail.map((item,i)=>{
    const won=cleared(state,v,item), here=item.p===current;
    const symbol=here?portrait("curious",gear):won?"★":i===9?`<svg class="miniBoss" viewBox="130 8 66 57" aria-hidden="true">${glitch}</svg>`:item.p+1;
    return `<button data-stop="${item.p}" class="${won?"won":""} ${here?"here":item.p>current?"fog":""}" title="${esc(item.title)}"><b>${symbol}</b><span>${i===9?"Bug Boss":esc(item.title)}</span></button>`;
  }).join("");
  mount(`<section class="adventure">
  <div class="playRow"><div class="overline">Sunrise Bay · ${rank(xp())} · ✦ <span id="mapSparks">${r.sparks}</span> Sparks</div><div class="stretch"></div><button id="crate"><svg viewBox="0 0 36 28" aria-hidden="true"><path fill="#fc9b51" d="M7 2h20v17H7z"/><path stroke="#864626" stroke-width="3" d="M7 2l20 17M27 2L7 19"/><path fill="#57eac8" d="M0 18h36l-6 8H6z"/><path fill="#fff" d="M13 8h8v6h-8z"/></svg><span>${r.supplyDay>=dayNumber()?"Supply calendar":"Daily Supply Crate"}</span></button>
  <button id="bounty">${r.bountyDay>=dayNumber()?"Bounty stamped":"Glitch Bounty · 60s"}</button><button id="libraryDoor">Library · All ${library.length} courses</button></div>
  <div class="playRow"><h1>${esc(course.name)} trail</h1><button id="swapTrail">${course.id==="py"?"JavaScript":"Python"} ⇄</button>
  <div class="stretch"></div><button class="primary" id="begin">${gate>=0?"Island emergency!":esc(next.title)} →</button></div>
  <div class="chart"><div class="playRow"><button id="west" aria-label="Previous chapter" ${start?"":"disabled"}>←</button>
  <strong>${start+1} · ${esc(trail[0]?.group||course.name)}</strong>
  <button id="east" aria-label="Next chapter" ${rows[(start+1)*10]?"":"disabled"}>→</button></div>
  ${crew(start)}<div class="trail">${nodes}</div>
  <div class="playRow"><span>🏡 Cottage · ${r.collection.chapters.length} beacons lit</span><span>🎁 ${5-r.collection.cards.length%5} lessons to a chest</span></div></div>
  <div class="playRow ports"><button id="toIsland">⛵ Island</button><button id="toArcade">🕹 Arcade</button><button id="shop">✦ Workshop Shop</button>
  <button id="notebook">📖 Field Notebook</button><button id="shelf">🏆 My Creations</button></div>
  ${dockSummary(v,reviews,esc)}</section>`);
  const $=id=>document.getElementById(id);
  $("crate").onclick=()=>games.calendar();
  $("bounty").onclick=games.bounty;
  if($("repairBlitz"))$("repairBlitz").onclick=games.menu;
  else {
    const blitz=document.createElement("button");blitz.id="mapBlitz";blitz.textContent="Bug Blitz";blitz.onclick=games.menu;
    document.querySelector(".ports").prepend(blitz);
  }
  $("libraryDoor").onclick=home;
  $("begin").onclick=()=>gate>=0?build(course.ci,gate):show(course.ci,current);
  $("west").onclick=()=>route(course,start-1);
  $("east").onclick=()=>route(course,start+1);
  $("swapTrail").onclick=()=>route(library[course.id==="py"?1:0]);
  $("toIsland").onclick=()=>$("town").click();
  $("toArcade").onclick=()=>$("map").click();
  $("shop").onclick=()=>$("progress11").click();
  $("notebook").onclick=()=>book(false);
  $("shelf").onclick=()=>book(true);
  if($("startReview"))$("startReview").onclick=review;
  document.querySelectorAll("[data-stop]").forEach(b=>b.onclick=()=>show(course.ci,+b.dataset.stop));
  function book(projects){
    const cards=new Set(r.collection.cards);
    const list=library.flatMap(c=>c.lessons.filter(t=>projects?v.deployed["chapter_"+t.key]:cards.has(t.creditKey||t.key)).map(t=>({c,t})));
    if(projects)for(const c of library){
      if(c.visual)continue;
      gates.forEach((_,n)=>{
        if(v.deployed[projectKey(c,n)+"_work"])list.push({c,n,t:{title:projectFor(c).title+" · Build "+(n+1)}});
      });
    }
    open(`<h2>${projects?"🏆 My Creations":"📖 Field Notebook"}</h2>${list.length?"":projects?"Finish a mini-project to put a playable build here.":"Clear a lesson to collect its first card."}<div class="book">${list.reverse().map(({c,t},i)=>`<button data-card="${i}"><strong>${projects?"▶":"💡"} ${esc(t.title)}</strong><small>${esc(projects?"Play · "+c.name:concept(t,c))}</small></button>`).join("")}</div>`);
    document.querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>{
      const {c,t,n}=list[b.dataset.card];
      if(n!==undefined)return build(c.ci,n,true);
      show(c.ci,t.p,projects);
    });
  }
  commit();
}
export function concept(t,c){
  const source=t.foundation?.guide?.idea||c?.base?.lessons[t.old]?.read?.split("|")[0]||t.skill?.teaches||t.group||t.title;
  return String(source).replaceAll("~","").split(/(?<=[.!?]) (?=[A-Z])/)[0];
}

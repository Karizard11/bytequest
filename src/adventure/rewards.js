import {collect,rank,shop,purchase,equipment} from '../state/collection'
import {portrait} from './byte'
import {concept} from './map'
import {sandbox} from '../play/sandbox'
import {fieldExtension} from '../../field-course'
import {extensions} from '../../ops-course'
import {badges,level,levelNotice,outfits,outfitLevels,canEquip,selectTheme,setGoal,starCount,status,themes,completeLesson,earnBonus} from "../state/rewards"
import {cleared} from "../curriculum/catalogue"
import {archive} from "../../voyage"

const stars = mask => "★".repeat(starCount(mask))+"☆".repeat(3-starCount(mask))
export function starLabel(v,key) {
  const mask=v.rewards.stars[key]
  return mask ? `<span class="rewardStars" aria-label="${starCount(mask)} of 3 stars">${stars(mask)}</span> ` : ""
}
export function applyTheme(r,xp) {
  const t=themes[r.theme]
  document.documentElement.dataset.palette=(t.cost?r.owned[r.theme]:level(xp)>=t.level)?r.theme:0
}

function dashboard(v,xp,full) {
  const r=v.rewards
  const s=status(r), lv=level(xp)
  const count=Object.values(r.stars).reduce((sum,mask)=>sum+starCount(mask),0)
  const goal = r.goal ? (s.met?"Goal met today":s.lessons+" / "+r.goal+" lessons today") : "Set a daily goal"
  const stats=`<div class="rewardRow">
    <div class="levelMark">${lv}</div><div class="rewardLevel"><b>${rank(xp)} · Level ${lv}</b>
    <progress max="100" value="${xp%100}" aria-label="Level progress"></progress><small>${100-xp%100} XP to level ${lv+1}</small></div>
    <div><b>${goal}</b><small>${r.goal?s.streak+" day streak · Best "+r.best:s.lessons+" new lessons today"}</small></div>
    <div><b class="rewardStars">★ ${count} project stars</b><small>◆ ${r.sparks} Sparks</small></div>
    ${full?"":'<button class="subtle" data-reward="open">Goals &amp; rewards</button>'}
  </div>`
  if(!full) return stats
  const gear=equipment(r,v.gear);
  function tile(action,name,preview,on,available,price){
    return `<button data-reward="${action}" aria-pressed="${on}" ${available?"":"disabled"}>
      ${portrait("cheering",preview)}<strong>${name}</strong><small>${on?"Equipped":price}</small></button>`;
  }
  const suits=outfits.slice(0,3).map((name,i)=>{
    const owned=canEquip(v,xp,i);
    return tile("gear"+i,name,{...gear,paint:[null,"#ffdf79","#dfbaff"][i]},r.collection.equipped.paint===undefined&&i===(v.gear===3?0:v.gear),owned,owned?"Owned":"Level "+outfitLevels[i]);
  });
  const prizes=shop.map(({slot,name,value,cost},i)=>{
    const owned=r.collection.owned.includes(i)||i===8&&(v.gear===3||canEquip(v,xp,3));
    return tile("buy"+i,name,{...gear,[slot]:value},gear[slot]===value,owned||cost!==null&&r.sparks>=cost,owned?"Owned":cost===null?"Day 7":cost+" Sparks");
  });
  return stats+`<h3>Workshop Shop &amp; Wardrobe</h3>
    <div class="dock">${portrait("cheering",gear)}<span>Pick a tile to wear it. Tap a prize again to take it off.</span></div>
    <div class="book wardrobe">${suits.join("")+prizes.join("")}</div>
    <button data-reward="music" aria-pressed="${r.collection.music}">♫ Cozy music · ${r.collection.music?"On":"Off"}</button>
    <details class="review rewardGuide" ><summary>What each reward does</summary><dl>
      <dt>XP and levels</dt><dd>You earn XP for finishing lessons. Every 100 XP adds a level. Levels unlock editor colours and gear for Byte.</dd>
      <dt>Sparks</dt><dd>Earn two per lesson and Arcade level. Hunt for more on the Island. Stars and medals are keepsakes.</dd>
    </dl></details>
    <h3>Daily goal</h3>
    <div class="rewardOptions">${["Off","1 lesson","2 lessons","3 lessons"].map((label,i)=>`<button class="subtle" data-reward="goal${i}" aria-pressed="${r.goal===i}">${label}</button>`).join("")}</div>
    <p>Finish new lessons in any course. ${s.freeze?"One automatic freeze covers a missed day this week.":"This week’s freeze has been used."} Your best streak and XP stay with you.</p>
    <h3>This week · 3 Sparks each</h3>
    <div class="questList"><span>Repair three bugs without solutions</span><b>${s.bugs} / 3</b>
    <span>Finish a chapter project without a solution</span><b>${s.project?"✓ Done":"0 / 1"}</b></div>
    <details class="review"><summary>How XP works</summary><p>Every clear earns full XP, even after hints and retries. Remix a working example for 5 Explorer XP once per lesson.</p></details>
    <p>Quests reset on Monday. Your first Repair Dock rescue each day earns 15 XP.</p>
    <h3>Editor colours</h3>
    <div class="rewardOptions">${themes.map((t,i)=>{
      const price=t.cost && !r.owned[i]?t.cost:0
      const locked=level(xp)<t.level
      return `<button class="subtle" data-reward="theme${i}" data-swatch="${i}" aria-pressed="${r.theme===i}" ${price>r.sparks||locked?"disabled":""}>${t.name}${price?" · Buy for "+price+" ◆":locked?" · Level "+t.level:""}</button>`
    }).join("")}</div>
    <p>Earn Sparks from quests and first wins in Reef Rally, treasure hunts, the sprint and Bay games (${s.playCount} / 3 game Sparks today). Colours never affect course access.</p>
    <p>${lv>=5?"Festival flags are flying on the district map.":"Reach level 5 to fly festival flags on the district map."} You can also unlock equipment by restoring districts.</p>
    <h3>Learning badges · ${Object.keys(r.badges).length} / ${Object.keys(badges).length}</h3>
    <ul class="medals">${Object.entries(badges).map(([key,text],i)=>`<li class="${r.badges[key]?"earnedBadge":""}">${Array.from("⚓🔧🎁🌟🌙🎇🏆👾🏡🧭🎨🕹🔥🏝🌀⛵📝🐛🔗🎯📚🦉")[i]} ${text}${key==="chain"&&!r.badges.chain?" · "+r.chain+" / 10":""}</li>`).join("")}</ul>`
}

export function mountRewards(root,v,xp,refresh) {
  function paint(host) {
    host.innerHTML=dashboard(v,xp(),host.dataset.rewards==="full")
    host.onclick=e=>{
      const action=e.target.closest("button")?.dataset.reward
      if(!action) return
      if(action==="open") return document.getElementById("progress11").click()
      const i=Number(action.match(/\d+$/)?.[0])
      const bag=v.rewards.collection;
      if(v.gear===3||canEquip(v,xp(),3)){
        if(!bag.owned.includes(8))bag.owned.push(8);
        if(v.gear===3){bag.equipped.pet??=8;v.gear=0}
      }
      if(action.startsWith("buy")&&purchase(v.rewards,i)&&shop[i].slot==="paint")v.gear=0
      if(action==="music")v.rewards.collection.music=!v.rewards.collection.music
      if(action.startsWith("goal")) setGoal(v.rewards,i)
      if(action.startsWith("gear") && canEquip(v,xp(),i)){v.gear=i;delete bag.equipped.paint}
      if(action.startsWith("theme")) selectTheme(v.rewards,xp(),i)
      applyTheme(v.rewards,xp())
      refresh()
      document.querySelectorAll("[data-rewards]").forEach(paint)
      host.querySelector(`[data-reward="${action}"]`)?.focus({preventScroll:true})
    }
  }
  paint(root.querySelector("[data-rewards]"))
}

// A chapter can finish on any of its lessons, even when the project came first.
export function finishLesson(c,r,state,v,info) {
  const rows=c.lessons.filter(item=>item.j===r.j)
  const chapter=rows.length===10 && r.p<c.coreCount && rows.every(item=>cleared(state,v,item))
  if(info.guided) v.notes["solution_"+r.key]=true
  const unaided=chapter && rows.every(item=>!v.notes["solution_"+item.key] && !v.notes["guided_"+item.key])
  const notes=completeLesson(v.rewards,{...info,chapter:unaided})
  const chest=collect(v.rewards,r.creditKey||r.key,chapter?c.ci+'_'+r.j:null)
  notes.push("💡 Field Notebook · "+concept(r,c))
  if(chest)notes.push("Milestone Chest! "+chest)
  return {notes,rows:chapter?rows:null,chest,card:concept(r,c)}
}

export function chapterCard(host,c,rows,v,send,open,esc) {
  const project=rows.find(item=>item.foundation?.mode==="Mini-project")
  const source=project && v.deployed["chapter_"+project.key]
  const title=c.name+" · Chapter "+(rows[0].j+1)+" · "+rows[0].group
  const skills=[rows[1],rows[4],rows[7]].map(item=>(item.skill?.teaches || item.title).replaceAll("~",""))
  const section=document.createElement("section")
  section.className="rewardCard"
  section.innerHTML=`<div class="overline">Chapter complete · 10 / 10</div>
    <h3>${esc(title)}</h3><b>Skills practised</b><ul>${skills.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul>
    ${project?"<p>Project · "+esc(project.title)+"</p>":""}
    <button class="primary" id="breakTime">Fireworks playground</button>
    <button class="subtle">${source?"Export chapter portfolio":"Export chapter record"}</button>`
  section.querySelector("#breakTime").onclick=()=>sandbox(open)
  section.querySelector(".subtle").onclick=()=>{
    const files={"Chapter.txt":[title,"",...skills,"",...rows.map(item=>item.title)].join("\n")}
    if(source) files["Project."+(project.foundation.task?.spec?.ext||fieldExtension(project.foundation.task?.spec?.fieldLab)||extensions[project.foundation.task?.spec?.ops?.mode]||(c.id==="gitops101"?"txt":c.id==="linux"?"sh":c.id))]=source
    archive(files,send,(a,b)=>open("<h2>"+esc(a)+"</h2><p>"+esc(b)+"</p>"))
  }
  host.prepend(section)
}

export function edgeCard(host,v,key,edge,refresh,esc) {
  const [prompt,answer,a,b,why]=edge
  const card=document.createElement("section")
  card.className="rewardCard"
  host.prepend(card)
  const choices=[answer,a,b]
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[choices[i],choices[j]]=[choices[j],choices[i]]
  }
  function paint(won=false) {
    const mask=v.rewards.stars[key]
    card.innerHTML=`<div>${starLabel(v,key)} Shipshape! · ${mask&2?"Solo voyage":"Crew assist"}</div>
      <h3>${won?"Bonus star earned · +10 XP":mask&4?"Bonus complete":"Bonus star · Predict the edge case"}</h3>
      <p>${esc(prompt)}</p>`+(mask&4?`<p role="status"><b>${esc(answer)}</b> · ${esc(why)}</p>`:
      `<div class="rewardOptions">${choices.map((x,i)=>`<button class="subtle" data-edge="${i}">${esc(x)}</button>`).join("")}</div><p role="status"></p>`)
    card.querySelectorAll("button").forEach(button=>{
      button.onclick=()=>{
        if(choices[button.dataset.edge]!==answer){
          button.disabled=true
          card.querySelector('[role="status"]').textContent="Try again. "+why
        } else if(earnBonus(v,key)){
          const notice=levelNotice(refresh(),10)
          paint(true)
          if(notice)card.querySelector('[role="status"]').append(" · "+notice)
        }
      }
    })
  }
  paint()
}

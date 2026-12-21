import {haptic} from "../feedback/haptics";
import {rank,shop,equipment} from "../state/collection";
import {badges,level,outfitLevels,outfits,themes} from "../state/rewards";
import {portrait} from "../adventure/byte";

export function milestoneState(xp,r){
  return {xp,cards:r.collection.cards.length,owned:[...r.collection.owned],badges:{...r.badges}};
}
export function milestones(prev,next){
  if(!prev)return [];
  const before=level(prev.xp),after=level(next.xp),items=[];
  const add=(text,gear)=>items.push({text,gear});
  if(after>before)add("Level "+after+" reached!");
  if(after>before&&rank(prev.xp)!==rank(next.xp))add("New rank · "+rank(next.xp));
  const crossed=n=>before<n&&n<=after;
  outfitLevels.forEach((n,i)=>{if(crossed(n))add(outfits[i]+" unlocked!",{outfit:i})});
  themes.forEach((t,i)=>{if(crossed(t.level))add(t.name+" theme unlocked!",{theme:i})});
  if(crossed(5))add("Festival flags unlocked!");
  if(Math.floor(next.cards/5)>Math.floor(prev.cards/5)){
    const i=next.owned.find(id=>!prev.owned.includes(id));
    add("Milestone Chest · "+(shop[i]?.name||"+10 Sparks"),i==null?null:{item:i});
  }
  for(const key of Object.keys(badges))if(next.badges[key]&&!prev.badges[key])add("Badge · "+badges[key]);
  return items;
}

function celebrations(save,sound,equip){
  const queue=[];
  let timer,active=false;
  function present(){
    timer=null;
    if(active||!queue.length)return;
    if(document.activeElement?.matches("input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]")){
      document.activeElement.addEventListener("blur",()=>schedule(250),{once:true});
      return;
    }
    active=true;
    const v=save.voyage,items=queue.splice(0);
    const dialog=document.createElement("dialog");
    dialog.className="celebration";
    dialog.setAttribute("aria-labelledby","celebrationTitle");
    const preview=equipment(v.rewards,v.gear);
    for(const {gear} of items){
      if(gear?.outfit)Object.assign(preview,equipment({...v.rewards,collection:{equipped:{}}},gear.outfit));
      if(gear?.item!=null){
        const item=shop[gear.item];
        preview[item.slot]=item.value;
      }
    }
    dialog.innerHTML=portrait("cheering",preview)+'<h2 id="celebrationTitle"></h2><div class="awards"></div><div class="playRow"></div>';
    dialog.querySelector("h2").textContent=items[0].text;
    const actions=dialog.querySelector(".playRow");
    for(const [i,{text,gear}] of items.entries()){
      if(i){
        const detail=document.createElement("p");
        detail.textContent=text;
        dialog.querySelector(".awards").append(detail);
      }
      if(gear){
        const button=document.createElement("button");
        button.className="subtle";
        button.textContent=items.filter(x=>x.gear).length>1?"Equip "+(gear.outfit?outfits[gear.outfit]:gear.theme?themes[gear.theme].name:shop[gear.item].name):"Equip now";
        button.title=text;
        button.setAttribute("aria-label","Equip now · "+text);
        button.onclick=()=>{equip(gear);button.textContent="Equipped ✓";button.disabled=true};
        actions.append(button);
      }
    }
    const done=document.createElement("button");
    done.textContent="Continue";
    done.className="primary";
    done.autofocus=true;
    done.onclick=()=>dialog.close();
    actions.append(done);
    dialog.onclose=()=>{dialog.remove();active=false;schedule(200)};
    document.body.append(dialog);
    dialog.showModal();
    sound.effect("chest");
    if(!save.reduce)burst(dialog);
  }
  function schedule(delay){
    if(!active&&queue.length&&!timer)timer=setTimeout(present,delay);
  }
  return items=>{
    queue.push(...items);
    schedule(document.querySelector('.reactive[data-stage="boss"]')?1850:650);
  };
}

function burst(host=document.body){
  const canvas=document.createElement("canvas");
  canvas.width=450;canvas.height=300;canvas.className="sparkBurst";
  host.append(canvas);
  const ctx=canvas.getContext("2d"), start=performance.now();
  const dots=Array.from({length:54},(_,i)=>[Math.random()*6.28,60+Math.random()*170,["#ffca52","#5efac6","#ec90ff"][i%3]]);
  function paint(now){
    const t=(now-start)/950;
    if(t>=1||document.hidden)return canvas.remove();
    ctx.clearRect(0,0,450,300);ctx.globalAlpha=1-t*t;
    for(const [angle,v,color] of dots){
      ctx.fillStyle=color;
      ctx.fillRect(225+v*t*Math.cos(angle),136+v*t*Math.sin(angle)+135*t*t,6,6);
    }
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
export function feedbackSession(save,sound,equip){
  const celebrate=celebrations(save,sound,equip);
  let previous;
  let combo=0,lastXP,lastSparks,lastMusic;
  function update(total){
    const r=save.voyage.rewards, gain=total-lastXP, bonus=r.sparks-lastSparks;
    const hud=document.getElementById("progress11");
    document.body.classList.toggle("still",save.reduce);
    document.getElementById("xp").textContent=total+" XP";
    document.getElementById("wallet").textContent="✦ "+r.sparks;
    hud.style.setProperty("--fill",total%100+"%");
    hud.title=rank(total)+" · "+r.sparks+" Sparks · Workshop Shop";
    if(lastMusic!==r.collection.music)sound.ambient(lastMusic=r.collection.music);
    const level=Math.floor(total/100)>Math.floor(lastXP/100);
    lastXP=total;lastSparks=r.sparks;
    if(gain>0&&++combo>=3)r.badges.combo=true;
    const now=milestoneState(total,r);
    celebrate(milestones(previous,now));
    previous=now;
    if(!(gain>0||bonus>0))return;
    const notice=document.createElement("div");
    notice.className="prize";notice.role="status";
    notice.textContent=[level?"Level Up! "+rank(total):"",combo>=4?"🔥 ON FIRE!":combo>=2?combo+"× combo":"",
      gain>0?"+"+gain+" XP":"",bonus>0?"+"+bonus+" Sparks":""].filter(Boolean).join(" · ");
    document.body.append(notice);
    sound.effect("win",combo);
    haptic(level?"level":"win");
    if(!save.reduce)burst();
    setTimeout(()=>notice.remove(),1900);
  }
  return {update};
}

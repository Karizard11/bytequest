import {rank} from "../state/collection";

function burst(){
  const canvas=document.createElement("canvas");
  canvas.width=450;canvas.height=300;canvas.className="sparkBurst";
  document.body.append(canvas);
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
export function feedbackSession(save,sound){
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
    if(!(gain>0||bonus>0))return;
    if(gain>0&&++combo>=3)r.badges.combo=true;
    const notice=document.createElement("div");
    notice.className="prize";notice.role="status";
    notice.textContent=[level?"Level Up! "+rank(total):"",combo>=4?"🔥 ON FIRE!":combo>=2?combo+"× combo":"",
      gain>0?"+"+gain+" XP":"",bonus>0?"+"+bonus+" Sparks":""].filter(Boolean).join(" · ");
    document.body.append(notice);
    sound.effect(level?"chest":"win",combo);
    if(!save.reduce){
      burst();
      const box=hud.getBoundingClientRect();
      notice.style.setProperty("--dx",box.left+box.width/2-innerWidth/2+"px");
      notice.style.setProperty("--dy",box.top-innerHeight*.38+"px");
    }
    setTimeout(()=>notice.remove(),1900);
  }
  return {update};
}

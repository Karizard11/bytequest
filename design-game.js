import {numbers} from "./workshop-common"

// A replay is a sequence of single input events. Each new state is supplied
// to the learner's next call. The UI uses the same output as the checker.
const levels=[
 ["crystal","Collect the crystal at tile 3 once. Set collected to true and add 1 point.","if (p===3 && !s.collected) { s.collected=true; s.points++; }","A pickup has an identity. Without a collected flag the second visit could pay twice."],
 ["gate","At tile 2 pick up a key. You cannot enter tile 5 without the key.","if (p===2) s.key=true;\nif (p===5 && !s.key) p=x.pos;","A key persists after the player leaves the pickup. Test entry to the gate from both sides."],
 ["platform","After landing on tile 3, move to tile 4. Apply the effect once per move.","if (p===3) p=4;","Movement and landing are separate steps. A platform should apply its effect once per input."],
 ["bridge","Tile 4 is a gap. Landing there returns you to tile 0 and costs one life, stopping at zero lives.","if (p===4) { p=0; s.lives=Math.max(0,s.lives-1); }","Resolve a fall and a restart in one step. A counter that has reached zero should never become negative."],
 ["door","Entering tile 6 advances room by 1 and moves you to tile 0, unless room is already 3.","if (p===6 && s.room<3) { s.room++; p=0; }","Entering a door changes both the room and position. At the last room, the same tile is an ordinary floor."],
 ["switch","Tile 1 opens the bridge by setting open to true. Without it tile 4 blocks movement.","if (p===1) s.open=true;\nif (p===4 && !s.open) p=x.pos;","A bridge reads the switch state. Keep it separate from the current player position."],
 ["checkpoint","Tile 2 sets checkpoint to 2. Landing on tile 5 sends you to the stored checkpoint.","if (p===2) s.checkpoint=2;\nif (p===5) p=s.checkpoint;","A reset needs the last checkpoint. A fixed restart position fails when the checkpoint has changed."],
 ["reward","At tile 3 set flash to 3. On other moves decrease flash by 1, stopping at zero.","s.flash=p===3?3:Math.max(0,s.flash-1);","A timed effect needs a countdown. Re-entering the reward resets it, even if the previous effect has not expired."],
 ["playtest","Increment bumps only when the requested move would leave the map, before clamping.","if (x.pos+x.move<0 || x.pos+x.move>6) s.bumps++;","A playtest count should distinguish reaching the end tile from attempting to move beyond it."],
 ["finish","Tile 2 gives a key. Reaching tile 6 with a key awards 5 points once and sets won to true.","if (p===2) s.key=true;\nif (p===6 && s.key && !s.won) { s.points+=5; s.won=true; }","A victory is a transition. Revisiting the exit after winning should preserve the reward without paying it again."]
]
export function gameExercise(j,k){
 const [name,rule,logic,idea]=levels[j]
 const use=k!==0,score=[2,3,5,6,7].includes(k),cost=[4,5,6,7,8].includes(k),bonus=k===7||k===8
 const inputs=[
  [0,[1,1,1,1,1,1,1,-1,-1,-1,1,-1,-1,-1,-1]],[6,[-1,1,1,-1,-1,-1,-1,1,1,1,1]],
  [4,[1,1,-1,-1,-1,-1,-1,-1,-1,1,1,1,1]],[1,[-1,-1,1,1,1,1,1,1,1]]
 ].map(([pos,moves],i)=>({state:{pos,points:i,steps:0,energy:i+2,lives:i===3?0:2,room:i===2?3:1,collected:false,key:i===2,open:false,checkpoint:i===2?1:0,flash:i,bumps:0,won:false},moves}))
 const base="Write JavaScript solve(x) for one move. x contains the current fields plus move (1 right, -1 left). Copy all fields except move into a new state. Add move to pos and clamp within tiles 0 through 6. "
 const topic=base+(use?rule+" ":"")+(score?"Add 1 to steps on every input, even if blocked. ":"")+(cost?"Each input costs one energy, stopping at zero. You can move even when empty. ":"")+(bonus?"After each move restore energy to 5 if the final tile is 0. ":"")+"Return the new state. The runner feeds it into the next move."
 function make(actions){
  return ["function solve(x) {","  const {move, ...s} = x;","  let p = Math.max(0, Math.min(6, x.pos + move));",...actions.filter(Boolean).join("\n").split("\n").filter(Boolean).map(line=>"  "+line),"  s.pos = p;","  return s;","}"].join("\n")
 }
 const answer=make([use&&logic,score&&"s.steps++;",cost&&"s.energy=Math.max(0,s.energy-1);",bonus&&"if (p===0) s.energy=5;"])
 const start=k===0?answer.replace("Math.max(0, Math.min(6, x.pos + move))","x.pos + move"):k===1?make([]):k===3?answer.replace("s.steps++;","if (p!==x.pos) s.steps++;"):""
 const sample=make(k<2?["s.steps++;"]:k>=6?["if (p===0) s.points=0;"]:[logic])
 const trace="Compute the destination first. Resolve the tile, then update counters. Copying the incoming state lets you compare the previous turn with this one."
 const pos=(j+k)%7
 const prediction=k>=6?null:[
  ["Start at tile "+pos+". Move right "+(j+1)+" times without tile effects. Where do you finish?","Before tile effects, move left from "+pos+". Which tile do you reach?","Count every input. The step counter shows "+pos+". Press left twice at tile 0. What does the counter show now?","Start at tile 6. Right, right, left. Ignore effects. Where do you finish?","You have "+pos+" energy. Spend one on each of three moves, stopping at zero. What remains?","You start at "+pos+" steps. Enter a blocked tile, then move normally. What is the new step count?"][k],
  [Math.min(6,pos+j+1),Math.max(0,pos-1),pos+2,5,Math.max(0,pos-3),pos+2][k],trace]
 const decision=k===1?[name+" · When should the tile rule run?","After choosing the destination","Only when the level loads","Before reading the move",trace]:
  k===2?[name+" · What catches a step counter which ignores blocked input?","Move left at tile 0","Move right from 0","Start without input","A counter for inputs advances even if the move does not change position."]:
  k===4?[name+" · Which test catches a missing energy floor?","Move at zero energy","Move at three energy","Read energy without moving","The first move after energy runs out must leave it at zero."]:null
 const questions=[
  ["Visit the crystal twice from zero points. How many points?",1],["Start at 4 with no key and move right. Final tile?",4],
  ["Move left from 4 onto the platform. Final tile?",4],["Fall with no lives. Lives left?",0],["Enter the exit in room 3. Final room?",3],
  ["From 3, try to cross a closed bridge. Final tile?",3],["With checkpoint 2, step onto 5. Final tile?",2],["Trigger a flash and spend two turns away. Flash left?",1],
  ["At 0, move left, left, right. New bumps?",2],["Reach the finish twice with the key. Total new points?",5]
 ]
 return {title:["Stay on the board","Wire the "+name,"Count moves","Fix the blocked step","Drain energy","Track both counters","Replay the level","Add a recharge tile","Recharge without counting moves"][k],
  topic,idea,decision,sample,trace,answer,start,prediction,edge:numbers(...questions[j],idea),debug:k===0||k===3,l:{lang:"JavaScript"},spec:{webTest:{kind:"game",reference:answer,inputs}}}
}

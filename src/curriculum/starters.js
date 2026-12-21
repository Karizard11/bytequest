// Adaptation tasks often start from a worked example with just a literal or
// operator changed. Keep shared setup and teardown, leave the action to write.
export function writingStarter(task,mode){
  const {start,answer,l,repair,reproduce}=task
  if(!l||!start||!answer||repair||reproduce||!mode?.endsWith("Adapt the example"))return start
  if(/___|\bTODO\b|Write the missing/.test(start))return start
  const lines=start.split("\n"),goal=answer.split("\n")
  let first=0,end=lines.length,last=goal.length
  while(first<end&&lines[first]===goal[first])first++
  while(end>first&&last>first&&lines[end-1]===goal[last-1]){end--;last--}
  // A missing line is already an exercise. Leave genuinely different examples
  // intact if they share less than half of the requested implementation.
  if(first===end||first===last)return start
  const body=lines.slice(first,end).join("\n"),target=goal.slice(first,last).join("\n")
  let left=0,right=0
  while(left<body.length&&body[left]===target[left])left++
  while(right<body.length-left&&right<target.length-left&&body.at(-1-right)===target.at(-1-right))right++
  if((target.length-left-right)*2>answer.length&&Math.max(body.length,target.length)-left-right>3)return start
  lines.splice(first,end-first,lines[first].match(/^\s*/)[0]+"___")
  return lines.join("\n")
}

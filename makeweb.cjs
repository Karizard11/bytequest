const fs=require('fs'),rows=fs.readFileSync('interact.txt','utf8').trim().split(/\r?\n/).map((line,i)=>{
 const [title,why,...rest]=line.split('~'),input=i<10,initial=input?'""':rest.shift(),[demo,mission,goal]=rest
 const inputs=['Sky','  S   Ea  ','','s','y','   ','12','123','12x','7']
 function run(src,first=initial){
  const fn=new Function(input?'s':'n','return '+src)
  let n=JSON.parse(first)
  return input?inputs.map(x=>String(fn(x))):[String(n),...Array.from({length:6},()=>String(n=fn(n)))]}
 const changed=input?'"Test"':JSON.stringify(({Off:'On',Map:'List',Sky:'Bay','3':'2'})[JSON.parse(initial)]??JSON.parse(initial)+1)
 return {title,why,input,initial,demo,mission,goal,changed,inputs,preview:run(demo),trial:run(demo,changed),result:run(mission)}
})
fs.writeFileSync('events.json',JSON.stringify(rows))

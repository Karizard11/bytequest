// Export the simulator's fictional exchanges, including damaged and missing frames.
const esbuild=require('esbuild')
const lib={exports:{}}
new Function('module',esbuild.buildSync({entryPoints:['energy.js'],bundle:true,format:'cjs',write:false}).outputFiles[0].text)(lib)
function crc16(bytes){
 let crc=65535
 for(const byte of bytes){
  for(let bit=0;bit<8;bit++){
   const feedback=(crc&1)^((byte>>bit)&1)
   crc=(crc>>>1)^(feedback?0xa001:0)
  }
 }
 return [crc&255,crc>>>8]
}
const hex=a=>a.map(x=>x.toString(16).padStart(2,'0').toUpperCase()).join(' ')
function capture(t,link=0){
 const config={pv:[0,100,1,4],pcs:[1,200,1,3],pack:[2,300,2,4],cells:[2,302,2,4],ems:[3,400,2,3],weather:[4,500,2,4]}
 return Object.fromEntries(Object.entries(config).map(([name,options])=>{
  const mode=name==='pack'?link:0
  const {req,bytes}=lib.exports.exchange([t,...options,mode],crc16)
  return [name,{request:hex(req),reply:hex(bytes),age_seconds:mode===3?42:2}]
 }))
}
const day=capture(0),night=capture(1)
console.log(JSON.stringify({day,night,damaged:capture(0,1),timeout:capture(0,2),stale:capture(0,3),mixed:{...day,ems:night.ems}},null,2))

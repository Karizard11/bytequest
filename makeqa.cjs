// Only run on the bundled instructor-authored examples.
const fs=require('fs')
let rows=fs.readFileSync('testing.js','utf8').split(String.fromCharCode(96))[1].split(/\r?\n/).map(row=>{
 let [,,,a,b,good,bad]=row.split('~')
 let solve=(src,val)=>new Function('x','return '+src)(JSON.parse(val))
 const result=[solve(good,a),solve(good,b),solve(bad,b)]
 if(result[1]===result[2]||result[0]!==solve(bad,a))throw Error(row)
 return result
})
fs.writeFileSync('qa.json',JSON.stringify(rows))

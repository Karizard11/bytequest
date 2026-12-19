const fs=require('fs'),assert=require('node:assert/strict')
const {courses}=require('./library.cjs')
const catalog=Object.fromEntries(courses.map(c=>[c.id,c]))
require('esbuild').buildSync({entryPoints:['practice-cases.js'],bundle:true,format:'cjs',outfile:'practice-data.cjs'})
const {cases16}=require('./practice-data.cjs')
const lang={py:'python',java:'java',cpp:'cpp',cs:'csharp',js:'javascript',ts:'typescript',html:'html',css:'css',react:'jsx',node:'javascript',sql:'sql',go:'go',rust:'rust',ruby:'ruby',php:'php',lua:'lua',solar:'python',three:'javascript',blender:'python'}
const title=id=>id==='solar'?'pvlib':catalog[id].name
const out=['# ByteQuest · Code practice','','Open **Courses → Code practice**. Pick a language and choose one of its two reviews. Each presents a small design decision. Before choosing, predict what will happen on the ordinary input and when the requirement is harder to meet. Use the examples below to check your reasoning.','','## What to look for','','| Language or tool | First review | Second review |','| --- | --- | --- |']
for(const [id,rows] of Object.entries(cases16))out.push('| '+title(id)+' | '+rows[0][0]+' | '+rows[1][0]+' |')
out.push('','## The wallet test','','Start with four credits. Your rule is simple. A valid purchase changes the stored balance exactly once, and a rejected request leaves it unchanged. Try a purchase of two credits. That works in both designs. Then try assigning −3 to the field from an unrelated class. Only the public version lets the caller skip the rule.','','**What encapsulation buys you**  ','The wallet owns the decision to spend. Code outside the class can request an operation but cannot reach inside and replace the balance. Marking a field private is only one step. An unrestricted setter could still let the caller break the rule.','','**In the game**  ','Choose Java · Object design → Lesson 12. Fix the field and implement spend. The teaching example assumes a nonnegative starting balance and returns the remaining credits. Compare languages to see how JavaScript uses a private field and how Python signals an internal attribute by convention.','','**In a Java development environment**  ','The separate PracticeWallet.java example adds constructor validation. It returns a boolean from spend so the caller can distinguish a rejected charge from a successful free purchase. A separate method reports the balance. In the folder containing the file, run this with a JDK that supports single-file programs.','','```sh','java PracticeWallet.java','```','','All eight checks should pass. Predict the first failure if you remove the test for a negative cost. Restore it, then uncomment the direct assignment inside WalletChecks. The compiler should reject that assignment before the program runs.','','## Worked reviews','','These are focused excerpts. Some need the surrounding program or a full language installation. The related lessons are places to practice the underlying idea. They may use a smaller language subset.','')
for(const [id,rows] of Object.entries(cases16)){
 assert.equal(rows.length,2)
 out.push('### '+title(id),'')
 for(const [heading,question,good,bad,why,test,edge,course,number] of rows){
  assert(why.length>75&&test.length===3&&edge.length===3&&edge[1]!==edge[2]&&good!==bad)
  const c=catalog[course]
  out.push('#### '+heading,'',question,'','**First attempt**','','```'+lang[id],bad,'```','','**Better fit for this requirement**','','```'+lang[id],good,'```','','| Check | First attempt | Better fit |','| --- | --- | --- |')
  for(const [label,right,wrong] of [test,edge])out.push('| '+label+' | '+wrong+' | '+right+' |')
  out.push('',why,'','Practice in **'+c.name+' → '+number+' · '+c.lessons[number-1].title+'**.','')
 }
}
out.push('## Review your next solution','','- Give the number a name and include its unit if two units could be confused.','- Ask which object owns a change and which operations callers really need.','- Try the smallest valid input, the exact limit, a value beyond it and a second call.','- Check for side effects. Which collection, file, object or screen changed?','- Improve one thing, run the tests again and explain why the change is useful.')
fs.writeFileSync('../outputs/ByteQuest-Code-Practice.md',out.join('\n')+'\n')
console.log('Practice guide verified',Object.keys(cases16).length,'profiles')

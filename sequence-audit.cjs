// Flag first uses for review. Only a demonstrated example counts as evidence.
// A later task, solution, starter, prompt or hint cannot teach an earlier step.
const js=/\b(?:const|let|function|return|async|await|try|catch|new Set|new Map|typeof|instanceof)\b|\b(?:Number|Boolean|String|parseInt|parseFloat)(?=\()|\.(?:push|pop|shift|unshift|slice|splice|map|filter|reduce|flatMap|find|findIndex|some|every|includes|indexOf|sort|reverse|join|split|trim|toLowerCase|toUpperCase|startsWith|endsWith|replace|replaceAll|keys|values|entries|fromEntries|assign|freeze|has|add|get|set|delete|then|catch|all|resolve|reject|parse|stringify|querySelector|querySelectorAll|addEventListener|preventDefault|appendChild|removeChild|classList|textContent|innerHTML|getAttribute|setAttribute|getItem|setItem)\b|=>|\?\?|\?\./g
const languages={webnet:"HTTP",localdev:"Terminal",langbuild:"Mini",os:"Schedule",cs0:"Byte machine",discrete:"Logic",cpp:"C++",java:"Java",rust:"Rust",go:"Go",lua:"Lua",ruby:"Ruby",php:"PHP",cs:"C#",py:"Python",js:"JavaScript",ts:"TypeScript",css:"CSS",html:"HTML",sql:"SQL",linux:"Shell",gitops101:"Git"}
const tokens={
 HTTP:/\b(?:GET|POST|PUT|PATCH|DELETE|OPTIONS|Content-Type|Cache-Control|If-None-Match|Access-Control-Allow-Origin|Authorization|Bearer|Accept)\b/g,
 Terminal:/\b(?:python3 -m venv|python -m pip install|python3 --version|node --version|git (?:clone|switch -c|add|diff(?: --staged)?)|npm run|ls(?: -a)?|pwd|cd)\b/g,
 Mini:/\b(?:fn|then|else|let|if)\b|[+*>]/g,
 Schedule:/\b[AB]{2,5}\b/g,
 "Byte machine":/\b(?:SET|LOAD|STORE|ADD|SUB|JMP|JZ|HALT)\b/g,
 Logic:/\b(?:NOT|AND|OR|XOR)\b/g,
 Python:/\b(?:def|class|lambda|yield|async|await|try|except|finally|raise|with|import|for|while|if|elif|else|return|break|continue)\b|\b(?:int|float|str|bool|list|dict|set|tuple|len|range|sum|min|max|sorted|reversed|enumerate|zip|map|filter|any|all|abs|round|open|isinstance|type|print|input)(?=\s*\()|\.(?:append|extend|pop|insert|remove|sort|reverse|strip|lstrip|rstrip|split|join|replace|lower|upper|title|startswith|endswith|find|count|get|keys|values|items|update|setdefault|add|discard|union|intersection|format|isdigit|isalpha|read|readline|readlines|write|fromkeys)\b/g,
 JavaScript:js,TypeScript:js,React:js,"Node.js":js,
 SQL:/\b(?:SELECT|DISTINCT|WHERE|BETWEEN|LIKE|IS NULL|ORDER BY|GROUP BY|HAVING|LIMIT|OFFSET|JOIN|UNION|EXCEPT|INTERSECT|CASE|COUNT|SUM|AVG|MIN|MAX|COALESCE|NULLIF|CAST|SUBSTR|LENGTH|LOWER|UPPER|TRIM|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|BEGIN|COMMIT|ROLLBACK|OVER|PARTITION BY|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|EXISTS|PRIMARY KEY|FOREIGN KEY|UNIQUE|CHECK|DEFAULT|REFERENCES|INDEX)\b/g,
 HTML:/<[a-z][a-z0-9-]*\b|\b(?:lang|href|src|alt|for|id|name|type|value|required|disabled|readonly|checked|selected|min|max|maxlength|pattern|placeholder|aria-[a-z-]+|role|tabindex|scope|colspan|rowspan|datetime|cite|open|target|rel)(?==|\s*>)/g,
 CSS:/(?<=[{;])\s*(?:--[\w-]+|[a-z-]+)(?=\s*:)|@(?:media|container|keyframes|supports)\b|:(?:hover|focus|focus-visible|first-child|last-child|nth-child|not|is|where|disabled|checked|before|after)\b|\bvar\(/g,
 Git:/\bgit [a-z-]+(?: --?[\w-]+)?|(?:^|\n)echo\b/g,
 Shell:/(?:^|[;\n|&])\s*(?:echo|whoami|pwd|ls|cd|cat|head|tail|wc|grep|sort|uniq|cut|find|mkdir|rm|mv|cp|touch|chmod|ps|jobs|kill|export|test|printf|basename|exit|shift)\b|\|\||&&|2>&1|2>|>>|\$[#@*0-9]/g,
 "C#":/\b(?:int|string|bool|var|if|else|for|foreach|while|switch|return|class|public|private|static|void|new|null|List|Dictionary)\b|\.(?:WriteLine|Length|Count|Add|Contains|Trim|Split|Sum|Where|Select)\b/g,
 "C++":/\b(?:int|double|bool|auto|const|if|else|for|while|return|class|public|private|nullptr|cout|cin|string|vector|map|set|unique_ptr|make_unique|optional|span|variant|move)\b|\.(?:size|push_back|empty|front|back|at|find|substr|value_or|has_value)\b/g,
 Java:/\b(?:int|double|boolean|String|final|if|else|for|while|return|class|public|private|static|void|new|null|List|ArrayList|Map|HashMap)\b|\.(?:println|length|size|add|get|put|contains|trim|split|equals)\b/g,
 Rust:/\b(?:let|mut|fn|if|else|for|while|loop|match|return|struct|enum|Some|None|Ok|Err|Option|Result|Vec|String)\b|\.(?:len|push|iter|map|filter|sum|unwrap_or|clone|trim|chars)\b/g,
 Go:/\b(?:var|const|func|if|else|for|range|switch|return|type|struct|interface|map|make|len|cap|append|nil|fmt|defer)\b|\.(?:Println|Printf|TrimSpace|Split|Contains)\b|:=/g,
 Lua:/\b(?:local|function|if|then|elseif|else|for|while|do|repeat|until|return|nil|print|ipairs|pairs|tonumber|tostring|math|string|table)\b|\.(?:insert|remove|concat|sort|floor|ceil|max|min|abs|upper|lower|sub|find|gsub|format)\b/g,
 Ruby:/\b(?:def|if|elsif|else|unless|while|for|do|return|class|nil|puts|print)\b|\.(?:length|size|push|pop|each|map|select|reject|reduce|sum|min|max|sort|uniq|strip|upcase|downcase|split|join|to_i|to_s|keys|values)\b/g,
 PHP:/\b(?:echo|function|return|if|elseif|else|for|foreach|while|switch|class|public|private|new|null|array|count|strlen|trim|strtoupper|strtolower|explode|implode|in_array|array_map|array_filter|array_sum|array_unique|min|max|abs|round|isset|empty)\b|\?\?/g
}
function features(lang,src){
 if(!tokens[lang]||!src)return []
 if(lang==="Schedule")return src.match(tokens.Schedule)?["turns"]:[]
 if(lang==="SQL")src=src.toUpperCase().replace(/\s+/g," ")
 if(!["CSS","HTML","Shell","Git"].includes(lang))src=src.replace(/"[^"\n]*"|'[^'\n]*'/g,'""')
 const out=Array.from(src.matchAll(tokens[lang]),m=>m[0].replace(/^[;|&](?=\s*\w)/,"").trim().replace(/^--[\w-]+$/,"--custom-property"))
 if(lang==="Git"&&out.includes("git commit -m"))out.push("git commit")
 if(lang==="Python"&&/^\s*\w+\s*,\s*\w+\s*=(?!=)/m.test(src))out.push("unpacking")
 return [...new Set(out)]
}
function scan(c,{plan,prepareGuide}){
 const seen=new Set(),issues=[]
 const add=(lang,code)=>features(lang,code).forEach(k=>seen.add(lang+" "+k))
 for(const r of c.lessons.slice(0,c.mainCount)){
  const model=plan(c.ci,r.p)
  function check(kind,lang,code){
   const missing=features(lang,code).filter(k=>!seen.has(lang+" "+k))
   if(missing.length)issues.push({course:c.id,lesson:r.p+1,kind,lang,missing})
  }
  if(model.anchorIndex!=null){
   const l=c.base.lessons[model.anchorIndex]
   add(l.lang,l.example)
   if(l.missionExample)add(l.lang,l.missionExample[0])
   check("mission",l.lang,l.answer)
   continue
  }
  const language=model.tasks.findLast(t=>t.l)?.l?.lang||languages[c.id]
  for(const [i,t] of model.tasks.entries()){
   const g=c.visual?t.guide:prepareGuide(c,r,model,i)
   const lang=t.l?.lang||language
   if(!tokens[lang])continue
   add(lang,g?.sample)
   for(const [example] of g?.demonstrations||[])add(lang,example)
   for(const [,example] of g?.changes||[])add(lang,example)
   if(t.l)check("code",lang,t.answer)
   else if(c.visual||t.file==="Prediction.txt"||t.choices)check("question",lang,t.source||t.prompt)
  }
 }
 return issues
}
function load(){
 const m={exports:{}}
 new Function("module","exports","require",require("esbuild").buildSync({
  stdin:{contents:"export * from './src/curriculum/catalogue';export * from './teaching'",resolveDir:__dirname},
  platform:"node",bundle:true,write:false}).outputFiles[0].text)(m,m.exports,require)
 return m.exports
}
module.exports={scan,features,load}
if(require.main===module){
 const api=load(),only=process.argv.find(x=>x.startsWith("--course="))?.split("=")[1]
 const paths=api.catalogue.filter(c=>!only||c.id===only)
 if(!paths.length)throw Error("Unknown course")
 const issues=paths.flatMap(c=>scan(c,api))
 if(process.argv.includes("--json"))console.log(JSON.stringify(issues,null,1))
 else{
  for(const r of issues)console.log(r.course,r.lesson,r.kind,r.missing.join(", "))
  console.log(issues.length,"candidate steps. Check for prose, library prerequisites and equivalent solutions.")
 }
 if(process.argv.includes("--strict")&&issues.length)process.exitCode=1
}

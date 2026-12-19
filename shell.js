// A deliberately small interpreter. Only the commands below can affect a run.
// Each run owns its files and processes. No host shell, eval, timers or network.
const fail = message => {throw Error(message)}
const operators = /^(?:&&|\|\||2>>|2>|>>|[;&|<>()])/
const variable = /^\$(?:[a-zA-Z_]\w*|[0-9#?@]|\{[a-zA-Z_]\w*\})/
const identifier = /^[A-Za-z_]\w*$/
function tokenize(src){
  if(src.length>16000) fail("Keep the script under 16,000 characters.")
  const tokens=[]
  for(let i=0;i<src.length;){
    const ch=src[i]
    if(ch==="\n"){if(tokens.length && tokens.at(-1)!==";") tokens.push(";");i++;continue}
    if(/\s/.test(ch)){i++;continue}
    if(ch==="#"){while(i<src.length && src[i]!=="\n")i++;continue}
    const op=src.slice(i).match(operators)
    if(op){tokens.push(op[0]);i+=op[0].length;continue}
    const start=i
    let quote=""
    while(i<src.length){
      const c=src[i]
      if(!quote && /[\s;&|<>()]/.test(c))break
      if(c==="\\" && quote!=="'"){
        if(++i>=src.length)fail("A backslash needs another character.")
      }else if(c==='"'||c==="'"){
        if(!quote)quote=c
        else if(quote===c)quote=""
      }else if(quote!=="'" && (c==="`" || c==="$" && src[i+1]==="(")){
        fail("This simulator does not support command substitution. Use a pipe or a file.")
      }
      i++
    }
    if(quote)fail("Close the "+quote+" quote before running.")
    tokens.push(src.slice(start,i))
  }
  return tokens
}

function parse(code){
  const tokens=tokenize(code)
  let i=0
  const peek=()=>tokens[i]
  const take=s=>peek()===s && (++i,true)
  const need=s=>{if(!take(s))fail("Expected "+s+" near "+(peek()||"the end of the script")+".")}
  const separators=()=>{while(take(";")){}}
  const word=()=>peek() && !operators.test(peek())
  function list(stop=[],depth=0){
    if(depth>12) fail("Use fewer nested blocks.")
    const body=[]
    const block=(...ends)=>list(ends,depth+1)
    separators()
    while(peek() && !stop.includes(peek())){
      let node
      const kind=peek()
      if(take("if")||take("while")){
        const test=block(kind==="if"?"then":"do")
        need(kind==="if"?"then":"do")
        const yes=kind==="if"?block("else","fi"):block("done")
        const no=kind==="if" && take("else")?block("fi"):[]
        need(kind==="if"?"fi":"done")
        node={kind,test,yes,no}
      }else if(take("for")){
        const name=tokens[i++]
        if(!name || !identifier.test(name))fail("State the loop variable after for.")
        need("in")
        const words=[]
        while(word())words.push(tokens[i++])
        need(";");separators();need("do")
        node={kind,name,words,yes:block("done")}
        need("done")
      }else if(identifier.test(kind) && tokens[i+1]==="("){
        i++;need("(");need(")");separators();need("{")
        node={kind:"function",name:kind,yes:block("}")}
        need("}")
      }else{
        const pipeline=[]
        do{
          const words=[],redirects=[]
          while(word() || ["<",">",">>","2>","2>>"].includes(peek())){
            const t=tokens[i++]
            if(operators.test(t)){
              if(!word())fail("Give "+t+" a filename.")
              redirects.push([t,tokens[i++]])
            }else words.push(t)
          }
          if(!words.length)fail("Expected a command near "+(peek()||"the end of the script")+".")
          pipeline.push({words,redirects})
        }while(take("|"))
        node={kind:"run",pipeline}
      }
      body.push(node)
      if(peek()==="&&" || peek()==="||"){
        node.next=tokens[i++]
        if(!peek() || stop.includes(peek()))fail("Add a command after "+node.next+".")
      }else if(peek()){
        if(!take(";"))fail("Use a newline or ; between commands. Unexpected "+peek()+".")
        separators()
      }
    }
    if(!body.length)fail("Write a command first. Try pwd to see your current directory.")
    return body
  }
  return list()
}

const lines=text=>text ? text.replace(/\n$/,"").split("\n") : []
const print=rows=>rows.length?rows.join("\n")+"\n":""
const parent=path=>path.slice(0,path.lastIndexOf("/"))||"/"
const leaf=path=>path.split("/").at(-1)
const limited=s=>s.length<=32000?s:fail("The lab stops at 32,000 characters of output. Narrow the input.")
class CommandError extends Error {}
const reject=message=>{throw new CommandError(message)}
export function runShell(code,fixture={}){
  const files=new Map(), dirs=new Set(["/","/work"]), modes=new Map()
  const env=new Map(Object.entries({HOME:"/work",USER:"byte",...fixture.env}))
  const processes=new Map(Object.entries(fixture.processes||{}))
  const jobs=new Set(fixture.jobs||[])
  const functions=new Map()
  let args=fixture.args||[],cwd=fixture.cwd||"/work",status=0,steps=0,exit=false
  const tick=()=>{if(++steps>1000)fail("Stopped after 1,000 steps. Check that your loop changes its condition.")}
  function path(name){
    if(!name)reject("A filename is empty. Check the variable or argument.")
    const parts=name.startsWith("/")?[]:cwd.split("/").filter(Boolean)
    for(const part of name.split("/")){
      if(part==="..")parts.pop()
      else if(part && part!==".")parts.push(part)
    }
    const full="/"+parts.join("/")
    if(full.length>500)fail("Path too long for this lab.")
    return full
  }
  function ensure(p){
    if(dirs.has(p))return
    if(files.has(p))reject(p+" is a file.")
    if(dirs.size>120)fail("Too many folders for this lab.")
    ensure(parent(p));dirs.add(p)
  }
  function write(p,value){
    if(dirs.has(p))reject(p+" is a folder.")
    if(!dirs.has(parent(p)))reject("Create "+parent(p)+" before writing "+p+".")
    if(files.size>120)fail("Too many files for this lab.")
    files.set(p,limited(value))
    if(!modes.has(p))modes.set(p,"644")
  }
  function read(p){
    if(!files.has(p))reject(p+(dirs.has(p)?" is a folder.":" was not found. Check pwd and ls."))
    return files.get(p)
  }
  ensure(cwd)
  for(const name of fixture.dirs||[])ensure(path(name))
  for(const [name,data] of Object.entries(fixture.files||{})){
    const p=path(name);ensure(parent(p));write(p,data)
    if(fixture.modes?.[name])modes.set(p,fixture.modes[name])
  }
  function expand(raw){
    if(raw==='"$@"')return args.slice()
    let word="",quote="",quoted=false
    for(let i=0;i<raw.length;i++){
      const ch=raw[i]
      if(ch==='"'||ch==="'"){
        if(!quote){quote=ch;quoted=true;continue}
        if(quote===ch){quote="";continue}
      }
      if(ch==="\\" && quote!=="'"){word+=raw[++i];quoted=true;continue}
      if(ch==="$" && quote!=="'"){
        const key=raw.slice(i).match(variable)?.[0]
        if(!key)fail("Use a variable like $name, a numbered argument or single quotes for a literal $.")
        i+=key.length-1
        const k=key.slice(1).replace(/[{}]/g,"")
        word+=k==="#"?args.length:k==="?"?status:k==="@"?args.join(" "):k==="0"?"report.sh":
          /^\d$/.test(k)?args[+k-1]??"":env.get(k)??""
      }else word+=ch
      limited(word)
    }
    if(!quoted && word.includes("*")){
      const p=path(word), pattern=leaf(p).split("*")
      if(pattern.length!==2)fail("Use one * in a filename pattern.")
      const matches=[...files.keys(),...dirs].filter(f=>f!=="/" && parent(f)===parent(p) && !leaf(f).startsWith(".") &&
        leaf(f).startsWith(pattern[0]) && leaf(f).endsWith(pattern[1])).sort()
      if(matches.length)return matches.map(f=>word.slice(0,word.lastIndexOf("/")+1)+leaf(f))
    }
    const assignment=word.includes("=") && identifier.test(word.split("=")[0])
    return quoted||assignment?[word]:word.split(/\s+/).filter(Boolean)
  }
  function expandAll(words){
    const values=[]
    let size=0
    for(const word of words){
      for(const value of expand(word)){
        size+=value.length
        if(values.length>=500 || size>32000)fail("Too many expanded arguments.")
        values.push(value)
      }
    }
    return values
  }
  function command([cmd,...a],stdin,depth){
    const ok=(out="",code=0,err="")=>({out:limited(out),code,err})
    const test=truth=>ok("",truth?0:1)
    const count=(lo,hi=lo)=>{if(a.length<lo || a.length>hi)fail("Check the arguments to "+cmd+". Open the command guide for this subset.")}
    const input=()=>a.length?limited(a.map(x=>read(path(x))).join("")):stdin
    const flag=k=>a[0]===k && !!a.shift()
    const positive=()=>{const n=a.shift();if(!/^\d+$/.test(n))fail(cmd+" needs a non-negative whole number.");return +n}
    if(!cmd)return ok()
    if(cmd==="help"){
      count(0)
      return ok("Explore: pwd whoami ls cd find cat\nText: echo grep head tail wc sort uniq cut\nFiles: mkdir touch cp mv chmod rm\nJobs: ps jobs kill\nScripts: test [ ] if for while shift exit true false\nOpen Command guide for flags and limits.\n")
    }
    if(functions.has(cmd)){
      const old=args;args=a
      const value=run(functions.get(cmd),depth+1)
      args=old
      return value
    }
    const eq=cmd.indexOf("=")
    if(eq>0 && identifier.test(cmd.slice(0,eq))){
      count(0);env.set(cmd.slice(0,eq),cmd.slice(eq+1));return ok()
    }
    switch(cmd){
      case "pwd":count(0);return ok(cwd+"\n")
      case "whoami":count(0);return ok("byte\n")
      case "cd":{
        count(0,1)
        const dest=path(a[0]??"/work")
        if(!dirs.has(dest))reject("No folder "+dest+". Check its name with ls.")
        cwd=dest;return ok()
      }
      case "ls":{
        const hidden=flag("-a")
        count(0,1)
        const p=path(a[0]??".")
        if(!dirs.has(p))reject("Expected a folder at "+p+".")
        const names=[...dirs,...files.keys()].filter(k=>k!=="/" && parent(k)===p).map(leaf)
        return ok(print(hidden?[".","..",...names.sort()]:names.filter(s=>!s.startsWith(".")).sort()))
      }
      case "find":{
        const base=a[0] && !a[0].startsWith("-")?a.shift():"."
        const p=path(base)
        if(!dirs.has(p))reject("No folder "+p+".")
        let type
        if(flag("-type"))type=a.shift()
        count(0)
        if(type && !["f","d"].includes(type))fail("Use -type f for files or -type d for folders.")
        const set=type==="f"?[...files.keys()]:type==="d"?[...dirs]:[...dirs,...files.keys()]
        return ok(print(set.filter(f=>f===p||f.startsWith(p==="/"?"/":p+"/")).sort().map(f=>base.replace(/\/$/,"")+f.slice(p==="/"?0:p.length))))
      }
      case "cat":return ok(input())
      case "echo":{const flat=flag("-n");return ok(a.join(" ")+(flat?"":"\n"))}
      case "head":case "tail":{
        const n=flag("-n")?positive():10
        count(0,1)
        const rows=lines(input())
        return ok(print(cmd==="head"?rows.slice(0,n):n?rows.slice(-n):[]))
      }
      case "grep":{
        const opt=["-i","-v","-c","-F"].includes(a[0])?a.shift():""
        count(1,2)
        const pattern=a.shift()
        if(pattern.startsWith("-") && opt!=="-F")fail("Try grep with -i, -v, -F or -c.")
        const matches=lines(input()).filter(s=>opt==="-i"?s.toLowerCase().includes(pattern.toLowerCase()):s.includes(pattern)!==(opt==="-v"))
        return ok(opt==="-c"?matches.length+"\n":print(matches),matches.length?0:1)
      }
      case "wc":{
        const words=flag("-w")
        if(!words && !flag("-l"))fail("Use wc -l for lines or wc -w for words.")
        count(0,1)
        const text=input(),n=words?text.match(/\S+/g)?.length||0:text.match(/\n/g)?.length||0
        return ok(n+(a.length?" "+a[0]:"")+"\n")
      }
      case "sort":case "uniq":{
        const opt=(cmd==="sort"?["-r","-n","-u"]:["-c"]).includes(a[0])?a.shift():""
        count(0,1)
        let rows=lines(input())
        if(cmd==="sort"){
          rows.sort(opt==="-n"?(a,b)=>Number(a)-Number(b):undefined)
          if(opt==="-r")rows.reverse()
          if(opt==="-u")rows=[...new Set(rows)]
        }else{
          const grouped=[]
          for(const s of rows){
            if(grouped.at(-1)?.text===s)grouped.at(-1).n++
            else grouped.push({text:s,n:1})
          }
          rows=grouped.map(({text,n})=>opt==="-c"?String(n).padStart(7)+" "+text:text)
        }
        return ok(print(rows))
      }
      case "cut":{
        const option=k=>{if(flag(k))return a.shift();if(a[0]?.startsWith(k))return a.shift().slice(k.length)}
        const delimiter=option("-d")??"\t",n=Number(option("-f"))
        if(delimiter.length!==1 || !Number.isInteger(n)||n<1)fail("Use cut -d , -f 2 for the second comma-separated field.")
        count(0,1)
        return ok(print(lines(input()).map(s=>s.includes(delimiter)?s.split(delimiter)[n-1]||"":s)))
      }
      case "mkdir":{
        const recursive=flag("-p")
        count(1,30)
        for(const name of a){
          const p=path(name)
          if(!recursive && (dirs.has(p)||!dirs.has(parent(p))))reject("Folder exists or parent missing. Try mkdir -p for nested folders.")
          ensure(p)
        }
        return ok()
      }
      case "touch":count(1,30);for(const name of a){const p=path(name);if(!files.has(p))write(p,"")}return ok()
      case "rm":{
        const force=flag("-f");count(1,30)
        for(const name of a){
          const p=path(name)
          if(dirs.has(p))reject("rm only removes files in this lab.")
          if(!force)read(p)
          files.delete(p);modes.delete(p)
        }
        return ok()
      }
      case "cp":case "mv":{
        count(2)
        const p=path(a[0]),dest=path(a[1]),q=dirs.has(dest)?path(dest+"/"+leaf(p)):dest
        const text=read(p)
        if(p===q)reject("Choose a different destination.")
        const fresh=!files.has(q)
        write(q,text)
        if(fresh||cmd==="mv")modes.set(q,modes.get(p))
        if(cmd==="mv"){files.delete(p);modes.delete(p)}
        return ok()
      }
      case "chmod":{
        count(2)
        const p=path(a[1]);read(p)
        const mode=parseInt(modes.get(p),8)
        const next=a[0]==="+x"?mode|73:a[0]==="-x"?mode&~73:parseInt(a[0],8)
        if(!/^(?:[0-7]{3}|[+-]x)$/.test(a[0]))fail("Use three octal digits, +x or -x.")
        modes.set(p,next.toString(8).padStart(3,"0"));return ok()
      }
      case "ps":flag("-ef");count(0);return ok(print(["PID COMMAND",...[...processes].map(([id,s])=>id+" "+s)]))
      case "jobs":{const long=flag("-l");count(0);return ok(print([...jobs].map((id,i)=>"["+(i+1)+"] "+(long?id+" ":"")+"Running "+processes.get(String(id)))))}
      case "kill":{
        count(1)
        if(!processes.has(a[0]))reject("No simulated process with PID "+a[0]+".")
        processes.delete(a[0]);jobs.delete(+a[0]);return ok()
      }
      case "[":case "test":{
        if(cmd==="[" && a.pop()!=="]")fail("Close the test with a separate ] word.")
        const negate=flag("!")
        count(1,3)
        const [x,op,y]=a
        let value
        if(a.length===1)value=!!x
        else if(a.length===2){
          if(x==="-n"||x==="-z")value=x==="-n"?!!op:!op
          else if(["-f","-d","-s","-x"].includes(x)){
            const p=op?path(op):""
            value=x==="-d"?dirs.has(p):x==="-f"?files.has(p):x==="-s"?!!files.get(p):!!(parseInt(modes.get(p),8)&73)
          }
        }else if(op==="="||op==="!=")value=(x===y)===(op==="=")
        else if(/^-?\d+$/.test(x)&&/^-?\d+$/.test(y)){
          value=new Map([["-eq",+x===+y],["-gt",+x>+y],["-lt",+x<+y],["-ge",+x>=+y],["-le",+x<=+y],["-ne",+x!==+y]]).get(op)
        }
        if(value===undefined)fail("Use spaces around [ and ]. Check the test operator and both operands.")
        return test(value!==negate)
      }
      case "shift":count(0);if(!args.length)return ok("",1);args=args.slice(1);return ok()
      case "exit":{count(0,1);const n=a.length?positive():status;exit=true;return ok("",n%256)}
      case "true":case "false":count(0);return test(cmd==="true")
      default:fail("Unsupported command “"+cmd+"”. This offline shell accepts only commands in the guide.")
    }
  }

  function run(body,depth=0){
    if(depth>18)fail("Too many nested calls. Check whether a function calls itself.")
    let out="",err="",condition
    const collect=result=>{
      out=limited(out+result.out);err=limited(err+result.err);status=result.code
    }
    const sub=block=>collect(run(block,depth+1))
    for(const node of body){
      if(exit)break
      const skip=condition==="&&" && status!==0 || condition==="||" && status===0
      condition=node.next
      if(skip)continue
      tick()
      if(node.kind==="function"){functions.set(node.name,node.yes);status=0;continue}
      if(node.kind==="if"){
        sub(node.test)
        if(!exit)sub(status===0?node.yes:node.no)
      }else if(node.kind==="for"){
        const items=expandAll(node.words)
        status=0
        for(const value of items){
          env.set(node.name,value);sub(node.yes)
          if(exit)break
        }
      }else if(node.kind==="while"){
        let result=0
        while(!exit){
          sub(node.test)
          if(exit||status)break
          sub(node.yes);result=status
        }
        if(!exit)status=result
      }else{
        let input=""
        for(const part of node.pipeline){
          tick()
          const words=expandAll(part.words)
          if(node.pipeline.length>1 && (["cd","shift","exit"].includes(words[0]) || functions.has(words[0]) || words[0]?.includes("=")))
            fail("Run that step on its own line. Pipes here connect data commands only.")
          let stdout,stderr,result
          try{
            for(const [op,raw] of part.redirects){
              const targets=expand(raw)
              if(targets.length!==1)fail("Quote the redirect path so it is one filename.")
              const p=path(targets[0])
              if(op==="<")input=read(p)
              else{
                write(p,op.endsWith(">>")?files.get(p)||"":"")
                if(op.startsWith("2"))stderr=p
                else stdout=p
              }
            }
            result=command(words,input,depth)
          }catch(e){
            if(!(e instanceof CommandError))throw e
            result={out:"",err:words[0]+": "+e.message+"\n",code:1}
          }
          // A redirect may have failed before its output file was opened.
          if(stdout && files.has(stdout))write(stdout,read(stdout)+result.out)
          if(stderr && files.has(stderr))write(stderr,read(stderr)+result.err)
          else err=limited(err+result.err)
          input=stdout?"":result.out
          status=result.code
        }
        out=limited(out+input)
      }
    }
    return {out,err,code:body.length?status:0}
  }
  const result=code.trim()?run(parse(code)):{out:"",err:"",code:0}
  return {...result,exited:exit,cwd,files:Object.fromEntries(files),dirs:[...dirs].sort(),modes:Object.fromEntries(modes),processes:Object.fromEntries(processes)}
}

// Validate the five calendar fields used by the course. No schedule is installed.
export function cronError(text){
  const fields=text.trim().split(/\s+/)
  if(fields.length<6)return "Give the five time fields followed by a command."
  const names=["minute","hour","day of month","month","day of week"]
  for(const [i,[lo,hi]] of [[0,59],[0,23],[1,31],[1,12],[0,7]].entries()){
    for(const part of fields[i].split(",")){
      const m=part.match(/^(\*|\d+)(?:-(\d+))?(?:\/(\d+))?$/)
      const valid=n=>+n>=lo && +n<=hi
      if(!m || (m[1]!=="*"&&!valid(m[1])) ||
        m[2] && (m[1]==="*"||!valid(m[2])||+m[2]<+m[1]) ||
        m[3] && (+m[3]===0||m[1]!=="*"&&!m[2]))
        return "Check the "+names[i]+" field. Use "+lo+"–"+hi+", a range or * with an optional positive step."
    }
  }
  return ""
}

function difference(got,want){
  const show=s=>JSON.stringify(s??"missing").slice(0,180)
  for(const [key,label] of [["cwd","Working folder"],["out","Standard output"],["err","Error output"],["code","Exit status"],["dirs","Folders"]]){
    if(JSON.stringify(got[key])!==JSON.stringify(want[key]))
      return label+" · expected "+show(want[key])+" but got "+show(got[key])
  }
  for(const [key,label] of [["files","File"],["modes","Permissions"],["processes","Process"]]){
    for(const name of new Set([...Object.keys(want[key]),...Object.keys(got[key])])){
      if(got[key][name]!==want[key][name])return label+" "+name+" · expected "+show(want[key][name])+" but got "+show(got[key][name])
    }
  }
  return ""
}
export function checkShell(code,{fixtures,answer,practice=false,cron=false}){
  const checks=[]
  let snapshot,failed
  try{
    if(!practice && !code.trim())fail("Enter a command before checking your work.")
    for(const [index,fixture] of fixtures.entries()){
      const got=runShell(code,fixture)
      snapshot??=got
      if(practice)break
      const error=(cron && cronError(got.files["/work/schedule"]||"")) || difference(got,runShell(answer,fixture))
      if(error){
        snapshot=got
        failed="Run "+(index+1)+" · "+error
        break
      }
      checks.push("✓ Run "+(index+1))
    }
  }catch(e){failed=e.message}
  return {error:failed||"",output:checks.join("   "),shell:snapshot,index:failed?checks.length:0}
}

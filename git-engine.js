import * as git from "isomorphic-git"
import {memoryFS} from "./git-memory"
import {runShell} from "./shell"

function requireState(ok,message){if(!ok)throw Error(message)}
function validName(s){
  requireState(/^[a-zA-Z0-9][\w.-]{0,55}$/.test(s||"")&&!s.includes("..")&&!s.endsWith(".")&&!s.endsWith(".lock")&&s!=="HEAD",
    "Use one simple file or branch name, such as crew.txt or topic.")
  return s
}
function ordered(obj){return Object.fromEntries(Object.keys(obj).sort().map(k=>[k,obj[k]]))}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const short=id=>id.slice(0,7)
const keys=(...trees)=>[...new Set(trees.flatMap(t=>Object.keys(t)))].sort()
const value=(tree,k)=>Object.hasOwn(tree,k)?tree[k]:undefined
const changed=(a,b)=>keys(a,b).filter(k=>value(a,k)!==value(b,k))
const messageOf=commit=>commit.message.trimEnd()

// All Git objects, refs, index entries and working files live on this run's volume.
// The course uses one directory of small text files and a fixed author clock.
export async function repository(){
  const fs=memoryFS(),dir="/work",ctx={fs,dir,cache:{}},io=fs.promises
  await git.init({...ctx,defaultBranch:"main"})
  let time=1700000000,merge=null,remote=null,search=null,firstBad=null
  const conflicts=new Set(),objects=new Map()
  const branch=()=>git.currentBranch(ctx)
  const ref=ref=>git.resolveRef({...ctx,ref})
  const setRef=(ref,value,symbolic=false)=>git.writeRef({...ctx,ref,value,symbolic,force:true})
  const head=()=>ref("HEAD")
  const history=async oid=>{
    if(objects.has(oid))return objects.get(oid)
    const {commit}=await git.readCommit({...ctx,oid})
    const files={}
    for(const entry of (await git.readTree({...ctx,oid:commit.tree})).tree){
      const {blob}=await git.readBlob({...ctx,oid:entry.oid})
      files[entry.path]=new TextDecoder().decode(blob)
    }
    const record={oid,parents:commit.parent,message:messageOf(commit),files:ordered(files)}
    objects.set(oid,record)
    return record
  }
  async function resolve(name="HEAD"){
    const match=/^(HEAD|origin\/main|[\w.-]+)(?:~(\d*))?$/.exec(name)
    requireState(match,"Use a branch, tag or ancestor like HEAD~2.")
    let id
    try{id=await ref(match[1])}catch{
      throw Error("Unknown reference "+match[1]+". Check git branch or git tag.")
    }
    const count=match[2]===undefined?0:Number(match[2]||1)
    for(let i=0;i<count;i++){
      id=(await history(id)).parents[0]
      requireState(id,"No earlier commit at "+name+".")
    }
    return id
  }
  const tree=async name=>(await history(await resolve(name))).files
  async function working(){
    const files={}
    for(const path of await io.readdir(dir))if(path!==".git")files[path]=await io.readFile(dir+"/"+path,"utf8")
    return ordered(files)
  }
  async function index(){
    const files={}
    await git.walk({...ctx,trees:[git.STAGE()],map:async(path,[entry])=>{
      if(path==="."||!entry)return
      const {blob}=await git.readBlob({...ctx,oid:await entry.oid()})
      files[path]=new TextDecoder().decode(blob)
    }})
    return ordered(files)
  }
  async function put(name,text){
    const p=dir+"/"+validName(name)
    if(text===undefined)await io.unlink(p)
    else await io.writeFile(p,text)
  }
  async function stage(name,files){
    requireState(!value(files,name)?.includes("<<<<<<<"),"Resolve both versions in "+name+" before staging it.")
    const filepath=validName(name)
    if(Object.hasOwn(files,name))await git.add({...ctx,filepath})
    else {
      requireState((await git.listFiles(ctx)).includes(name),"No file named "+name+". Check git status.")
      await git.remove({...ctx,filepath})
    }
    conflicts.delete(name)
  }
  async function commit(message,options={}){
    requireState(message?.trim(),"Give the commit a message with -m followed by quoted text.")
    requireState(!conflicts.size,"Resolve and stage "+[...conflicts].join(", ")+" before committing.")
    const author={name:"Byte",email:"byte@example.test",timestamp:time++,timezoneOffset:0}
    const oid=await git.commit({...ctx,message,author,committer:author,...options})
    merge=null
    return oid
  }
  async function clean(){
    requireState(!merge,"Finish this merge or use git merge --abort.")
    const base=await tree()
    requireState(same(base,await working())&&same(base,await index()),"Save or restore pending changes first. Check git status.")
  }
  // Replace both the index and worktree. This also handles a moved branch tip.
  async function replace(files){
    const old=await working(),staged=await index()
    for(const k of keys(old,staged,files)){
      if(value(files,k)!==value(old,k))await put(k,value(files,k))
      if(value(files,k)!==value(staged,k))await stage(k,files)
    }
  }
  async function switchTo(name){
    await replace(await tree(name))
    await setRef("HEAD","refs/heads/"+name,true)
  }
  async function moveTo(oid){
    await replace((await history(oid)).files)
    await setRef("refs/heads/"+await branch(),oid)
  }
  async function apply(base,other,allowConflict=false){
    const current=await working()
    for(const k of changed(base,other)){
      const ours=value(current,k),theirs=value(other,k)
      if(ours===theirs)continue
      if(ours!==value(base,k)){
        requireState(allowConflict,"Both sides edited "+k+". This replay exercise needs independent edits.")
        conflicts.add(k)
        await put(k,"<<<<<<< HEAD\n"+(ours||"")+"=======\n"+(theirs||"")+">>>>>>> "+merge.name+"\n")
      }else{
        await put(k,theirs)
        await stage(k,other)
      }
    }
  }
  async function integrate(name,mode){
    await clean()
    const ours=await head(),theirs=await resolve(name)
    const [base]=await git.findMergeBase({...ctx,oids:[ours,theirs]})
    requireState(base,"The branches have no common starting point.")
    if(base===theirs)return
    if(mode==="rebase"){
      const replay=[]
      for(let id=ours;id!==base;){
        const row=await history(id)
        requireState(row.parents.length===1,"Rebase only a linear private branch here.")
        replay.unshift(row);id=row.parents[0]
      }
      await moveTo(theirs)
      for(const row of replay){
        await apply((await history(row.parents[0])).files,row.files)
        await commit(row.message)
      }
    }else if(base===ours && mode!=="--no-ff")await moveTo(theirs)
    else{
      requireState(mode!=="--ff-only","Both branches advanced. A fast-forward cannot join these histories.")
      merge={name,parents:[ours,theirs]}
      await apply((await history(base)).files,(await history(theirs)).files,true)
      if(!conflicts.size)await commit("Merge "+name,{parent:merge.parents})
    }
  }
  async function snapshot(){
    const refs={},tags={}
    for(const name of await git.listBranches(ctx))refs[name]=await ref("refs/heads/"+name)
    for(const name of await git.listTags(ctx))tags[name]=await ref("refs/tags/"+name)
    if(remote)refs["origin/main"]=await ref("refs/remotes/origin/main")
    const graph=[],seen=new Set(),queue=[await head(),...Object.values(refs),...Object.values(tags)]
    for(const id of queue){
      if(seen.has(id))continue
      const row=await history(id)
      graph.push(row);queue.push(...row.parents);seen.add(id)
    }
    // Put children before parents, even when a branch label names an ancestor.
    const sorted=[]
    while(graph.length){
      const i=graph.findIndex(x=>!graph.some(y=>y.parents.includes(x.oid)))
      sorted.push(...graph.splice(i,1))
    }
    return {branch:await branch(),refs:ordered(refs),tags:ordered(tags),graph:sorted,head:await head(),
      files:await working(),index:await index(),merge,conflicts:[...conflicts],remote,firstBad,
      bisect:search&&{good:search.good,bad:search.bad,at:search.at}}
  }
  async function bisect([action,bad,good]){
    if(action==="start"){
      requireState(!search&&bad&&good,"Give the known bad and good tips, for example git bisect start HEAD HEAD~4.")
      await clean()
      const ids=[],stop=await resolve(good)
      for(let id=await resolve(bad);id!==stop;){
        const row=await history(id)
        ids.unshift(id);id=row.parents[0]
        requireState(id,"The good commit must be an older ancestor.")
      }
      requireState(ids.length,"Choose two different commits.")
      search={ids:[stop,...ids],good:0,bad:ids.length,original:await branch()}
      firstBad=null
    }else{
      requireState(search,"Start a bisect session first.")
      if(action==="reset"){
        await switchTo(search.original);search=null
        return "Returned to the original branch"
      }
      requireState(!firstBad&&["good","bad"].includes(action),"Mark the current version good or bad, or reset.")
      const test=(await working())["check.txt"]?.trim()
      requireState(test===action,"Read check.txt at this commit before marking it.")
      search[action]=search.at
    }
    if(search.bad-search.good===1){
      firstBad=search.ids[search.bad]
      return "First bad commit · "+(await history(firstBad)).message
    }
    search.at=Math.floor((search.bad+search.good)/2)
    const id=search.ids[search.at]
    await replace((await history(id)).files)
    await setRef("HEAD",id)
    return "Testing · "+(await history(id)).message
  }

  async function command(line){
    if(!line.startsWith("git ")){
      requireState(/^(echo|cat|ls|cp|mv|rm|touch|pwd)\b/.test(line),"Use a command in the Git lab guide. Nothing runs on your computer.")
      if(search)requireState(/^(cat|ls|pwd)\b/.test(line)&&!/[><|;&]/.test(line),"Read the current version without changing it during bisect.")
      const before=await working(),result=runShell(line,{files:before})
      requireState(!result.code&&!result.err,result.err||"Check the file command.")
      const next={}
      for(const [key,text] of Object.entries(result.files)){
        requireState(key.startsWith("/work/"),"Use files in the current folder.")
        next[validName(key.slice(6))]=text
      }
      for(const k of changed(before,next))await put(k,value(next,k))
      return result.out.trimEnd()
    }
    const tokens=line.match(/"[^"]*"|'[^']*'|[^\s'"]+/g)||[]
    requireState(tokens.join("").replace(/\s/g,"")===line.replace(/\s/g,""),"Close the quotes around your commit message.")
    const [,cmd,...a]=tokens.map(t=>/^['"]/.test(t)?t.slice(1,-1):t)
    const [x,y]=a
    const usage=example=>requireState(false,"Try "+example+". See the Git lab guide for supported forms.")
    const one=()=>requireState(a.length===1,"Give git "+cmd+" one name.")
    if(cmd==="bisect"&&a.length!==(x==="start"?3:1))usage("git bisect start HEAD HEAD~4")
    if(search && !["bisect","show","log","status"].includes(cmd))throw Error("Finish with git bisect reset before editing history.")
    if(merge && !["status","diff","add","commit","merge","show","log"].includes(cmd))throw Error("Resolve and commit, or abort this merge first.")
    switch(cmd){
      case "status":{
        if(a.length&&!(a.length===1&&["--short","-s"].includes(x)))usage("git status --short")
        const base=await tree(),ix=await index(),work=await working()
        const rows=keys(base,ix,work).map(k=>{
          if(conflicts.has(k))return "UU "+k
          const code=(u,v)=>value(u,k)===value(v,k)?" ":!Object.hasOwn(u,k)?"A":!Object.hasOwn(v,k)?"D":"M"
          const mark=code(base,ix)+code(ix,work)
          return mark==="  "?"":(mark===" A"?"??":mark)+" "+k
        }).filter(Boolean)
        return rows.join("\n")||"Clean working tree"
      }
      case "diff":{
        const staged=await index()
        let left=staged,right=await working()
        if(["--staged","--cached"].includes(x)){left=await tree();right=await index();a.shift()}
        else if(a.length===2){left=await tree(x);right=await tree(y);a.length=0}
        else if(x==="HEAD"){left=await tree();a.shift()}
        if(a.length>1||a.length&&!Object.hasOwn(left,a[0])&&!Object.hasOwn(right,a[0]))usage("git diff --staged")
        const paths=changed(left,right).filter(k=>Object.hasOwn(left,k)||x==="--staged"||x==="--cached"||y||x==="HEAD"&&Object.hasOwn(staged,k))
        return paths.filter(k=>!a.length||a[0]===k).map(k=>[k,...[["-",left],["+",right]].flatMap(([sign,t])=>
          Object.hasOwn(t,k)?[sign+" "+t[k].trimEnd().replaceAll("\n","\n"+sign+" ")]:[])].join("\n")).join("\n")||"No differences"
      }
      case "show":{
        one()
        if(x.split(":").length>2||x.endsWith(":"))usage("git show HEAD:route.txt")
        const [name,path]=x.split(":")
        const row=await history(await resolve(name))
        if(!path)return short(row.oid)+" "+row.message
        requireState(Object.hasOwn(row.files,path),"That file is absent from the selected snapshot.")
        return row.files[path].trimEnd()
      }
      case "log":{
        if(x==="--oneline")a.shift()
        if(a.length>1)usage("git log --oneline")
        const id=await resolve(a[0]),list=await git.log({...ctx,ref:id})
        return list.map(r=>short(r.oid)+" "+messageOf(r.commit)).join("\n")
      }
      case "add":{
        if(!a.length)usage("git add filename")
        const work=await working(),names=x==="."?keys(work,await index()):a
        for(const k of names)await stage(k,work)
        break
      }
      case "restore":{
        if(x==="--staged" && a.length===2)await git.resetIndex({...ctx,filepath:validName(y)})
        else{
          one()
          const data=await index()
          requireState(Object.hasOwn(data,x),"Restore needs a file already in the index.")
          await put(x,data[x])
        }
        break
      }
      case "commit":{
        const amend=x==="--amend"
        if(amend)a.shift()
        if(a.length!==2||a[0]!=="-m")usage('git commit -m "Short message"')
        requireState(!amend||!merge,"Finish the merge in a new commit.")
        requireState(amend||merge||!same(await index(),await tree()),"Nothing staged. Choose files with git add first.")
        await commit(a[1],merge?{parent:merge.parents}:{amend})
        break
      }
      case "branch":case "switch":case "checkout":{
        if(cmd==="branch"&&!a.length)return (await git.listBranches(ctx)).join("\n")
        const create=cmd==="branch"||x==="-c"||x==="-b"
        if(cmd!=="branch"&&create)a.shift()
        if(!a.length||a.length>(create?2:1))usage("git switch -c topic")
        const name=validName(a[0])
        if(create)await git.branch({...ctx,ref:name,object:await resolve(a[1])})
        if(cmd!=="branch"){
          requireState((await git.listBranches(ctx)).includes(name),"No local branch "+name+". Create it with git switch -c.")
          if(!create||a[1])await clean()
          if(create&&!a[1])await setRef("HEAD","refs/heads/"+name,true)
          else await switchTo(name)
        }
        break
      }
      case "merge-base":{
        if(a.length!==2)usage("git merge-base main topic")
        const [id]=await git.findMergeBase({...ctx,oids:[await resolve(x),await resolve(y)]})
        return short(id)
      }
      case "merge":{
        if(x==="--abort"){
          one()
          requireState(merge,"There is no merge to abort.")
          await replace(await tree());conflicts.clear();merge=null
        }else if(["--ff-only","--no-ff"].includes(x)&&a.length===2)await integrate(y,x)
        else{one();await integrate(x)}
        break
      }
      case "tag":{
        if(!a.length)return (await git.listTags(ctx)).join("\n")
        if(a.length>2)usage("git tag v1.0")
        await git.tag({...ctx,ref:validName(x),object:await resolve(y)})
        break
      }
      case "rebase":one();await integrate(x,"rebase");break
      case "revert":case "cherry-pick":{
        one();await clean()
        const row=await history(await resolve(x))
        requireState(row.parents.length===1,"Pick a non-merge commit with one parent.")
        const base=(await history(row.parents[0])).files
        if(cmd==="revert")await apply(row.files,base)
        else await apply(base,row.files)
        requireState(!same(await tree(),await index()),"That change is already present.")
        await commit(cmd==="revert"?'Revert "'+row.message+'"':row.message)
        break
      }
      case "fetch":case "push":{
        requireState(remote&&x==="origin","This exercise needs the simulated origin remote.")
        if(cmd==="push"){
          requireState(y==="main"&&a.length===2,"This remote accepts git push origin main.")
          const local=await ref("refs/heads/main")
          requireState(local===remote||await git.isDescendent({...ctx,oid:local,ancestor:remote}),"The teammate advanced main. Fetch and integrate before publishing.")
          remote=local
        }else one()
        await setRef("refs/remotes/origin/main",remote)
        break
      }
      case "bisect":return bisect(a)
      default:usage("git status")
    }
    return ""
  }

  async function run(script,inspections=[]){
    const output=[]
    const lines=script.split("\n").map(x=>x.trim()).filter(x=>x&&!x.startsWith("#"))
    requireState(script.length<=16000&&lines.length<=48,"Keep a rehearsal to 48 commands.")
    for(const [i,line] of lines.entries()){
      try{
        const text=await command(line)
        if(text){
          output.push(text)
          // Console text printed with echo cannot stand in for examining Git.
          if(!/^echo\b/.test(line))inspections.push(text)
        }
      }catch(error){throw Error("Command "+(i+1)+" · "+error.message)}
    }
    return output
  }
  async function seed(fixture){
    for(const [name,text] of Object.entries(fixture.files))await put(name,text)
    await command("git add .")
    await commit("Initial timetable")
    if(fixture.remote){
      const initial=await head()
      await setRef("refs/remotes/origin/main",initial)
      await run(fixture.remote)
      remote=await head()
      await moveTo(initial)
    }
    await run(fixture.setup||"")
  }
  return {seed,run,snapshot,ctx}
}

// Compare reachable history by message, contents and ordered parent links.
// A different order of independent work can change commit times and IDs.
function historyKeys(s,identities){
  const ids=new Map()
  const key=id=>ids.get(id)??id
  for(const row of [...s.graph].reverse()){
    const signature=JSON.stringify([row.message,row.files,row.parents.map(key)])
    if(!identities.has(signature))identities.set(signature,identities.size)
    ids.set(row.oid,identities.get(signature))
  }
  const labels=obj=>Object.fromEntries(Object.entries(obj).map(([name,oid])=>[name,key(oid)]))
  return {...s,refs:labels(s.refs),tags:labels(s.tags),head:key(s.head),remote:key(s.remote),firstBad:key(s.firstBad)}
}
function compare(actual,expected){
  const identities=new Map(),got=historyKeys(actual,identities),want=historyKeys(expected,identities)
  const labels={branch:"Active branch",conflicts:"Unresolved files",files:"Working file",index:"Staging area",firstBad:"First bad commit",bisect:"Bisect session",
    merge:"Pending merge",remote:"Teammate’s main",tags:"Release tags",refs:"Branch tips and history",head:"Current commit"}
  for(const [key,label] of Object.entries(labels)){
    if(same(got[key],want[key]))continue
    if(["files","index"].includes(key)){
      const k=changed(got[key],want[key])[0]
      const describe=x=>x===undefined?"absent":JSON.stringify(x).slice(0,120)
      return label+" · "+k+" should be "+describe(value(want[key],k))+" but is "+describe(value(got[key],k))+"."
    }
    if(key==="branch")return want.branch?"Switch to "+want.branch+" before finishing.":"Start the requested bisect and inspect its midpoint."
    if(key==="refs"||key==="tags"){
      const name=changed(got[key],want[key])[0],kind=key==="refs"?"Branch":"Tag"
      if(!Object.hasOwn(got[key],name))return kind+" "+name+" is missing. Check the names in the graph."
      if(!Object.hasOwn(want[key],name))return "Unexpected "+kind.toLowerCase()+" "+name+". Check which labels the task asks you to create."
      const tip=s=>s.graph.find(row=>row.oid===s[key][name])
      const a=tip(actual),b=tip(expected)
      const prefix=kind+" "+name+" · "
      if(a.message!==b.message)return prefix+"expected “"+b.message+"”, found “"+a.message+"”. Check your last commit and its subject."
      if(a.parents.length!==b.parents.length)return prefix+"expected "+b.parents.length+" parent(s). Check whether a merge commit is needed."
      return prefix+"check earlier commits, their contents and the order of the parents."
    }
    if(key==="head")return "Check the current commit in the graph."
    return label+" does not match the goal. Check the graph and the task."
  }
  return ""
}
export async function checkGit(code,{fixtures,answer,practice}){
  let state,output=[]
  for(const [i,fixture] of fixtures.entries()){
    const repo=await repository()
    await repo.seed(fixture)
    try{
      const inspections=[]
      const text=await repo.run(code,inspections)
      const got=await repo.snapshot()
      if(!i)state=got
      if(practice)return {state,output:text.join("\n"),error:""}
      const ref=await repository()
      await ref.seed(fixture)
      const expected=await ref.run(answer)
      const reason=compare(got,await ref.snapshot())
      let found=0
      for(const s of inspections)if(s===expected[found])found++
      if(reason||found<expected.length)return {state:got,output:text.join("\n"),error:"Run "+(i+1)+" · "+(reason||"Expected to inspect “"+expected[found].slice(0,200)+"”. Check which snapshot or file you read.")}
      if(!i)output=text
    }catch(error){return {error:"Run "+(i+1)+" · "+error.message,state:await repo.snapshot(),output:""}}
  }
  return {state,error:"",output:[...output,"✓ "+fixtures.length+" repositories checked"].join("\n")}
}

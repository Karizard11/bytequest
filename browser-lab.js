// Runs inside the existing isolated page iframe. Keep this function self-contained
// so the downloaded page can run with the very same offline inputs.
export async function runBrowserLab(code,html,lab,check=true) {
  // A controlled reply is released only at the wait step. Microtasks keep
  // promise continuations independent of background iframe timer throttling.
  const pause=async()=>{for(let i=0;i<8;i++)await Promise.resolve()}
  let focused
  const store=new Map(Object.entries(lab.initial||{}))
  const storage={
    getItem:key=>store.get(String(key))??null,
    setItem:(key,value)=>store.set(String(key),String(value)),
    removeItem:key=>store.delete(String(key)),clear:()=>store.clear()
  }
  let reply,requests,pending=[],module
  const fetchLocal=async url=>{
    requests.push(url)
    const current=reply
    if(check)await new Promise(resolve=>pending.push(resolve))
    if(url!=="/trips"||current==="offline")throw Error("No connection")
    return {ok:current!=="missing",status:current==="missing"?404:200,
      json:async()=>JSON.parse(current==="broken"?"?":JSON.stringify(current))}
  }
  async function settle(){
    await pause()
    for(let i=0;pending.length&&i<4;i++){
      pending.splice(0).forEach(done=>done())
      await pause()
    }
    await pause()
  }
  function node(selector){
    const el=document.querySelector(selector)
    if(!el)throw Error("The page needs "+selector+". Keep the supplied elements in place.")
    return el
  }
  async function mount(data,markup=html){
    document.body.innerHTML=markup
    if(check){
      focused=null
      // Sandboxed WebKit can suppress a real focus change without a user
      // gesture. Record the request but still invoke the native method.
      for(const input of document.querySelectorAll("input")){
        const original=input.focus.bind(input)
        input.focus=(...args)=>{focused=input;original(...args)}
      }
    }
    reply=data??lab.feed
    requests=[]
    if(/\b(while|for)\s*\(|\bdo\s*\{/.test(code))throw Error("Use forEach or map for this interactive preview.")
    if(lab.module){
      if(check&&lab.usesImport&&!/\bimport\s*\{[^}]*\blabel\b[^}]*\}\s*from\s*["']\.\/tools\.js["']/.test(code))throw Error("Import the named helper label from ./tools.js.")
      const url=src=>URL.createObjectURL(new Blob([src],{type:"text/javascript"}))
      const lib=url(lab.module)
      const main=url(code.replace(/(["'])\.\/tools\.js\1/g,JSON.stringify(lib)))
      try{module=await import(main)}finally{URL.revokeObjectURL(main);URL.revokeObjectURL(lib)}
    }else{
      const run=new Function("localStorage","fetch",'"use strict";\n'+code)
      run(storage,fetchLocal)
    }
    await pause()
  }
  async function scenario(test){
    for(const [k,v] of Object.entries(test.initial||{}))store.set(k,v)
    await mount(test.feed,test.html)
    let action="When the page opens"
    for(const [op,selector,a,b] of test.steps){
      if(op==="wait"){await settle();action="After the reply";continue}
      if(op==="reply"){reply=selector;continue}
      if(op==="reload"){await mount(test.feed);action="After reopening the page";continue}
      if(op==="export"){
        if(typeof module[selector]!=="function"||module[selector](a)!==b)throw Error("Check the exported function "+selector+" with "+JSON.stringify(a)+".")
        continue
      }
      if(op==="json"){
        if(JSON.stringify(JSON.parse(storage.getItem(selector)))!==JSON.stringify(a))throw Error("Save the ordered list as JSON under "+selector+".")
        continue
      }
      if(op==="stored"){
        if(storage.getItem(selector)!==a)throw Error(action+", check the text saved under "+selector+".")
        continue
      }
      if(op==="requests"){
        if(requests.length!==selector||requests.some(x=>x!=="/trips"))throw Error(action+", expected "+selector+" request(s) to /trips.")
        continue
      }
      if(op==="rows"){
        const rows=[...document.querySelectorAll(selector)].map(el=>el.textContent)
        if(JSON.stringify(rows)!==JSON.stringify(a))throw Error(action+", expected "+JSON.stringify(a)+" in "+selector+", got "+JSON.stringify(rows)+".")
        continue
      }
      const el=node(selector)
      if(op==="append"){
        const li=document.createElement("li")
        li.textContent=a
        el.append(li)
        continue
      }
      if(op==="focus"){
        if(document.activeElement!==el&&focused!==el)throw Error("Move keyboard focus back to "+selector+".")
      }else if(op==="click"){el.click();action="After clicking "+selector}
      else if(op==="type"){
        el.value=a
        el.dispatchEvent(new Event("input",{bubbles:true}))
        action="After typing "+JSON.stringify(a)
      }else if(op==="key"){
        el.dispatchEvent(new KeyboardEvent("keydown",{key:a,bubbles:true,cancelable:true}))
        action="After pressing "+a
      }else if(op==="submit"){
        focused=null
        const e=new Event("submit",{bubbles:true,cancelable:true})
        el.dispatchEvent(e)
        if(!e.defaultPrevented)throw Error("The form still tries to leave this page. Cancel the normal submit action.")
        action="After submitting"
      }else{
        const got=op==="attr"?el.getAttribute(a):op==="class"?el.classList.contains(a):el[op]
        const want=op==="attr"||op==="class"?b:a
        if(got!==want)throw Error(action+", check "+selector+" ("+op+(b!==undefined?" "+a:"")+"). Expected "+JSON.stringify(want)+", got "+JSON.stringify(got)+".")
      }
      await pause()
    }
  }
  if(check)for(const test of lab.tests){
    await scenario(test)
    await settle()
    store.clear()
    for(const [k,v] of Object.entries(lab.initial||{}))store.set(k,v)
  }
  check=false
  await mount()
  await settle()
}

export function browserFiles(task,source){
  const lab=task.spec.browserLab
  const escape=value=>JSON.stringify(value).replaceAll("<","\\u003c")
  const page='<!doctype html><meta charset="utf-8"><title>My page</title><body><script>('+runBrowserLab.toString()+')('+escape(source)+','+escape(task.l.fixture)+','+escape({...lab,tests:[]})+',false).catch(e=>document.body.textContent=e.message)</script>'
  return {"Open-me.html":page,...(lab.module?{"tools.js":lab.module}:{})}
}

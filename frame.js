import {runBrowserLab} from "./browser-lab"
import * as d3 from 'd3-array'
import {inspectCss} from './css-checks'
import {gem} from './html-asset'
import {gradeHtml} from './html-checks'
const {React,useState,useEffect,createRoot,flushSync,transform}=window.jsxLab||{flushSync:fn=>fn()}
const {lang,code,fixture,spec}=window.PAYLOAD
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],txt=e=>e?.textContent.trim().replace(/\s+/g,' ')||'',text=s=>txt($(s)),texts=s=>all(s).map(txt)
const style=(s,k)=>$(s)?getComputedStyle($(s))[k].replace(/^flow-end$/,"flex-end"):'',num=(s,k)=>parseFloat(style(s,k))
function click(s){if(!$(s))return false;flushSync(()=>$(s).click());return true}
function type(s,v){
 const input=$(s)
 if(!input)return false
 flushSync(()=>{
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,v)
  input.dispatchEvent(new Event('input',{bubbles:true}))
 })
 return true
}
function submit(){
 if(!$('form'))return false
 const event=new Event('submit',{bubbles:true,cancelable:true})
 flushSync(()=>$('form').dispatchEvent(event))
 return event.defaultPrevented
}
const destinations=new WeakMap()
if(lang==='HTML')document.addEventListener('submit',e=>e.preventDefault())
let root,issue=''
function report(error=''){parent.postMessage({error:String(error).slice(0,350),output:document.title?'Page title · '+document.title.slice(0,120):'',rendered:text('body').slice(0,300)},'*')}
window.addEventListener('error',e=>{issue=e.message;report(issue)})
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(!link)return
 e.preventDefault()
 const href=destinations.get(link)
 if(lang!=='HTML'||!href?.startsWith('#'))return
 const target=document.getElementById(href.slice(1))
 if(!target)return
 const temporary=target.tabIndex<0 && !target.hasAttribute('tabindex')
 if(temporary)target.setAttribute('tabindex','-1')
 target.focus({preventScroll:true})
 if(temporary)target.removeAttribute('tabindex')
 target.scrollIntoView({block:'nearest'})
})
async function render(chartIndex=0){
 if(root){flushSync(()=>root.unmount());root=null}
 document.body.innerHTML=fixture||''
 document.title=''
 if(lang==='HTML'){
  const page=new DOMParser().parseFromString(code,'text/html')
  page.querySelectorAll('a[href]').forEach(el=>destinations.set(el,el.getAttribute('href')))
  page.querySelectorAll('script,iframe,frame,meta,object,embed,base,link,style').forEach(el=>el.remove())
  page.querySelectorAll('*').forEach(el=>{for(const attr of [...el.attributes])if(/^on|href$|action$/i.test(attr.name)&&!(/^href$/i.test(attr.name)&&attr.value.startsWith('#')))el.removeAttribute(attr.name)})
  document.documentElement.lang=page.documentElement.lang
  document.title=page.title
  document.body.replaceChildren(...page.body.childNodes)
  await Promise.all(all('img').map(async img=>{
   if(img.getAttribute('src')==='gem.svg'){
    img.src='data:image/svg+xml,'+encodeURIComponent(gem)
    await img.decode()
   }
  }))
 }else if(lang==='CSS'){
  const el=document.createElement('style')
  el.textContent=code
  document.head.append(el)
 }else{
  if(/\b(while|for)\s*\(|\bdo\s*\{/.test(code))throw Error('Use map or forEach in a live page. Try loops in the JavaScript course.')
  if(lang==='React'){
   const js=transform(code,{transforms:['jsx'],production:true}).code
   const App=new Function('React','useState','useEffect','"use strict";\n'+js+'\nreturn App;')(React,useState,useEffect)
   const mount=document.createElement('div')
   document.body.append(mount)
   root=createRoot(mount)
   flushSync(()=>root.render(React.createElement(App)))
  }else if(spec?.chart){
   new Function("values","d3",'"use strict";\n'+code)([...spec.chart.rows[chartIndex][0]],d3)
  }else new Function('"use strict";\n'+code)()
 }
}
async function main(){
 try{
  if(spec?.browserLab){
   await runBrowserLab(code,fixture,spec.browserLab,!spec.preview)
   return report(issue)
  }
  if(spec?.studioFrame){
   if(/\b(while|for)\s*\(|\bdo\s*\{/.test(code))throw Error("Use map or forEach for this interactive preview.")
   await window.runStudio(code,spec.studioFrame)
   return report(issue)
  }
  await render()
  // A new preview iframe can be evaluated while its CSS layout is still pending.
  // Wait for layout, with a fallback when the page is offscreen.
  if(lang==='CSS')await new Promise(resolve=>{
   const fallback=setTimeout(resolve,120)
   requestAnimationFrame(()=>{clearTimeout(fallback);resolve()})
  })
  if(lang==="CSS" && spec?.cssProbe){
   // On a busy phone the frame script can run before the host commits its
   // actual viewport. A zero-width probe would resolve the wrong media rules.
   const deadline=performance.now()+2000
   // innerWidth can be correct before the frame has a layout tree.
   // Measure a neutral element before grading either version of the CSS.
   const marker=document.createElement("div")
   marker.style.cssText="display:block!important;position:fixed!important;width:1px!important;height:1px!important"
   document.documentElement.append(marker)
   while((innerWidth!==spec.width || !marker.offsetWidth) && performance.now()<deadline)
    await new Promise(resolve=>setTimeout(resolve,30))
   marker.remove()
   return inspectCss(document.head.querySelector("style:last-of-type"),code,spec.cssProbe)
  }
  if(lang==="HTML" && spec?.html){
   const error=gradeHtml(code,spec.html,destinations)
   if(error)return report(error)
  }
  if(spec?.chart){
   const {title,scale,label,interactive,rows}=spec.chart
   for(const [i,[input,values]] of rows.entries()){
    if(i)await render(i)
    const svg=$("svg")
    if(svg?.getAttribute("role")!=="img"||svg.getAttribute("aria-label")!==title)throw Error("Give the SVG its requested image role and accessible name.")
    const bars=all("svg rect")
    const at="For "+JSON.stringify(input)+" · "
    if(bars.length!==values.length)throw Error(at+"Expected "+values.length+" bars. Found "+bars.length+".")
    for(const [j,bar] of bars.entries()){
     const v=values[j],name=at+"Bar "+(j+1)
     if(bar.namespaceURI!=="http://www.w3.org/2000/svg")throw Error("Use the SVG namespace to create the rectangles.")
     for(const [key,want] of Object.entries({x:30*j,width:22,height:v*scale,y:100-v*scale})){
      if(!bar.hasAttribute(key)||Number(bar.getAttribute(key))!==want)throw Error(name+" needs "+key+" = "+want+".")
     }
     if(label&&bar.getAttribute("aria-label")!=="Bar "+(j+1)+" = "+v)throw Error(name+" needs a label with its unscaled value.")
     if(interactive){
      bar.dispatchEvent(new MouseEvent("click",{bubbles:true}))
      if(text("output")!==String(v))throw Error(name+" should display "+v+" when clicked.")
     }
    }
   }
   await render()
  }
  if(spec?.page){
   const {expected,button,label,typed,live,reset,keyboard}=spec.page
   const out=()=>$("output")?.textContent
   function compare(i){
    if(out()!==expected[i])throw Error("After "+(i?typed?"typing "+JSON.stringify(typed[i-1]):"click "+i:"initial render")+", output should read "+JSON.stringify(expected[i])+". Found "+JSON.stringify(out()??"no output")+".")
    if(live&&$("output").getAttribute("aria-live")!=="polite")throw Error("Let assistive technology announce the changed output politely.")
   }
   const action=()=>typed?type("input",typed[0]):click("button:not(#reset)")
   compare(0)
   for(let i=1;i<expected.length;i++){
    if(typed){
     if($("input")?.getAttribute("aria-label")!==label)throw Error("Check the input’s accessible name.")
     type("input",typed[i-1])
    }else{
     if(text("button:not(#reset)")!==button)throw Error("Add a button labelled "+button+".")
     click("button:not(#reset)")
    }
    compare(i)
   }
   if(reset){
    if(text("button#reset")!=="Reset")throw Error("Include a Reset button with id reset.")
    click("#reset")
    if(out()!==expected[0]||typed&&$("input")?.value!=="")throw Error("Reset must restore the initial display and clear any input.")
    action()
    compare(1)
   }
   if(keyboard){
    const target=$(typed?"input":"button:not(#reset)")
    if(spec.page.ignoreKey){
     flushSync(()=>target.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",bubbles:true})))
     if(out()!==expected[1]||typed&&$("input")?.value!==typed[0])throw Error("ArrowRight should leave the panel unchanged. Check the key before resetting.")
    }
    flushSync(()=>target.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})))
    if(out()!==expected[0]||typed&&$("input")?.value!=="")throw Error("Escape should restore the initial state.")
   }
   await render()
  }
  let pass=true
  if(spec?.check){
   pass=new Function('$','all','text','texts','style','num','click','type','submit','source','return ('+spec.check+')')($,all,text,texts,style,num,click,type,submit,code)
   if(lang==='React'||lang==='JavaScript')await render()
  }
  if(lang==='React')new MutationObserver(()=>parent.postMessage({titleUpdate:document.title.slice(0,120)},'*')).observe(document.head,{childList:true,subtree:true,characterData:true})
  report(issue||(pass?'':'The page did not pass the check yet.'))
 }catch(e){report(e)}
}
main()
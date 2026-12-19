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
async function render(){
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
  }else new Function('"use strict";\n'+code)()
 }
}
async function main(){
 try{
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
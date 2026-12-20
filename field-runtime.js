import {runC} from "./clab"

// Only the virtual device interpreter below receives native bindings.
function board(code,kind,ticks){
  const hal=kind==="stm32",events=[]
  let elapsed=0
  for(const [ms,button,raw,prior] of ticks){
    const now=ms+elapsed,row={ms:now,button,raw,serial:[]}
    const pin=(ok,why)=>{if(!ok)throw Error(why)}
    function duty(value){
      pin(Number.isInteger(value)&&value>=0&&value<=255,"Select a duty value from 0 to 255.")
      row.pwm=value
    }
    function light(value){
      pin([0,1,true,false].includes(value),"Use a digital level for the status LED.")
      row.led=Number(value)
      if(hal)row.ODR=(0x84|(row.led<<5)).toString(2).padStart(8,"0")
    }
    const serial=value=>row.serial.push(Number(value))
    const constants=hal?{GPIOA:1,GPIO_PIN_5:32,GPIO_PIN_0:1,GPIO_PIN_SET:1,GPIO_PIN_RESET:0,hadc1:1,htim2:2,TIM_CHANNEL_1:1}:
      {A0:14,INPUT:0,OUTPUT:1,HIGH:1,LOW:0}
    let configured=true
    const calls=hal?{
      HAL_GetTick:()=>now,HAL_ADC_GetValue:h=>{pin(h===1,"Read hadc1.");return raw},
      HAL_GPIO_ReadPin:(p,n)=>{pin(p===1&&n===1,"Read PA0.");return button},
      HAL_GPIO_WritePin:(p,n,v)=>{pin(p===1&&n===32,"The lab LED uses PA5.");light(v)},
      __HAL_TIM_SET_COMPARE:(h,c,v)=>{pin(h===2&&c===1,"Use timer 2, channel 1.");duty(v)},
      HAL_Delay:n=>{elapsed+=n;row.wait=n},report:serial
    }:{
      pinMode:(p,v)=>{pin([2,9,13].includes(p)&&[0,1].includes(v),"Choose a lab pin and mode.");if(p===13)configured=v===1},
      digitalWrite:(p,v)=>{pin(p===13&&configured,"Use LED output 13.");light(v)},
      digitalRead:p=>{pin(p===2,"Read button 2.");return button},
      analogRead:p=>{pin(p===14,"Read A0.");return raw},
      analogWrite:(p,v)=>{pin(p===9,"PWM uses pin 9.");duty(v)},
      millis:()=>now,delay:n=>{elapsed+=n;row.wait=n},serialPrint:serial
    }
    const source=code.replace(/\bSerial\s*\.\s*println\b/g,"serialPrint").replace(/&(?=hadc1\b|htim2\b)/g,"")
    const result=runC(source,"C++",{}, {constants:{...constants,previous:prior},calls})
    if(result.error)throw Error("At "+now+" ms · "+result.error)
    events.push(row)
  }
  return events
}
function freeze(x){
  if(x&&typeof x==="object"){
    for(const v of Object.values(x))freeze(v)
    Object.freeze(x)
  }
  return x
}
function functional(code,x,entry="solve"){
  if(!/^[a-zA-Z_]\w*$/.test(entry))throw Error("Invalid function name.")
  const fn=new Function('"use strict";\n'+code+'\nreturn typeof '+entry+'==="function" ? '+entry+' : null')()
  if(!fn)throw Error("Define "+entry+"(x) so the lab can call it.")
  const a=fn(freeze(structuredClone(x))),b=fn(freeze(structuredClone(x)))
  if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Identical inputs returned different results. Check shared state.")
  return a
}
function pattern(code,strings){
  const rx=new RegExp(code.replace(/\r?\n$/, ""),"u")
  return strings.map(s=>{
    const m=rx.exec(s)
    return m?[m.index,...m]:null
  })
}
const normal=x=>Array.isArray(x)?x.map(normal):x&&typeof x==="object"&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,normal(x[k])])):x
const same=(x,y)=>JSON.stringify(normal(x))===JSON.stringify(normal(y))
export function fieldRun(code,lab){
  let view=[],output=[]
  const {kind,cases,answer,practice}=lab
  const run=(src,x)=>kind==="fp"?functional(src,x,lab.entry):kind==="regex"?pattern(src,x):board(src,kind,x)
  for(const [i,x] of cases.entries()){
    const prefix="Run "+(i+1)+" · "
    try{
      const got=run(code,x)
      if(!i)view=got
      const text=JSON.stringify(got)??"no return value"
      if(!practice||kind==="regex"){
        const want=run(answer,x)
        if(!same(got,want)){
          view=got
          if(kind==="regex"){
            const k=got.findIndex((v,j)=>!same(v,want[j]))
            throw Error("For "+JSON.stringify(x[k])+" "+(want[k]?"match "+JSON.stringify(want[k][1])+" at "+want[k][0]+(want[k].length>2?" with groups "+JSON.stringify(want[k].slice(2)):""):"there should be no match")+".")
          }
          if(kind!=="fp"){
            const k=got.findIndex((v,j)=>!same(v,want[j]))
            const property=Object.keys({...got[k],...want[k]}).find(key=>!same(got[k][key],want[k][key]))
            throw Error("Tick "+(k+1)+" · "+property+" expected "+JSON.stringify(want[k][property])+", got "+JSON.stringify(got[k][property])+".")
          }
          if(lab.reportKeys){
            if(!got||typeof got!=="object"||Array.isArray(got))throw Error("Return an object with the named results.")
            const keys=Object.keys(got)
            if(!same(keys.sort(),[...lab.reportKeys].sort()))throw Error("Check the keys. Include exactly "+lab.reportKeys.join(", ")+".")
            const key=lab.reportKeys.find(k=>!same(want[k],got[k]))
            throw Error("Check the calculation for "+key+". Expected "+JSON.stringify(want[key])+", received "+JSON.stringify(got[key])+".")
          }
          throw Error("Expected "+JSON.stringify(want).slice(0,180)+", got "+text.slice(0,180)+".")
        }
      }
      output.push((practice?"Preview":"✓ Scenario "+(i+1))+" · "+text.slice(0,155))
      if(practice)break
    }catch(e){return {error:prefix+e.message,view:kind==="regex"?{strings:x,matches:runSafe(code,x)}:view,output:output.join("\n")}}
  }
  return {view:kind==="regex"?{strings:cases[0],matches:view}:view,output:output.join("\n"),error:""}
}
function runSafe(code,x){try{return pattern(code,x)}catch{return []}}

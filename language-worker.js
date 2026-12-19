import {replayProgram} from './scenario-runner'
import {systemsLab} from './systems-lab'
import {lua,lauxlib,lualib,to_luastring as bytes,to_jsstring as string} from 'fengari'

function runLua(code){
 const L=lauxlib.luaL_newstate(),log=[]
 try{
  for(const [k,fn] of [['_G','base'],['string','string'],['table','table'],['math','math'],['utf8','utf8']]){
   lauxlib.luaL_requiref(L,bytes(k),lualib['luaopen_'+fn],1)
   lua.lua_pop(L,1)
  }
  for(const key of ['dofile','loadfile','load']){lua.lua_pushnil(L);lua.lua_setglobal(L,bytes(key))}
  lua.lua_pushcfunction(L,state=>{
   const row=[]
   for(let i=1,count=lua.lua_gettop(state);i<=count;i++){
    row.push(string(lauxlib.luaL_tolstring(state,i)).slice(0,2000));lua.lua_pop(state,1)
   }
   if(log.length>=150)return lauxlib.luaL_error(state,bytes('Too much output. Check the loop.'))
   log.push(row.join('\t'))
   return 0
  })
  lua.lua_setglobal(L,bytes('print'))
  if(lauxlib.luaL_loadbuffer(L,bytes(code),null,bytes('@mission.lua'))||lua.lua_pcall(L,0,0,0))throw Error(string(lua.lua_tostring(L,-1)))
  return {output:log.join('\n').slice(0,3000)}
 }finally{lua.lua_close(L)}
}
self.onmessage=async({data:{lang,code,spec={}}})=>{
 const run=s=>lang==='Lua'?runLua(s):systemsLab(s,lang)
 if(spec.replay)return postMessage(await replayProgram(run,code,spec))
 let res={}
 try{
  if(lang==='Rust' && spec.capacity){
   const capacity=spec.capacity
   const lines=[]
   for(const [loaded,override] of [[3],[0],[capacity],[4,capacity+2]]) {
    const expected=(override??capacity)-loaded
    const {output}=systemsLab(code,lang,{capacity,loaded,override})
    const correct=output===String(expected)
    lines.push((correct?'✓ ':'× ')+'Limit '+(override??capacity)+', loaded '+loaded+' → '+(output||'no output'))
    res.output=lines.join('\n')
    if(!correct)throw Error(override!==undefined ?
     'When the capacity changes to '+override+', '+expected+' slots should be free. Use your constant in the calculation instead of typing the limit twice.' :
     'With '+loaded+' on board, '+expected+' slots should be free. Subtract loaded from the capacity.')
   }
   return postMessage(res)
  }
  res=run(code)
  if(spec?.output!=null&&res.output!==String(spec.output))throw Error('Expected '+JSON.stringify(spec.output)+'. '+(res.output?'Got '+JSON.stringify(res.output)+'.':'Nothing was displayed.'))
  const clean=code.replace(lang==='Lua'?/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|--\[\[[\s\S]*?\]\]|--.*/g:/"(?:[^"\\]|\\.)*"|\/\/.*|\/\*[\s\S]*?\*\//g,' ')
  if(spec?.need&&!new RegExp(spec.need).test(clean))throw Error('The output matches. Use the technique in this mission too.')
  for(const [before,after,expected] of spec?.swaps||[]){
   const pattern=new RegExp(before.trim().split(/\s*([=:,{}\[\]])\s*|\s+/).filter(Boolean).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s*'))
   if(!pattern.test(code))throw Error('Keep the supplied input so the lab can try another case. '+before)
   const check=run(code.replace(pattern,()=>after))
   if(check.output!==expected)throw Error('With '+after+' the result should be '+expected+'. Your code printed '+(check.output||'nothing')+'. Use the input in your calculation.')
   res.output+='\n✓ '+after+' → '+expected
  }
 }catch(e){res.error=e.message||String(e)}
 postMessage(res)
}

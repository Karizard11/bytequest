import {replayProgram} from './scenario-runner'
import {DefaultRubyVM} from '@ruby/wasm-wasi/dist/browser'
import {init} from './node_modules/@php-wasm/web-8-3/asyncify/php_8_3.js'
async function ruby(module,src){
 const {vm}=await DefaultRubyVM(module,{consolePrint:false})
 vm.eval(`class MissionOutput
  attr_reader :text
  def initialize
    @text = ""
  end
  def write(*parts)
    piece = parts.join
    raise "Shorten your output." if @text.bytesize + piece.bytesize > 12000
    @text << piece
    piece.bytesize
  end
  def puts(*parts)
    parts = [""] if parts.empty?
    parts.each do |x|
      if x.is_a?(Array)
        puts(*x) unless x.empty?
      else
        write(x.to_s)
        write("\\n") unless x.to_s.end_with?("\\n")
      end
    end
  end
  def print(*parts)
    write(*parts)
  end
  def flush
  end
end
$stdout = MissionOutput.new`)
 vm.eval(src)
 return vm.eval('$stdout.text').toString().replace(/\n$/,'')
}
async function php(module,src){
 const logs=[],err=[]
 const logger=dest=>line=>{if(dest.length<150)dest.push(line.slice(0,3000))}
 const m=await new Promise((resolve,reject)=>{
  const rt=init('WORKER',{
   onStdout:b=>logger(logs)(new TextDecoder().decode(b)),onStderr:b=>logger(err)(new TextDecoder().decode(b)),
   noInitialRun:true,debug:false,print:logger(logs),printErr:logger(err),
   instantiateWasm(info,accept){WebAssembly.instantiate(module,info).then(instance=>accept(instance,module),reject);return {}},
   onRuntimeInitialized(){resolve(rt)},onAbort:reject
  })
 })
 m.FS.writeFile('/mission.php','<?php '+src+'\n')
 for(const arg of ['php','-n','-d','display_errors=stderr','-d','error_reporting=32767','/mission.php'])m.ccall('wasm_add_cli_arg',null,['string'],[arg])
 let result=0
 try{result=await m.ccall('run_cli','number',[],[],{async:true})}catch(e){if(e.status===undefined)throw e;result=e.status}
 if(err.length||result)throw Error(err.join('')||logs.join('\n')||'PHP stopped without a result.')
 return logs.join('').replace(/\n$/,'')
}
self.onmessage=async({data:{lang,code,module,spec}})=>{
 const run=lang==='PHP'?php:ruby
 let output=''
 try{
  if(module instanceof Uint8Array)module=await WebAssembly.compile(module)
  if(spec?.replay)return postMessage(await replayProgram(async s=>({output:await run(module,s)}),code,spec))
  output=(await run(module,code)).slice(0,3000)
  if(spec?.output!==undefined&&output!==spec.output)throw Error('Expected '+JSON.stringify(spec.output)+'. Got '+JSON.stringify(output)+'.')
  const stripped=code.replace(lang==='PHP'?/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/.*|#.*|\/\*[\s\S]*?\*\//g:/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*/g,' ')
  if(spec?.need&&!new RegExp(spec.need).test(stripped))throw Error('The output matches. Use the technique in this mission too.')
  for(const [input,alt,want] of spec?.swaps||[]){
   const pattern=new RegExp(input.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*'))
   if(!pattern.test(code))throw Error('Keep the starting input so the game can check other cases. '+input)
   const got=await run(module,code.replace(pattern,()=>alt))
   if(got!==want)throw Error('With '+alt+' the result should be '+want+'. Your program printed '+JSON.stringify(got)+'.')
   output+='\n✓ '+alt+' → '+want
  }
  postMessage({output})
 }catch(e){postMessage({output,error:String(e.message||e).slice(0,500)})}
}

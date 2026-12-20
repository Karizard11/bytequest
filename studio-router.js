// A local Express teaching subset. Create a fresh router for every sequence.
// No host packages, sockets or persistence are exposed to the sandbox.
export async function runRouter(create,requests){
 function express(){
  const stack=[]
  const router={stack,use(...handlers){stack.push(...handlers.map(fn=>({fn})));return this}}
  for(const method of ["get","post","put","delete"])router[method]=(path,...handlers)=>{
   stack.push(...handlers.map(fn=>({fn,path,method:method.toUpperCase()})))
   return router
  }
  return router
 }
 express.json=()=>(req,res,next)=>{req.body=req.payload;return next()}
 const router=create(express)
 if(!router?.stack)throw Error("Return the app from create(express).")
 const log=[]
 for(const {method,path,body,headers={}} of requests){
  const req={method,path,payload:body,get:name=>headers[name.toLowerCase()]}
  let code=200,ended=false,at=0
  const res={status(n){code=n;return res},json(value){
   if(ended)throw Error("Send only one response.")
   ended=true
   log.push([code,JSON.parse(JSON.stringify(value))])
   return res
  }}
  function next(err){
   if(ended)throw Error("Return after sending a response.")
   while(at<router.stack.length){
    const item=router.stack[at++],fn=item.fn
    if(item.method&&(method!==item.method||path!==item.path))continue
    if((fn.length===4)!==!!err)continue
    return err?fn(err,req,res,next):fn(req,res,next)
   }
   if(err)throw Error("Pass errors to a four-argument handler.")
   log.push([404,null]);ended=true
  }
  await next()
  if(!ended)throw Error(method+" "+path+" has no response. Call next() or res.json().")
 }
 return log
}

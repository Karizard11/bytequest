import {Buffer} from "buffer"
import {checkGit} from "./git-engine"
globalThis.Buffer=Buffer
self.onmessage=async({data})=>{
  try { self.postMessage(await checkGit(data.code,data.spec.git)) }
  catch(error){self.postMessage({error:error.message})}
}

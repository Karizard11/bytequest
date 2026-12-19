import {checkOps} from "./ops-engine"
self.onmessage=({data})=>self.postMessage(checkOps(data.code,data.spec.ops))

// A synchronous journal protects pagehide until the database transaction
// commits. Keep only small legacy mirrors for older desktop shells.
const marker="bytequest:indexed:v1";
function database(factory){
  return new Promise((resolve,reject)=>{
    const request=factory.open("ByteQuest",1);
    request.onupgradeneeded=()=>request.result.createObjectStore("profiles");
    request.onsuccess=()=>resolve(request.result);
    request.onerror=request.onblocked=()=>reject(Error("Storage unavailable"));
  });
}
function transaction(db,key,op,value){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction("profiles",op==="get"?"readonly":"readwrite");
    const store=tx.objectStore("profiles");
    const req=op==="put"?store.put(value,key):store[op](key);
    tx.oncomplete=()=>resolve(req.result);
    tx.onabort=()=>reject(tx.error||Error("Save interrupted"));
  });
}
export async function prepareStorage(storage,key,host=globalThis){
  const raw=storage.getItem(key);
  let db,initial=raw;
  try{ db=await database(host.indexedDB) }catch{/* local fallback */}
  if(raw===marker){
    if(!db)throw Error("Cannot read the saved explorer");
    initial=await transaction(db,key,"get");
    if(typeof initial!=="string")throw Error("Missing explorer data");
  }else if(raw!==null&&db){
    try{await transaction(db,key,"put",raw)}catch{/* Retry on save. */}
  }
  let pending;
  function checkpoint(){
    if(pending)try{storage.setItem(key,pending.value)}catch{/* IDB write is in flight. */}
  }
  async function write(value){
    if(!db)return storage.setItem(key,value);
    const ticket=pending={value};
    let mirrored=false;
    if(value.length<=4096){
      try{storage.setItem(key,value);mirrored=true}catch{/* IDB can still fit. */}
    }
    try{
      await transaction(db,key,"put",value);
      if(ticket===pending&&!mirrored&&storage.getItem(key)!==marker)storage.setItem(key,marker);
    }catch(error){
      if(ticket===pending&&!mirrored)storage.setItem(key,value);
    }finally{
      if(ticket===pending)pending=null;
    }
  }
  try{Promise.resolve(host.navigator?.storage?.persist?.()).catch(()=>{})}catch{/* optional */}
  return {key,initial,write,checkpoint,remove:id=>db?transaction(db,id,"delete"):Promise.resolve()};
}

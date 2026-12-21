import {profileKey} from "./profile";

// The original slot never moves. A tab keeps its own key until a successful
// switch reloads the page, even when a second window switches explorers.
const directory="bytequest.explorers.v1";
export const colours=["#fffef4","#74f6e4","#85bcff","#ffa892"];
const keyFor=id=>id==="home"?profileKey:profileKey+"."+id;
export function explorers(storage){
  function read(){
    const raw=storage.getItem(directory);
    if(raw===null)return {active:"home",list:[{id:"home",name:"Explorer",colour:0}]};
    const data=JSON.parse(raw);
    if(!Array.isArray(data?.list)||!data.list.some(x=>x.id===data.active)||
      !data.list.every(x=>/^(home|[a-f0-9]{24})$/.test(x.id)&&typeof x.name==="string"&&
        Number.isInteger(x.colour)&&colours[x.colour]))throw Error("Cannot read explorer list");
    return data;
  }
  const data=read(), current=data.list.find(x=>x.id===data.active);
  function change(action,id,name,colour){
    const next=read();
    const item=next.list.find(x=>x.id===id);
    if(!item)throw Error("Reload to see the latest explorers.");
    if(action==="create"||action==="rename"){
      name=name.trim().slice(0,24);
      if(!name||!Number.isInteger(colour)||!colours[colour])throw Error("Choose a name and colour.");
      if(action==="rename")Object.assign(item,{name,colour});
      else {
        next.active=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,"0")).join("");
        next.list.push({id:next.active,name,colour});
      }
    }else if(action==="switch")next.active=id;
    else if(action==="delete"&&id!==current.id&&id!==next.active){
      next.list.splice(next.list.indexOf(item),1);
    }else throw Error("Switch to a different explorer first.");
    storage.setItem(directory,JSON.stringify(next));
    if(action==="delete"){
      storage.removeItem(keyFor(id));
      return globalThis.questStore?.remove(keyFor(id));
    }
  }
  return {current,list:data.list,key:keyFor(current.id),change};
}

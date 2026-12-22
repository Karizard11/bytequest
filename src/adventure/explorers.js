import {askQuest} from "../play/picker";
import {esc} from "../play/text";
import {colours} from "../state/profiles";
import {portrait} from "./byte";

export function profilePanel(store,flush){
  const panel=document.createElement("section"), {current,list}=store;
  panel.className="explorers";
  panel.innerHTML=`<h3>Explorer profiles · on this device</h3>
    <div class="playRow"><input maxlength="24" aria-label="Explorer name" value="${esc(current.name)}">
    <bq-picker aria-label="Byte colour">${["Pearl","Mint","Sky","Coral"].map((c,i)=>`<option value="${i}" ${i===current.colour?"selected":""}>${c}</option>`).join("")}</bq-picker></div>
    <div class="playRow"><button data-action="rename">Save changes</button><button data-action="create">Create explorer</button></div>
    ${list.map(({id,name,colour},i)=>`<div class="playRow" data-index="${i}">${portrait("proud",{paint:colours[colour]})}<strong>${esc(name)}</strong>${id===current.id?"Playing":'<button data-action="switch">Switch</button><button data-action="delete">Delete</button>'}</div>`).join("")}<p role="status"></p>`;
  const select=panel.querySelector("bq-picker");
  select.onchange=()=>panel.querySelector('[data-index="'+list.indexOf(current)+'"] .buddy').style.setProperty("--shell",colours[select.value]);
  panel.onclick=async e=>{
    const action=e.target.dataset.action;
    if(!action)return;
    const item=list[e.target.parentElement.dataset.index]||current;
    if(action==="delete"&&!await askQuest("Permanently delete "+item.name+" and their progress?","Delete explorer"))return;
    try{
      await flush();
      await store.change(action,item.id,panel.querySelector("input").value,+select.value);
      location.reload();
    }catch(error){panel.querySelector("p").textContent="Couldn’t update explorers. "+error.message}
  };
  document.querySelector("#content h2").after(panel);
}

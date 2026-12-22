import {icon as courseIcon} from "../adventure/chrome";
import {colours} from "../state/profiles";

function button(text,action){
  const b=document.createElement("button");
  b.type="button";
  b.textContent=text;
  b.onclick=action;
  return b;
}

function sheet(title){
  const dialog=document.createElement("dialog");
  dialog.className="questSheet";
  dialog.setAttribute("aria-label",title);
  const heading=document.createElement("h2");
  heading.textContent=title;
  const close=button("×",()=>dialog.close());
  close.setAttribute("aria-label","Close");
  heading.append(close);
  dialog.append(heading);
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  return dialog;
}

export function askQuest(message,action){
  return new Promise(resolve=>{
    const dialog=sheet(action+"?");
    const p=document.createElement("p");
    p.textContent=message;
    const cancel=button("Cancel",()=>dialog.close());
    cancel.autofocus=true;
    const accept=button(action,()=>dialog.close("yes"));
    accept.className="primary";
    dialog.append(p,cancel," ",accept);
    dialog.addEventListener("close",()=>resolve(dialog.returnValue==="yes"));
    dialog.showModal();
  });
}

function navigate(event,buttons){
  const i=buttons.indexOf(event.target),n=buttons.length;
  if(!n)return;
  const next={ArrowDown:(i+1)%n,ArrowUp:i<=0?n-1:i-1,Home:0,End:n-1}[event.key];
  if(next===undefined)return;
  event.preventDefault();
  buttons[next].focus();
}

// Option nodes are inert data. Dynamic labs still set value or selectedIndex.
if(typeof customElements!=="undefined"&&!customElements.get("bq-picker")){
  customElements.define("bq-picker",class extends HTMLElement {
    get options(){return [...this.querySelectorAll("option")]}
    add(option){this.append(option);if(this.isConnected)this.render()}
    get selectedIndex(){return Math.max(0,this.options.findIndex(o=>o.selected))}
    set selectedIndex(index){
      this.options.forEach((o,i)=>o.selected=i===index);
      if(this.isConnected)this.render();
    }
    get value(){return this.options[this.selectedIndex]?.value??""}
    set value(v){this.selectedIndex=this.options.findIndex(o=>o.value===String(v))}
    focus(opts){(this.querySelector('[aria-pressed=true]')||this.querySelector('button'))?.focus(opts)}
    connectedCallback(){this.render()}
    choose(index){
      if(index===this.selectedIndex)return;
      this.selectedIndex=index;
      this.focus({preventScroll:true});
      this.dispatchEvent(new Event("input",{bubbles:true}));
      this.dispatchEvent(new Event("change",{bubbles:true}));
    }
    render(){
      const options=this.options,active=this.selectedIndex;
      const title=this.getAttribute("aria-label")||this.closest("label")?.firstChild?.textContent.trim()||"Choose an option";
      this.setAttribute("role","group");
      this.setAttribute("aria-label",title);
      this.querySelectorAll("button").forEach(b=>b.remove());
      if(!options.length)return;
      if(options.length>6){
        const trigger=button(options[active]?.textContent+"  ▾",()=>this.openSheet(title));
        trigger.setAttribute("aria-haspopup","dialog");
        trigger.setAttribute("aria-label",title+" · "+options[active]?.textContent);
        this.append(trigger);
        return;
      }
      options.forEach((option,i)=>{
        const b=button(option.textContent,()=>{
          this.choose(i);
          this.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
        });
        b.disabled=option.disabled;
        b.setAttribute("aria-pressed",i===active);
        if(title==="Byte colour")b.style.setProperty("--paint",colours[i]);
        this.append(b);
      });
      this.onkeydown=e=>navigate(e,[...this.querySelectorAll("button:enabled")]);
    }
    openSheet(title){
      const dialog=sheet(title),options=this.options,active=this.selectedIndex;
      const list=document.createElement("div"),none=document.createElement("p");
      list.className="questChoices";
      none.textContent="No matches. Try a shorter search.";
      none.setAttribute("role","status");
      none.hidden=true;
      const buttons=options.map((o,i)=>{
        const b=button("",()=>{dialog.close();this.choose(i)});
        b.disabled=o.disabled;
        const name=document.createElement("span");
        name.textContent=o.textContent;
        if(o.dataset.group){
          const icon=document.createElement("b"),group=document.createElement("small");
          icon.innerHTML=courseIcon(o.dataset.icon,o.dataset.color);
          if(!icon.firstChild)icon.textContent=o.value.slice(0,2).toUpperCase();
          icon.style.color=o.dataset.color;
          icon.setAttribute("aria-hidden","true");
          group.textContent=o.dataset.group;
          name.append(group);
          b.append(icon);
        }
        b.append(name);
        if(i===active){b.setAttribute("aria-current","true");b.append("✓ Current")}
        list.append(b);
        return b;
      });
      const visible=()=>buttons.filter(b=>!b.hidden&&!b.disabled);
      if(options.length>=10){
        const search=document.createElement("input");
        search.placeholder="Search "+options.length+" options";
        search.setAttribute("aria-label","Search "+title);
        search.oninput=()=>{
          const q=search.value.trim().toLowerCase();
          buttons.forEach((b,i)=>b.hidden=!(options[i].textContent+" "+(options[i].dataset.group||"")).toLowerCase().includes(q));
          list.scrollTop=0;
          none.hidden=visible().length>0;
        };
        search.onkeydown=e=>{
          if(e.key==="Enter"&&!e.isComposing)visible()[0]?.click();
          if(["Home","End"].includes(e.key))e.stopPropagation();
        };
        search.autofocus=matchMedia("(pointer:fine)").matches;
        dialog.append(search);
      }
      dialog.append(list,none);
      dialog.onkeydown=e=>navigate(e,visible());
      dialog.showModal();
      if(options.length<10)buttons[active]?.focus();
    }
  });
}

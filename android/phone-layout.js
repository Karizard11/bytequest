// Android navigation keeps the existing game buttons and their state transitions.
(() => {
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function button(text, handle, cls = "pButton") {
    const b = element("button", cls, text);
    b.type = "button";
    b.onclick = handle;
    return b;
  }
  function jump(node) {
    if (!node) return;
    for (let parent = node.parentElement; parent; parent = parent.parentElement)
      if (parent.tagName === "DETAILS") parent.open = true;
    node.scrollIntoView({block:"start",behavior:"instant"});
  }
  function chooser(label, choices, active, select) {
    const menu = element("bq-picker", "pPicker");
    menu.setAttribute("aria-label", label);
    choices.forEach((name, i) => menu.add(new Option(name, String(i))));
    menu.selectedIndex = active;
    menu.onchange = () => select(menu.selectedIndex);
    return menu;
  }
  // No listener on every card. The game can still filter, rebuild and activate them.
  let openShelf = "Flagship tracks · Zero to Hero";
  function courses(library) {
    const groups = all(".courseGroup", library);
    const filtered = one('#searchLessons').value.trim() ||
      !one('[data-filter="0"][aria-pressed=true]');
    for (const group of groups) {
      const title = one("h3", group);
      if (!title || title.querySelector("button")) continue;
      const label = title.textContent;
      const count = all(".course",group).length;
      const fold = button(label, () => {
        const expand = fold.getAttribute("aria-expanded") !== "true";
        if (!filtered) openShelf = expand ? label : "";
        for (const b of all(".pShelf", library)) b.setAttribute("aria-expanded", b === fold && expand);
        if (expand && title.getBoundingClientRect().top < 100) jump(title);
      }, "pShelf");
      fold.append(element("span", "", String(count)));
      fold.setAttribute("aria-expanded", !!filtered || openShelf === label);
      title.replaceChildren(fold);
    }
  }
  function chapters(list) {
    const root = list.parentElement;
    const units = all("[data-unit]", list);
    if (!units.length) return;
    const extras = all(":scope > button.subtle",root);
    if (extras.length) {
      const more = element("details","pCourseExtras");
      more.append(element("summary","","Projects & extra practice"));
      extras[0].before(more);
      more.append(...extras);
    }
    const chosen = Math.max(0,units.findIndex(b=>b.classList.contains('selected')));
    function show(i) {
      const start = Number(units[i].dataset.unit);
      const end = Number(units[i+1]?.dataset.unit ?? Infinity);
      for (const opt of all("[data-pos26],[data-gate11]",root)) {
        const index = Number(opt.dataset.pos26??opt.dataset.gate11);
        opt.classList.toggle("pAway",index<start || index>=end);
      }
      for (const title of all(".unitTitle",root))
        title.classList.toggle("pAway", title.id !== "unit"+start);
    }
    const switcher = chooser("Course chapter",units.map((b,i) =>
      (i+1) + ". " + b.textContent.trim().replace(/^\d+\s*/, "")),chosen,i=>{
        show(i); jump(switcher);
      });
    switcher.id = "phoneChapter";
    list.before(switcher);
    list.classList.add("pAway");
    show(chosen);
  }
  function pages(host, selector, size) {
    const cards = all(selector,host);
    let bar = host.previousElementSibling;
    if (!bar?.matches(".pPage")) bar = null;
    if (cards.length <= size) { bar?.remove(); return; }
    if (!bar) {bar = element("div","pPage");host.before(bar);}
    const count = Math.ceil(cards.length/size);
    let current = 0;
    function show(index) {
      current = index;
      cards.forEach((card,i)=>card.classList.toggle("pAway",Math.floor(i/size)!==current));
      prev.disabled = !current;
      next.disabled = current===count-1;
      choose.selectedIndex = current;
    }
    const prev=button("Previous",()=>show(current-1));
    const next=button("Next",()=>show(current+1));
    const choose=chooser("Results page", Array.from({length:count},(_,i)=>
      (i*size+1)+"–"+Math.min(cards.length,(i+1)*size)+" of "+cards.length),0,show);
    bar.replaceChildren(prev,choose,next);
    show(0);
  }

  // Keep the mission and its map one tap apart. Original map actions are still
  // authoritative for purchases, chapter access, rewards and saved progress.
  let lastBay = "mission";
  function island(bay) {
    const head=one(".head10",bay), tools=one(".wTools",head);
    const guide=one(".guide23",bay), path=one(".path23",guide);
    const map=one("#land10",bay);
    const phase=one(".head10 .overline",bay);
    if(phase)for(const t of phase.childNodes)if(t.nodeType===3)t.textContent=t.textContent.replace(/Campaign · /i,"");
    const tabs=element("div","pSwitch");
    const mission=button("Mission",()=>set("mission"));
    const town=button("Map",()=>set("map"));
    const more=button("Explore",()=>set("more"));
    tabs.append(mission,town,more);
    head.after(tabs);
    function set(name) {
      bay.dataset.view=name;
      lastBay=name;
      [mission,town,more].forEach((b,i)=>b.setAttribute("aria-pressed", name===["mission","map","more"][i]));
      if (name==="map") map.scrollLeft=0;
      if (scrollY>0) scrollTo({top:0,behavior:"instant"});
    }
    const log=one("#log10",bay);
    if(log?.textContent.startsWith("Click to walk"))
      log.textContent="Tap a pin to open its mission. Tap land to walk or drag to turn.";
    const chapterButtons=all('[data-bay^="chapter:"]',tools);

    if (chapterButtons.length) {
      const select=chooser("Visit chapter",["Visit a chapter…",...chapterButtons.map(b=>one("b",b).textContent)],0,
        i=>chapterButtons[i-1]?.click());
      select.options[0].disabled=true;
      select.id="phoneSite";
      one(".atlas24",tools).before(select);
      one(".atlas24",tools).classList.add("pAway");
    }
    const bottom=one(":scope > .under10",bay);
    // Keep Home and the town tools in the Explore panel, without duplicate tiny chapter dots.
    if(bottom) for(const dot of all(".dot10",bottom))dot.classList.add("pAway");
    bay.addEventListener("click", event=>{
      const b=event.target.closest("button");
      if (!b) return;
      const action=b.dataset.bay?.split(":")[0];
      if (["chapter","site","home","mode","next","build","turn"].includes(action)||b.id==="near10")
        lastBay="mission";
      if (b.id==="light10") lastBay="map";
      if (action==="mode")lastBay=b.textContent.trim()==="Creative"?"map":"mission";
      if (action==="music")lastBay="more";
    },true);
    if(one('#pieces10',guide)){
      const option=one('#pieces10',guide);
      const placeLabel=option.previousElementSibling;
      const placement=one('#placement10',guide);
      if(placeLabel?.tagName==='H3')map.before(placeLabel);
      map.before(option);
      if(placement)map.before(placement);
      option.addEventListener("change",()=>jump(option));
    }
    if (path) {
      const note=element("div","pExplain");
      note.hidden=true;
      note.setAttribute("role","status");
      path.after(note);
      const steps=Array.from(path.children);
      const built=steps[0].classList.contains("done23");
      const id=one("[data-pin].selected",map)?.dataset.pin;
      const action=key=>one('[data-bay="'+key+'"]',guide);
      function explain(text) {
        note.hidden=false;
        note.textContent=text;
      }
      function step(i) {
        if (i===0 || !built && i===1) {
          if (!built) {
            explain("Use the build button below to spend the listed resources and open this workshop.");
            action("build")?.scrollIntoView({block:"nearest"});
          } else {
            const options=one("details.extra23",guide);
            if(options){options.open=true;jump(options);}
            else explain("This workshop is built.");
          }
          return;
        }
        if(i===1 || i===2){
          const target=action((i===1?"learn:":"lab:")+id);
          if(target){target.click();return;}
          explain("Finish the current step to open this activity.");
          return;
        }
        const reward=action("next") || action("turn");
        if (reward) {
          explain(action("next") ? "Your shift paid out. Open the next chapter when ready." :
              "Use Next shift to run your deployed rule and collect its reward.");
          reward.scrollIntoView({block:"nearest"});
        } else explain(!built ? "Build the workshop, try its rule and deploy working code to earn rewards." :
           "Complete the practice and send a passing rule to the island. Then advance one shift.");
      }
      steps.forEach((node,i)=>{
        const b=button("",()=>step(i),"pStep "+node.className);
        b.replaceChildren(...node.childNodes);
        if(b.classList.contains("active23")) b.setAttribute("aria-current","step");
        node.replaceWith(b);
      });
    } else mission.textContent="Cottage";
    set(lastBay);
    lastBay="mission";
  }

  function challenge(panel) {
    const list=one("aside",panel), items=all('[data-bay^="play:"]',list);
    if(!items.length)return;
    const names=items.map(b=>b.textContent.trim().replace(/\s+/g," "));
    const choice=chooser("Choose a challenge",names,items.findIndex(b=>b.classList.contains("primary")),
      i=>items[i].click());
    choice.id="phoneGame";
    // Announce why a later round is unavailable, including after a puzzle redraw.
    const rounds=one("#round10",panel);
    const message=element("small","pLocked");
    rounds.after(message);
    const lock=()=>{
      const locked=one("button[disabled]",rounds);
      message.hidden=!locked;
      message.textContent=locked?"Earn the previous medal to unlock "+locked.textContent.trim()+".":"";
      const selected=choice.options[choice.selectedIndex];
      if(selected){
        const earned=all("button svg",rounds).length;
        selected.textContent=names[choice.selectedIndex].replace(/\d\s*\/\s*3$/,earned+"/3");
        choice.render();
      }
    };
    lock();
    new MutationObserver(lock).observe(rounds,{childList:true});
    list.before(choice);
    list.classList.add("pAway");
  }

  function workshop(lab) {
    const brief=one(".wBrief",lab);
    const desk=one(".wDesk",lab);
    if(!brief||!desk)return;
    const tabs=element("div","pSwitch");
    const code=button("Code & results",()=>switchTo(false,true));
    const example=button("Example & tests",()=>switchTo(true,true));
    tabs.append(code,example);
    lab.before(tabs);
    function switchTo(help,scroll){
      brief.classList.toggle("pAway",!help);
      desk.parentElement.classList.toggle("pAway",help);
      code.setAttribute("aria-pressed",!help);
      example.setAttribute("aria-pressed",help);
      if(scroll)jump(tabs);
    }
    lab.addEventListener("click",e=>{
      const action=e.target.closest("[data-bay]")?.dataset.bay?.split(":")[0];
      if(action==="jump")switchTo(false,false);
      if(action==="row")switchTo(true,false);
    },true);
    switchTo(!!one("#try10[open]",brief),false);
  }

  // The original jump bar sometimes targets an empty feedback node. Give every
  // shortcut a real destination and a visible selected state, even before a run.
  function shortcuts() {
    const strip=one("#jumps11");
    if (strip.hidden || !strip.children.length || one("#boat8"))return;
    if (strip.firstElementChild.dataset.phone) return;
    const arcade=!one("#arcade").hidden;
    const lesson=one(".studyGrid"), study=one(".grid26");
    const task=arcade?one("#arcade .mission"):lesson?one(".studyLeft"):study?one(".grid26 > div"):one(".wBrief");
    const code=arcade?one("#arcade .editor"):lesson?one(".workbench"):study?one(".task26"):one(".wDesk");
    if (!task || !code || task.contains(code))return;
    strip.firstElementChild.dataset.phone="1";
    const items=Array.from(strip.children);
    const container=arcade?one("#arcade"):lesson||study;
    const right=arcade?one("#arcade .right"):lesson?one(".studyRight"):study?code:null;
    const output=()=>arcade?one("#arcade .console"):lesson?one(".results"):study?
      (one("#feedback26")?.textContent.trim()?one("#feedback26"):one("#check26, #actions26 button, #challenge26")):one(".out8");
    function choose(index) {
      // Keep the real live scene mounted above either panel, including boss strikes.
      task.classList.toggle("pAway",index!==0);
      task.classList.toggle("sceneOnly",index!==0 && !!(lesson||study));
      if(right)right.classList.toggle("pAway",index===0);
      if(container)container.dataset.panel=index;
      items.forEach((b,i)=>b.setAttribute("aria-pressed",index===i));
      const target=[task,code,output()][index]||code;
      if (document.activeElement?.matches(".cm-content"))document.activeElement.blur();
      if(index===0 && container)scrollTo({top:0,behavior:"instant"});
      else if ((lesson||arcade) && index===1) scrollTo({top:0,behavior:"instant"});
      else jump(target);
      if(index===2 && target) {
        target.classList.add("pFlash");
        setTimeout(()=>target.classList.remove("pFlash"),1200);
      }
    }
    items.forEach((b,i)=>{
      b.onclick=()=>choose(i);
      if (i===0 && study) b.lastChild.textContent="Learn";
      if (i===1 && study) b.lastChild.textContent="Activity";
      if(i===2 && study)b.lastChild.textContent="Review";
    });
    if(right) {
      // The stage stays visible in Arcade while code runs. In lessons only
      // toggle the two panels, so CodeMirror, previews and draft events survive.
      if (document.activeElement?.matches(".cm-content")) document.activeElement.blur();
      task.classList.remove("pAway","sceneOnly");
      right.classList.add("pAway");
      container.dataset.panel="0";
      items.forEach((b,i)=>b.setAttribute("aria-pressed",i===0));
      one(".pContinue",task)?.remove();
      {
        const go=button(study?"Try it":arcade?"Open editor":"Open code & run",()=>items[1].click(),"pContinue primary");
        task.append(go);
        if (study) {
          const teacher=one("#teach26",task);
          if (teacher) {
            const position=()=>{
              if(teacher.hidden) task.append(go);
              else teacher.after(go);
            };
            position();
            new MutationObserver(position).observe(teacher,{attributes:true,attributeFilter:["hidden"]});
          }
        }
        if(lesson) task.addEventListener("click",e=>{
          if(/Make a prediction|Run your version/.test(e.target.closest("#next13")?.textContent))items[2].click();
        },true);
      }
    }
    if (one("#snippet")) {
      items[0].lastChild.textContent="Lab";
      items[1].onclick=()=>{
        choose(1);
        if (one("#workCode .cm-content")) one("#workCode .cm-content").focus({preventScroll:true});
      };
    }
    if (one("#snippet") && !one("#phoneLanguage")) {
      // The sandbox starts with the chosen editor. Keep language selection nearby.
      const list=one(".leaf8",task);
      if(list){
        const options=all('button[data-act^="laboratory:"]',list);
        if(options.length){
          const selected=options.findIndex(b=>b.classList.contains("primary"));
          const pick=chooser("Sandbox language",options.map(b=>b.textContent),selected,i=>options[i].click());
          pick.id="phoneLanguage";
          list.before(pick);
          list.classList.add("pAway");
        }
      }
    }
  }

  function initPage(){
    const bay=one("#bay10");
    if (bay && !one(".pSwitch",bay))island(bay);
    const games=one("#games10");
    if (games && !one("#phoneGame",games))challenge(games);
    const lab=one("#lab10");
    if (lab && one(".goal24",lab) && !lab.previousElementSibling?.matches(".pSwitch"))workshop(lab);
    const library=one("#library");
    if (library && !library.hasAttribute("data-phone")) {
      library.dataset.phone="";
      courses(library);
      const intro=one(".camp");
      const filters=one(".filters");
      const tabs=all("[data-filter]",filters);
      const picker=chooser("Filter courses",tabs.map(t=>t.textContent),tabs.findIndex(t=>t.getAttribute("aria-pressed")==="true"),i=>tabs[i].click());
      picker.id="phoneFilter";
      filters.before(picker);
      filters.classList.add("pAway");
      const welcome=intro && one(".welcome",intro);
      if(welcome) {
        const help=button("Intro",()=>{
          const on=intro.classList.toggle("pIntro");
          help.textContent=on?"Hide intro":"Intro";
          help.setAttribute("aria-expanded",on);
        });
        help.setAttribute("aria-expanded","false");
        one(".campActions",welcome).append(help);
      }
      const title=one(".coursesHead");
      if(title){
        const tools=button("Tools",()=>{
          const on=title.classList.toggle("pShowTools");
          tools.textContent=on?"Hide tools":"Tools";
          tools.setAttribute("aria-expanded",on);
        });
        tools.setAttribute("aria-expanded","false");
        one("h2",title).after(tools);
      }
    }
    const feedback=one("#feedback8");
    if(feedback?.textContent.startsWith("Use Ctrl or Command"))
      feedback.textContent="Tap "+(one("#exec8")?.textContent.trim()||"Run")+" to see the result.";
    const tools26=one(".task26");
    if(tools26) tools26.addEventListener("click",e=>{
      if(e.target.closest("#hint26") && one("#hintText26")?.textContent)
        one("#hintText26").scrollIntoView({block:"nearest"});
    });
    const studio=one("#filter8") && one(".studioCards");
    if(studio) {
      pages(studio, ".studioCard",4);
      const how=one(".clientEntry+p");
      if(how && !one("#projectHelp")){
        const note=element("details","pStudioHelp");
        note.id="projectHelp";
        note.append(element("summary","","How the studio works"));
        how.before(note);note.append(how);
      }
    }
    if(library||studio){
      const observer=new MutationObserver(()=>{
        if(library){
          courses(library);
          one("#phoneFilter").selectedIndex=Number(one('.filters [aria-pressed="true"]').dataset.filter);
        }
        if(studio)pages(studio,".studioCard",4);
      });
      observer.observe(library||studio,{childList:true});
      cleanup=()=>observer.disconnect();
    }
    shortcuts();
  }
  let cleanup;
  // Only watch replacement of a game screen, never typing, canvas frames or output updates.
  const school=one("#school");
  new MutationObserver(shortcuts).observe(one("#jumps11"),{childList:true});
  let previousScreen;
  const screenObserver=new MutationObserver(()=>{
    const current=school.hidden?one("#arcade"):school.firstElementChild;
    if(previousScreen===current)return;
    previousScreen=current;
    cleanup?.();cleanup=null;
    initPage();
  });
  screenObserver.observe(school,{childList:true,attributes:true,attributeFilter:["hidden"]});
  new MutationObserver(()=>{
    const list=one("#content .unitList");
    if(list && !one("#phoneChapter"))chapters(list);
  }).observe(one("#content"),{childList:true});
  previousScreen=school.hidden?one("#arcade"):school.firstElementChild;
  initPage();
})();

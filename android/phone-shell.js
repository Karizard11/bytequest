// Android-only navigation. Keep the game's real destination buttons, so routes,
// progress, the arcade level picker and browser history keep their own handlers.
(() => {
  "use strict";
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const make = (tag, cls, label = "") => {
    const n = document.createElement(tag);
    n.className = cls;
    n.textContent = label;
    return n;
  };
  const action = (label, fn, cls = "pTool") => {
    const n = make("button", cls, label);
    n.type = "button";
    n.onclick = fn;
    return n;
  };
  const jumps = one("#jumps11");
  const dock = make("nav", "pDock");
  dock.setAttribute("aria-label", "Game areas");
  dock.append(one("#adventure134"),one("#town"),one("#map"),one("#courses"),one("#studio"));
  one("#global11 nav").setAttribute("aria-label", "Game controls");
  const sheet = make("dialog","pSheet");
  const title = make("h2","");
  title.id = "phoneTitle";
  sheet.setAttribute("aria-labelledby",title.id);
  const exit = action("×",()=>sheet.close(),"pClose");
  exit.setAttribute("aria-label","Close menu");
  const bar = make("div","pSheetHead");
  const list = make("div","pActions");
  bar.append(title,exit);
  sheet.append(bar,list);
  document.body.append(dock,sheet);
  function showSheet(label, actions, description = "") {
    title.textContent = label;
    list.replaceChildren();
    if (description) list.append(make("p","pMenuNote",description));
    for (const src of actions) {
      const b = action(src.textContent.trim() || src.getAttribute("aria-label"),()=>{
        sheet.close();
        src.click();
      },"pMenuItem");
      b.disabled = src.disabled;
      const svg = one("svg",src);
      if (svg) b.prepend(svg.cloneNode(true));
      list.append(b);
    }
    sheet.showModal();
    sheet.scrollTop = 0;
  }
  sheet.addEventListener("click",event=>{
    if(event.target===sheet && event.clientY<sheet.getBoundingClientRect().top) sheet.close();
  });
  const menu = action("Menu",()=>showSheet("Go to", [...dock.children,one("#scratch134")]),"pNavMenu");
  menu.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"/></svg>Menu';
  menu.setAttribute("aria-haspopup","dialog");
  jumps.after(menu);
  document.addEventListener("click",event=>{
    if (event.target.closest("#navBack") && returnToTask()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },true);
  function returnToTask() {
    if(jumps.hidden || !one('[data-panel="1"],[data-panel="2"]'))return false;
    const first = one("[data-jump11]",jumps);
    if(!first || first.getAttribute("aria-pressed")==="true")return false;
    first.click();
    return true;
  }
  window.phoneBack = returnToTask;

  // The catalogue starts with topics. Opening one replaces the grid with
  // a single list, leaving the search field and native filter available.
  const art = [
    "M4 7h16v13H4zM12 7V3M10 3h4M8 12v2m8-2v2M1 11v5m22-5v5",
    "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
    "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
    "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
    "M8 2h8v6H8zM2 16h7v6H2zM15 16h7v6h-7zM12 8v4m-7 4v-4h14v4",
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
    "M3 4h18v16H3zM3 9h18m-12 0v11",
    "M8 18H6a4 4 0 0 1-1-8 7 7 0 0 1 14 0 4 4 0 0 1-1 8h-2m-4 4V12m-4 4 4-4 4 4",
    "M3 3v18h18M7 16l4-6 4 3 6-9",
    "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
    "M2 4h13v13H2zM9 10h13v11H9z"
  ];
  function topics(library) {
    const searching = !!one("#searchLessons").value.trim() || one("#phoneFilter").selectedIndex>0;
    const tiles = all(".pShelf",library);
    const expanded = tiles.find(b=>b.getAttribute("aria-expanded")==="true");
    library.classList.toggle("pTopics",!searching && !!tiles.length && !expanded);
    library.classList.toggle("pSubject",!searching && !!expanded);
    tiles.forEach((b,i)=>{
      if(one("svg",b))return;
      const icon = document.createElementNS("http://www.w3.org/2000/svg","svg");
      icon.setAttribute("viewBox","0 0 24 24");
      icon.setAttribute("aria-hidden","true");
      icon.innerHTML='<path d="'+art[i%art.length]+'"/>';
      b.style.setProperty("--tint",["#a59cff","#68efd0","#ffbc7d","#86ceff","#f6aada"][i%5]);
      b.prepend(icon);
    });
  }
  function directory(library) {
    const head = one(".coursesHead");
    const tools = one(".pButton",head);
    tools.classList.add("pTool");
    tools.textContent = "More";
    tools.removeAttribute("aria-expanded");
    tools.onclick = ()=>showSheet("Learning tools",all(".coursesHead button:not(.pButton),#paths,#how,#newCourses,.campActions .pButton:not(.pTool)"));
    one("#searchLessons").placeholder = "Search lessons";
    // Hide the secondary links only after adding their accessible replacements.
    one(".camp")?.classList.add("pCatalog");
    one("#begin")?.after(tools);
    const sync = ()=>topics(library);
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(library,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-expanded"]});
    library.addEventListener("click",e=>{
      if(e.target.closest(".pShelf"))window.scrollTo({top:0,behavior:"instant"});
    });
    return ()=>observer.disconnect();
  }

  function studio() {
    const head = one(".cityHead h1");
    const nav = one("#v8 .wMenu");
    const tiers = one("#tiers8");
    if (!head || !nav || !tiers)return;
    const more = action("More",()=>showSheet("Project tools",all(".wMenu button:not([data-act=town]),.capBanner button"),one("#projectHelp p")?.textContent));
    head.after(more);
    const pick = make("bq-picker","pPicker");
    pick.setAttribute("aria-label","Project difficulty");
    all("[data-tier]",tiers).forEach((b,i)=>pick.add(new Option(b.textContent,i)));
    // The studio rebuilds its original controls every time a filter changes.
    // Reconnect the picker to the newly bound buttons after each replacement.
    function refresh() {
      if(tiers.contains(pick))return;
      const buttons = all("[data-tier]",tiers);
      pick.selectedIndex = Math.max(0,buttons.findIndex(b=>b.classList.contains("on")));
      pick.onchange = ()=>buttons[pick.selectedIndex]?.click();
      tiers.prepend(pick);
    }
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(tiers,{childList:true});
    one("#v8").classList.add("pStudio");
    one("#projectHelp")?.classList.add("pAway");
    return ()=>observer.disconnect();
  }

  function enhance() {
    if(sheet.open)sheet.close();
    if(one("#school").hidden)return;
    const helpers = one(".helper13");
    if (helpers && !one(".pResources")) {
      const resources = action("Lesson tools",()=>showSheet("Lesson tools",all("button",helpers)),"pResources");
      helpers.before(resources);
      helpers.classList.add("pAway");
    }
    const library = one("#library");
    if(library)return directory(library);
    if(one("#filter8"))return studio();
    const bay = one("#bay10");
    if(bay && one(".path23",bay)){
      const line = one(".header23",bay);
      const heading = one(".head10>div",bay);
      if (line && heading) {
        const stats = one("button",line);
        if (stats) {
          stats.setAttribute("aria-label","Town stats");
          for (const child of stats.childNodes)
            if(child.nodeType===3) child.textContent="Stats";
        }
        heading.append(line);
        bay.classList.add("pIsland");
      }
      const extra = all("details.courses10",bay);
      if(extra.length>1) {
        const opts = make("div","pOptions");
        extra[0].before(opts);
        for(const group of extra) {
          const toggle = one("summary",group);
          const link = action(group.classList.contains("extra23")?"Workshop":"Related courses",()=>{
            const wasOpen=group.open;
            for(const item of extra)item.open=false;
            group.open=!wasOpen;
            if(group.open)opts.scrollIntoView({block:"start"});
          });
          link.setAttribute("aria-expanded",group.open);
          group.addEventListener("toggle",()=>link.setAttribute("aria-expanded",group.open));
          toggle.classList.add("pAway");
          opts.append(link);
        }
      }
    }
  }
  const school = one("#school");
  let screen, clear;
  function update() {
    const next = school.hidden ? one("#arcade") : school.firstElementChild;
    if (next===screen)return;
    screen=next;
    clear?.();
    clear=enhance();
  }
  new MutationObserver(update).observe(school,{childList:true,attributes:true,attributeFilter:["hidden"]});
  update();
})();

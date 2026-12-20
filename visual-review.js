// Human-readable lesson numbers. Prefer a specific prerequisite when a
// challenge combines several ideas. All other lessons can search back too.
const links={
 cs0:{4:[2,3],10:[3,4,7],20:[7,16,18],30:[21,22],40:[35,38,39],50:[43,45,48],60:[51,55],70:[46,48],78:[43,77],79:[44,77],80:[44,47,48,77]},
 discrete:{7:[2,3],8:[2,4],9:[3,4,8],10:[3,4,5],20:[17,18,19],30:[23,25],40:[36,39],50:[42,44],60:[53,55,57]},
 webnet:{10:[2,7,8],20:[15,16],30:[26,29],36:[34,35],37:[34,35,36],40:[8,31],50:[41,48],60:[54,56],70:[62,69],72:[21,28],74:[22,31,33],76:[61,63],78:[39,47,49],80:[21,66,67]},
 security:{10:[4,6,7,8],20:[11,12,13,15],30:[22,23,24],40:[37,38,39],50:[42,46,47],60:[50,56,57,58]},
 localdev:{4:[3],7:[2,5,6],10:[6,9],13:[11,12],15:[13,14],18:[17],20:[17,18],30:[25,26],40:[35,36,37],42:[41],44:[43],45:[43,44],50:[47,48,49]},
 os:{10:[1,9],20:[15,18,19],26:[22,23,24],27:[22,25],30:[25,28,29],40:[36,37,38]},
 langbuild:{10:[1,3,9],20:[9,16,19],27:[22,24],28:[14,24,27],29:[23,25],30:[24,25],35:[30,31,32],39:[36,37,38],40:[33,35,36,39]}
}

export function earlierLessons(c,r){
 return (links[c.id]?.[r.p+1]||[]).map(n=>{
  if(n<1||n>r.p)throw Error("Invalid prerequisite "+c.id+" "+n+" for "+(r.p+1))
  return c.lessons[n-1]
 })
}

export function reviewExamples(host,c,r,esc){
 const previous=c.lessons.slice(0,r.p)
 if(!previous.length)return
 const recommended=earlierLessons(c,r)
 const box=document.createElement("details")
 box.className="reviewExamples"
 box.innerHTML=`<summary>${recommended.length?"Review the building blocks":"Find an earlier example"}</summary>
 <p>Look back without leaving your work. Your answer stays in place.</p>
 <label>Search previous lessons <input type="search" maxlength="64" autocomplete="off"></label>
 <div role="status"></div><div class="priorList"></div>`
 host.append(box)
 const input=box.querySelector("input"),list=box.querySelector(".priorList")
 function draw(){
  const query=input.value.toLowerCase().trim()
  const rows=query?previous.filter(l=>[l.title,l.group,l.model.lead,l.model.meaning].join(" ").toLowerCase().includes(query)):
   recommended.length?recommended:previous.slice(-3)
  box.querySelector("[role=status]").textContent=query?rows.length+" matches":recommended.length?"Related lessons":"Recently introduced"
  list.innerHTML=rows.map(l=>`<details><summary>${l.p+1} · ${esc(l.title)}</summary><p>${esc(l.model.meaning)}</p><p>${esc(l.model.lead)}</p></details>`).join("")
 }
 input.oninput=draw
 box.ontoggle=()=>{if(box.open)draw()}
}

export function openGuide(c,r,open,esc){
 open(`<h2>${esc(c.name)}</h2><p>Find a term in this course. Each result includes the lesson where you can try it.</p>
 <div class="visualLab"><label>Term or lesson <input type="search" id="findLabTerm" maxlength="64"></label>
 <div id="labDefinitions"></div></div>`)
 const search=document.getElementById("findLabTerm")
 function draw(){
  const q=search.value.trim().toLowerCase()
  const rows=c.units.map((u,j)=>{
   const hits=c.lessons.filter(l=>l.j===j&&(!q||[l.title,l.model.lead,u.title,u.summary].join(" ").toLowerCase().includes(q)))
   return !hits.length?"":`<details ${q||r.j===j?"open":""}><summary>${j+1} · ${esc(u.title)}</summary>
    <p>${esc(u.summary)}</p>${hits.map(l=>`<p><b>${l.p+1} · ${esc(l.title)}</b><br>${esc(l.model.lead)}</p>`).join("")}</details>`
  })
  document.getElementById("labDefinitions").innerHTML=rows.join("")||"<p>Try a shorter word or clear the search.</p>"
 }
 search.oninput=draw;draw();search.focus()
}

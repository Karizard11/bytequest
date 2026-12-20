// A plotting task runs the submission inside the sandboxed page and
// inspects the resulting SVG. No host DOM is shared with the submission.
export function chartExercise(j,k,relay=false){
 const interactive=relay||j===8,label=relay||j===9||k===7
 const pairs=j===6,bins=j===7
 const scale=relay?[8,9,20,7,10][j-5]:bins?18:j===5?10:6
 const fixtures=[[2,4,1],[0,6,3,8],[2,2],[3,9,0,5]]
 if(relay)fixtures.push([3,6,6,10,0])
 const height=values=>bins?[values.filter(n=>n<3).length,values.filter(n=>n>=3&&n<6).length,values.filter(n=>n>=6).length]:
  pairs?values.slice(1).map((n,i)=>Math.abs(n-values[i])):values
 const transform=bins?'d3.bin().domain([0,10]).thresholds([3,6])(values).map(group=>group.length)':
  pairs?'d3.pairs(values,(a,b)=>Math.abs(b-a))':"values"
 const unit=bins?"number of readings in each of three bins [0,3), [3,6), [6,10]":pairs?"absolute change between consecutive readings":"readings in input order"
 const title=["Daily heights","Movement","Distribution","Explore stock","Daily results"][j-5]
 const name=k===7?title+" report":title
 const chart={title:name,scale,label,interactive,rows:fixtures.map(input=>[input,height(input)])}
 const opening='const svg=document.querySelector("svg");\n'
 const code=opening+'svg.setAttribute("role","img");\nsvg.setAttribute("aria-label",'+JSON.stringify(name)+');\nconst bars='+transform+';\nbars.forEach((n,i)=>{\n  const bar=document.createElementNS("http://www.w3.org/2000/svg","rect");\n  bar.setAttribute("x",i*30);\n  bar.setAttribute("width",22);\n  bar.setAttribute("height",n*'+scale+');\n  bar.setAttribute("y",100-n*'+scale+');\n  bar.setAttribute("fill","#137567");'+(label?'\n  bar.setAttribute("aria-label","Bar "+(i+1)+" = "+n);':"")+(interactive?'\n  bar.addEventListener("click",()=>{document.querySelector("output").textContent=n;});':"")+'\n  svg.append(bar);\n});'
 const sample=opening+'const bar=document.createElementNS("http://www.w3.org/2000/svg","rect");\nbar.setAttribute("width",22);\nbar.setAttribute("height",20);\nbar.setAttribute("y",80);\nsvg.append(bar);'
 const idea="SVG y coordinates increase downwards. Subtract each scaled height from the baseline so bars grow upward. "+(interactive?"Attach each listener to its own bar.":label?"Use the unscaled values for accessible labels.":"The horizontal gap separates successive observations.")
 const trace="A bar 20 pixels high starts at y = 80 to finish at y = 100. Use createElementNS so the browser treats it as SVG."
 const topic="Write JavaScript for the supplied svg and output. The lab supplies values and d3-array as d3. The first values are [2,4,1]. Plot the "+unit+". Use forEach to append one rect per result. At zero-based index i, set x to i * 30, width to 22, height to the result times "+scale+" and y to 100 minus height. Give the svg role img and aria-label "+JSON.stringify(name)+"."+(label?' Label each rect with aria-label formatted "Bar 1 = 2" using one-based numbering and unscaled values.':"")+(interactive?" On click, put the unscaled value alone in output.":"")
 return {title:"Plot "+name,answer:code,start:"",idea,topic,sample,trace,l:{lang:"JavaScript",view:true,fixture:'<svg width="160" height="110"></svg><output></output>'},spec:{chart}}
}

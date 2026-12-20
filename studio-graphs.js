import {groups,lab,instructions} from "./series-lab"

const inputs=[
 [{port:"Bay",n:2},{port:"Hill",n:5},{port:"East",n:4}],
 [{port:"East",n:7},{port:"Bay",n:0}],
 [{port:"West",n:3},{port:"North",n:3},{port:"South",n:1},{port:"Pier",n:9}]
]
const base='const bars=svg.selectAll("rect").data(rows,d=>d.port).join("rect")'
const axis='const width=d3.scaleLinear().domain([0,10]).range([0,200])'
const adaptive='const width=d3.scaleLinear().domain([0,d3.max(rows,d=>d.n)]).range([0,200])'
const rect=(attr,goal,expr)=>[goal,'bars.attr("'+attr+'",'+expr+')']
const span=rect("width","Use width to convert n to bar width.","d=>width(d.n)")
const y=rect("y","Set y to index times 24.","(d,i)=>i*24")
const height=rect("height","Set height to 18.","18")
const fill=rect("fill","Fill each bar with teal.",'"teal"')
const name=rect("aria-label","Label each bar with aria-label equal to port, a space and n.",'d=>d.port+" "+d.n')
const code=(goal,s)=>[goal,s]
const bars=[
 ["A linear scale maps a data interval onto pixels. Keep a zero baseline for absolute quantities.",[base,axis],[span,y,height,fill],"What is width(5) on the 0–10 to 0–200 scale?","100","5","200"],
 ["An SVG viewBox sets internal coordinates. Give the drawing a role and an accessible name even when no marks have been drawn.",[],[
  code("Set the SVG viewBox to 0 0 230 120.",'svg.attr("viewBox","0 0 230 120")'),code("Set role to img.",'svg.attr("role","img")'),
  code("Set aria-label to Ferry arrivals.",'svg.attr("aria-label","Ferry arrivals")'),code("Add an SVG title with text Passenger counts.",'svg.append("title").text("Passenger counts")')],"What is the internal width of this viewBox?","230","120","0"],
 ["A keyed join binds a port to a single element. A new row changes the data, without changing the number of attributes per mark.",[base],[
  rect("data-port","Set data-port to the port name.","d=>d.port"),rect("data-count","Expose n as data-count.","d=>d.n"),rect("width","Use 12 pixels per passenger.","d=>12*d.n"),y],"Two rows enter an empty join. How many rectangles are needed?","2","0","4"],
 ["A row band must be taller than its mark. Leave six pixels clear between bars.",[base],[
  rect("x","Start each bar at x=12.","12"),y,height,rect("width","Use 15 pixels per passenger.","d=>d.n*15")],"Starts are 24 apart and height is 18. How many pixels remain?","6","18","42"],
 ["A conversion factor must affect geometry and labels consistently. Each arrival represents three passengers.",[base],[
  rect("data-people","Expose passengers as data-people.","d=>3*d.n"),rect("width","Allow five pixels per passenger.","d=>15*d.n"),rect("aria-label","Use the converted passenger count followed by a space and people.",'d=>3*d.n+" people"'),height],"Four arrivals represent how many people?","12","4","20"],
 ["A data-driven domain expands to the largest observation. Each dataset in this exercise contains at least one positive value.",[base,adaptive],[span,rect("data-max","Give each bar data-max set to the largest n.","d3.max(rows,d=>d.n)"),y,height],"Which value gets all 200 pixels?","The maximum","The mean","The first row"],
 ["A simple baseline and tick marks help readers connect numbers to positions. Set each tick using the same scale as the bars.",[axis,'const ticks=svg.selectAll("text").data([0,5,10]).join("text")'],[
  code("Use width to set each tick x.",'ticks.attr("x",width)'),code("Set tick y to 110.",'ticks.attr("y",110)'),code("Use each tick number as its text.",'ticks.text(d=>d)'),code("Set text-anchor to middle.",'ticks.attr("text-anchor","middle")')],"Where is the rightmost tick?","200","10","100"],
 ["An update must remove departed rows and preserve the identity of retained ports. Use a keyed join on d.port on every render.",[base,axis],[span,y,height,rect("data-port","Use the port for data-port.","d=>d.port")],"Which key follows a port when rows move?","d.port","The new index","The bar width"],
 ["A focusable mark needs a name and a readable value. Keyboard users should encounter marks in document order.",[base,axis,span[1],y[1],height[1]],[name,rect("tabindex","Use tabindex 0 on each mark.","0"),rect("role","Set role to img.",'"img"'),code("Append a title to every bar containing the port name.",'bars.append("title").text(d=>d.port)')],"Which tabindex follows the document order?","0","-1","4"],
 ["Draw one bar per port and include the exact value as an accessible label. Keep bar thickness independent of n. Reuse marks by port when the dataset changes.",[base,adaptive],[span,y,height,name],"Which attribute communicates the count in the accessible name?","aria-label","width","height"]
]
export function d3Lab(c,j,k){
 const [idea,setup,parts,...edge]=bars[j],ids=groups[k]
 const program=is=>"function draw(svg,rows){\n  "+[...setup,...is.map(i=>parts[i][1])].join("\n  ")+"\n}"
 const answer=program(ids)
 const setupText=setup.length?"Include this setup or its equivalent.\n"+setup.join("\n"):""
 const goal="Write draw(svg,rows). svg is a D3 selection of an SVG root. Each row has port and n, as in "+JSON.stringify(inputs[0])+". "+(j===7||j===9?"The root persists between calls. ":"")+setupText+"\n"+instructions(parts,ids)
 const forecast=k<9?markForecast(j,k):null
 return lab(c,j,k,{lang:"JavaScript",ext:"js",view:true,idea,goal,answer,sample:program([(ids.at(-1)+1)%4]),trace:idea,start:k<8?program(ids.slice(0,-1)):"",title:parts[ids.at(-1)][0],
  spec:{studioFrame:{engine:"d3",inputs,reference:answer,keyed:j===7||j===9},workshopId:c.id},forecast,edge})
}

const datasets=[
 {hours:[7,9,11,13,15],load:[3,7,5,8,4],other:[2,3,3,6,6]},
 {hours:[8,12,16],load:[0,4,9],other:[4,2,3]},
 {hours:[9,10,11,12],load:[8,8,2,2],other:[7,6,4,3]}
]
const set=(goal,src)=>[goal,src]
const title=set("Set layout.title.text to Traffic.",'layout.title={text:"Traffic"}')
const markers=set("Set mode to lines+markers.",'t.mode="lines+markers"')
const hover=set('Use hovertemplate “%{x} h · %{y} kW<extra></extra>”.','t.hovertemplate="%{x} h · %{y} kW<extra></extra>"')
const slider=set("Enable a visible X range slider.",'layout.xaxis={rangeslider:{visible:true}}')
const unit=set("Use Power (kW) for layout.yaxis.title.text.",'layout.yaxis={title:{text:"Power (kW)"}}')
const key=set("Name the first trace Demand.",'t.name="Demand"')
const second=set("Add a second scatter trace with x.hours, x.other and name Solar.",'data.push({type:"scatter",x:x.hours,y:x.other,name:"Solar"})')
const plots=[
 ["Plotly renders data traces inside a host element. Layout controls the whole chart independently of trace data.",[title,set("Set layout.height to 270.","layout.height=270"),set("Set layout.autosize true.","layout.autosize=true"),unit],"Where does the chart title belong?","layout","x data","marker"],
 ["X and Y arrays must represent paired observations. Reordering only one changes the meaning of every point.",[key,markers,second,unit],"Which arrays need matching lengths?","x and y","layout and x","title and name"],
 ["Visible markers help identify individual readings. Preserve a continuous line only when the intervening trend makes sense.",[markers,set("Set marker.size to 9.","t.marker={...t.marker,size:9}"),set("Set marker.color to navy.",'t.marker={...t.marker,color:"navy"}'),set("Set line.width to 3.","t.line={width:3}")],"Which mode shows both samples and the trend?","lines+markers","lines","none"],
 ["Hover text should explain the units of a single point. An empty extra tag removes the secondary trace-name box.",[hover,key,set("Set layout.hovermode to x unified.",'layout.hovermode="x unified"'),markers],"Which token is the vertical value?","%{y}","%{x}","%{name}"],
 ["A portable chart needs titles and units that make sense when the surrounding page is gone. The game supplies its own local Plotly runtime.",[title,unit,set("Set the X axis title text to Hour.",'layout.xaxis={title:{text:"Hour"}}'),key],"What keeps the chart usable without a network?","A local library","A remote script","A tooltip alone"],
 ["A range slider lets a reader focus on a time window without deleting other samples.",[slider,markers,hover,unit],"What changes when a viewer adjusts the range?","The visible interval","Stored readings","Original units"],
 ["Use a shared time axis to compare demand with solar supply. A shared hover aligns readings at one hour.",[second,key,set("Set layout.hovermode to x.",'layout.hovermode="x"'),set("Enable layout.showlegend.","layout.showlegend=true")],"How many traces compare demand with solar?","2","1","3"],
 ["Highlight readings at or above six. Use a distinct marker size as well as a color so the threshold remains visible without hue.",[markers,set("Use red for loads at least six and blue otherwise in marker.color.",'t.marker={...t.marker,color:x.load.map(v=>v>=6?"red":"blue")}'),set("Use marker.size 12 at or above six and 6 otherwise.","t.marker={...t.marker,size:x.load.map(v=>v>=6?12:6)}"),hover],"Does a reading of six qualify?","Yes","No","Only at noon"],
 ["Pair the interactive chart with a table. Exact values must remain available even without hovering.",[set("Set table to rows of [hour,load].","table=x.hours.map((h,i)=>[h,x.load[i]])"),title,key,unit],"Which view gives exact values without hovering?","Table","Legend","Line color"],
 ["Build a traffic explorer with two aligned series and a time slider. Supply a table of actual hours and both readings.",[second,slider,hover,set("Set table to rows of [hour,load,other].","table=x.hours.map((h,i)=>[h,x.load[i],x.other[i]])")],"Which order keeps the table aligned?","Hour, load, other","Other, hour, load","Load, other, hour"]
]
export function plotLab(c,j,k){
 const [idea,parts,...edge]=plots[j],ids=groups[k]
 const program=is=>'function chart(x){\n  const t={type:"scatter",x:x.hours,y:x.load}\n  const data=[t], layout={}\n  let table=[]\n  '+is.map(i=>parts[i][1]).join("\n  ")+'\n  return {data,layout,table}\n}'
 const answer=program(ids),goal="Use Plotly.js. Write chart(x) returning {data,layout,table}. Start with one scatter trace using x.hours for X and x.load for Y. Begin with an empty layout and table array. x.other supplies solar readings. Add only the requested properties.\n"+instructions(parts,ids)
 return lab(c,j,k,{lang:"JavaScript",ext:"js",view:true,idea,goal,answer,sample:program([(ids.at(-1)+1)%4]),trace:idea,start:k<8?program(ids.slice(0,-1)):"",title:parts[ids.at(-1)][0],
  spec:{studioFrame:{engine:"plotly",inputs:datasets,reference:answer},workshopId:c.id},
  forecast:k<9?[...chartForecast(j,k),idea]:null,edge})
}

function markForecast(j,k){
 const n=k+1,port=["Bay","Hill","Road","East","North","Pier","Lake","Jetty","Harbor"][k]
 const [source,want,why]=[
  ["A scale maps [0,10] to [0,200]. What is width("+n+")?",20*n,"Each unit spans twenty pixels."],
  ['An SVG has viewBox="0 0 '+(n*50)+' 100". What is the x coordinate halfway across its internal drawing area?',n*25,"The first two values give the origin and the third gives the width."],
  ["After a keyed join, "+n+" existing ports remain, two leave and three arrive. How many rectangles are in the joined selection?",n+3,"Count the retained and entering nodes. The join removes exits."],
  ["The row formula is y = index * 24. With zero-based indices, what y does row "+n+" use if the first row is numbered 1?",k*24,"Subtract one to convert row position to index."],
  ["Port "+port+" reports "+n+" arrivals. Each brings three people. At five pixels per person, how wide is the bar?",15*n,"Convert arrivals to people before scaling."],
  ["The largest value is "+(n*5)+". A zero-based linear domain that ends there maps to [0,200]. What width does value "+n*(1+k%5)+" get?",40*(1+k%5),"Divide by the maximum and multiply by 200."],
  ["A linear axis maps [0,10] onto [0,200]. The label at "+n+" is centered. What is its x coordinate?",20*n,"The text anchor changes alignment without changing the coordinate."],
  ["With port as the key, "+port+" moves from index 0 to index "+n+". Two old ports leave and "+k+" new ports arrive. How many new rectangles are created?",k,"Moving a retained key reuses its node. Only arrivals create rectangles."],
  ['The accessible name is d.port+" "+d.n. For {port:"'+port+'",n:'+n+"}, what exact name is announced?",port+" "+n,"Preserve the space and the observed count."],
  ["For counts ["+n+",10,5] the maximum maps to 200 pixels. Give the first bar width when the scale begins at zero.",20*n,"Use the largest value to set the domain."]
 ][j]
 return [source,want,why]
}
function chartForecast(j,k){
 const n=k+1,hour=8+k,v=[2,4,5,6,7,8,1,0,9][k]
 return [
  ["A chart is "+(200+n*10)+" pixels tall. Margins take 40 pixels above and 30 below. What height remains for data?",130+n*10],
  ["x = ["+hour+","+(hour+1)+","+(hour+2)+"] and y = [3,"+v+",2]. What load is paired with hour "+(hour+1)+"?",v],
  ["A trace with "+n+" distinct samples uses lines+markers. How many point markers appear?",n],
  ['The template is "%{x} h · %{y} kW<extra></extra>". What number precedes kW at x='+hour+" and y="+v+"?",v],
  ["The chart stores power in kW. An exported value is "+n*1000+" W. What number belongs on the kW axis?",n],
  ["The hour range from 8 through "+hour+" is visible. There is a reading every hour. Counting both endpoints, how many readings remain in view?",n],
  ["At "+hour+" h demand is "+(v+3)+" and solar is "+n+". What is demand minus solar?",v+3-n],
  ["At "+hour+" h the load is "+v+". Marker size is 12 at six or above, otherwise 6. What size appears?",v>=6?12:6],
  ["The first table row is a header. With "+n+" hourly readings and one row per observation, how many total rows appear?",n+1],
  ["The table maps each hour to [hour,load,other]. At "+hour+" h load is "+n+" and solar is "+v+". What is the last cell in that row?",v]
 ][j]
}

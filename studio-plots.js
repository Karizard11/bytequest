import {groups,lab,instructions} from "./series-lab"

const readings=[
 [[8,10,12,14],[2,5,9,6],[4,4,5,5]],[[9,12,15],[1,8,3],[3,5,4]],
 [[7,9,11,13,15],[0,3,7,7,2],[5,5,3,3,4]],[[6,18],[0,1],[3,4]]
]
const text=(prop,value)=>["Set "+({xlabel:"horizontal label",ylabel:"vertical label",title:"title"})[prop]+" to “"+value+"”.",'ax.set_'+prop+'("'+value+'")','ax.get_'+prop+'()=="'+value+'"']
const line=(key,label,style="-",color="",marker="",axis="ax")=>{
 const args={label,linestyle:style,...(color?{color}:{}),...(marker?{marker}:{})}
 return ["Plot "+key+" against h on "+axis+" with label "+label+", line style "+style+(color?", color "+color:"")+(marker?", marker "+marker:"")+".",
  axis+".plot(h,"+key+", "+Object.entries(args).map(([k,v])=>k+'="'+v+'"').join(", ")+")",
  'any(l.get_label()=="'+label+'" and list(l.get_xdata())==h and list(l.get_ydata())=='+key+' and l.get_linestyle()=="'+style+'"'+(color?' and l.get_color()=="'+color+'"':'')+(marker?' and l.get_marker()=="'+marker+'"':'')+' for l in '+axis+'.lines)']
}
const solar=line("solar","Solar"),demand=line("demand","Demand","--")
const hours=text("xlabel","Hour"),watts=text("ylabel","Power (kW)")
const grid=["Show major grid lines on both axes.","ax.grid(True)","all(l.get_visible() for l in ax.get_xgridlines()+ax.get_ygridlines())"]
const ticks=["Mark exactly the hours supplied as major X ticks.","ax.set_xticks(h)","list(ax.get_xticks())==h"]
const zero=["Start the Y axis at zero.","ax.set_ylim(bottom=0)","ax.get_ylim()[0]==0"]
const legend=["Add a legend containing the plotted labels.","ax.legend()","ax.get_legend() is not None and [t.get_text() for t in ax.get_legend().texts]==[l.get_label() for l in ax.lines]"]
const source=["Name the whole figure Dispatch.","fig.suptitle('Dispatch')","fig._suptitle is not None and fig._suptitle.get_text()=='Dispatch'"]
const chapters=[
 ["A Figure is the export surface. Axes hold the plotted lines and local titles. Return the Figure object so the browser can inspect and draw it.",[],[solar,text("title","Sunlight"),grid,zero],"Which object saves the whole drawing?","Figure","Line2D","Legend"],
 ["Use real hours as coordinates. A gap from 9 to 12 must occupy three times the width of a one-hour gap.",[],[line("solar","Power","-","","o"),ticks,hours,["Keep the horizontal limits at the first and last hours.","ax.set_xlim(h[0],h[-1])","list(ax.get_xlim())==[h[0],h[-1]]"]],"Which input determines horizontal positions?","Hour values","Row indices","Demand"],
 ["State both the measured quantity and its unit. Avoid using a title as a substitute for the scale.",[solar],[hours,watts,text("title","Generation"),source],"What describes a vertical scale measured in kW?","Power (kW)","Hour","Output"],
 ["Plot both series with distinct labels before building a legend. A legend uses the labels present when it is created.",[solar,demand],[text("title","Energy desk"),legend,grid,hours],"When should a two-line legend be built?","After both lines","Before plotting","Before creating axes"],
 ["Export size is measured in inches times dots per inch. Configure the figure before the offline preview saves it.",[solar],[
 ["Set figure size to six by three inches.","fig.set_size_inches(6,3)","list(fig.get_size_inches())==[6,3]"],
 ["Use 100 dots per inch.","fig.set_dpi(100)","fig.dpi==100"],text("title","Morning report"),watts],"Six inches at 100 dpi produces how many pixels across?","600","106","60"],
 ["Use a common vertical baseline and time grid to compare changing supply and demand.",[],[solar,demand,zero,watts],"What should a comparison chart share?","Time coordinates","Identical observations","One label for both lines"],
 ["A missing reading is different from zero. Leave a visible gap by passing NaN at index one while keeping the same X coordinates.",[],[
 ["Plot solar with a missing reading at index one. Use label Partial.","ax.plot(h,[float('nan') if i==1 else v for i,v in enumerate(solar)],label='Partial')","any(l.get_label()=='Partial' and list(l.get_xdata())==h and len(l.get_ydata())==len(h) and all(math.isnan(v) if i==1 else v==solar[i] for i,v in enumerate(l.get_ydata())) for l in ax.lines)"],ticks,demand,text("title","Incomplete readings")],"Which value leaves a break in the line?","NaN","0","The preceding value"],
 ["Stack two axes with sharex=True to compare the same hours on different vertical scales. Give each panel a separate title.",[],[solar,line("demand","Demand","--","","","lower"),text("title","Output"),["Set the lower title to Load.","lower.set_title('Load')","lower.get_title()=='Load'"]],"Which option synchronizes the time axis?","sharex=True","sharey=True","dpi=100"],
 ["Combine different marker shapes with line styles. Readers can distinguish the traces even in a grayscale print.",[],[line("solar","Sun","-","navy","o"),line("demand","Use","--","darkorange","s"),ticks,text("title","Power balance")],"What survives removal of color?","Distinct markers","Two similar hues","A color-only key"],
 ["Combine hourly data with names, units and a key. Draw generation first and demand second. Return fig for a portable report.",[solar,demand],[hours,watts,text("title","Daily operations"),legend],"Which unit measures power here?","kW","kWh","hours"]
]
export function figureLab(c,j,k){
 const [idea,fixed,parts,...edge]=chapters[j],ids=groups[k],panels=j===7
 const header=["import matplotlib.pyplot as plt","h,solar,demand=x",panels?"fig,(ax,lower)=plt.subplots(2,1,sharex=True)":"fig,ax=plt.subplots()"]
 const draw=rows=>"def draw(x):\n    "+[...header,...rows.map(r=>r[1]),"return fig"].join("\n    ")
 const answer=draw([...fixed,...ids.map(i=>parts[i])])
 const tests=[...fixed,...ids.map(i=>parts[i])]
 const goal="Write draw(x) returning a Matplotlib Figure. x contains [h, solar, demand]. "+(panels?"Use stacked axes ax and lower sharing X.":"Use one set of axes named ax.")+" The preview saves a PNG. Do not call show().\n"+instructions(tests,tests.map((_,i)=>i))
 const cases=(k>=9?[0,2,3]:[0,1,2]).map(i=>readings[i])
 const probe="import math\nh,solar,demand=x\n"+(panels?"assert len(fig.axes)==2, 'Use two panels'\nax,lower=fig.axes\nassert ax.get_shared_x_axes().joined(ax,lower), 'Share the X axis'":"assert len(fig.axes)==1, 'Use one panel'\nax=fig.axes[0]")+"\n"+
  tests.map(([label,,condition])=>"assert "+condition+", "+JSON.stringify(label)).join("\n")
 const fieldLab={kind:"figure",expected:cases.map(()=>"Chart ready"),cases,answer,probe,instructions:goal,blind:k>=9}
 const sample=draw([...fixed,parts[(ids.at(-1)+1)%4]])
 const n=k+2,dpi=72+4*j
 const question=[
  ["Create "+n+" subplots in one column. How many Axes objects are in fig.axes?",n],
  ["Two readings are at hours "+k+" and "+(2*n)+". How many hours apart are they?",2*n-k],
  ["An axis uses kW. How many watts is "+n+" kW?",n*1000],
  ["Of "+(n+1)+" lines, one has a private label starting with _. How many appear in an automatic legend?",n],
  ["A "+n+" inch figure at "+dpi+" dpi has what pixel width?",n*dpi],
  ["Supply is "+(2*n)+" and demand is "+n+". How much power is left?",n],
  ["Of "+(n+1)+" measurements, one is NaN. How many are observed?",n],
  ["Two panels show "+n+" times each. How many distinct shared time coordinates?",n],
  ["Each of "+n+" lines has a circle and a square in the test key. How many symbols total?",n*2],
  ["An exported poster is "+n+" inches tall at 120 dpi. Give its height in pixels.",n*120]
 ][j]
 const result=lab(c,j,k,{lang:"Python",ext:"py",spec:{fieldLab},goal,idea,answer,sample,title:parts[ids.at(-1)][0],trace:idea,start:k<8?draw(tests.slice(0,-1)).replace("    return fig",(tests.at(-1)===zero?"    ax.set_ylim(bottom=-1)\n":tests.at(-1)[1].includes("set_dpi")?"    fig.set_dpi(72)\n":"")+"    return fig"):"",forecast:[...question,idea],edge})
 result.task.l.science="matplotlib"
 return result
}

export function figureFiles(lab){
 const code=`import json, runpy
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
file = next(iter([*Path().glob("Part-*-Solution.py"), *Path().glob("Check.py")]))
for i,x in enumerate(json.loads(Path("Scenarios.json").read_text())):
    fig = runpy.run_path(str(file))["draw"](x)
    exec(PROBE, dict(x=x, fig=fig))
    fig.savefig(f"figure-{i+1}.png")
    plt.close(fig)
print("All chart checks passed")
`
 return {"requirements.txt":"matplotlib\n","check_chart.py":code.replace("PROBE",JSON.stringify(lab.probe)),"Run tests.txt":"Install matplotlib and run python check_chart.py in the extracted folder. Inspect each exported image."}
}

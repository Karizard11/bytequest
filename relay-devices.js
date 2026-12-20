import {boards} from "./field-board"
import {rows} from "./series-lab"

// Predict the first serial field on an additional tick. Keep these results
// independent of the generated board program and verify them on each runtime.
const answers={
 pi:[1,1,2,29,74,0,1793,1,256,24],
 arduino:[1,1,2,78,256,32,1793,2,1,24],
 stm32:[0,0,10000,99,768,25,7,0,3,24]
}
function telemetry(id,j,t){
 const u=boards[id][j]
 const answer=u.parts.map(p=>p[1]).join("\n")
 const topic=u.intro+"\nSet the LED and PWM on every tick. Send two separate reports per tick, in the order below, using integer arithmetic.\n"+u.parts.map(([label],i)=>(i+1)+". "+label).join("\n")
 const cases=[...t.spec.fieldLab.cases,[[0,0,255,0],[124,1,256,0],[125,1,767,1],[249,0,768,1],[250,0,799,0],[875,1,769,0],[1000,0,800,1]]]
 const n=answers[id][j],hint="Both reports use the same tick. First calculate "+u.parts[1][0].slice(7)+", then write the other reading. Preserve the report order."
 const tick=[3,5,6,4,2,1,5,2,3,5][j]
 const [ms,button,raw,previous]=cases.at(-1)[tick]
 const prompt="At "+ms+" ms the button is "+button+", previous is "+previous+" and raw is "+raw+". What integer does this first report send?\n"+u.parts[1][1]
 const edge=[prompt,String(n),String(n+1),String(n>0?n-1:2),u.idea+" The first report asks for "+u.parts[1][0].slice(7)+"."]
 return {answer,topic,hint,edge,spec:{predictionTick:tick,fieldLab:{...t.spec.fieldLab,answer,cases,instructions:topic}}}
}

// An annotation must follow the data, including a tied peak and a short run.
const notes=rows(`Peak~largest solar reading~max(solar)~Solar readings are 3, 8, 2. What number belongs after Peak?~8~13~2~A peak is the largest individual reading.
Hour~first hour with the highest solar reading~h[solar.index(max(solar))]~Hours 6, 9 and 12 have solar readings 2, 7 and 7. Which hour is annotated?~9~12~7~The first peak is the earlier of the tied observations.
Total~sum of all demand readings~sum(demand)~Demand is 4, 0 and 6. Which total is annotated?~10~6~3~Add the values, including the zero.
Spread~largest solar reading minus the smallest~max(solar)-min(solar)~All solar readings are 4. What spread is reported?~0~4~8~Identical endpoints give a zero range.
Surplus~number of hours with solar strictly above demand~sum(a>b for a,b in zip(solar,demand))~Solar is [3,5,7] and demand is [3,4,8]. How many surplus hours are there?~1~2~3~Equality covers demand but leaves no surplus.
Change~last solar reading minus the first~solar[-1]-solar[0]~Solar falls from 8 to 2. What signed change is recorded?~-6~6~10~Subtract the original value from the final observation.
Gap~greatest absolute difference between paired solar and demand readings~max(abs(a-b) for a,b in zip(solar,demand))~Solar is [7,2] and demand is [6,8]. What is the largest gap?~6~1~5~Compare matched observations. Taking absolute values keeps deficits visible.
Count~number of common time samples~len(h)~Two stacked panels share four time samples. How many samples are annotated?~4~8~2~Both panels use the same four hours.
Low~first hour with the lowest demand~h[demand.index(min(demand))]~At hours 5, 6 and 8 demand is 6, 1 and 1. Which hour gets reported?~6~8~1~Find the first minimum and use its position to recover the hour.
Deficit~sum of demand above solar, counting zero for a covered hour~sum(max(0,b-a) for a,b in zip(solar,demand))~Solar is [8,2] and demand is [4,7]. What is the total deficit?~5~1~9~The first hour contributes zero. A surplus in one hour does not cancel another hour’s deficit.`)

export function deviceRevision(id,j,t){
 if(answers[id])return telemetry(id,j,t)
 if(id!=="studio20")return null
 const [label,rule,expr,...edge]=notes[j],lab=t.spec.fieldLab
 const topic=t.topic+"\nAdd a figure-level text annotation using fig.text. Its text must be "+label+" followed by one space and the "+rule+". Use integer text. Every dataset is nonempty."
 const answer=t.answer.replace("    return fig",'    fig.text(0.5,0.02,"'+label+' "+str('+expr+'),ha="center")\n    return fig')
 const probe=lab.probe+'\nwant="'+label+' "+str('+expr+')\nassert any(t.get_text()==want and t.get_visible() for t in fig.texts), "Check the '+label+' annotation against this dataset."'
 const cases=[...lab.cases,[[5,6,8,11],[2,7,7,1],[3,1,1,8]]]
 return {answer,topic,edge,hint:edge[4],spec:{fieldLab:{...lab,probe,cases,expected:cases.map(()=>"Chart ready"),instructions:topic,answer}}}
}

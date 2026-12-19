import {unit} from "./field-unit"

// Each row describes one sample. The previous switch level is supplied
// explicitly so a learner can replay a transition in isolation.
function board(id){
 const py=id==="pi",hal=id==="stm32"
 const [B,R,T]=py?["Button(2).is_pressed","round(MCP3008(0).value * 1023)","ms"]:
   hal?["HAL_GPIO_ReadPin(GPIOA, GPIO_PIN_0)","HAL_ADC_GetValue(&hadc1)","HAL_GetTick()"]:
   ["digitalRead(2)","analogRead(A0)","millis()"]
 const write=py?["LED(17).value = @","report(@)","PWMLED(18).value = (@) / 255"]:
   hal?["HAL_GPIO_WritePin(GPIOA, GPIO_PIN_5, @);","report(@);","__HAL_TIM_SET_COMPARE(&htim2, TIM_CHANNEL_1, @);"]:
   ["digitalWrite(13, @);","Serial.println(@);","analogWrite(9, @);"]
 function source(expr,i){
   if(py)expr=expr.replaceAll("&&","and").replaceAll("||","or").replaceAll("/","//")
   return write[i===3?1:i].replace("@",expr.replace(/\b[BRT]\b/g,key=>({B,R,T})[key]))
 }
 const intro="Your code runs once per simulated tick. Each row gives milliseconds, button (1 = pressed), raw reading (0–1023) and previous button. Read with "+T+", "+B+", "+R+" and previous. "+(py?"PWM uses 0–1, so divide requested duty by 255. ":"Use integer arithmetic. Pins are configured. PWM takes 0–255. ")+(hal?"PA5 is bit 5 in ODR. ":"")+"Write only the requested outputs. "+write.map((s,i)=>s.replace("@",i?"0":py?"False":"0")).join(" ")
 return (idea,led,report,pwm,summary,question,j)=>{
   const cases=[
    [[0,0,0],[125,1,511],[250,1,512],[500,0,1023]],
    [[100,1,100],[200,0,256],[750,0,768],[1000,1,900]],
    [[1,0,1023],[499,1,0],[1001,1,800],[2000,0,1]]
   ].map((rows,i)=>rows.map(([t,b,v],k)=>[t,b,k===1&&i===1?256+j:v,k?rows[k-1][1]:0]))
   const u=unit(idea,cases,"",[led,report,pwm,summary].join("\n"),question)
   u.parts=u.parts.map(([label,expr],i)=>[["LED on when ","report ","PWM duty ","report "][i]+label,source(expr,i)])
   return {...u,intro,board:true,demo:source("R",1)}
 }
}
const shared=[
 ["A digital input is either pressed or released. An analog value can represent many levels in between.","pressed|B == 1","1 when released, else 0|1 - B","raw divided by 4|R / 4","button times 100|B * 100","A held button reads 1. What does 1 minus its level give?|0|1|100"],
 ["A rising edge needs a released previous sample and a pressed current sample. A hold has two high samples.","a press begins|B == 1 && previous == 0","current minus previous level|B - previous","255 while pressed, else 0|B * 255","previous times 2 plus current|previous * 2 + B","Which previous/current pair starts a press?|0, 1|1, 1|1, 0"],
 ["Remainder gives position in a repeating interval. A clock check leaves the time between samples free for other work.","in the first 250 ms of each 500 ms|T % 500 < 250","elapsed whole half seconds|T / 500","milliseconds modulo 256|T % 256","milliseconds until the next strictly later whole second|1000 - T % 1000","At 750 ms where are we in a 500 ms cycle?|250 ms|500 ms|750 ms"],
 ["An integer scale loses the fractional part. Multiply before dividing to keep useful precision.","raw reaches 512|R >= 512","raw as a whole percentage of 1023|R * 100 / 1023","raw scaled from 0–1023 to 0–255, floor|R * 255 / 1023","whole millivolts on a 3300 mV scale|R * 3300 / 1023","Which raw value reaches the full scale of this ten-bit model?|1023|1024|255"],
 ["A valid sample can still be dark. Keep the reading separate from the flag that says whether it crossed a threshold.","raw is below 256|R < 256","distance below full scale|1023 - R","inverted reading (1023 minus raw) divided by 4| (1023 - R) / 4","whole 128-count bands above zero|R / 128","Which value begins the second 128-count band?|128|127|129"],
 ["A duty of 255 is full brightness. Integer steps let you limit a control without changing the original reading.","pressed with raw above 800|B == 1 && R > 800","raw divided by 8|R / 8","raw divided by 8, doubled while pressed|(R / 8) * (1 + B)","headroom to 255 after dividing raw by 4|255 - R / 4","At raw 1023 what is the integer quotient by eight?|127|128|255"],
 ["Use a page number as a tag. A tag above the largest possible reading keeps the two pages distinct.","on page 1 (button pressed)|B == 1","raw plus 1024 on page 1, otherwise raw|R + B * 1024","low eight bits of raw|R % 256","page number times 10 plus the top two bits|B * 10 + R / 256","What does tagged value 1024 encode?|Page 1 and zero|Page 0 and 1024|Page 1 and 1"],
 ["A receiver can reconstruct a ten-bit sample from two ordered bytes. Division extracts the upper byte and remainder the lower one.","the upper byte is nonzero|R >= 256","upper byte|R / 256","lower byte|R % 256","upper byte plus lower byte|R / 256 + R % 256","Which high and low bytes encode 513?|2 and 1|1 and 2|5 and 13"],
 ["A four-slot buffer wraps back to slot zero. The sequence number keeps increasing even when the slot repeats.","a 125 ms sample falls in slot zero of four|T / 125 % 4 == 0","sequence number starting at 0 with 125 ms periods|T / 125","slot number times 64|T / 125 % 4 * 64","slot times 1024 plus raw|T / 125 % 4 * 1024 + R","Which slot follows index 3 in a four-slot ring?|0|4|1"],
 ["Combine a threshold and an enable signal. Keep a separate reading so a disabled alarm does not erase evidence.","released and raw at least 768|B == 0 && R >= 768","whole percent of 1023 remaining to full scale|(1023 - R) * 100 / 1023","63 times the 256-count band number|R / 256 * 63","whole seconds times 1024 plus raw|T / 1000 * 1024 + R","Which input can distinguish a disabled alarm from a low reading?|The enable signal|The LED alone|The clock alone"]
]
const pi=[
 shared[0],shared[1],shared[2],
 ["In this simulated calibration zero means −10 °C. Each 20 counts add one degree. Apply the offset after truncating.","the calibrated reading is below freezing|R / 20 < 10","whole calibrated degrees|R / 20 - 10","five steps per whole degree above the lower limit|R / 20 * 5","tenths of a degree using one step per two counts|R / 2 - 100","At 200 counts what temperature does the calibration give?|0 °C|10 °C|−10 °C"],
 shared[3],
 ["Write at the start of a time bucket. A timestamp can identify the source of a record even when two readings agree.","exactly at a multiple of 250 ms|T % 250 == 0","250 ms bucket number|T / 250","one step per millisecond within that bucket|T % 250","bucket number times 1024 plus raw|T / 250 * 1024 + R","Which bucket contains 499 ms at 250 ms per bucket?|1|2|0"],
 shared[6],shared[8],
 ["Both rails can signal a disconnected probe. Flag either endpoint and retain a reading for diagnosis.","raw is zero or full scale|R == 0 || R == 1023","absolute distance from 512|abs(R - 512)","nearest rail distance divided by two| min(R, 1023 - R) / 2","raw squared|R * R","Which pair touches both ADC rails?|0 and 1023|1 and 1022|0 and 1024"],
 shared[9]
]
const stm=[
 ["The board starts with unrelated output bits already set. A PA5 write changes bit 5 and leaves the rest intact.","in the first 500 ms|T < 500","button level scaled to its position at bit 5|B * 32","time modulo 128|T % 128","ODR value starting at 132 and setting bit 5 if pressed|132 + B * 32","What is the decimal weight of PA5?|32|5|16"],
 shared[0],
 ["A timer with ten counts per millisecond wraps every 1000 counts. Divide the total count to find completed cycles.","in the first 50 ms of each cycle|T % 100 < 50","total timer counts|T * 10","two steps per millisecond since wrap|T % 100 * 2","number of completed cycles|T / 100","When do 1000 counts first accumulate at 10 per ms?|100 ms|10 ms|1000 ms"],
 shared[5],
 ["The virtual capture interval is raw plus one milliseconds. One thousand milliseconds make one second.","interval is at most 100 ms|R < 100","interval in milliseconds|R + 1","interval modulo 256|(R + 1) % 256","whole hertz, rounded down|1000 / (R + 1)","A 20 ms period corresponds to which frequency?|50 Hz|20 Hz|200 Hz"],
 shared[3],shared[8],shared[2],shared[7],shared[9]
]
export const boards=Object.fromEntries(Object.entries({pi,arduino:shared,stm32:stm}).map(([id,rows])=>[id,rows.map((row,j)=>board(id)(...row,j))]))


// The first replay has four samples at 0, 125, 250 and 500 ms.
const expected={
 pi:"0110 0100 1101 1000 0011 1011 0110 1001 1001 0001",
 arduino:"0110 0100 1101 0011 1000 0000 0110 0111 1001 0001",
 stm32:"1110 0110 1101 0000 1000 0011 1001 1101 0111 0001"
}
export function ledPrediction(kind,j,guide){
 const u=boards[kind][j]
 const answer=expected[kind].split(" ")[j].split("").join(" ")
 return {lab:true,guide,file:"LED.txt",answer,start:"",caption:"Predict the four LED levels",why:u.idea,hint:u.idea,
  source:u.parts[0][1]+"\nRows show ms, button, raw, previous button.\n"+u.cases[0].map(row=>row.join("  ")).join("\n"),
  customHint:"Enter four levels in time order. Use 1 for on, 0 for off and spaces between ticks.",
  evaluate(text){
   const values=text.trim().split(/[\s,]+/)
   const ok=values.join(" ")===answer
   const mismatch=answer.split(" ").findIndex((v,i)=>v!==values[i])
   return {ok,bars:[],preview:ok?"All four ticks agree.":values.length+" of 4 levels entered",error:ok?"":values.length!==4?"Write four levels.":"Check tick "+(mismatch+1)+" at "+u.cases[0][mismatch][0]+" ms. "+u.idea}
  }}
}

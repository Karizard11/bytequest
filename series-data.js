import {unit} from "./series-unit"
const delays=[[0,null,12,4,4,50],[8,8,8,8],[null,1,0,3,0],[9,2,18,null,6,5,14]]
const stats=(idea,pre,rows)=>unit(idea,delays,"import statistics as st\nv=[t for t in x if t is not None]\n"+pre,rows,{intro:"x contains trip delays in minutes. None is a missing reading. Ignore it in summaries but preserve real zeroes.",chart:true})
const statsBank=[
 stats("Dropping zeroes would hide trips that left on time. Keep them separate from unavailable measurements.","",`valid delays in order|v
missing count|x.count(None)
on-time trip count|v.count(0)
fraction of all trips measured|len(v)/len(x)`),
 stats("The median divides sorted data into halves. Compare it with the mean to see how a single very long wait affects a report.","m=st.median(v)\na=st.mean(v)",`mean delay|a
median delay|m
absolute difference between mean and median|abs(a-m)
delays above twice the median in original order|[t for t in v if t>2*m]`),
 stats("Use equal bar widths and let length alone encode delay. Map the longest delay to 120 pixels. A zero stays at the baseline.","scale=120/max(v) if max(v)>0 else 0",`largest observed delay|max(v)
pixels per minute|scale
bar lengths rounded to the nearest pixel using round|[round(t*scale) for t in v]
number of zero-length bars|v.count(0)`),
 stats("Bars start at zero so that twice the height means twice the value. Subtracting the minimum distorts this ratio and can hide constant delays.","lo=min(v)\nhi=max(v)",`heights above a zero baseline|v
heights above a truncated minimum|[t-lo for t in v]
true full height|hi
truncated range|hi-lo`),
 stats("A numerical scale needs units. Converting only the labels would make the chart contradict its exported values.","seconds=[60*t for t in v]",`delays in seconds|seconds
total seconds|sum(seconds)
maximum delay formatted as a number followed by a space and min|str(max(v))+" min"
labels in seconds with a space then s|[str(s)+" s" for s in seconds]`),
 stats("An accessible alternative preserves trip order and indicates missing data. A person reading a table should learn the same facts as a person seeing the chart.","labels=['missing' if t is None else str(t)+' min' for t in x]",`one label per original row|labels
one-based IDs of trips with missing readings|[i+1 for i,t in enumerate(x) if t is None]
pairs of one-based ID and label|[[i+1,t] for i,t in enumerate(labels)]
labels joined by a comma and a space|", ".join(labels)`),
 stats("Show the spread of the observations alongside their centre. The observed range describes this sample and does not predict future bounds.","m=st.median(v)",`smallest observation|min(v)
median|m
largest observation|max(v)
distances from the median down to the minimum and up to the maximum|[m-min(v),max(v)-m]`),
 unit("A busy route can dominate the count of delays. Use the group sizes as denominators before comparing delay rates.",[[[1,3],[2,12]],[[0,2],[1,3]],[[4,4],[8,8]],[[3,10],[5,10]]],"a,b=x\nr,s=[late/total for late,total in x]",`rates in input order|[r,s]
difference first minus second|r-s
weighted overall rate|(a[0]+b[0])/(a[1]+b[1])
index of the higher rate or -1 for a tie|0 if r>s else 1 if s>r else -1`,{intro:"Two routes each supply [late trips, total trips]. Both totals are positive.",chart:true}),
 stats("A useful description identifies the largest delay, where it occurred and whether data were missing. If two trips tie, report the first one.","high=max(v)\ntrip=x.index(high)+1",`largest delay|high
one-based ID of its first occurrence|trip
number sharing that delay|v.count(high)
exact caption in the form Trip 2 - 8 min|f"Trip {trip} - {high} min"`),
 stats("Publish a chart and its text summary together. Use compact bar values without hiding the number of missing records. Define long waits as at least ten minutes.","long=sum(t>=10 for t in v)",`observed heights in original order|v
median in minutes|st.median(v)
fraction of observations with long waits|long/len(v)
summary in the form 2 long, 1 missing|f"{long} long, {x.count(None)} missing"`)
]
const series=[[3,5,7,4,6,8],[10,7,10,7,10,7],[0,0,2,3,0,1],[1,4,5,8,7,11,9,12]]
const ts=(idea,pre,parts)=>unit(idea,series,"import statistics as st\n"+pre,parts,{intro:"x is an ordered series of hourly passenger counts. All examples have at least six hours.",chart:true})
const forecasting=[
 unit("Convert all timestamps to the same instant before grouping observations. A departure near midnight can fall on the previous UTC day.",[["2026-03-01T01:00:00+02:00","2026-03-01T02:00:00+02:00"],["2026-01-01T23:00:00-03:00","2026-01-02T03:00:00+00:00"],["2026-06-01T14:00:00+00:00","2026-06-01T15:30:00+00:00"],["2026-12-31T23:00:00-02:00","2027-01-01T06:00:00+03:00"]],"from datetime import datetime,timezone\na,b=[datetime.fromisoformat(s).astimezone(timezone.utc) for s in x]",`first UTC date in YYYY-MM-DD form|a.date().isoformat()
UTC hours in input order|[a.hour,b.hour]
elapsed minutes from first to second|(b-a).total_seconds()/60
whether the UTC dates agree|a.date()==b.date()`,{intro:"Two ISO timestamps contain fixed offsets from UTC."}),
 ts("For a count measure, summing adjacent hours preserves the total. Use non-overlapping intervals anchored at the first observation.","groups=[x[i:i+2] for i in range(0,len(x),2)]",`two-hour totals|[sum(g) for g in groups]
number of intervals|len(groups)
largest interval total|max(sum(g) for g in groups)
full series total|sum(x)`),
 ts("A persistence forecast uses only the most recent observation. Align it with the following hour before computing the error.","p=x[:-1]\ny=x[1:]",`one-step predictions|p
matching actual values|y
forecast for the next unseen hour|x[-1]
signed errors, actual minus prediction|[b-a for a,b in zip(p,y)]`),
 ts("Set aside the final two hours. A training mean must never include observations from that future window.","past=x[:-2]\ntest=x[-2:]",`training observations|past
test observations|test
mean of the training window|st.mean(past)
two forecasts using this fixed mean|[st.mean(past)]*2`),
 ts("Absolute error does not let positive and negative misses cancel. Compare it with signed bias for the persistence model.","e=[b-a for a,b in zip(x,x[1:])]",`absolute errors|[abs(t) for t in e]
mean absolute error|st.mean(map(abs,e))
mean signed error|st.mean(e)
largest absolute error|max(map(abs,e))`),
 ts("A prediction band covers an observation on either endpoint. Use the previous count plus or minus two and inspect missed hours.","ok=[abs(b-a)<=2 for a,b in zip(x,x[1:])]",`coverage flags|ok
number of covered hours|sum(ok)
fraction covered|sum(ok)/len(ok)
zero-based indices of missed target hours|[i+1 for i,b in enumerate(ok) if not b]`),
 ts("A repeating two-hour cycle may favour a lag of two. Compare both models over exactly the same target hours.","y=x[2:]\na=x[1:-1]\nb=x[:-2]\ndef loss(p):\n    return st.mean(abs(t-v) for t,v in zip(y,p))",`lag-two predictions|b
one-hour lag MAE|loss(a)
two-hour lag MAE|loss(b)
preferred lag with ties going to 1|1 if loss(a)<=loss(b) else 2`),
 ts("At each step predict from the previous three hours, then advance by one. Looking at the current target while building the window would leak its answer.","p=[st.mean(x[i-3:i]) for i in range(3,len(x))]\ny=x[3:]",`rolling predictions|p
matching observations|y
number of predictions|len(p)
mean absolute error over the backtest|st.mean(abs(a-b) for a,b in zip(p,y))`),
 ts("Estimate a band from earlier absolute errors and reserve the final target for a separate coverage check. Use the maximum observed training error as a classroom radius.","train=x[:-1]\nr=max(abs(a-b) for a,b in zip(train,train[1:]))\np=train[-1]",`radius|r
lower endpoint clipped to zero|max(0,p-r)
upper endpoint|p+r
whether the final observation is covered|abs(x[-1]-p)<=r`),
 ts("Choose the better lag on earlier hours, then predict the last hour once. Break ties in favour of lag one. Capacity is the forecast plus a two-seat buffer.","train=x[:-1]\ndef loss(lag):\n    return st.mean(abs(train[i]-train[i-lag]) for i in range(2,len(train)))\nlag=min([1,2],key=loss)\np=train[-lag]",`chosen lag|lag
last-hour prediction|p
buffered capacity|p+2
unserved demand floored at zero|max(0,x[-1]-p-2)`)
]
const weather=[
 [[800,25,1,340],[600,28,3,265],[0,20,0,0]],
 [[1000,35,0,360],[1100,30,2,350],[100,15,3,42]],
 [[300,15,4,148],[700,23,2,null],[850,20,2,350]],
 [[0,12,0,0],[400,18,2,null],[700,22,3,305],[1050,29,2,355]]
]
const heat="temp=[pvlib.temperature.faiman(g,a,w) for g,a,w,m in x]"
const power=heat+"\ndc=[pvlib.pvsystem.pvwatts_dc(row[0],t,500,-.004) for row,t in zip(x,temp)]"
const ac=power+"\nconverted=[p*.96 for p in dc]\nac=[min(350,p) for p in converted]"
const solar=(idea,pre,rows)=>unit(idea,weather,"import pvlib\n"+pre,rows,{runtime:"solar",intro:"Each half-hour record gives [irradiance in W/m², air °C, wind in m/s, measured AC watts or None]. Use Faiman temperature as a cell-temperature estimate, PVWatts DC at 500 W and −0.004 per °C, 96% conversion and a 350 W AC limit.",chart:true})
const yieldBank=[
 solar("Power samples and accumulated energy have different units. Keep nighttime zeroes when measuring the coverage of the weather feed.","g=[r[0] for r in x]",`irradiance readings|g
peak irradiance|max(g)
number of daylight samples|sum(t>0 for t in g)
total irradiation in Wh per square metre|sum(g)*.5`),
 solar("The Faiman model estimates module temperature from sunlight and cooling. Compare the baseline with identical weather and more wind.",heat,`modelled temperatures|temp
highest modelled temperature|max(temp)
rise over air temperature for every sample|[t-r[1] for t,r in zip(temp,x)]
temperature series if wind doubles|[pvlib.temperature.faiman(g,a,w*2) for g,a,w,m in x]`),
 solar("A negative coefficient reduces the modelled output above the reference temperature of 25 °C. Separate this effect from changing irradiance.",power,`temperature correction factors|[1-.004*(t-25) for t in temp]
uncorrected DC power at 25 °C|[g*.5 for g,a,w,m in x]
temperature-corrected DC watts|dc
largest corrected DC value|max(dc)`),
 solar("An inverter first converts DC power and then limits the result. Report the two losses separately.",ac,`unclipped converted power|converted
limited AC power|ac
conversion loss before clipping in watts|[p-q for p,q in zip(dc,converted)]
largest AC output|max(ac)`),
 solar("The area under a constant half-hour power sample is watts times 0.5 hours. Add energies across time before dividing by 1000.",ac,`energy in Wh per interval|[p*.5 for p in ac]
total energy in Wh|sum(ac)*.5
total energy in kWh|sum(ac)/2000
total sampled hours|len(ac)*.5`),
 solar("Assume four identical independent systems. Every panel has its own inverter, so scale the already limited output.",ac,`array AC series in watts|[4*p for p in ac]
peak array AC power|4*max(ac)
array energy in kWh|4*sum(ac)/2000
energy in kWh per installed kW of DC capacity|4*sum(ac)/2000/2`),
 solar("Clipping happens only above the AC limit. Compare actual limited energy with a hypothetical larger inverter at equal efficiency.",ac+"\nlost=[p-q for p,q in zip(converted,ac)]",`clipping loss series in watts|lost
number of clipped intervals|sum(t>0 for t in lost)
lost energy in Wh|sum(lost)*.5
peak loss in watts|max(lost)`),
 solar("Compare model and meter only when both are available. A missing reading is different from measured zero.",ac+"\nerrors=[r[3]-p for r,p in zip(x,ac) if r[3] is not None]",`meter minus model differences|errors
paired observation count|len(errors)
mean signed error|sum(errors)/len(errors)
mean absolute error|sum(map(abs,errors))/len(errors)`),
 solar("Flag every estimated interval. Fill missing meter values with the model result and leave all measured values untouched.",ac+"\nfilled=[p if r[3] is None else r[3] for r,p in zip(x,ac)]",`reconciled power series|filled
indices filled starting at zero|[i for i,r in enumerate(x) if r[3] is None]
observed fraction|sum(r[3] is not None for r in x)/len(x)
reconciled energy in Wh|sum(filled)*.5`),
 solar("Deliver a matched-window site report with modelled and metered energy, a paired difference and the fraction of readings available. Keep unpaired intervals out of the totals.",ac+"\npairs=[(p,r[3]) for r,p in zip(x,ac) if r[3] is not None]",`matched model energy in Wh|sum(p for p,m in pairs)*.5
meter energy in Wh|sum(m for p,m in pairs)*.5
meter minus model difference in Wh|sum(m-p for p,m in pairs)*.5
meter coverage fraction|len(pairs)/len(x)`)
]

const feeds=[
 [[[1,2],[2,4],[3,6]],[[4,8],[5,10]]],
 [[[0,1],[2,2],[4,3]],[[4,6],[7,8]]],
 [[[1,3],[1,3],[2,5]],[[1,3],[2,7.5],[2,5]]],
 [[[2,9],[4,7],[6,5]],[[9,1],[1,12]]]
]
const prod=(idea,pre,rows)=>unit(idea,feeds,"train,test=x\na=[v for v,y in train]\nb=[v for v,y in test]\n"+pre,rows,{intro:"x contains training rows then a separate monitoring window. Each row gives [input, observed target].",runtime:"ml",chart:true})
const fit="from sklearn.linear_model import LinearRegression\nmodel=LinearRegression().fit([[v] for v in a],[y for v,y in train])\np=model.predict([[v] for v in b]).tolist()"
const monitor=fit+"\ne=[abs(row[1]-pred) for row,pred in zip(test,p)]"
const mlBank=[
 prod("A serving feature must be available before the target exists. Keep feature columns and labels separate.","",`training input column as numbers|a
training targets|[r[1] for r in train]
serving input as one-column rows|[[v] for v in b]
count of future observations|len(test)`),
 prod("Fit a scaler on training features and reuse that same transformation for new observations. Values outside the old range can exceed one.","from sklearn.preprocessing import MinMaxScaler\ns=MinMaxScaler().fit([[v] for v in a])",`training minimum|min(a)
training maximum|max(a)
scaled training values as a flat list|s.transform([[v] for v in a]).ravel().tolist()
scaled future values as a flat list|s.transform([[v] for v in b]).ravel().tolist()`),
 prod("A linear model can see training targets only. Check its slope and intercept before looking at the held-out labels.",fit,`fitted slope|model.coef_[0]
fitted intercept|model.intercept_
number of training labels|len(train)
predictions on the monitoring window|p`),
 prod("A prediction error needs an independent label. Use absolute errors so positive and negative differences do not cancel.",monitor,`test predictions|p
absolute errors|e
mean absolute error|sum(e)/len(e)
maximum absolute error|max(e)`),
 prod("A release gate is a policy chosen in advance. Here require mean absolute error no more than one and worst error no more than two.",monitor,`MAE|sum(e)/len(e)
worst error|max(e)
whether mean error passes within tolerance|sum(e)/len(e)<=1.000001
whether both checks pass within tolerance|sum(e)/len(e)<=1.000001 and max(e)<=2.000001`),
 prod("Inspect changes in the inputs separately from accuracy. A shift in the average does not by itself prove a model failure.","from statistics import mean\nshift=mean(b)-mean(a)",`training input mean|mean(a)
monitoring input mean|mean(b)
signed change from training|shift
whether absolute change exceeds two|abs(shift)>2`),
 prod("A monitoring log should identify which model created each prediction. Use version v2 and a zero-based row ID for this release.",fit,`number of predictions|len(p)
version string for each prediction|["v2"]*len(p)
pairs of row index and prediction|list(enumerate(p))
triples containing version then index then prediction|[["v2",i,v] for i,v in enumerate(p)]`),
 prod("Detect departures from the training range. Flag the row for review without silently changing its value.","bad=[i for i,v in enumerate(b) if not min(a)<=v<=max(a)]",`out-of-range zero-based indices|bad
out-of-range values|[b[i] for i in bad]
fraction flagged|len(bad)/len(b)
whether every test row is outside the training range|len(bad)==len(b)`),
 prod("Run the previous model alongside the candidate. Restore the previous version when its MAE is strictly better. Here the old prediction is twice the input.",monitor+"\nold=[abs(2*v-y) for v,y in test]",`previous absolute errors|old
candidate absolute errors|e
previous MAE minus candidate MAE|(sum(old)-sum(e))/len(e)
whether to restore the older version, ignoring gaps below 0.000001|sum(old)/len(old)+1e-6<sum(e)/len(e)`),
 prod("Shadow a fitted model without replacing the live forecast. Promote only if its mean absolute error beats twice-input predictions by more than 0.1 and no new input is outside training range.",monitor+"\nold=sum(abs(2*v-y) for v,y in test)/len(test)\nnew=sum(e)/len(e)\nflagged=sum(not min(a)<=v<=max(a) for v in b)",`live MAE|old
shadow MAE|new
flagged input count|flagged
promotion decision|old-new>.1 and flagged==0`)
]
export const dataBanks={studio8:statsBank,studio9:forecasting,studio10:yieldBank,studio11:mlBank}

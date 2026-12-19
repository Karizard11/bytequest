import {unit} from "./field-unit"

const files=[
 "A,1,4,6\nB,2,6,5\nA,3,,7\nB,4,18,10\nA,5,8,8",
 "B,1,0,2\nA,2,0,1\nB,3,4,4\nA,4,2,3",
 "A,1,12,11\nA,2,,6\nB,3,5,4\nB,4,3,2\nA,5,4,6\nB,6,9,8"
].map(s=>"site,day,value,forecast\n"+s+"\n")
const csv=(idea,rows,q,pre="")=>({...unit(idea,files,"import pandas as pd\nd=pd.read_csv(x)\nv=d.value.dropna()"+(pre?"\n"+pre:""),rows,q),
 intro:"x is a temporary CSV path. Inspect the file below. d includes every row. v keeps observed values in day order. Return plain numbers or lists." ,demo:"import pandas as pd\ndef solve(x):\n    return list(pd.read_csv(x).columns)"})
const data=[
 csv("Read the header before counting. A missing measurement still belongs to a real row and a real station.",`row count|len(d)
number of recorded values|len(v)
sorted unique site names|sorted(d.site.unique())
missing value count|int(d.value.isna().sum())`,"A row has a site but no value. Which count still increases?|Rows|Observed values|Distinct measurements"),
 csv("The median resists a single extreme reading. Use twice the median as a simple review threshold, without deleting any records.",`median|v.median()
largest value|v.max()
list of readings strictly above twice the median|v[v>2*v.median()].tolist()
mean after excluding those readings|v[v<=2*v.median()].mean()`,"Should a value exactly twice the median be flagged here?|No|Yes|Only on day one"),
 csv("Range uses only the endpoints. Population variance uses every deviation from the mean with divisor N.",`range|v.max()-v.min()
mean|v.mean()
population variance|v.var(ddof=0)
population standard deviation|v.std(ddof=0)`,"What divisor does ddof=0 give for four values?|4|3|5"),
 csv("Group rows by site before aggregating. Size counts all rows while count on a column skips missing values.",`site names in sorted order|list(g.size().index)
row counts by sorted site|g.size().tolist()
observed counts by sorted site|g.count().tolist()
mean readings by sorted site|g.mean().tolist()`,"Which aggregation includes rows with missing values?|size|count on value|mean","g=d.groupby('site',sort=True).value"),
 csv("Keep a missing-value mask before replacing gaps with the median. Zero is a real observation.",`missing days|d.day[d.value.isna()].tolist()
median used for filling|v.median()
complete list after median fill|clean.tolist()
total after median fill|clean.sum()`,"Should a recorded zero be replaced?|No|Always|Only on site A","clean=d.value.fillna(v.median())"),
 csv("Dense ranking gives equal readings the same rank. The next distinct reading takes the next consecutive number.",`observations sorted ascending|sorted(v)
distinct values in ascending order|sorted(v.unique())
ascending dense ranks in original order|v.rank(method='dense').tolist()
number of top-ranked readings|int((v==v.max()).sum())`,"What ascending dense ranks fit 2, 2, 7?|1, 1, 2|1, 2, 3|1, 1, 3"),
 csv("A first difference compares consecutive observed readings. The first has no predecessor. A missing day can span more than one day.",`changes in order|delta.tolist()
largest rise (maximum change)|delta.max()
number of negative changes|int((delta<0).sum())
days ending a positive change|d.day.loc[delta[delta>0].index].tolist()`,"Readings go from 8 to 5. What is the change?|−3|3|13","delta=v.diff().dropna()"),
 csv("A trailing window only uses observations available at that point. Drop incomplete windows.",`two-reading means|v.rolling(2).mean().dropna().tolist()
three-reading sums|v.rolling(3).sum().dropna().tolist()
last three-reading mean|v.tail(3).mean()
last observation minus that mean|v.iloc[-1]-v.tail(3).mean()`,"How many complete windows of width 3 fit five readings?|3|5|2"),
 csv("Compare forecasts on the same rows as observations. Positive signed error here means the forecast was too high.",`signed errors in order|e.tolist()
mean absolute error|e.abs().mean()
mean squared error|(e**2).mean()
mean signed error|e.mean()`,"Forecast 7 versus actual 9 gives which signed error?|−2|2|16","e=(d.forecast-d.value).dropna()"),
 csv("A decision bulletin needs evidence and a rule. Flag a review if coverage is below 90 percent or mean absolute error exceeds two.",`coverage fraction|len(v)/len(d)
mean absolute forecast error|mae
days with absolute error over two|d.day[(d.forecast-d.value).abs()>2].tolist()
label review or publish|'review' if len(v)/len(d)<.9 or mae>2 else 'publish'`,"Coverage is 89 percent and error is zero. What is the decision?|review|publish|discard","mae=(d.forecast-d.value).abs().mean()")
]
const readings=[[[0,1],[1,3],[2,7],[4,5]],[[0,0],[2,2],[3,2],[6,4]],[[0,8],[1,6],[3,2],[5,1],[6,0]]]
const sci=(idea,rows,q,pre="")=>({...unit(idea,readings,"import numpy as np\na=np.array(x,dtype=float)\nt,v=a.T"+(pre?"\n"+pre:""),rows,q),intro:"x contains [hour, reading] rows. t holds hours and v holds measured values. Return finite values. NumPy arrays are accepted."})
const science=[
 sci("A matrix has two axes. A column follows one quantity over time and a row contains the two quantities at one instant.",`matrix dimensions|a.shape
last row|a[-1]
reading column|a[:,1]
column means|a.mean(axis=0)`,"Which NumPy slice selects the second column?|a[:,1]|a[1]|a[:,0]"),
 sci("A linear calibration first doubles the signal then subtracts one unit. Negative calibrated values are possible.",`doubled signal|v*2
calibrated signal|v*2-1
calibrated mean|(v*2-1).mean()
hours with negative calibrated values|t[v*2-1<0]`,"What does an input of zero become?|−1|0|−2"),
 sci("A difference is a change. A rate also accounts for unequal time intervals. Label it with the later timestamp.",`time gaps|np.diff(t)
value changes|np.diff(v)
rates per hour|np.diff(v)/np.diff(t)
ending hours of decreases|t[1:][np.diff(v)<0]`,"A change of 6 over 3 hours means which rate?|2 per hour|6 per hour|18 per hour"),
 sci("A labeled index lets you look up an hour even when sampling is irregular. Use the recorded times as the index.",`hour labels|s.index.tolist()
first reading|s.iloc[0]
values at or after hour 2|s.loc[2:].tolist()
first hour of maximum reading|s.idxmax()`,"Which pandas accessor uses hour labels?|loc|iloc|shape","import pandas as pd\ns=pd.Series(v,index=t)"),
 sci("Keep an audit of readings outside the accepted band before clipping them to the nearest boundary, inclusive of 1 and 6.",`outside hours|t[(v<1)|(v>6)]
clipped readings|np.clip(v,1,6)
number changed|np.sum((v<1)|(v>6))
signed total adjustment|(np.clip(v,1,6)-v).sum()`,"Which value replaces 8 in the clipped array?|6|1|0"),
 sci("Subtracting the mean centres a series. Dividing by population standard deviation expresses deviations on a common scale.",`mean|v.mean()
centred signal|v-v.mean()
population standard deviation|v.std()
standardised signal|(v-v.mean())/v.std()`,"What does a reading equal to the mean become after centring?|0|1|The mean"),
 sci("Linear interpolation draws a straight line between adjacent readings. It retains values already on the hourly grid.",`hour grid including last hour|grid
interpolated values on grid|np.interp(grid,t,v)
hours missing in the original|grid[~np.isin(grid,t)]
interpolated reading at hour 2|np.interp(2,t,v)`,"Readings 2 and 6 are two hours apart. What is the interpolated midpoint?|4|2|8","grid=np.arange(0,t[-1]+1)"),
 sci("A least squares line estimates a rate and an intercept. Residuals here are observations minus fitted values.",`slope|m
intercept|b
fitted values at recorded hours|m*t+b
residuals|v-(m*t+b)`,"A positive residual puts the observation where?|Above the line|Below the line|On the line","m,b=np.polyfit(t,v,1)"),
 sci("A pump rate in litres per hour becomes a volume when multiplied by elapsed hours. Trapezoids average the two endpoint rates.",`mean endpoint rates per interval|(v[1:]+v[:-1])/2
interval litres|vol
total litres|vol.sum()
cumulative litres after each interval|vol.cumsum()`,"A steady 3 L/h for 2 hours moves how much?|6 L|3 L|1.5 L","vol=(v[1:]+v[:-1])/2*np.diff(t)"),
 sci("A meter holding the previous kW reading until the next sample uses left rectangles. Compare this assumption with a linear ramp.",`held energy by interval|v[:-1]*np.diff(t)
total held kWh|np.dot(v[:-1],np.diff(t))
total ramp kWh|np.dot((v[1:]+v[:-1])/2,np.diff(t))
ramp total minus held total|np.dot(np.diff(v)/2,np.diff(t))`,"Which reading prices the whole interval in a left-hold model?|Earlier|Later|Average")
]
const samples=[
 [[1,2,3,4,5,6],[2,4,6,7,11,12],[7,8],[13,17]],
 [[0,1,2,3,4,5],[5,4,3,3,2,1],[6,7],[1,0]],
 [[2,3,4,5,6,7],[2,3,2,6,8,9],[8,9,10],[9,10,15]]
]
const mlUnit=(idea,rows,q,pre="")=>({...unit(idea,samples,"import numpy as np\ntrain,y,test,actual=map(np.array,x)\nX=train[:,None]\nZ=test[:,None]"+(pre?"\n"+pre:""),rows,q),intro:"x = [training feature, training targets, later feature, later targets]. Fit only on training data. X and Z are the two feature matrices. Use the specified estimator and default settings unless given."})
const regression="from sklearn.linear_model import LinearRegression\nmodel=LinearRegression().fit(X,y)\np=model.predict(Z)"
const ml=[
 mlUnit("Forecast a later target from its feature. Keep the later targets out of the training set to avoid leakage.",`number of training rows|len(y)
number of later rows|len(actual)
training matrix dimensions|X.shape
last training feature and first later feature|[train[-1],test[0]]`,"Which targets may be used when fitting?|Training only|Later only|All targets"),
 mlUnit("A mean baseline always predicts the training mean. Compare more complex forecasts with this simple result on the same later data.",`training mean|y.mean()
constant predictions|p
mean absolute error|np.abs(p-actual).mean()
root mean square error|np.sqrt(((p-actual)**2).mean())`,"Training targets 2 and 8 produce which constant?|5|8|6","from sklearn.dummy import DummyRegressor\np=DummyRegressor(strategy='mean').fit(X,y).predict(Z)"),
 mlUnit("Fit a standard scaler once on training rows. Later values use that same mean and scale even if their distribution has moved.",`learned feature mean|s.mean_[0]
learned scale|s.scale_[0]
flattened scaled training features|s.transform(X).ravel()
flattened scaled later features|s.transform(Z).ravel()`,"Which operation should you apply to held-out rows?|transform|fit|fit_transform","from sklearn.preprocessing import StandardScaler\ns=StandardScaler().fit(X)"),
 mlUnit("An ordinary least squares model learns a slope and intercept. Predict later demand before comparing with later observations.",`slope|model.coef_[0]
intercept|model.intercept_
later forecasts|p
forecast minus actual vector|p-actual`,"What does the intercept predict for a feature of zero?|Fitted target at zero|Feature mean|Slope",regression),
 mlUnit("Score both models with mean absolute error on identical held-out rows. Prefer the mean baseline on ties.",`linear MAE|a
baseline MAE|b
baseline MAE minus linear MAE|b-a
winner linear or mean|'linear' if a<b else 'mean'`,"Which MAE wins when comparing 2 and 5?|2|5|Both",regression+"\na=np.abs(p-actual).mean()\nb=np.abs(y.mean()-actual).mean()"),
 mlUnit("Predict an alert when the linear forecast reaches ten units. A false positive is a raised alert when the actual target is below ten.",`predicted alert flags|p>=10
actual alert flags|actual>=10
false positive count|np.sum((p>=10)&(actual<10))
missed alert count|np.sum((p<10)&(actual>=10))`,"A forecast of 10 and actual of 9 causes what?|False positive|Miss|True positive",regression),
 mlUnit("Use absolute forecast error as a monitoring signal. An error strictly above two units needs inspection. It cannot tell you the cause.",`absolute errors|e
worst error|e.max()
later feature values with errors over two|test[e>2]
fraction flagged|(e>2).mean()`,"Does error exactly 2 trigger review?|No|Yes|Always on a test row",regression+"\ne=np.abs(p-actual)"),
 mlUnit("TimeSeriesSplit expands its training window forward. Every validation row must follow the rows used to fit that fold.",`training sizes by fold|[len(a) for a,b in folds]
validation sizes by fold|[len(b) for a,b in folds]
first validation index of each fold|[b[0] for a,b in folds]
training target means by fold|[y[a].mean() for a,b in folds]`,"Can tomorrow’s target train yesterday’s validation forecast?|No|Yes|Only in fold two","from sklearn.model_selection import TimeSeriesSplit\nfolds=list(TimeSeriesSplit(n_splits=2).split(X))"),
 mlUnit("Segment by position to compare the earliest held-out row against the rest. Keep the sample counts beside the errors.",`first absolute error|e[0]
mean absolute error on remaining rows|e[1:].mean()
number of remaining rows|len(e)-1
remaining MAE minus first error|e[1:].mean()-e[0]`,"Why report segment size?|To expose tiny samples|To reduce error|To change predictions",regression+"\ne=np.abs(p-actual)"),
 mlUnit("Bundle scaling and linear regression into one fitted pipeline. Measure errors before rounding or clipping any forecasts.",`pipeline predictions|p
nonnegative forecasts|np.maximum(0,p)
raw mean absolute error|np.abs(p-actual).mean()
largest raw absolute error|np.abs(p-actual).max()`,"Where should scaling be fitted in a pipeline?|On training rows|On future rows|On predictions","from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LinearRegression\npipe=make_pipeline(StandardScaler(),LinearRegression()).fit(X,y)\np=pipe.predict(Z)")
]
const site=[["2025-06-21 12:00",25,0,800,20,1],["2025-12-21 09:00",30,90,500,29,3],["2025-03-21 16:00",15,270,250,24,2]]
const sun="ts=pd.DatetimeIndex([x[0]],tz='Africa/Johannesburg')\nloc=pvlib.location.Location(-26.2,28.04,'Africa/Johannesburg',1750)\npos=loc.get_solarposition(ts).iloc[0]\nz=pos.apparent_zenith\naz=pos.azimuth"
const heat="temp=pvlib.temperature.faiman(g,air,wind)"
const pv=(idea,rows,q,pre="")=>({...unit(idea,site,"import pandas as pd, numpy as np, pvlib\n_,tilt,direction,g,air,wind=x\n"+pre,rows,q),intro:"Johannesburg simulation. x = [local time, tilt °, panel azimuth °, measured plane irradiance W/m², air °C, wind m/s]. Use pvlib defaults with the setup below. Keep full precision."})
const solar=[
 pv("Apparent zenith is measured from overhead. Apparent elevation is measured from the horizon. Their sum is 90 degrees.",`apparent zenith|z
solar azimuth|az
apparent elevation|90-z
cosine of apparent zenith|np.cos(np.radians(z))`,"What is the zenith of a sun directly overhead?|0°|90°|180°",sun),
 pv("Local timestamps need a time zone before conversion to UTC. The instant stays fixed while the clock label changes.",`local hour|ts.hour[0]
UTC hour|ts.tz_convert('UTC').hour[0]
UTC offset in hours|ts[0].utcoffset().total_seconds()/3600
minutes since local midnight|ts.hour[0]*60+ts.minute[0]`,"What happens to the physical instant when converting to UTC?|It stays fixed|It advances two hours|It moves to midnight",sun),
 pv("Use a clear-sky model as a reference. Direct normal irradiance projects onto horizontal ground through the zenith cosine.",`clear GHI|s.ghi
clear DNI|s.dni
clear DHI|s.dhi
direct horizontal component|s.dni*np.cos(np.radians(z))`,"Which component is measured normal to the beam?|DNI|GHI|DHI",sun+"\ns=loc.get_clearsky(ts,model='ineichen',linke_turbidity=3).iloc[0]"),
 pv("Incidence is the angle between the sun and the panel normal. A negative projection gives no direct light on the front.",`incidence angle|a
projection cosine|np.cos(np.radians(a))
positive part of projection|max(0,np.cos(np.radians(a)))
incidence angle on a horizontal panel|z`,"Which incidence gives maximum beam projection?|0°|60°|90°",sun+"\na=pvlib.irradiance.aoi(tilt,direction,z,az)"),
 pv("A tilted panel sees part of the sky and part of the ground. This isotropic exercise assumes 0.2 albedo, 100 diffuse and 600 global horizontal W/m².",`sky view fraction|(1+c)/2
ground view fraction|(1-c)/2
sky diffuse on plane|100*(1+c)/2
ground reflected on plane|600*.2*(1-c)/2`,"What ground fraction does a horizontal upward panel see?|0|0.5|1","c=np.cos(np.radians(tilt))"),
 pv("Total plane irradiance combines direct, sky diffuse and ground reflected light. Compare modeled total against the supplied measurement.",`modeled direct|p['poa_direct']
modeled diffuse|p['poa_diffuse']
modeled global|p['poa_global']
modeled global minus measured|p['poa_global']-g`,"Which two components sum to plane global?|Direct and total diffuse|DNI and GHI|Sky and ground only",sun+"\np=pvlib.irradiance.get_total_irradiance(tilt,direction,z,az,700,600,100,albedo=.2)"),
 pv("The Faiman model estimates module temperature. Use it here as a cell temperature proxy. Wind removes heat from the module.",`Faiman temperature|temp
rise above ambient|temp-air
temperature with no wind|pvlib.temperature.faiman(g,air,0)
temperature with double wind|pvlib.temperature.faiman(g,air,2*wind)`,"At fixed irradiance what does stronger wind do here?|Reduces temperature|Increases temperature|Changes the tilt",heat),
 pv("PVWatts uses a temperature coefficient relative to 25 °C. A negative coefficient reduces output above that reference.",`temperature proxy|temp
DC watts at reference temperature|500*g/1000
DC watts at proxy temperature|dc
DC difference from reference|dc-500*g/1000`,"What happens to the correction at 25 °C?|It is zero|It doubles power|It removes all power",heat+"\ndc=pvlib.pvsystem.pvwatts_dc(g,temp,500,-.004)"),
 pv("Apply a constant 96 percent conversion efficiency before the 250 W AC limit. Only excess converted power counts as clipping.",`DC watts|dc
unlimited AC watts|dc*.96
delivered AC watts|min(250,dc*.96)
clipped watts|max(0,dc*.96-250)`,"Converted output is 280 W and limit 250 W. What is clipped?|30 W|250 W|280 W",heat+"\ndc=pvlib.pvsystem.pvwatts_dc(g,temp,500,-.004)"),
 pv("Each row stands for a half-hour at constant power. Multiply by interval hours, convert Wh to kWh and divide by 0.5 kW for specific yield.",`delivered AC watts|ac
interval Wh|ac*.5
interval kWh|ac*.5/1000
specific yield in kWh per kW|ac*.5/1000/.5`,"A 200 W output sustained for half an hour delivers what?|100 Wh|200 Wh|400 Wh",heat+"\ndc=pvlib.pvsystem.pvwatts_dc(g,temp,500,-.004)\nac=min(250,dc*.96)")
]
export const analysis={data,science,ml,solar}

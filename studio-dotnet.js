import {reportExercise} from "./report-fields"
import {groups,lab,instructions,rows} from "./series-lab"
import {runDotnet} from "./studio-csharp"

const cli=[
 ["System.Text.Json converts between typed data and JSON text. Trip has Port, Aboard and Day. Use JsonSerializer.Deserialize<Trip>(json)! on the supplied document.",`the decoded port~JsonSerializer.Deserialize<Trip>(json)!.Port
decoded passenger count~JsonSerializer.Deserialize<Trip>(json)!.Aboard
the JSON representation of the count~JsonSerializer.Serialize(trip.Aboard)
the date from the document~JsonSerializer.Deserialize<Trip>(json)!.Day`,"Which operation reads a Trip from JSON?","Deserialize","Serialize","WriteLine"],
 ["Read fields from the same record. Text length counts characters while Aboard is already an integer.",`port length~trip.Port.Length
port in uppercase~trip.Port.ToUpperInvariant()
port followed by a space and the count~trip.Port + " " + trip.Aboard
signed difference between limit and count~limit - trip.Aboard`,"Which member counts port characters?","Length","Aboard","Day"],
 ["Serialization should preserve field names and types. Compare a JSON string with the original text, including its quotation marks.",`JSON for the port~JsonSerializer.Serialize(trip.Port)
JSON for the complete Trip~JsonSerializer.Serialize(trip)
whether serializing trip recreates json exactly~JsonSerializer.Serialize(trip) == json
whether decoding json preserves the passenger count~JsonSerializer.Deserialize<Trip>(json)!.Aboard == trip.Aboard`,"Which value gains quotes in JSON?","Port","Aboard","An integer"],
 ["A missing note is null. Empty or whitespace-only notes are present yet unsuitable for display. Use ?? for absence and IsNullOrWhiteSpace for display.",`whether note is null~note == null
note or missing only when null~note ?? "missing"
whether note is missing or blank~string.IsNullOrWhiteSpace(note)
trimmed note or None for blank or absent~string.IsNullOrWhiteSpace(note) ? "None" : note!.Trim()`,"Does ?? replace whitespace?","No","Yes","Only one space"],
 ["A report should make invalid data visible. Clamp only the display calculation and keep a separate flag for rejected counts.",`count clamped between zero and limit~Math.Clamp(trip.Aboard,0,limit)
whether count lies outside the valid range~trip.Aboard < 0 || trip.Aboard > limit
number above the limit or zero~Math.Max(0,trip.Aboard-limit)
remaining seats after clamping~limit-Math.Clamp(trip.Aboard,0,limit)`,"Capacity is eight and nine appear. How many exceed the limit?","1","0","9"],
 ["Configuration and records have separate responsibilities. A configurable fare and capacity change calculations without changing the Trip.",`configured price~config.Price
configured capacity~config.Capacity
whether the count is above configured capacity~trip.Aboard > config.Capacity
revenue for nonnegative passengers capped at capacity~Math.Clamp(trip.Aboard,0,config.Capacity)*config.Price`,"What changes when only Price doubles?","Revenue","Capacity","Port"],
 ["DateOnly represents a calendar day. Parse the ISO date and compare DayNumber to calculate elapsed days without a time of day.",`year~DateOnly.Parse(trip.Day).Year
month number~DateOnly.Parse(trip.Day).Month
day of month~DateOnly.Parse(trip.Day).Day
days since 2024-01-01~DateOnly.Parse(trip.Day).DayNumber-DateOnly.Parse("2024-01-01").DayNumber`,"How many days separate 2024-02-28 and 2024-03-01?","2","1","3"],
 ["Inspect a sequence using a small prefix. Take handles shorter inputs. Sum combines the values after filtering.",`first two counts joined by commas~string.Join(",",counts.Take(2))
total after skipping the first count~counts.Skip(1).Sum()
number of positive entries~counts.Count(n=>n>0)
largest count~counts.Max()`,"How many values does Take(5) produce for a two-row input?","2","5","0"],
 ["Validate every row before adding it to a report. Zero is valid. Values above capacity and negative values need investigation.",`number of negative rows~counts.Count(n=>n<0)
number of over-capacity rows~counts.Count(n=>n>limit)
sum of valid counts~counts.Where(n=>n>=0 && n<=limit).Sum()
whether every count is valid~counts.All(n=>n>=0 && n<=limit)`,"Which count passes a zero-to-eight rule?","0","-1","9"],
 ["Combine a parsed record and configuration. Print a clear status even for invalid data. Keep date and numbers separate.",`uppercase port~trip.Port.ToUpperInvariant()
date as supplied~trip.Day
status invalid, full or open~trip.Aboard<0 || trip.Aboard>limit ? "invalid" : trip.Aboard==limit ? "full" : "open"
available seats or -1 for invalid~trip.Aboard<0 || trip.Aboard>limit ? -1 : limit-trip.Aboard`,"What availability sentinel represents a bad record?","-1","0","1"]
]
const api=[
 ["Configuration is read before building a minimal API. This exercise supplies a typed Settings object and a request. Endpoints run only in the exported kit.",`host from configuration~config.Host
configured capacity~config.Capacity
whether the port is above 1024~config.Port>1024
host and port joined by a colon~config.Host+":"+config.Port`,"Which setting identifies the listening port?","Port","Capacity","Host"],
 ["Order a local pipeline deliberately. An unknown route yields 404 before body validation. A recognized route with the wrong method yields 405.",`whether path equals /book~request.Path=="/book"
whether method is POST~request.Method=="POST"
whether both match~request.Path=="/book" && request.Method=="POST"
route status 404 for other paths, 405 for wrong methods, 200 on match~request.Path!="/book" ? 404 : request.Method!="POST" ? 405 : 200`,"Which status identifies a wrong method on a known route?","405","404","200"],
 ["Map request data to typed responses. TypedResults factories return result objects. Inspect StatusCode or Value before returning them from an endpoint.",`status of TypedResults.Ok with supplied party~TypedResults.Ok(request.Party).StatusCode
value in that OK response~TypedResults.Ok(request.Party).Value
status of TypedResults.NotFound()~TypedResults.NotFound().StatusCode
request path in uppercase~request.Path.ToUpperInvariant()`,"Which property carries the response payload?","Value","StatusCode","Path"],
 ["Distinguish invalid input from a valid request that does not fit. Assume a positive party is valid regardless of availability.",`whether party is positive~request.Party>0
whether it fits the current free seats and is positive~request.Party>0 && request.Party<=free
400 for nonpositive, 409 for too large, 200 otherwise~request.Party<=0 ? 400 : request.Party>free ? 409 : 200
remaining capacity after a successful request or unchanged on failure~request.Party>0 && request.Party<=free ? free-request.Party : free`,"Which status describes a valid but conflicting request?","409","400","200"],
 ["Use a loopback host for local testing. Construct a URL as plain text. No network request is sent from this exercise.",`whether host equals 127.0.0.1~config.Host=="127.0.0.1"
base URL using http, host and port~"http://"+config.Host+":"+config.Port
endpoint URL including request path~"http://"+config.Host+":"+config.Port+request.Path
method, one space and path~request.Method+" "+request.Path`,"What comes after the colon following the host?","Port number","Method","Party size"],
 ["A request DTO isolates the fields your endpoint accepts. Normalize the optional name before using it in a public receipt.",`whether Name is absent~request.Name==null
whether Name is blank or absent~string.IsNullOrWhiteSpace(request.Name)
trimmed Name or Guest if missing or blank~string.IsNullOrWhiteSpace(request.Name) ? "Guest" : request.Name!.Trim()
party serialized as JSON~JsonSerializer.Serialize(request.Party)`,"When should the fallback name be used?","Missing or blank","Any lowercase name","Every POST"],
 ["Inject current availability into a handler. A fixed capacity does not account for seats taken since configuration was loaded.",`occupied seats from config and free~config.Capacity-free
shortfall for party or zero~Math.Max(0,request.Party-free)
whether party fits capacity but not current free seats~request.Party<=config.Capacity && request.Party>free
positive amount that can be served, capped at free~Math.Clamp(request.Party,0,free)`,"Capacity 9 and free 2 imply how many occupied seats?","7","2","9"],
 ["Use typed results to distinguish success, malformed input and conflict. This lab reads their status codes. Native code can return them to the client.",`bad request status~TypedResults.BadRequest().StatusCode
conflict status~TypedResults.Conflict().StatusCode
no content status~TypedResults.NoContent().StatusCode
OK payload containing current availability~TypedResults.Ok(free).Value`,"Which result has status 204?","NoContent","BadRequest","Conflict"],
 ["Table-driven checks use varied counts. Count how many test requests exercise each branch before writing a live integration test.",`number of counts at or below zero~counts.Count(n=>n<=0)
number of positive counts that fit~counts.Count(n=>n>0 && n<=free)
number that exceed free~counts.Count(n=>n>free)
whether the exact free count appears~counts.Contains(free)`,"What does a test exactly at free exercise?","An inclusive boundary","A malformed request","An unknown path"],
 ["For a POST to /book, check the party only after matching path and method. A simulation cannot verify the real middleware. Use the downloaded server test too.",`whether the route and method match~request.Path=="/book" && request.Method=="POST"
whether a positive party fits~request.Party>0 && request.Party<=free
status in order 404 for path, 405 for method, 400 for party, 409 for capacity or 200~request.Path!="/book" ? 404 : request.Method!="POST" ? 405 : request.Party<=0 ? 400 : request.Party>free ? 409 : 200
number of seats debited on success or zero~request.Path=="/book" && request.Method=="POST" && request.Party>0 && request.Party<=free ? request.Party : 0`,"What must a rejected booking change?","Nothing","Capacity","The port"]
]
const linq=[
 ["Where filters records without changing their relative order. A predicate is a function returning true or false.",`number of positive bookings~tickets.Where(t=>t.People>0).Count()
number of zero bookings~tickets.Count(t=>t.People==0)
total people in positive bookings~tickets.Where(t=>t.People>0).Sum(t=>t.People)
whether any booking exceeds four~tickets.Any(t=>t.People>4)`,"Does Where reorder its input?","No","Yes","Only numbers"],
 ["GroupBy creates groups in first-seen key order. Each group has a Key and can itself be counted.",`number of port groups~tickets.GroupBy(t=>t.Port).Count()
first group key~tickets.GroupBy(t=>t.Port).First().Key
size of the first group~tickets.GroupBy(t=>t.Port).First().Count()
largest group size~tickets.GroupBy(t=>t.Port).Max(g=>g.Count())`,"Which property identifies a group?","Key","Value","PortId"],
 ["Projection changes the shape of a sequence. Distinct removes repeated labels, retaining their first occurrence in these LINQ-to-Objects examples.",`all ports joined by commas~string.Join(",",tickets.Select(t=>t.Port))
distinct labels joined by commas~string.Join(",",tickets.Select(t=>t.Port).Distinct())
uppercase first label~tickets.First().Port.ToUpperInvariant()
count of labels starting with B~tickets.Count(t=>t.Port.StartsWith("B"))`,"How many distinct labels remain from Bay, Bay, Hill?","2","3","1"],
 ["Aggregate over the right unit. Counting bookings is different from summing passengers. All sample inputs contain at least one row.",`total passengers~tickets.Sum(t=>t.People)
number of bookings~tickets.Count()
largest passenger count~tickets.Max(t=>t.People)
first port group passenger total~tickets.GroupBy(t=>t.Port).First().Sum(t=>t.People)`,"What adds a list of passenger counts?","Sum","Count","Any"],
 ["OrderBy is stable for equal keys. Select the leading item after sorting and keep the original sequence intact.",`port with most passengers on one ticket, first on ties~tickets.OrderByDescending(t=>t.People).First().Port
smallest passenger count~tickets.OrderBy(t=>t.People).First().People
sum of the top two ticket counts~tickets.OrderByDescending(t=>t.People).Take(2).Sum(t=>t.People)
original first label~tickets.First().Port`,"What preserves the original order of ties?","A stable sort","A sum","A count"],
 ["snapshot was materialized before the last ticket arrived. tickets now contains the new row. Compare each total with its earlier snapshot.",`number of earlier tickets~snapshot.Count()
number now~tickets.Count()
earlier total~snapshot.Sum(t=>t.People)
passengers added since the snapshot~tickets.Sum(t=>t.People)-snapshot.Sum(t=>t.People)`,"Which operation makes an immediate array snapshot?","ToArray","Where","Select"],
 ["Join each ticket to the matching port fare. An inner join leaves unmatched rows out. Multiply passengers by the corresponding price.",`number of matched tickets~tickets.Join(fares,t=>t.Port,f=>f.Port,(t,f)=>t.People).Count()
matched passenger count~tickets.Join(fares,t=>t.Port,f=>f.Port,(t,f)=>t.People).Sum()
total revenue~tickets.Join(fares,t=>t.Port,f=>f.Port,(t,f)=>t.People*f.Price).Sum()
matched port names in order joined by commas~string.Join(",",tickets.Join(fares,t=>t.Port,f=>f.Port,(t,f)=>t.Port))`,"Which rows survive an inner join?","Matching keys","Only absent keys","Every left row"],
 ["Optional notes can be null. Treat absent notes separately from intentional empty strings.",`number of missing notes~tickets.Count(t=>t.Note==null)
number of missing or whitespace notes~tickets.Count(t=>string.IsNullOrWhiteSpace(t.Note))
first note with missing replaced by None~tickets.First().Note ?? "None"
number of non-null notes~tickets.Count(t=>t.Note!=null)`,"Which operator substitutes only for null?","??","==","&&"],
 ["Materialize a filtered sequence when you plan to reuse it. Here all inputs are in memory. Real data sources may charge for each enumeration.",`number of positive tickets after materializing~tickets.Where(t=>t.People>0).ToArray().Length
sum of the same positive counts~tickets.Where(t=>t.People>0).ToArray().Sum(t=>t.People)
whether every row is nonnegative~tickets.All(t=>t.People>=0)
number of distinct counts~tickets.Select(t=>t.People).Distinct().Count()`,"Which operation reads a sequence into memory?","ToList","Where","OrderBy"],
 ["Reject empty tickets before grouping, sum by port and compute revenue using the matching fare. A port without a price needs investigation.",`positive ticket count~tickets.Count(t=>t.People>0)
number of ports with paying passengers~tickets.Where(t=>t.People>0).GroupBy(t=>t.Port).Count()
largest positive grouped passenger total~tickets.Where(t=>t.People>0).GroupBy(t=>t.Port).Max(g=>g.Sum(t=>t.People))
matched positive revenue~tickets.Where(t=>t.People>0).Join(fares,t=>t.Port,f=>f.Port,(t,f)=>t.People*f.Price).Sum()`,"Why inspect unmatched ports?","Their revenue is omitted","They are counted twice","They always have zero passengers"]
]


const datasets=[
 ["Bay",3,8,2,"2024-03-01"," Jo ","POST","/book",4],
 ["Hill",9,8,9,"2025-01-10",null,"GET","/book",1],
 ["East",-1,5,0,"2024-02-28","  ","POST","/other",5],
 ["Bay",4,4,5,"2026-04-02","Kay","POST","/book",1],
 ["Dock",0,6,-1,"2025-10-11","Lee","POST","/book",0],
 // Extra relay inputs include an exact fit and a valid party on the wrong path.
 ["Lake",2,7,3,"2024-02-29"," Li ","POST","/book",3],
 ["Hill",7,9,2,"2024-12-31","A","GET","/other",4]
]
const q=JSON.stringify
export function makeInput(id,i){
 const [Port,Aboard,limit,Party,Day,note,Method,Path,free]=datasets[i]
 const counts=[Party,0,-1,limit+1,free,2],array='int[] counts = {' + counts.join(",") + '};'
 if(id==="studio28"){
  const trip={Port,Aboard,Day},json=q(trip),config={Capacity:limit,Price:i+2}
  return [`var json = ${q(json)};
var trip = JsonSerializer.Deserialize<Trip>(json)!;
string? note = ${q(note)};
var config = new Settings(${limit},${config.Price});
var limit = config.Capacity;
${array}`,{trip,json,note,config,limit,counts}]
 }
 if(id==="studio29"){
  const config={Host:i%2?"localhost":"127.0.0.1",Port:i?8000+i:8080,Capacity:limit}
  const request={Path,Method,Party,Name:note}
  return [`var config = new Settings(${q(config.Host)},${config.Port},${limit});
var request = new Booking(${q(Path)},${q(Method)},${Party},${q(note)});
var free = ${free};
${array}`,{config,request,free,counts}]
 }
 const tickets=[[Port,Math.abs(Aboard),note],["Bay",i+1,null],[i%2?"Hill":"Bay",0,""],["Dock",3,"Jo"],[Port,2,"OK"]].map(([Port,People,Note])=>({Port,People,Note}))
 const fares=[{Port:"Bay",Price:3},{Port:"Hill",Price:2},{Port:"Dock",Price:4}]
 return [`var tickets = new[] { ${tickets.map(t=>"new Ticket("+[q(t.Port),t.People,q(t.Note)].join(",")+")").join(", ")} };
var snapshot = tickets.Take(tickets.Length-1).ToArray();
var fares = new[] { new Fare("Bay",3), new Fare("Hill",2), new Fare("Dock",4) };`,{tickets,snapshot:tickets.slice(0,-1),fares}]
}
export const declarations={
 studio28:"record Trip(string Port,int Aboard,string Day);\nrecord Settings(int Capacity,int Price);",
 studio29:"record Booking(string Path,string Method,int Party,string? Name);\nrecord Settings(string Host,int Port,int Capacity);",
 studio30:"record Ticket(string Port,int People,string? Note);\nrecord Fare(string Port,int Price);"
}
export const netImports="using System.Text.Json;\nusing Microsoft.AspNetCore.Http;\n"
export const netProject=`<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType><TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable>
    <EnableDefaultCompileItems>false</EnableDefaultCompileItems>
  </PropertyGroup>
  <ItemGroup><Compile Include="Program.cs" /><FrameworkReference Include="Microsoft.AspNetCore.App" /></ItemGroup>
</Project>`
export function nativeRun(replay,source,label){
 return replay.map(([setup,expected],i)=>`{
${setup}
var savedOutput = Console.Out;
using var buffer = new StringWriter();
Console.SetOut(buffer);
try {
${source}
} finally {
    Console.SetOut(savedOutput);
}
var actual = buffer.ToString().ReplaceLineEndings("\\n");
if (actual != ${q(expected+"\n")}) throw new Exception("${label} input ${i+1} returned " + actual);
}`).join("\n")
}
const solveInputs={
 studio28:["string json","Trip trip","string? note","Settings config","int limit","int[] counts"],
 studio29:["Settings config","Booking request","int free","int[] counts"],
 studio30:["Ticket[] tickets","Ticket[] snapshot","Fare[] fares"]
}
export function nativeSolution(id,replay,source,label,fields){
 if(fields&&/\breport\w+\s*=/.test(source))source+="\n"+fields.map(key=>"Console.WriteLine("+key+");").join("\n")
 const args=solveInputs[id]
 const call="Solve("+args.map(param=>param.split(" ")[1]).join(", ")+");"
 return "// Edit this function and run the checks again.\nstatic void Solve("+args.join(", ")+")\n{\n"+
  source.split("\n").map(line=>"    "+line).join("\n")+"\n}\n\n// One check per input\n"+nativeRun(replay,call,label)
}
export function netFiles(t,source){
 const id=t.spec.workshopId
 return {"Checks.csproj":netProject,"Program.cs":netImports+nativeSolution(id,t.spec.replay,source,id,t.spec.reportFields)+'\nConsole.WriteLine("All inputs passed");\n'+declarations[id],
 "Run tests.txt":"Use .NET 8 SDK. Run dotnet run --project Checks.csproj here. Edit Solve at the top of Program.cs to try a change across every dataset. The separate solution file is a copy. ASP.NET exercises test typed results locally. The Studio repair kit contains the HTTP server."}
}
export function dotnetLab(c,j,k){
 const [idea,text,...edge]=({studio28:cli,studio29:api,studio30:linq})[c.id][j]
 const parts=rows(text),ids=groups[k]
 const program=is=>is.map(i=>"Console.WriteLine("+parts[i][1]+");").join("\n")
 const answer=program(ids)
 const cases=k>=9?[0,1,2,3,4]:[0,1,2,4]
 const replay=cases.map(i=>{
  const [setup,fixture]=makeInput(c.id,i)
  return [setup,runDotnet(answer,fixture),fixture]
 })
 const probe=(c.id==='studio29'&&j===9?[2,3,0,1,3,2,1,3,0]:c.id==='studio30'&&j===5?[3,0,1,2,2,3,2,0,0]:[1,2,3,0,3,1,0,2,2])[k]??0
 const input=k%4
 const [setup,fixture]=makeInput(c.id,input)
 const shortage=c.id==="studio29"&&j===9&&k===8
 const sample=shortage?"Console.WriteLine(request.Party>free ? request.Party-free : 0);":program([probe])
 const forecast=["Trace the printed expression. Boolean results use True or False. Keep JSON quotes and omit surrounding spaces. An empty line is written (blank).\n"+setup+"\n"+sample,runDotnet(sample,fixture).trim()||"(blank)",idea]
 const report=ids.length>1&&k<10?reportExercise(c,j,ids,"C#",parts,program):null
 const draft=report?.program||program
 const goal="Build on your computer · .NET 8. The browser checks a C# subset with the declarations below. "+(report?.tip||"Write one Console.WriteLine expression per result in order. Use var for local calculations.")+" The download includes native checks.\n"+declarations[c.id]+"\n"+(report?.instructions||instructions(parts,ids))
 const [example,inputs]=makeInput(c.id,(input+1)%4)
 const index=k<9?probe:(ids.at(-1)+1)%4
 const expression=k<9?sample:program([index])
 const trace=(shortage?"Subtract free seats from the request only when it is too large. Otherwise the shortage is zero.":"Read "+parts[index][0]+".")+" For these inputs the line prints "+(runDotnet(expression,inputs).trim()||"(blank)")+"."
 const result=lab(c,j,k,{lang:"C#",ext:"cs",idea,answer:draft(ids),goal,title:parts[ids.at(-1)][0],sample:example+"\n"+expression,trace,
  start:k<8?(ids.length>1?draft(ids.slice(0,-1)):'Console.WriteLine("TODO");'):"",spec:{dotnet:true,reportFields:report?.fields,reportProbe:report?.probe,replay,prediction:k<9?{setup,sample,want:runDotnet(sample,fixture)}:null,blind:k>=9,workshopId:c.id},forecast,edge})
 if(report)result.guide.changes=[["Named values",report.example,"C# works out that 2 + 3 is an integer. var lets C# use that type for reportTotal. The checker can now read its value by name."]]
 return result
}

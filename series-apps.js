import {unit} from "./series-unit"
const groups=[[[0,4],[1,4],[4,4],[5,4]],[[1,0],[-1,2],[2,2]],[[3,2],[1,5],[0,0]],[[4,6],[-2,3],[6,6],[2,1]]]
const debug=(idea,pre,rows)=>unit(idea,groups,pre,rows,{kind:"debug",intro:"Each row is [party size, available seats]. Evaluate rows independently unless asked for a running total. A party must be positive and fit."})
const debugging=[
 debug("Shrink a failure to one input. A zero-size group exposing a missing lower bound can be easier to explain than a long list of bookings.","p,s=x[0]",`size of the first party|p
available seats in the first row|s
whether the first party fits if zero were mistakenly allowed|0<=p<=s
whether the first party is actually valid|0<p<=s`),
 debug("Evaluation order matters when several checks can fail. Reject nonpositive sizes before testing available space.","labels=['invalid' if p<=0 else 'full' if p>s else 'board' for p,s in x]",`decision for each row using invalid then full then board|labels
number marked invalid|labels.count("invalid")
number marked full|labels.count("full")
number marked board|labels.count("board")`),
 debug("A name assigned only in the success branch may be missing on a rejected booking. Give each row an explicit result before reading it.",`left=[]
for p,s in x:
    remaining=s
    if 0<p<=s:
        remaining=s-p
    left.append(remaining)`,`remaining seats after each decision|left
remaining seats for the final row|left[-1]
number of rows that end with no space|left.count(0)
total boarded passengers across independent rows|sum(s-v for (p,s),v in zip(x,left))`),
 debug("An exact fit belongs in the accepted group. A strict less-than guard can pass every test that avoids this boundary.","exact=[i for i,(p,s) in enumerate(x) if p==s and p>0]",`indices of positive exact fits starting at zero|exact
number of rejected exact fits under the strict upper limit|len(exact)
accepted sizes under the correct inclusive limit|[p for p,s in x if 0<p<=s]
accepted sizes under the incorrect strict limit|[p for p,s in x if 0<p<s]`),
 debug("A test must fail for the intended defect. Compare a rule that checks only available seats with the actual contract.","bad=[p<=s for p,s in x]\ngood=[0<p<=s for p,s in x]",`answers from the incomplete rule|bad
answers from the correct rule|good
indices where results disagree|[i for i in range(len(x)) if bad[i]!=good[i]]
whether the sample catches the fault|bad!=good`),
 debug("Record the expected result alongside the input so a future change can be checked without reconstructing the incident.","tests=[[p,s,0<p<=s] for p,s in x]",`test rows containing party then seats then expected Boolean|tests
count expecting acceptance|sum(t[2] for t in tests)
count expecting rejection|sum(not t[2] for t in tests)
whether the tests include both outcomes|len(set(t[2] for t in tests))==2`),
 debug("Compare a report with the actual behaviour. A rule that rejects every group of one is exposed only when there is room for that passenger.","fail=[i for i,(p,s) in enumerate(x) if p==1 and s>0]",`failing indices|fail
first failing index or -1|fail[0] if fail else -1
rows exposing this bug|[x[i] for i in fail]
number of rows unaffected|len(x)-len(fail)`),
 debug("A running total should survive the loop. Inspect the total before each iteration and check that rejected groups leave it unchanged.",`total=0
out=[]
for p,s in x:
    if 0<p<=s:
        total+=p
    out.append(total)`,`total after each group|out
final total|total
number of accepted parties|sum(0<p<=s for p,s in x)
total before the last group|out[-2]`),
 debug("A refactor is safe on the sample if both implementations agree on every case. Compare the original guard with rejecting only excess demand.","a=[0<p<=s for p,s in x]\nb=[not (p>s) for p,s in x]",`original answers|a
candidate answers|b
number of differences|sum(u!=v for u,v in zip(a,b))
whether both agree everywhere|a==b`),
 debug("Build a casebook for two regressions. Compare each faulty rule to the correct answers and report how many examples expose each bug.","good=[0<p<=s for p,s in x]\nzero=[0<=p<=s for p,s in x]\nupper=[0<p<s for p,s in x]",`expected Boolean list|good
cases detecting the zero-party bug as a count|sum(a!=b for a,b in zip(good,zero))
cases detecting the exact-fit bug as a count|sum(a!=b for a,b in zip(good,upper))
whether both bugs are detected|good!=zero and good!=upper`)
]
const files=[
 "ref,party\n A ,2\nB,3\nA,1\nC,0\n",
 "ref,party\nZ,1\n,4\nW,bad\n",
 'ref,party\n"Bay, East",3\nA,2\nB,-1\n',
 "ref,party\n R ,8\nr,2\nB,\nC,9\nD,4\n"
]
const load="import csv\nwith open(x,encoding='utf-8',newline='') as src:\n    rows=list(csv.DictReader(src))"
const clean=load+"\nitems=[[r['ref'].strip().upper(),r['party'].strip()] for r in rows]"
const valid=clean+"\ndef ok(pair):\n    key,n=pair\n    return bool(key) and n.isdecimal() and 1<=int(n)<=8\ngood=[[k,int(v)] for k,v in items if ok([k,v])]"
const dedup=valid+"\nby_id={}\nfor key,n in good:\n    by_id.setdefault(key,n)"
const csv=(idea,pre,rows)=>unit(idea,files,pre,rows,{kind:"data",intro:"x is a temporary UTF-8 CSV filename. Use csv.DictReader. A clean reference is stripped and uppercased. Accept only nonempty references with decimal party sizes from 1 through 8. Keep the first valid row when deduplicating."})
const automation=[
 csv("A list keeps input order and repetitions. A set answers a different question about distinct names. Read the file without altering it.",load+"\nkeys=[r['ref'] for r in rows]",`all unmodified reference strings|keys
total row count|len(rows)
distinct raw references in sorted order|sorted(set(keys))
first row as a dictionary of strings|rows[0]`),
 csv("Commas can belong inside a quoted name. Let the CSV parser interpret quoting before you look at individual fields.",load,`all party values as raw strings|[r["party"] for r in rows]
rows whose reference contains a comma as a count|sum("," in r["ref"] for r in rows)
last reference without trimming|rows[-1]["ref"]
all rows as raw reference and party pairs|[[r["ref"],r["party"]] for r in rows]`),
 csv("Normalize the key before comparing it. A trailing space or a different case should not create a second booking.",clean,`clean references|[r[0] for r in items]
cleaned pairs with sizes still stored as strings|items
number of empty cleaned references|sum(not r[0] for r in items)
number of distinct nonempty cleaned references|len({k for k,n in items if k})`),
 csv("A malformed row should not erase the rest of the batch. Filter each row separately before converting a party size.",valid,`valid pairs before deduplication|good
count accepted|len(good)
count rejected|len(rows)-len(good)
sum of valid sizes before deduplication|sum(r[1] for r in good)`),
 csv("Separate parsing problems from domain errors. Check for missing identifiers first, then nondecimal text and finally the size range.",clean+"\ndef classify(k,n):\n    if not k: return 'ref'\n    if not n.isdecimal(): return 'parse'\n    return 'ok' if 1<=int(n)<=8 else 'size'\nlabels=[classify(k,n) for k,n in items]",`per-row labels using ref, parse, size or ok|labels
parse failure count|labels.count("parse")
size failure count|labels.count("size")
one-based record numbers of all rejected rows, excluding the header|[i+1 for i,v in enumerate(labels) if v!="ok"]`),
 csv("A JSON array keeps ordering and represents party sizes as numbers. Round-trip the document before relying on the export.",valid+"\nimport json\ntext=json.dumps(good,separators=(',',':'))",`valid pairs|good
compact JSON text for those pairs|text
number of decoded rows|len(json.loads(text))
whether the decoded result equals the original list|json.loads(text)==good`),
 unit("Scan a temporary folder in alphabetical filename order. Ignore non-CSV files and collect the row counts without reading a file twice.",files.map((v,i)=>({"morning.csv":v,"evening.csv":files[(i+1)%4],"notes.txt":"not tabular"})),`import csv,os
names=sorted(n for n in os.listdir(x) if n.endswith(".csv"))
counts=[]
for name in names:
    with open(os.path.join(x,name),encoding="utf-8",newline="") as src:
        counts.append(len(list(csv.DictReader(src))))`,`sorted CSV filenames|names
row counts excluding headers in that order|counts
total record count|sum(counts)
number of filenames skipped|len(os.listdir(x))-len(names)`,{kind:"folder",intro:"x is the path of a temporary folder. The fixture gives filenames and contents."}),
 csv("Replaying a file should leave the ledger unchanged. Insert a key only on its first valid appearance.",dedup,`unique booking dictionary|by_id
reference keys in insertion order|list(by_id)
number of repeated valid rows|len(good)-len(by_id)
passenger total after deduplication|sum(by_id.values())`),
 csv("Return a rejection report that a human can follow back to the source. CSV line numbers start at two because line one is the header.",valid+"\nerrors=[[i+2,k] for i,(k,n) in enumerate(items) if not ok([k,n])]",`line number and clean reference for each rejected record|errors
line numbers only|[r[0] for r in errors]
total rejected|len(errors)
whether every row passed|not errors`),
 csv("Finish the importer with a simple reconciliation. The input count equals unique accepted rows plus repeated valid rows plus rejected rows.",dedup,`unique reference-to-size dictionary|by_id
sum of booked passenger counts|sum(by_id.values())
number of invalid records|len(items)-len(good)
number of repeated valid records|len(good)-len(by_id)`)
]

const traffic=[
 [["POST","A",2],["GET","A",0],["POST","A",3]],
 [["GET","X",0],["POST","Y",0],["DELETE","X",0]],
 [["POST","B",4],["POST","C",1],["GET","C",0],["POST","K",0]],
 [["POST","",2],["POST","D",8],["POST","D",8],["POST","E",9],["GET","D",0]]
]
const handler=(idea,pre,rows)=>unit(idea,traffic,pre,rows,{intro:"This local Python request harness supplies x as an ordered list of [method, reference, seats]. Each run starts with empty storage. A valid write is POST with a nonempty reference and 1 to 8 seats."})
const writes="posts=[(k,n) for method,k,n in x if method=='POST']\nvalid=[(k,n) for k,n in posts if k and 1<=n<=8]"
const saved=writes+"\nstore={}\nfor k,n in valid:\n    store.setdefault(k,n)"
const session=`store={}
statuses=[]
bodies=[]
for method,k,n in x:
    if method=="GET":
        code,body=(200,store[k]) if k in store else (404,None)
    elif method!="POST":
        code,body=405,None
    elif not k or not 1<=n<=8:
        code,body=400,None
    elif k in store:
        code,body=409,store[k]
    else:
        store[k]=n
        code,body=201,n
    statuses.append(code)
    bodies.append(body)`
const fullstack=[
 handler("Separate the method from the data at the service boundary. A read asks for information. A write can change the stored booking.","methods=[r[0] for r in x]",`method names in order|methods
references requested by GET|[k for m,k,n in x if m=="GET"]
number of POST requests|methods.count("POST")
methods other than GET and POST in request order|[m for m in methods if m not in ("GET","POST")]`),
 handler("Validate again on the server even if a form already checked the input. A missing reference or unsupported quantity must leave storage untouched.",writes,`all submitted references in POST order|[k for k,n in posts]
valid write pairs|valid
invalid write count|len(posts)-len(valid)
seat total requested by valid writes including retries|sum(n for k,n in valid)`),
 handler("Separate route support from input validity. Use 405 for unsupported methods and 400 for malformed writes. Mark every other request 200 for this routing exercise only.",`def status(m,k,n):
    if m not in ("GET","POST"): return 405
    if m=="POST" and (not k or not 1<=n<=8): return 400
    return 200
codes=[status(*row) for row in x]`,`status sequence|codes
number routed successfully|codes.count(200)
number of invalid writes|codes.count(400)
number of unsupported methods|codes.count(405)`),
 handler("For a repeated reference the first valid write wins. A second request should never silently replace the accepted seat count.",saved,`final booking dictionary|store
accepted unique keys in insertion order|list(store)
duplicate valid write count|len(valid)-len(store)
total reserved seats|sum(store.values())`),
 handler("Keep statement text and values separate. Here you prepare a list of bind parameters for the SQLite kit. The in-game exercise does not execute SQL.",writes+'\nsql="INSERT INTO booking(code,party) VALUES (?,?)"',`statement text with two placeholders exactly as in the example|sql
list of positional argument pairs for valid writes|valid
number of prepared executions|len(valid)
one pair of statement and argument list per valid write|[[sql,[k,n]] for k,n in valid]`),
 handler("A read sees only the entries stored before that request. An unknown reference returns 404 and no body. Duplicate POST returns 409 with the saved count.",session,`GET status codes only|[s for r,s in zip(x,statuses) if r[0]=="GET"]
GET bodies using None for missing records|[b for r,b in zip(x,bodies) if r[0]=="GET"]
number of successful reads|statuses.count(200)
final storage|store`),
 unit("A stale client must refetch before writing. Each accepted update increments the server version. Rejected requests cannot change the value.",[[[1,4],[1,2],[2,3]],[[2,3]],[[1,2],[2,1],[3,5]],[[0,1],[1,3],[1,6]]],`version=1
value=0
codes=[]
for proposed,n in x:
    if proposed==version:
        value=n
        version+=1
        codes.append(200)
    else:
        codes.append(409)`,`response status codes|codes
final server version|version
last accepted value or zero|value
number of conflicts|codes.count(409)`,{intro:"x holds [expected version, new value] edits. Start at version 1 with value zero. Accept a matching version with 200 and return 409 otherwise."}),
 handler("An offline form can retain the most recent valid edit per reference until reconnection. Compare that with the server policy of preserving the first write.",saved+"\nqueue=dict(valid)",`queued last values by key|queue
first-write storage by key|store
keys where the queued and saved counts differ in insertion order|[k for k in queue if queue[k]!=store[k]]
number of edits consolidated|len(valid)-len(queue)`),
 handler("Follow the response stream. Successful reads return 200 and new writes 201. Unknown reads return 404, duplicate writes 409, invalid writes 400 and other methods 405.",session,`response codes for every request|statuses
indices of failures starting at zero|[i for i,s in enumerate(statuses) if s>=400]
number of created bookings|statuses.count(201)
number of successful reads|statuses.count(200)`),
 handler("Implement the round trip. GET returns 200 and the saved count or 404 and None. Other than GET or POST use 405. POST checks validity first (400), returns 409 with the saved count on duplicate, and otherwise saves with 201. Successful writes return the count. Errors other than a conflict use None.",session,`all response statuses|statuses
all response bodies|bodies
final booking dictionary|store
total reserved seats|sum(store.values())`)
]
const requests=[
 {path:"/departures/",method:"GET",query:{port:"East"},form:{}},
 {path:"/departures/",method:"GET",query:{},form:{}},
 {path:"/book/",method:"POST",query:{port:" Bay "},form:{party:"3",name:" Jo "}},
 {path:"/book/",method:"POST",query:{},form:{party:"0",name:""}}
]
const view=(idea,pre,rows)=>unit(idea,requests,pre,rows,{intro:"Model the Python behind a Django view. x has path, method, query and form. Use x['query'].get('port','Harbor').strip() for the port. This exercise runs plain Python. Export your solution for a Django RequestFactory test."})
const port="port=x['query'].get('port','Harbor').strip()"
const form=port+"\nfields=x['form']\nname=fields.get('name','').strip()\nsize=fields.get('party','')\nvalid=bool(name) and size.isdecimal() and 1<=int(size)<=8"
const django=[
 view("Django path patterns in the project omit the initial slash. Keep a trailing slash if the route requires it.","pattern=x['path'].lstrip('/')",`route pattern without the first slash|pattern
whether the request targets departures|pattern=="departures/"
whether the request targets booking|pattern=="book/"
path components excluding empty strings|[p for p in pattern.split("/") if p]`),
 view("Query parameters are optional. Distinguish a supplied port from a fallback before trimming the value.",port,`whether port is present|"port" in x["query"]
port after fallback and trimming|port
port in uppercase|port.upper()
length of the trimmed value|len(port)`),
 view("A response has a status and a body. In this preview endpoint a GET returns 200, other methods return 405.",port+"\nok=x['method']=='GET'",`whether the method is allowed|ok
HTTP status|200 if ok else 405
body containing port and time 18:00 on success, otherwise an empty dictionary|{ "port": port, "time": "18:00" } if ok else {}
header value for the allowed method as text|"GET"`),
 view("A route stores a callable and invokes it with the current request. Calling the function while building the route would lose the request.",`def departures(r):return 'list'
def booking(r):return 'form'
routes={'/departures/':departures,'/book/':booking}
handler=routes[x['path']]`,`name of selected function|handler.__name__
whether the selected object can be called|callable(handler)
result from calling it with x|handler(x)
number of registered routes|len(routes)`),
 view("Check local development configuration before starting the server. This preview prepares a local test URL without opening a port.",port+"\nfrom urllib.parse import urlencode\nquery=urlencode({'port':port})",`encoded query with just the port field|query
path with the normalized query|x["path"]+"?"+query
complete local URL on http://127.0.0.1:8000 with query|"http://127.0.0.1:8000"+x["path"]+"?"+query
method to replay|x["method"]`),
 view("Pass values into a template context. Escape a display string once at the rendering boundary. Django templates normally do this automatically.",port+"\nfrom html import escape\ntitle=port+' & Pier'",`template context with just a port key|{ "port": port }
heading with the port followed by a space and & Pier|title
escaped heading text|escape(title)
heading inside an h1 tag with escaped text|"<h1>"+escape(title)+"</h1>"`),
 view("Before saving a model, map only expected fields. This preview builds a plain dictionary, leaving real persistence to the database course.",form,`trimmed name|name
numeric party or zero for absent or nondecimal text|int(size) if size.isdecimal() else 0
whether both fields pass validation|valid
dictionary of name and integer party when valid, otherwise an empty dictionary|{ "name": name, "party": int(size) } if valid else {}`),
 view("Validate name and group size independently so a user can fix both in one pass. The group must be one to eight.",form+"\nerrors=[]\nif not name: errors.append('name')\nif not size.isdecimal() or not 1<=int(size)<=8: errors.append('party')",`error field names in name then party order|errors
number of problems|len(errors)
whether it is valid|valid
whether an invalid POST needs redisplay|x["method"]=="POST" and not valid`),
 view("An integration test checks routing, input handling and the response together. Use 200 for a timetable, 201 for a valid booking and 400 for invalid input.",form+"\nbooking=x['path']=='/book/'\nstatus=(201 if valid else 400) if booking else 200",`whether the booking route is selected|booking
response status|status
whether the response succeeded|status<400
whether a new booking is permitted|status==201`),
 view("Deliver the booking desk contract. Timetable GET returns 200 with the port and 18:00. Booking POST requires a trimmed nonempty name and a decimal group from one to eight. Return 201 on success and 400 otherwise.",form+`
if x['path']=='/departures/':
    code,body=200,{'port':port,'time':'18:00'}
elif valid:
    code,body=201,{'name':name,'party':int(size)}
else:
    code,body=400,{}`,`response status|code
response body with port and time, name and integer party, or empty dictionary on error|body
whether to show a booking confirmation|code==201
whether to redisplay errors|code>=400`)
]
export const appBanks={studio1:debugging,studio4:automation,studio5:fullstack,studio15:django}

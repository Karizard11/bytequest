import {unit} from "./series-unit"

const calls=[
 ["bay","GET","/seats",{"aboard":"3"}],
 ["port","POST","/seats",{"aboard":"9"}],
 ["pier","GET","/seats",{"aboard":"many"}],
 ["hill","GET","/late",{}]
]
const app='from flask import Flask, request, jsonify\nname,method,path,args=x\napp=Flask(name, root_path="/tmp", static_folder=None)'
const route='@app.get("/seats")\ndef seats():\n    return jsonify(service=app.name)'
const read='with app.test_request_context(path, method=method, query_string=args):\n    raw=request.args.get("aboard")\n    n=request.args.get("aboard",type=int)'
const client='reply=app.test_client().open(path,method=method,query_string=args)'
const views=`@app.get("/seats")
def seats():
    n=request.args.get("aboard",type=int)
    if n is None or not 0<=n<=8:
        return jsonify(error="count"),400
    return jsonify(free=8-n)`
const flask=(idea,source,rows)=>unit(idea,calls,source,rows,{runtime:"flask",intro:"Use Flask offline. x gives [app name, method, path, query dictionary]. Build Flask(name, root_path='/tmp', static_folder=None). Do not start a server. Use test_request_context or test_client for requests."})
const services=[
 flask("Flask uses the import name to identify the application. An explicit root path lets this exercise use a virtual folder.",app,`application name|app.name
application name in uppercase|app.name.upper()
configured root path|app.root_path
whether a static folder is enabled|app.static_folder is not None`),
 flask("Register GET /seats with an endpoint called seats returning JSON with a service key equal to the application name. Flask adds HEAD and OPTIONS automatically.",[app,route,client].join("\n"),`response status code|reply.status_code
registered URL rules as strings|[r.rule for r in app.url_map.iter_rules()]
whether this request returned JSON|reply.is_json
service name from a successful response, otherwise an empty string|(reply.get_json(silent=True) or {}).get("service","")`),
 flask("Read the aboard argument as text and as an integer. An invalid conversion gives the default, None. A missing field has no raw value.",app+"\n"+read,`raw value or None|raw
converted integer or None|n
whether the field was supplied|raw is not None
whether conversion failed for supplied text|raw is not None and n is None`),
 flask("Separate parsing from the business rule. A count is valid only if it is an integer from zero through eight.",app+"\n"+read+"\nvalid=n is not None and 0<=n<=8",`whether the count is valid|valid
reason string missing, malformed, range or ok|"missing" if raw is None else "malformed" if n is None else "range" if not valid else "ok"
status 200 for valid input or 400 otherwise|200 if valid else 400
list containing aboard only on failure|[] if valid else ["aboard"]`),
 flask("Capacity is eight. Never display a negative number of places. This exercise computes the response for the query independently of routing.",app+"\n"+read+"\nfree=8-n if n is not None and 0<=n<=8 else None",`free seats or None for invalid input|free
whether the boat is exactly full|free==0
success dictionary with free or an error key with value count|{ "free": free } if free is not None else { "error": "count" }
formatted availability as N free or invalid|str(free)+" free" if free is not None else "invalid"`),
 flask("A factory creates independent applications. Create two using the supplied name and the name with -test appended. Set TESTING only on the second. Set CAPACITY to eight on the first and three on the second.",`from flask import Flask
def create(name,testing):
    service=Flask(name,root_path="/tmp",static_folder=None)
    service.config.update(TESTING=testing,CAPACITY=3 if testing else 8)
    return service
a,b=create(x[0],False),create(x[0]+"-test",True)`,`names of both apps in order|[a.name,b.name]
testing flags in order|[a.testing,b.testing]
first capacity after configuring the second|a.config["CAPACITY"]
whether the config objects are identical|a.config is b.config`),
 flask("Register a Blueprint named boarding at /v1. Its GET /seats endpoint is called seats. Build a URL with the supplied query dictionary in a request context.",app+`
from flask import Blueprint,url_for
bp=Blueprint("boarding",name,root_path="/tmp")
@bp.get("/seats")
def seats():return "ok"
app.register_blueprint(bp,url_prefix="/v1")
with app.test_request_context():
    url=url_for("boarding.seats",**args)`,`names of registered blueprints|list(app.blueprints)
qualified endpoint string|next(app.url_map.iter_rules()).endpoint
built URL with any query arguments|url
whether supplied path equals the complete registered path without query|path==url.split("?")[0]`),
 flask("Return JSON with service equal to the app name on GET /seats. Add a 404 handler returning JSON with missing equal to the requested path. Leave method errors at Flask defaults.",[app,route,'@app.errorhandler(404)\ndef missing(e):return jsonify(missing=request.path),404',client].join("\n"),`status code for this request|reply.status_code
JSON object or None for non-JSON|reply.get_json(silent=True)
whether the path was missing|reply.status_code==404
whether the problem was the method|reply.status_code==405`),
 flask("Exercise GET /seats with a test client. Require an integer aboard from 0 through 8. Return JSON with free or status 400 with error equal to count. Also test the boundary aboard=8.",[app,views,client,'full=app.test_client().get("/seats?aboard=8")'].join("\n"),`status for supplied request|reply.status_code
JSON dictionary or None for supplied request|reply.get_json(silent=True)
free places on the boundary request|full.json["free"]
whether both requests succeeded|reply.status_code==full.status_code==200`),
 flask("Build GET /seats. Valid aboard values are integers from 0 to 8. Return JSON with free, or status 400 with error equal to count. Keep Flask defaults for unknown paths and methods.",[app,views,client].join("\n"),`application name|app.name
response status|reply.status_code
response JSON or None|reply.get_json(silent=True)
whether the response has a JSON content type|reply.is_json`)
]

const payloads=[{party:5,port:"Bay",capacity:8},{party:9,port:"Hill",capacity:5},{party:0,port:"Dock",capacity:8},{port:"East",capacity:4}]
const typed=`from pydantic import BaseModel,Field,ValidationError
class Booking(BaseModel):
    port:str
    party:int=Field(gt=0)
try:
    b=Booking(**x)
    errors=[]
except ValidationError as exc:
    b=None
    errors=exc.errors()`
const service=`from fastapi import FastAPI
from pydantic import BaseModel,Field
app=FastAPI(title=x["port"])
class Booking(BaseModel):
    party:int=Field(gt=0)
class Receipt(BaseModel):
    fits:bool
@app.post("/check",response_model=Receipt)
def check(item:Booking):
    return { "fits": item.party<=x["capacity"] }
schema=app.openapi()
op=schema["paths"]["/check"]["post"]`
const api=(idea,pre,rows)=>unit(idea,payloads,pre,rows,{runtime:"fastapi",intro:"Use FastAPI and Pydantic v2 locally. x supplies port and capacity, and may include party. A valid party is a positive integer. Inspect the schema or call a function directly. No HTTP server is started."})
const endpoints=[
 api("Declare Booking with required port as str and party as int in that order. Allow Pydantic's default handling of extra fields. This first schema only checks types and presence.",typed.replace("=Field(gt=0)",""),`list of declared field names|list(Booking.model_fields)
whether the payload parsed|b is not None
serialized model or empty dictionary on failure|b.model_dump() if b else {}
list of keys not declared on the model|sorted(set(x)-set(Booking.model_fields))`),
 api("Use Field(gt=0) on the required integer party. Distinguish a missing value from one below the minimum.",typed,`list of error types|[e["type"] for e in errors]
invalid field names in error order|[e["loc"][0] for e in errors]
accepted party size or None|b.party if b else None
whether a valid request exceeds capacity|bool(b and b.party>x["capacity"])`),
 api("Construct Receipt with bool fits and str port. A party fits when present, positive and no larger than capacity. Validate the response separately from the request.",`from pydantic import BaseModel
class Receipt(BaseModel):
    fits:bool
    port:str
r=Receipt(port=x["port"],fits=0<x.get("party",0)<=x["capacity"])`,`serialized receipt dictionary|r.model_dump()
fits flag|r.fits
response field names in declaration order|list(Receipt.model_fields)
JSON schema type for fits|Receipt.model_json_schema()["properties"]["fits"]["type"]`),
 api("Register POST /check with a required Booking body and Receipt response. Booking contains party. Receipt contains fits. Follow the requestBody entry in the generated OpenAPI document.",service+'\nbody=op["requestBody"]',`whether the body is required|body["required"]
accepted body content types|list(body["content"])
name at the end of the body schema reference|body["content"]["application/json"]["schema"]["$ref"].split("/")[-1]
registered methods at /check|list(schema["paths"]["/check"])`),
 api("Validation decides whether to process a request. Capacity decides whether a valid party fits. A declined request must leave capacity untouched.",typed+'\nok=bool(b and b.party<=x["capacity"])',`whether booking succeeds|ok
capacity left after the attempt|x["capacity"]-(b.party if ok else 0)
response code 422 for invalid, 409 for full or 201 for accepted|422 if not b else 201 if ok else 409
accepted port or None|b.port if ok else None`),
 api("Make capacity an injected dependency. Use Depends(capacity) in a GET /free handler that subtracts the requested party. Call the handler with the dependency supplied explicitly, clamping the result at zero.",`from fastapi import FastAPI, Depends
app=FastAPI()
def capacity():return x["capacity"]
@app.get("/free")
def free(limit:int=Depends(capacity)):
    return max(0,limit-x.get("party",0))
route=app.routes[-1]`,`name of the first dependency callable|route.dependant.dependencies[0].call.__name__
reported free places|free(capacity())
reported free places with an override of 2|free(2)
number of query parameters exposed by this handler|len(app.openapi()["paths"]["/free"]["get"].get("parameters",[]))`),
 api("Use HTTPException to represent a capacity conflict. Validation failures use 422. Return 201 only after accepting the request. Keep the public detail short.",typed+`
from fastapi import HTTPException
try:
    if not b:raise HTTPException(422,"invalid")
    if b.party>x["capacity"]:raise HTTPException(409,"full")
    status,detail=201,"booked"
except HTTPException as exc:
    status,detail=exc.status_code,exc.detail`,`HTTP status|status
detail as invalid, full or booked|detail
whether the status is in the success range|200<=status<300
dictionary with status and detail|{ "status": status, "detail": detail }`),
 api("Set the app title to port. Register POST /check with required Booking body containing party and response_model Receipt containing fits. Read the success and validation schemas from OpenAPI.",service,`generated API title|schema["info"]["title"]
sorted response codes as strings|sorted(op["responses"])
name at the end of the 200 JSON schema reference|op["responses"]["200"]["content"]["application/json"]["schema"]["$ref"].split("/")[-1]
default interactive documentation path|app.docs_url`),
 api("Replay two callers who first read the same capacity. Each requests the same party size. Compare their stale decisions with a serialized check and debit. Treat invalid parties as declined.",typed+`
left=x["capacity"]
stale=bool(b and b.party<=left)
accepted=[]
for _ in range(2):
    ok=bool(b and b.party<=left)
    if ok:left-=b.party
    accepted.append(ok)`,`two decisions from the stale read|[stale,stale]
two serialized decisions|accepted
remaining seats after serialized requests|left
number of requests that would be accepted only with stale data|2*int(stale)-sum(accepted)`),
 api("Use a Booking schema with port and positive party. A missing or invalid party gives 422. A valid check returns 200 even if no space is available. Serialize Receipt with fits and remaining, subtracting seats only on success.",typed+`
class Receipt(BaseModel):
    fits:bool
    remaining:int
fits=bool(b and b.party<=x["capacity"])
r=Receipt(fits=fits,remaining=x["capacity"]-(b.party if fits else 0))`,`status code|200 if b else 422
receipt dictionary or empty dictionary for invalid input|r.model_dump() if b else {}
names of invalid fields|[e["loc"][0] for e in errors]
unchanged or updated remaining capacity|r.remaining`)
]
export const serverBanks={studio16:services,studio17:endpoints}

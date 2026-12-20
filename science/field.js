// Executed inside the existing offline Pyodide worker. Every call gets fresh
// globals, inputs and event storage. No device or socket is opened.
import {portfolioPython} from "../portfolio-runtime"
export const fieldPython=portfolioPython+String.raw`
def _field_call(lab, source, raw, trace=False):
    import sys, json, io, copy, contextlib, tempfile, os
    kind=lab["kind"]
    events=[]
    env={"__name__":"__main__"}
    def emit(*v):
        if len(events)<60:events.append(list(v))
    def crc(data):
        value=65535
        for b in data:
            value ^= b
            for _ in range(8):
                value=(value>>1)^(0xA001 if value&1 else 0)
        return [value&255,value>>8]
    class Bus:
        def read(self, address, register):
            emit("START",address*2,"ACK" if address==x[0] else "NACK")
            if address!=x[0]:
                emit("STOP")
                return None
            emit("REG",register,"RESTART",address*2+1,"ACK")
            v=x[1][register] if 0<=register<len(x[1]) else None
            emit("DATA",v,"NACK","STOP")
            return v
        def exchange(self, frame):
            if len(frame)!=8 or not all(type(n)==int and 0<=n<=255 for n in frame):
                raise ValueError("Send eight bytes for the RTU read request.")
            emit("TX",*frame)
            if crc(frame[:-2])!=frame[-2:] or frame[0]!=x[0]:
                emit("timeout")
                return []
            a=256*frame[2]+frame[3]
            n=256*frame[4]+frame[5]
            if frame[1]!=3:reply=[x[0],frame[1]|128,1]
            elif n==0 or a+n>len(x[1]):reply=[x[0],131,2]
            else:reply=[x[0],3,n*2]+[b for w in x[1][a:a+n] for b in (w>>8,w&255)]
            reply+=crc(reply)
            emit("RX",*reply)
            return reply
        def send(self, start, duration):
            if duration<=0:raise ValueError("Use a positive duration.")
            hit=any(start<b and start+duration>a for a,b in x)
            emit("collision" if hit else "sent",start,start+duration)
            return not hit
    def run(code,x):
        if kind=="script":
            env["x"]=x
            exec(code,env)
            if "result" not in env:raise ValueError("Store your answer in result before the script ends.")
            if trace:emit("End",{"result":repr(env["result"])[:180]})
            return env["result"]
        exec(code,env)
        entry=lab.get("entry","solve")
        if not callable(env.get(entry)):raise ValueError("Define "+entry+"(x) in your editor.")
        return env[entry](x)
    def step(frame,event,arg):
        if event=="line" and frame.f_code.co_filename=="editor.py":
            cost[0]+=1
            if cost[0]>lab.get("budget",12000):raise ValueError("Line budget exceeded. Avoid repeated scans of the same input.")
            if trace and len(events)<45:
                values={k:repr(v)[:75] for k,v in frame.f_locals.items() if (kind=="script" and k not in ("__builtins__","__name__","bus","crc") or k in ("x","i","j","lo","hi","mid","stack","queue","seen","out","node","best","total","left","right","n","a","b","remaining","p","s","good","bad","labels","tests","exact","upper","zero"))}
                if values:emit("Line "+str(frame.f_lineno),values)
        if trace and event=="return" and frame.f_code.co_filename=="editor.py" and frame.f_code.co_name==lab.get("entry","solve") and len(events)<45:
            emit("Return",{"result":repr(arg)[:180]})
        return step
    cost=[0]
    x=copy.deepcopy(raw)
    env.update(bus=Bus(),crc=crc)
    code=compile(source,"editor.py","exec")
    if kind=="pi":
        class LED:
            def __init__(self,pin):
                if pin!=17:raise ValueError("Use LED pin 17.")
            def on(self):row["led"]=1
            def off(self):row["led"]=0
            def write(self,v):
                if v not in (0,1):raise ValueError("Use 0 or 1 for LED.value.")
                row["led"]=int(v)
            value=property(lambda self:row.get("led",0),write)
        class PWMLED:
            def __init__(self,pin):
                if pin!=18:raise ValueError("PWM uses pin 18.")
            def write(self,v):
                if not 0<=v<=1:raise ValueError("Use a PWM fraction between 0 and 1.")
                row["pwm"]=round(float(v),6)
            value=property(lambda self:row.get("pwm",0),write)
        class Button:
            def __init__(self,pin):
                if pin!=2:raise ValueError("Read button 2.")
            @property
            def is_pressed(self):return bool(row["button"])
        class MCP3008:
            def __init__(self,channel=0):
                if channel!=0:raise ValueError("Read channel 0.")
            @property
            def value(self):return row["raw"]/1023
        env.update(LED=LED,Button=Button,PWMLED=PWMLED,MCP3008=MCP3008,report=lambda v:row["serial"].append(v))
        frames=[]
        for ms,b,raw_value,prev in x:
            row=dict(ms=ms,button=b,raw=raw_value,serial=[])
            env.update(ms=ms,previous=prev)
            exec(code,env)
            frames.append(row)
        return frames,frames,0
    if kind=="portfolio":return portfolio_run(lab,source,raw),events,0
    if kind=="figure":
        import matplotlib.pyplot as plt
        import base64
        plt.close("all")
        try:
            exec(code,env)
            if not callable(env.get("draw")):raise ValueError("Define draw(x) and return a Figure.")
            fig=env["draw"](x)
            if not hasattr(fig,"axes"):raise ValueError("Return the Figure, not an Axes object.")
            if trace:
                buffer=io.BytesIO()
                fig.savefig(buffer,format="png",dpi=min(fig.dpi,110),bbox_inches="tight")
                events.append(["png",base64.b64encode(buffer.getvalue()).decode()])
            if not lab.get("practice"):exec(lab["probe"],{"x":raw,"fig":fig})
            return "Chart ready",events,0
        finally:plt.close("all")
    if kind=="data":
        with tempfile.TemporaryDirectory() as folder:
            path=os.path.join(folder,"readings.csv")
            with open(path,"w",encoding="utf8") as file:file.write(x)
            value=run(code,path)
    elif kind=="folder":
        with tempfile.TemporaryDirectory() as folder:
            for name,contents in x.items():
                if not name or name!=os.path.basename(name) or name in (".",".."):
                    raise ValueError("Use a plain input filename.")
                with open(os.path.join(folder,name),"w",encoding="utf8") as file:file.write(contents)
            value=run(code,folder)
    elif kind in ("ds","algo","debug"):
        old=sys.gettrace()
        try:
            sys.settrace(step)
            value=run(code,x)
        finally:sys.settrace(old)
    else:value=run(code,x)
    return value,events,cost[0]

def _field_run(lab,code,plain,same):
    import contextlib,io,json,traceback,math
    output=[]
    view=None
    error=""
    for i,raw in enumerate(lab["cases"]):
        try:
            with contextlib.redirect_stdout(io.StringIO()),contextlib.redirect_stderr(io.StringIO()):
                got,events,cost=_field_call(lab,code,raw,not i if lab["kind"]=="figure" else True)
                got=plain(got)
                if not i:view=dict(value=got,events=events,cost=cost)
                if not lab.get("practice"):
                    if "expected" in lab:
                        wanted=lab["expected"][i]
                        reference=[]
                    else:
                        wanted,reference,_=_field_call(lab,lab["answer"],raw)
                        wanted=plain(wanted)
                    if not same(got,wanted):
                        error="Run "+str(i+1)+" · Expected "+repr(wanted)[:180]+", got "+repr(got)[:180]+"."
                        if lab.get("report") or lab.get("reportKeys"):
                            if not isinstance(got,dict):
                                error="Return a dictionary. The dashboard looks up each value by its key."
                            elif got.keys()!=wanted.keys():
                                error="Check the required key names, including spelling and case. Leave out any other keys."
                            else:
                                key=next(k for k in wanted if not same(got[k],wanted[k]))
                                error="Run "+str(i+1)+" · Check the calculation for "+repr(key)+"."
                                if not i:error+=" Expected "+repr(wanted[key])[:100]+", got "+repr(got[key])[:100]+"."
                        if lab["kind"]=="pi":
                            for k,(g,w) in enumerate(zip(got,wanted)):
                                if not same(g,w):
                                    error="Tick "+str(k+1)+" · expected "+str(w)+", got "+str(g)
                                    break
                    elif lab.get("transaction") and reference!=events:
                        error="Check the order of bus events and the requested bytes."
                json.dumps(view,allow_nan=False)
            if error:
                view=dict(value=got,events=events,cost=cost)
                break
            output.append(("Preview" if lab.get("practice") else "✓ Run "+str(i+1))+" · "+repr(got)[:160]+(" · "+str(cost)+" line steps" if cost else ""))
            if lab.get("practice"):break
        except BaseException as e:
            frames=[s for s in traceback.extract_tb(e.__traceback__) if s.filename=="editor.py"]
            line=frames[-1].lineno if frames else getattr(e,"lineno",None)
            error=("Line "+str(line)+" · " if line else "")+type(e).__name__+" · "+str(e)[:260]
            view=None
            break
    return json.dumps(dict(error=error,output="\n".join(output),view=view),allow_nan=False)
`

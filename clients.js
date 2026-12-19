
import {courses} from './catalog'
import {pages} from './clients-pages'
import {typed} from './clients-typed'
import {special} from './clients-special'
import {devices} from './clients-devices'
import {analysisProjects} from './clients-analysis'
export const clients=[]
function add(id,title,brief,task,hint,start,answer,test,config={}){
 const c=courses.find(c=>c.id===id),base=c.lessons.at(-1)
 const number=clients.filter(p=>p.id===id).length
 clients.push({id,title,brief,task,hint,start,answer,test,ci:c.ci,number,lang:base.lang,course:c.name,key:id+'_'+number,...config})
}
function fn(id,title,brief,sig,task,hint,body,cases,config={}){
 const py=courses.find(c=>c.id===id).lessons.at(-1).lang==='Python'
 const [name,...args]=sig.split(' ')
 const wrap=s=>(py?'def ':'function ')+name+'('+args.join(', ')+')'+(py?':':' {')+'\n'+s.split('\n').map(l=>(py?'    ':'  ')+l).join('\n')+(py?'':'\n}')
 const test={expr:name,rows:cases.map(r=>[r.slice(0,-1),r.at(-1)]),keepInputs:!py}
 add(id,title,brief,task,hint,wrap(py?'# TODO\nreturn None':'// TODO\nreturn null;'),wrap(body),test,config)
}
fn('py','Returns counter','A shop needs a till summary from signed line items. Refunds must stay visible for audit.','close_day entries','Return [sales, refunds, net] in cents. Count refunds as positive amounts in the second column. Zero lines have no effect.','Separate positive and negative entries before subtracting totals.','sales = 0\nrefunds = 0\nfor amount in entries:\n    if amount > 0:\n        sales += amount\n    else:\n        refunds -= amount\nreturn [sales, refunds, sales - refunds]',[[[60,-30,0,5],[65,30,35]],[[],[0,0,0]],[[-1],[0,1,-1]],[[2,5],[7,0,7]],[[1,-1],[1,1,0]]])
fn('py','Volunteer directory','A coordinator receives messy signups from several spreadsheets.','directory names','Trim surrounding whitespace, convert to lowercase and discard blanks. Return each cleaned name once in first-seen order.','A set tracks membership. A separate list keeps the sign-up order.','seen = set()\nresult = []\nfor item in names:\n    name = item.strip().lower()\n    if name and name not in seen:\n        seen.add(name)\n        result.append(name)\nreturn result',[[[' Sam','SAM','Lee '],['sam','lee']],[[],[]],[['  '],[]],[['Z','a','z'],['z','a']],[['Li Li','LI LI'],['li li']]])
fn('py','Bus run manifests','A shuttle company needs boarding groups without losing the last few passengers.','batches names size','Return consecutive lists of at most size riders, preserving duplicates and order. Return [] for a nonpositive size.','Step through starting positions and let slicing stop at the end.','if size <= 0:\n    return []\nreturn [names[i:i+size] for i in range(0,len(names),size)]',[[['A','B','C'],2,[['A','B'],['C']]],[[],2,[]],[['A'],0,[]],[['A','A'],1,[['A'],['A']]],[['T'],5,[['T']]]])
fn('js','Calendar clash finder','Meeting rooms use half-open intervals. Handoffs exactly at an end time are allowed.','clashes slots from to','Given [start,end] pairs, return the zero-based indices that overlap [from,to). Return [] if from ≥ to. Slots have positive duration.','Overlap requires an earlier start and a later end. Touching endpoints do not count.','if (from >= to) return [];\nreturn slots.flatMap(([a,b],i)=>a < to && b > from ? [i] : []);',[[[[1,4],[4,6]],3,5,[0,1]],[[[1,4]],4,5,[]],[[],1,2,[]],[[[0,9]],5,4,[]],[[[2,3],[3,6]],0,3,[0]]])
fn('js','Release notes feed','A product team wants the latest message per ticket while keeping original ticket order.','feed events','Events are [ticket,text] pairs. Return the last text for each ticket in order of first appearance. Empty text replaces old text.','Map updates an existing key without moving it.','const latest = new Map(events);\nreturn [...latest.values()];',[[[[2,'new'],[1,'test'],[2,'done']],['done','test']],[[],[]],[[[1,'x'],[1,'']],['']],[[[2,'a'],[1,'a']],['a','a']],[[[0,'x']],['x']]])
fn('js','Parcel status board','The fulfilment team needs one count for every recognised state and a count of bad scans.','totals scans','Return [pending,sent,other] counts after trimming and lowercasing each string.','Normalise at the boundary. Keep unknown records visible.','const counts=[0,0,0];\nfor (const scan of scans) {\n  const state=scan.trim().toLowerCase();\n  counts[state==="pending"?0:state==="sent"?1:2]++;\n}\nreturn counts;',[[['pending','Sent','?'],[1,1,1]],[[],[0,0,0]],[[' SENT ','sent'],[0,2,0]],[['','lost'],[0,0,2]],[[' PENDING'],[1,0,0]]])
fn('node','Shift roster reader','A kiosk loads a staff list using Node’s asynchronous file API. The virtual crew.txt contains Jo,Kai and note.txt contains Ready.','roster path','Allow only crew.txt and note.txt. Return a promise resolving to comma-separated names as an array, or [] for any other path. Use fs/promises.','Check the allowlist before reading. Return the promise chain to the caller.','if (!["crew.txt","note.txt"].includes(path)) return Promise.resolve([]);\nreturn require("fs/promises").readFile(path,"utf8").then(text=>text.split(","));',[['crew.txt',['Jo','Kai']],['note.txt',['Ready']],['x',[]],['',[]],['old.txt',[]]])
fn('node','Dispatch event monitor','A warehouse needs a per-shift count of verified dispatch events.','monitor events','Use events.EventEmitter. Emit each named event and return [packed,shipped] counts. Other names in the intake are idle or reset and have no effect.','Create a fresh emitter per call and register handlers before replay.','const {EventEmitter}=require("events");\nconst bus=new EventEmitter();\nlet packed=0, shipped=0;\nbus.on("packed",()=>packed++);\nbus.on("shipped",()=>shipped++);\nevents.forEach(e=>bus.emit(e));\nreturn [packed,shipped];',[[['idle','packed','packed'],[2,0]],[[],[0,0]],[['shipped'],[0,1]],[['reset'],[0,0]],[['packed','shipped'],[1,1]]])
fn('node','Document index','A publishing service receives POSIX file paths and must create a flat directory of available PDFs.','index paths','Use Node path.basename. Keep filenames ending in .pdf ignoring case. Preserve spelling, input order and repeats. Paths always name files.','Extract just the file first. Check the suffix on a lowercase copy.','const path=require("path");\nreturn paths.map(p=>path.basename(p)).filter(n=>n.toLowerCase().endsWith(".pdf"));',[[['a/x.pdf','a/d.txt'],['x.pdf']],[[],[]],[['Z.PDF'],['Z.PDF']],[['a.pdf/b.txt'],[]],[['x.pdf','f/x.pdf'],['x.pdf','x.pdf']]])
fn('back','Idempotent ticket intake','A flaky connection resends support requests. Each numeric ticket ID should be accepted once.','accept known incoming','Return only newly accepted IDs, in arrival order. Ignore duplicates within this batch and IDs previously stored. Do not mutate either array.','Use a local Set seeded with committed IDs. Real concurrent writes also require a unique database key.','const seen=new Set(known), added=[];\nfor (const id of incoming) {\n  if (!seen.has(id)) {seen.add(id); added.push(id);}\n}\nreturn added;',[[[2],[1,2,1,3],[1,3]],[[],[],[]],[[],[0,0],[0]],[[1],[1],[]],[[3,4],[5,4,2],[5,2]]])
fn('back','Product search API','A catalogue endpoint needs predictable results across pages of filtered items.','page names query offset limit','Match case-insensitive substrings, then return [matchCount,pageArray] using zero-based offset and at most limit items. Inputs are nonnegative.','Filtering before pagination keeps the total stable.','const hits=names.filter(n=>n.toLowerCase().includes(query.toLowerCase()));\nreturn [hits.length,hits.slice(offset,offset+limit)];',[[['red','rose','blue'],'R',1,2,[2,['rose']]],[[],'',0,2,[0,[]]],[['A'],'',0,0,[1,[]]],[['x'],'x',3,4,[1,[]]],[['x','X'],'X',0,1,[2,['x']]]])
fn('back','Concurrent booking API','A reservation service checks a version number before assigning seats.','reserve free requested version supplied','Return [status,freeAfter]. Invalid requested counts below one give 400. Version conflict gives 409. Insufficient capacity gives 422. Success gives 201. Only success changes availability.','Apply validation, version check and capacity check in that order. Commit atomically in a deployed service.','if(requested<1)return [400,free];\nif(version!==supplied)return [409,free];\nif(requested>free)return [422,free];\nreturn [201,free-requested];',[[4,3,1,1,[201,1]],[4,0,2,1,[400,4]],[4,7,1,2,[409,4]],[0,1,2,2,[422,0]],[4,4,0,0,[201,0]]])
for(const [n,pattern] of ['fs/promises','EventEmitter','basename'].entries())clients.find(c=>c.id==='node'&&c.number===n).test.need=pattern
pages(add)
typed(add,fn)
analysisProjects(add,fn)
special(add,fn)
devices(add,fn)
for(const p of clients){
 if(p.id==='jslibs')p.test.need=p.number===1?'_\\.countBy':'d3\\.'
 if(p.id==='fp')p.test.need='\\.(map|filter|reduce)\\s*\\('
 if(p.id==='regex')p.test.need='(/.+/|RegExp)'
}
clients.sort((a,b)=>a.ci-b.ci||a.number-b.number)


import {seed,extra,schedule,rosterChanges} from './sqlcourse'
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const text=v=>v===null?'NULL':String(v).slice(0,150)
function run(db,source,beforeStep){
 let result={columns:[],values:[]},last=''
 for(const stmt of db.iterateStatements(source)){
  last=stmt.getSQL()
  beforeStep?.(last)
  const columns=stmt.getColumnNames()
  const values=[]
  while(stmt.step()){
   if(values.length>=300)throw Error('This result exceeds 300 rows. Add LIMIT to explore a smaller sample.')
   values.push(stmt.get().map(v=>v instanceof Uint8Array?'(binary)':typeof v==='string'?v.slice(0,500):v))
  }
  if(columns.length)result={columns,values}
 }
 return {...result,last}
}
const summarize=record=>({columns:record.columns.slice(0,12).map(text),values:record.values.slice(0,50).map(row=>row.slice(0,12)),size:record.values.length})
// Consume one match at a time. Repeated rows, NULL, numbers and strings
// keep their identities, even when row order is immaterial.
function subtract(left,right){
 const count=new Map()
 for(const row of right){
  const key=JSON.stringify(row)
  count.set(key,(count.get(key)||0)+1)
 }
 return left.filter(row=>{
  const key=JSON.stringify(row),n=count.get(key)
  if(!n)return true
  count.set(key,n-1)
  return false
 })
}
function compare(actual,expected,mode){
 if(actual.columns.length!==expected.columns.length)return {error:'Expected '+expected.columns.length+' columns. Your query returned '+actual.columns.length+'.'}
 const missing=subtract(expected.values,actual.values)
 const surplus=subtract(actual.values,expected.values)
 if(missing.length || surplus.length)return {
  error:'Missing rows: '+missing.length+' · Extra rows: '+surplus.length+'. Compare the values and repeated rows below.',
  diff:{missing:summarize({...expected,values:missing}),extra:summarize({...actual,values:surplus})}
 }
 if(mode.ordered){
  const i=expected.values.findIndex((row,n)=>!same(row,actual.values[n]))
  if(i>=0)return {error:'The right rows are present. Check the sort order starting at row '+(i+1)+'.',diff:{order:i+1}}
 }
 if(mode.labels&&!same(actual.columns.map(x=>x.toLowerCase()),expected.columns.map(x=>x.toLowerCase())))
  return {error:'Check the column labels and order. Expected '+expected.columns.join(', ')+'.'}
 return {error:''}
}
const blankComments=code=>code.replace(/--[^\n]*|\/\*[\s\S]*?\*\//g,' ')
function testSchema(db,code,checks,last,log){
 for(const t of checks){
  let problem=''
  if(t.pattern){
   if(!new RegExp(t.pattern,'i').test(blankComments(code)))problem='The required operation is missing.'
  }else{
   try{
    const r=run(db,t.retry?last:t.sql)
    if(t.reason)problem='SQLite accepted a row that should be rejected.'
    else if('result' in t&&r.values[0]?.[0]!==t.result)problem='Expected '+text(t.result)+', got '+text(r.values[0]?.[0]??'no value')+'.'
   }catch(e){
    if(!t.reason||!e.message.toLowerCase().includes(t.reason))problem=e.message
   }
  }
  if(problem)return t.label+' — '+problem+(t.reason||(!t.result&&t.sql?.startsWith('INSERT'))?'\nTried '+t.sql:'')
  log.push('✓ '+t.label)
 }
 return ''
}
function chart(db){
 return run(db,"SELECT m.name AS [table],p.name AS column,p.type AS type, CASE WHEN p.pk>0 THEN 'PK '||p.pk WHEN p.[notnull] THEN 'required' ELSE 'optional' END AS rule FROM sqlite_master m,pragma_table_info(m.name) p WHERE m.type IN ('table','view') AND m.name NOT IN ('bases','pilots','flights') AND m.name NOT LIKE 'sqlite_%' ORDER BY m.name,p.cid")
}

function change(db,code,spec,view){
 const {table,verb,end}=spec.change
 const snapshot=()=>run(db,"SELECT * FROM "+table+" ORDER BY id")
 view.before=summarize(snapshot())
 const steps=end?["BEGIN",verb,end]:[verb]
 let i=0
 try{
  run(db,code,sql=>{
   const statement=blankComments(sql).replace(/^[\s;]+/,"")
   const op=statement.match(/^\w+/)?.[0]?.toUpperCase()
   if(i>=steps.length || op!==steps[i])
    throw Error("Use "+steps.join(" → ")+" in order. The lab shows the table automatically.")
   if(op===verb){
    const prefix={INSERT:"INSERT\\s+INTO",DELETE:"DELETE\\s+FROM",UPDATE:"UPDATE"}[op]
    if(!new RegExp("^"+prefix+"\\s+"+table+"\\b","i").test(statement))
     throw Error("Use the table "+table+" for this change.")
   }
   if(op===end)view.pending=summarize(snapshot())
   i++
  })
  if(i!==steps.length)throw Error("Finish this run with "+steps.slice(i).join(" → ")+".")
 }finally{view.grid=summarize(snapshot())}
 return view.grid
}

// Compare both the pending and final ledger across fresh balances and versions.
function ledger(db,code,spec,view){
 const snapshot=()=>run(db,"SELECT * FROM sailing ORDER BY id")
 view.before=summarize(snapshot())
 const ops=[]
 run(db,code,sql=>{
  const op=blankComments(sql).replace(/^[;\s]+/,"").match(/^\w+/)?.[0].toUpperCase()
  if(op===spec.transaction)view.pending=summarize(snapshot())
  ops.push(op)
 })
 if(spec.transaction&&(ops.shift()!=="BEGIN"||ops.pop()!==spec.transaction))throw Error("Use BEGIN and finish with "+spec.transaction+".")
 if(!ops.length||ops.some(x=>x!=="UPDATE"))throw Error("Use only UPDATE for the requested changes.")
 return view.grid=summarize(snapshot())
}

// Practice always starts on a fresh database and never sees the answer.
// An optional index changes the access path, while the same query runs on
// the original data for comparison. Both reads use SQLite's query-only mode.
function explore(db,open,code,view){
 const explain=(conn,sql)=>summarize(run(conn,"EXPLAIN QUERY PLAN "+sql))
 let indexed=false,query=false,explicit=false
 const report=run(db,code,statement=>{
  const sql=blankComments(statement).replace(/^[;\s]+/,"")
  if(!indexed&&!query&&/^CREATE\s+INDEX\b/i.test(sql)){
   indexed=true
   return
  }
  explicit=/^EXPLAIN\s+QUERY\s+PLAN\b/i.test(sql)
  if(query||(!explicit&&!/^(SELECT|WITH)\b/i.test(sql)))
   throw Error("Try one SELECT or WITH query. You can put one CREATE INDEX before it.")
  query=true
  if(indexed)db.exec("PRAGMA query_only=ON")
 })
 if(!query)throw Error("Add a SELECT after the index so you can inspect its effect.")
 view.grid=summarize(report)
 if(explicit)return
 view.plan=explain(db,report.last)
 if(indexed){
  const original=open("",true)
  try{view.originalPlan=explain(original,report.last)}
  finally{original.close()}
 }
}

self.onmessage=async({data:{code,spec,reference,requires}})=>{
 let view={},error='',log=[]
 const labels=spec?.ledger?['Starting sailings','More seats','New versions']:['Starting records','Expanded roster','Changed records']
 try{
  const sql=await initSqlJs()
  if(typeof spec?.boundCrew==="string"){
   const db=new sql.Database()
   try{
    db.run("CREATE TABLE crew (id INTEGER, name TEXT)")
    for(const pair of [[1,"Jo"],[2,"O'Neil"],[3,"Bo"]])db.run("INSERT INTO crew VALUES (?,?)",pair)
    const rows=db.exec(code,[spec.boundCrew])
    return postMessage({output:rows.length?"Crew ID   "+rows[0].values[0][0]:"No matching name"})
   }finally{db.close()}
  }
  const sets=spec?.preview?[""]:spec?.variants|| (spec?.workshop?rosterChanges:spec?.mode==="query"?["",extra]:[""])
  function open(changes,readOnly){
   const db=new sql.Database()
   db.exec('PRAGMA foreign_keys=ON;'+seed+(spec?.workshop?schedule:'')+(spec?.schemaSetup||'')+changes+(readOnly?'PRAGMA query_only=ON;':''))
   return db
  }
  for(const [i,changes] of sets.entries()){
   const exploreQuery=spec?.preview&&spec.mode==="query"
   const buildingIndex=exploreQuery&&/^CREATE\s+INDEX\b/i.test(blankComments(code).replace(/^[;\s]+/,""))
   const db=open(changes,spec?.mode==='query'&&!buildingIndex)
   const attempt={set:labels[i]}
   try{
    if(!i)view=attempt
    if(exploreQuery){
     explore(db,open,code,attempt)
     break
    }
    const actual=spec?.ledger?ledger(db,code,spec,attempt):spec?.change?change(db,code,spec,attempt):run(db,code,sql=>{
     if(spec?.mode==="query" && /^\s*PRAGMA\b/i.test(blankComments(sql).replace(/^[;\s]+/,"")))
      throw Error("Use SELECT for a report. Database settings stay fixed during query exercises.")
    })
    if(!spec?.change){
     if(actual.columns.length)attempt.grid=summarize(actual)
     else if(spec?.mode!=="query"){
      const plan=chart(db)
      if(plan.values.length)attempt.grid=summarize(plan)
      else log.push('SQLite finished. Add SELECT to inspect your data.')
     }
    }
    if(!i && spec?.workshop && spec.mode==="query" && /^\s*(SELECT|WITH)\b/i.test(blankComments(actual.last))){
     attempt.plan=summarize(run(db,"EXPLAIN QUERY PLAN "+actual.last))
    }
    if(!spec||spec.preview)break
    if(spec.mode==='schema'&&!spec.ledger){
     error=testSchema(db,code,spec.tests,actual.last,log)
     break
    }
    const expectedDB=open(changes,false),goal={}
    try{
     const expected=spec.ledger?ledger(expectedDB,reference,spec,goal):spec.change?change(expectedDB,reference,spec,goal):run(expectedDB,reference)
     // A rollback must undo the intended update. An unchanged final table
     // alone would also accept a transaction that did nothing.
     const pending=goal.pending && compare(attempt.pending,goal.pending,spec)
     const wrongPending=!!pending?.error
     const result=wrongPending?pending:compare(actual,expected,spec)
     error=result.error
     if(!error&&requires&&!new RegExp('\\b'+requires+'\\b','i').test(blankComments(code)))error='The output matches. Try the '+requires+' technique for this mission.'
     if(error){
      view={...attempt,goal:wrongPending?goal.pending:summarize(expected),diff:result.diff,wrongPending}
      if(wrongPending)error="Check the change before "+(spec.transaction||spec.change.end)+". "+error
      if(i){
       error=labels[i]+" · "+error
       if(!spec.change&&!spec.ledger){
        view.inputs=(spec.workshop?['pilots','flights','bases','shifts']:['pilots','flights','bases'])
          .map(name=>[name,summarize(run(db,"SELECT * FROM "+name+" ORDER BY id"))])
       }
      }
      break
     }
    }finally{expectedDB.close()}
    if(sets.length>1)log.push('✓ '+labels[i])
   }catch(e){
    view=attempt
    error=(i?labels[i]+" · ":"")+String(e.message||e).slice(0,360)
    break
   }finally{db.close()}
  }
 }catch(e){error=String(e.message||e).slice(0,360)}
 if(/readonly/i.test(error))error="This task reads data. Use SELECT here. Write exercises have a separate temporary database."
 postMessage({...view,output:log.join('\n'),error})
}

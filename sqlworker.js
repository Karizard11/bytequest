import {seed,extra} from './sqlcourse'
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const text=v=>v===null?'NULL':String(v).slice(0,150)
function run(db,source){
 let result={columns:[],values:[]},last=''
 for(const stmt of db.iterateStatements(source)){
  last=stmt.getSQL()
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
function compare(actual,expected,mode){
 if(actual.columns.length!==expected.columns.length)return 'Expected '+expected.columns.length+' columns. Your query returned '+actual.columns.length+'.'
 if(mode.labels&&!same(actual.columns.map(x=>x.toLowerCase()),expected.columns.map(x=>x.toLowerCase())))return 'Check the column labels and order. Expected '+expected.columns.join(', ')+'.'
 if(actual.values.length!==expected.values.length)return 'Expected '+expected.values.length+' rows and found '+actual.values.length+'.'
 const sort=xs=>mode.ordered?xs:[...xs].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))
 const a=sort(actual.values), b=sort(expected.values)
 const i=b.findIndex((row,n)=>!same(row,a[n]))
 if(i>=0)return (mode.ordered?'Row '+(i+1):'A row')+' should contain '+b[i].map(text).join(' · ')+'. Found '+a[i].map(text).join(' · ')+'.'
 return ''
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
self.onmessage=async({data:{code,spec,reference,requires}})=>{
 let grid,goal,error='',log=[]
 try{
  const sql=await initSqlJs()
  function open(second,readOnly){
   const db=new sql.Database()
   db.exec('PRAGMA foreign_keys=ON;'+seed+(second?extra:'')+(readOnly?'PRAGMA query_only=ON;':''))
   return db
  }
  for(const second of spec?.mode==='query'?[false,true]:[false]){
   const db=open(second,spec?.mode==='query')
   try{
    const actual=run(db,code)
    if(!second){
     if(actual.columns.length)grid=summarize(actual)
     else{
      const plan=chart(db)
      if(plan.values.length)grid=summarize(plan)
      else log.push('SQLite finished. Add SELECT to inspect your data.')
     }
    }
    if(!spec)break
    if(spec.mode==='schema'){
     error=testSchema(db,code,spec.tests,actual.last,log)
     break
    }
    const expectedDB=open(second,false)
    const expected=run(expectedDB,reference)
    expectedDB.close()
    error=compare(actual,expected,spec)
    if(!error&&requires&&!new RegExp('\\b'+requires+'\\b','i').test(blankComments(code)))error='The output matches. Try the '+requires+' technique for this mission.'
    if(error){
     if(second)error='On a larger roster with another Jo and different flight times, '+error.charAt(0).toLowerCase()+error.slice(1)
     else goal=summarize(expected)
     break
    }
    if(second)log.push('✓ Matches both the original and expanded flight logs.')
   }finally{db.close()}
  }
 }catch(e){error=String(e.message||e).slice(0,360)}
 postMessage({output:log.join('\n'),grid,goal,error})
}

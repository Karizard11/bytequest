import {sqlCapstone} from './sql-foundations'
import {cssCapstone} from './css-foundations'
import {htmlCapstone} from './html-foundations'
import {previewCases} from './python-values'
import {plan} from './paths26'
import {cases} from './incidents26'
import {projectFor,projectKey} from './project-briefs'
// Operations tracks use the simulator. Each control changes a real property
// of this delivery plan. All previously introduced rules remain active.
const policies={
 linux:[
 ['Keep paths with spaces together','Split each path on spaces','A file called Bay Logs must reach the command as one argument.'],
 ['Save errors separately','Send all output to the report','A reader needs clean data and a visible failure log.'],
 ['Handle an empty setting','Set a default only when absent','An empty value is present but still unusable in this job.'],
 ['Propagate the failing exit status','Always report success','Automation depends on a nonzero status when the report fails.'],
 ['Pass the supplied filename','Use a fixed private path','The next operator supplies another filename.'],
 ['Count only matching records','Count headers as records','A title would inflate the daily total.'],
 ['Set the scheduled environment','Rely on interactive settings','The job runs without a person opening a terminal.'],
 ['Record the last successful run','Record start time as success','A job can start and still fail.'],
 ['Restore to a practice location','Replace the only copy first','An incomplete backup would destroy the remaining good copy.'],
 ['Compare the rebuilt report with known data','Accept any nonempty file','A partial report can have plenty of text.']
 ],
 gitops101:[
 ['Inspect the proposed snapshot','Assume all edits are related','The working folder contains a separate fix.'],
 ['Stage one purpose at a time','Combine the two changes','The reviewer must be able to undo one change alone.'],
 ['Branch from the agreed base','Start with an unrelated feature','A maintenance fix must work without the new feature.'],
 ['Fetch the shared history first','Assume the shared branch is unchanged','A teammate has already published a change.'],
 ['Describe expected behaviour and tests','Supply a title only','A reviewer needs a reproducible check.'],
 ['Reconcile both changes','Keep only the latest edit','The two sides contain distinct required entries.'],
 ['Keep published history intact','Rewrite commits others depend on','Other developers already based work on those commits.'],
 ['Undo through a recorded reversal','Erase the shared branch','The rollback must preserve other people’s changes.'],
 ['Check the fix against the maintenance version','Test only the newest feature branch','The older release lacks a new dependency.'],
 ['Recheck the combined result','Rely on earlier separate checks','The shared branch has changed since review.']
 ],
 devops:[
 ['Check the passenger-facing timetable','Measure only build success','Passengers still see the old schedule if publishing failed.'],
 ['Lock the dependencies and record the revision','Use the newest dependencies on every run','A different library can change the package even at the same revision.'],
 ['Run checks on every proposed change','Test only local copies','A clean runner can expose a missing input.'],
 ['Stop promotion on failed checks','Promote after any finished check','Finished checks can include failures.'],
 ['Identify the exact approved package','Publish the latest unlabelled file','Two candidates exist and only one was approved.'],
 ['Promote that same package to staging','Rebuild from changed sources','A rebuild may differ from the approved candidate.'],
 ['Verify the public response in rehearsal','Trust process startup','A running process can return an empty timetable.'],
 ['Pause expansion when errors rise','Roll out to everyone immediately','A small failing group is an early warning.'],
 ['Record a timeline and owner','Remove evidence after recovery','Recovery alone cannot explain how to prevent recurrence.'],
 ['Verify real timetable data after rollback','Stop at a successful rollback command','Passengers could still be reading stale data.']
 ],
 containers:[
 ['Keep the service as the main process','Run a short setup and exit','The service must keep answering requests.'],
 ['Record the image version','Reuse an ambiguous image label','The team needs to know which image was tested.'],
 ['Separate build tools from the runtime','Pack every intermediate file','The deployed app needs only its execution dependencies.'],
 ['Store notes outside the disposable layer','Store notes in the working container only','Replacing the instance must preserve the notes.'],
 ['Wait for a ready database','Assume creation means readiness','A created database may still be starting.'],
 ['Describe a desired replica count','Rely on one manually started process','The cluster must replace a lost instance.'],
 ['Use a stable service name','Pin a temporary instance address','The replacement may have a different address.'],
 ['Supply settings at deployment','Bake local settings into the shared image','Two environments use the same image with different settings.'],
 ['Check readiness before routing','Route to every newly started process','A starting process can still refuse bookings.'],
 ['Keep the previous version available','Discard the previous version on startup','A failed rollout needs a verified fallback.']
 ],
 iac:[
 ['Use stable resource identifiers','Use display labels alone','Separate resources can share a label.'],
 ['Separate practice state','Use the production state for a rehearsal','A rehearsal must not target the live resources.'],
 ['Review the proposed differences','Apply before reviewing','The plan could replace a resource unexpectedly.'],
 ['Investigate unmanaged differences','Assume the file describes reality','The inventory contains an extra resource.'],
 ['Order dependencies explicitly','Rely on alphabetical order','The service needs a database address.'],
 ['Expose size as a module input','Copy the whole environment to change size','Two environments share the same structure.'],
 ['Coordinate state updates','Write shared state concurrently','A second writer could overwrite the first change.'],
 ['Create and verify a restore point','Migrate the last remaining copy','A failed migration needs a tested recovery path.'],
 ['Block unapproved replacement','Approve every generated plan','The plan proposes replacing persistent storage.'],
 ['Check for an empty follow-up plan','Stop after the first apply','A remaining difference would show the result is unstable.']
 ],
 sre:[
 ['Count complete confirmations','Count all quick responses','An incomplete booking can still be fast.'],
 ['Record all eligible requests','Exclude failed attempts from the total','Removing failures inflates reliability.'],
 ['Track slow requests separately','Show only the mean','One very slow passenger can disappear in an average.'],
 ['Break time down by dependency','Increase every timeout first','A breakdown helps locate the delay.'],
 ['Specify an objective and window','Report a target without a period','A daily and a monthly target cover different traffic.'],
 ['Page on sustained user impact','Page on every isolated spike','The drill includes a brief spike that resolves itself.'],
 ['Rehearse reduced capacity','Test only healthy workers','One worker is unavailable at peak demand.'],
 ['Assign an incident lead','Let each responder act independently','Coordinated changes avoid conflicting recovery actions.'],
 ['Exercise the booking journey','Check only process uptime','A healthy process might still reject every booking.'],
 ['Verify recovery and assign follow-up','Close on the first good sample','An intermittent fault can return immediately.']
 ]
}
// Each station check has a fresh editor and its own data, including unseen rows.
function stationChecks(stage){
 const field=(title,caption,expr,rows,answer,why)=>{
  const task={type:'code',l:{lang:'Python'},start:'',title,caption,spec:{expr,rows},answer,why}
  task.source=previewCases(task)
  return task
 }
 if(stage===2)return [
  field('Read a station value','Write value(text). Return the integer reading, including negatives and zero. Return None when the text is invalid.',
   'value',[[[' -3 '],-3],[['?'],null],[['0'],0],[[''],null],[['4.5'],null],[['07'],7]],
   'def value(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None',
   'Keep a failed reading distinct from a real zero.'),
  field('Account for damaged rows','Write import_log(rows). Return [sum of valid integers, number of invalid rows]. Each row is a string. Include negative values and count blanks as errors.',
   'import_log',[[[['4','','-1']],[3,1]],[[[]],[0,0]],[[['?','2','x']],[2,2]],[[['0',' 3 ','-4']],[-1,0]],[[['1.2','','5']],[5,2]]],
   'def import_log(rows):\n    total = 0\n    bad = 0\n    for row in rows:\n        try:\n            total += int(row)\n        except ValueError:\n            bad += 1\n    return [total, bad]',
   'Keep two counters and handle failures one row at a time.')
 ]
 if(stage===3)return [
  field('Clean the instrument tag','Write clean(tag). Strip outer whitespace and uppercase the tag. Preserve spaces within a tag.',
   'clean',[[[' x '],'X'],[['a b'],'A B'],[['  '],''],[['q-2'],'Q-2']],
   'def clean(tag):\n    return tag.strip().upper()',
   'Only outer whitespace should disappear.'),
  field('Keep the original value','Write index(rows). Each row is [tag, value]. Strip and uppercase tags, skip blank tags and return a dictionary of first values. Each check runs separately.',
   'index',[[[[[' x ',0],['X',3]]],{X:0}],[[[]],{}],[[[['A',3],['B',4]]],{A:3,B:4}],[[[[' ',1],[' A ',-2],['a',5]]],{A:-2}]],
   'def index(rows):\n    result = {}\n    for raw, n in rows:\n        tag = raw.strip().upper()\n        if tag and tag not in result:\n            result[tag] = n\n    return result',
   'Test membership rather than the truth of an existing reading.'),
  field('List rejected replacements','Write conflicts(rows) for [tag, value] pairs. Trim and uppercase tags, skipping blanks. For each repeat return [cleaned tag, first value, repeated value] in arrival order. Keep equal repeats.',
   'conflicts',[[[[['a',1],[' A ',4]]],[['A',1,4]]],[[[]],[]],[[[['Z',0],['Z',0]]],[['Z',0,0]]],
    [[[['X',3],['',1],['Y',5],['x',2],['x',1],['Y',7]]],[['X',3,2],['X',3,1],['Y',5,7]]]],
   'def conflicts(rows):\n    first = {}\n    report = []\n    for raw, n in rows:\n        tag = raw.strip().upper()\n        if not tag:\n            continue\n        if tag in first:\n            report.append([tag, first[tag], n])\n        else:\n            first[tag] = n\n    return report',
   'The original reading must still be available after the second visit.')
 ]
 return [
  field('Find the latest readings','Write latest(rows) for [site, number] pairs. Return a dictionary with the last number received per site.',
   'latest',[[[[['A',3],['A',0]]],{A:0}],[[[]],{}],[[[['B',1],['Q',2],['B',3]]],{B:3,Q:2}],[[[['X',-1]]],{X:-1}]],
   'def latest(rows):\n    return {site: n for site, n in rows}',
   'Later assignments replace earlier values for the same key.'),
  field('Calculate a change','Write change(old, new). Return new minus old, or None if either reading is None. Zero is a real reading.',
   'change',[[[4,2],-2],[[0,7],7],[[3,null],null],[[null,0],null],[[0,0],0]],
   'def change(old, new):\n    if old is None or new is None:\n        return None\n    return new - old',
   'Check for missing values explicitly before subtraction.'),
  field('Find silent sites','Write silent(before, after). The inputs are dictionaries of site readings. Return an alphabetical list of sites in before that are missing from after.',
   'silent',[[[{A:3,B:1},{B:0}],['A']],[[{Z:1,A:0},{}],['A','Z']],[[{},{Q:8}],[]],[[{X:3},{X:3,Y:2}],[]]],
   'def silent(before, after):\n    return sorted(site for site in before if site not in after)',
   'A zero reading is present. Compare keys to find a missing site.'),
  field('Publish the daily changes','Write daily(before, after). Both inputs map sites to numbers. Return a dictionary covering every site. Use the numeric change for sites in both, "new" for arrivals and "missing" for sites that disappeared.',
   'daily',[[[{A:2},{A:7}],{A:5}],[[{B:0},{}],{B:'missing'}],[[{},{X:0}],{X:'new'}],
    [[{A:1,B:2,C:4},{A:1,B:0,D:3}],{A:0,B:-2,C:'missing',D:'new'}],[[{},{}],{}]],
   'def daily(before, after):\n    report = {}\n    for site in before:\n        if site in after:\n            report[site] = after[site] - before[site]\n        else:\n            report[site] = "missing"\n    for site in after:\n        if site not in before:\n            report[site] = "new"\n    return report',
   'Visit earlier sites for changes and losses. Visit today’s sites for arrivals.')
 ]
}

export function projectChecks(c,n){
 if(c.id==='sql')return sqlCapstone(n)
 if(c.id==='css')return cssCapstone(n)
 if(c.id==='html')return htmlCapstone(n)
 if(c.id==='py' && n>=2)return stationChecks(n)
 const j=2*n+1
 if(c.id==='js' && n<2){
  const check=(title,caption,spec,answer,source,why)=>({
   title,caption,spec,answer,source,why,type:'code',l:{lang:'JavaScript'},start:''
  })
  if(n===0)return [check('Print a tournament receipt',
   'Use prompt() to read a player name and two round scores. Log the name on the first line and the total score on the second line, with no labels.',
   {stdin:[[["Jo","3","5"],"Jo\n8"],[["Ana Lee","9","0"],"Ana Lee\n9"],[["007","00","02"],"007\n2"],[["Mo","0","0"],"Mo\n0"]]},
   'const player = prompt();\nconst first = Number(prompt());\nconst second = Number(prompt());\nconsole.log(player);\nconsole.log(first + second);',
   'Example input\nJo\n3\n5\n\nExpected output\nJo\n8',
   'Keep the name as text. Convert each score separately before adding.')]
  return [
   check('Calculate a player total','Define sumRounds(rounds). Return the sum of the numbers in rounds. Keep the input unchanged.',
    {expr:'sumRounds',keepInputs:true,rows:[[[[3,2]],5],[[[4]],4],[[[]],0],[[[0,1,2]],3]]},
    'function sumRounds(rounds) {\n  let sum = 0;\n  for (const points of rounds) sum += points;\n  return sum;\n}',
    'sumRounds([3,2]) → 5\nsumRounds([]) → 0','Start the total before the loop and return it after all rounds.'),
   check('Score the whole roster','Define totals(team). Return an array of totals in team order. Each player has a rounds array. Empty rounds score zero. Leave team unchanged. Each check runs separately, so include any helper you use.',
    {expr:'totals',keepInputs:true,rows:[[[[{rounds:[2,3]},{rounds:[4]}]],[5,4]],[[[]],[]],[[[{rounds:[]},{rounds:[0,7,3]}]],[0,10]],[[[{rounds:[1]},{rounds:[1]}]],[1,1]]]},
    'function totals(team) {\n  return team.map(player => {\n    let sum = 0;\n    for (const n of player.rounds) sum += n;\n    return sum;\n  });\n}',
    'totals([{rounds:[2,3]}, {rounds:[4]}]) → [5,4]','Apply the same sum to each player. Keep an entry even for a player with no rounds.')
  ]
 }
 if(c.id==='py' && n<2){
  const field=(title,caption,answer,stdin,why)=>({
   title,caption,type:'code',l:{lang:'Python'},start:'',answer,spec:{stdin},why,
   source:'Example input\n'+stdin[0][0].join('\n')+'\n\nExpected output\n'+stdin[0][1]
  })
  if(n===0)return [field('Record station supplies',
   'Read three lines with input() — a site name, the number delivered and the number used. Print the site in uppercase without outer spaces. On the next line print how many supplies remain.',
   'site = input()\ndelivered = int(input())\nused = int(input())\nprint(site.strip().upper())\nprint(delivered - used)',
   [[[' Bay ','7','2'],'BAY\n5'],[['Pine Hill','10','10'],'PINE HILL\n0'],[[' quay','02','0'],'QUAY\n2']],
   'Clean the label as text. Convert both counts before subtracting. Keep the site name on its own line.')]
  return [
   field('Check one reading',
    'Read two whole numbers on separate lines with input(). Print True if the first reading is at least the second number, the threshold. Otherwise print False.',
    'reading = int(input())\nthreshold = int(input())\nprint(reading >= threshold)',
    [[['4','5'],'False'],[['5','5'],'True'],[['10','3'],'True']],
    'Try a reading that equals the threshold before testing higher and lower ones.'),
   field('Count readings at the station',
    'Read the threshold with input(), then a line of space-separated whole numbers. Print the count at or above the threshold. A blank second line means zero readings.',
    'threshold = int(input())\ncount = 0\nfor reading in input().split():\n    if int(reading) >= threshold:\n        count += 1\nprint(count)',
    [[['5','2 5 9'],'2'],[['10','9 10 10 8'],'2'],[['3',''],'0'],[['0','-1 0 1 2'],'3'],[['8','7 6'],'0']],
    'Split the second reply into words. Convert each word to a number and apply the same rule as in the first check.')
  ]
 }
 if(c.kit){
  const k=c.kit
  const count=Math.min(k.units.length,j+1)
  const fixes=k.units.slice(0,count)
  const limit=Math.min(count-1,n+1)
  // A different subset arrives broken at each stage. Later builds include
  // healthy sections so learners have to diagnose before making edits.
  const order=fixes.map((_,i)=>i).sort((a,b)=>((a+3)*(17+c.ci*3+n*7)%31)-((b+3)*(17+c.ci*3+n*7)%31))
  const bad=new Set(order.slice(0,limit))
  const script=bits=>fixes.reduceRight((s,x,i)=>bits[i]==='1'?s:s.slice(0,x.offset)+x.bad+s.slice(x.offset+x.good.length),k.script)
  return [{type:'patch',title:k.file,caption:k.goal,script,source:k.command,
   rows:fixes.map(x=>[x.good,x.bad,x.lesson,'Line '+x.line+(n<2?' · '+x.err:'')]),
   start:fixes.map((_,i)=>bad.has(i)?'0':'1').join(''),answer:'1'.repeat(count),
   details:fixes.filter((_,i)=>bad.has(i)).map(x=>x.err),why:fixes.at(-1).lesson}]
 }
 if(policies[c.id]){
  const rows=policies[c.id].slice(0,j+1)
  return [{type:'plan',title:'Build the operating plan',caption:'Select the policy for each part of the simulated system. Earlier requirements still apply. Check the plan to see where it breaks.',rows:rows.map((r,i)=>[...r,c.units[i].title]),start:rows.map(()=>'-').join(''),answer:'1'.repeat(rows.length),why:cases[c.ci-49][j][4]}]
 }
 // Keep interface declarations, fixtures and required names available even
 // on the last project. Nothing below imports a learner's previous answer.
 const pick=which=>{
  if(c.ai){
   const t=plan(c.ci,which*10+8).tasks.at(-1)
   return {...t,title:c.units[which].title,type:t.lab?'file':'code'}
  }
  const anchor=c.lessons.filter(r=>r.j===which&&r.kind==='Existing').at(-1)
  const l=c.base.lessons[anchor.old]
  if(c.id==='cs'&&which<3){
   const t=plan(c.ci,which*10+9).tasks.find(x=>x.l)
   if(t)return {...t,type:'code',title:c.units[which].title}
  }
  return {l,title:l.title,type:'code',caption:l.goal,start:l.start.trim()===l.answer.trim()?'':l.start,spec:l.test,why:l.test.hint||l.because,answer:l.answer}
 }
 const modules=n===0?[j]:n===1?[j-1,j]:n===2?[j-1,j]:n===3?[2,j-1,j]:[4,6,j-1,j]
 return modules.map(pick)
}
export function trialResult(task,value){
 if(task.type==='file'){
  const report=task.evaluate(value)
  return report.ok?'':report.error||'Recheck the brief.'
 }
 if(!task.rows)throw Error('Use the lesson runner for programs.')
 const absent=task.rows.findIndex((_,i)=>!['1','0'].includes(value[i]))
 if(absent!==-1)return 'Choose a setting for '+task.rows[absent][3]+'.'
 const i=task.rows.findIndex((_,i)=>value[i]!=='1')
 return i===-1?'':task.rows[i][3]+' · '+task.rows[i][2]
}
export function snapshot(c,n,v){
 const id=projectKey(c,n),p=projectFor(c), [brief,trial]=p.sprints[n]
 const work=v.deployed[id+'_work']
 if(!v.wins[id]||!work)return
 return [p.title,'Build '+(n+1),brief,trial,'',work,'','Self-review',v.deployed[id+'_review']||''].join('\n')
}


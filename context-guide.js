// Explain the notation near its first use. These guides also work if someone
// jumps into a later chapter without opening a separate glossary.
const notes=[
 [/\bTryParse\b/,'TryParse attempts a conversion. Check its true or false result before using the value supplied through out.'],
 [/\bprivate\b/,'Private means outside code cannot access that member directly. A public operation can enforce rules first.'],
 [/\bstatic\b/,'A static member belongs to the type. You can use it without creating an individual object.'],
 [/\bthrow\b/,'Throw stops the normal sequence and passes an error to a handler. Check which input reaches this path.'],
 [/\b(?:foreach|for\s+\w+\s+in)\b/,'Follow one item through the body first. The next pass binds the temporary name to the next item.'],
 [/\b(?:WHERE|HAVING|GROUP BY|JOIN|SELECT)\b/,'Start with the source rows. WHERE filters rows before grouping. HAVING filters the resulting groups. A join can change the number of rows.'],
 [/\b(?:COUNT|SUM|AVG)\(/,'Check which rows enter each group. COUNT(*) counts rows. COUNT(column) skips missing values represented by SQL NULL.'],
 [/\b(?:await|async)\b/,'An asynchronous operation may finish later. Find the line that needs its result and check what can happen while you wait.'],
 [/\b(?:return)\b/,'Returning ends this call and gives its caller a result. It does not by itself put text on screen.'],
 [/\bif\b/,'Read the condition as a yes or no question. Follow the true path first, then try an input that makes it false.'],
 [/\b(?:Length|length|size|len)\b/,'A count describes how many items there are. For zero-based positions, the final position is one less than the count.'],
 [/\b(?:false|true|bool|boolean)\b/i,'A Boolean has two possible values. Look for the condition that makes this example true and what would make it false.'],
 [/\b(?:class|constructor)\b/,'A class describes a kind of object. A constructor sets up a particular object when it is created.'],
 [/\b(?:id|for|name)="/,'An id identifies an element on the page. A label uses for to point to that id. A form field uses name as the key sent on submission.'],
 [/\b(?:margin|padding|border)\s*:/,'Picture a box around the content. Padding sits inside the border. Margin separates the box from its neighbours.'],
 [/\b(?:addEventListener|onClick|onChange|event\.target)\b/,'An event records something that happened. A handler is the code that reacts to it, such as updating a counter after a click.'],
 [/\b(?:git)\s+/,'A repository holds project history. Your working files, the changes staged for the next snapshot and the last saved commit may differ.'],
 [/\b(?:index|indices)\b/i,'An index identifies a position. Check whether this system starts counting positions at zero or one before choosing an item.'],
 [/\b(?:registers?|offset)\b/i,'Check the device map before interpreting a reading. A register location tells you where to look, while the scale and unit tell you how to read the number.'],
 [/\b(?:timeout|retry|retries)\b/i,'A missing reply does not prove an operation failed. Decide whether repeating it can change the result twice.'],
 [/\b(?:test|assert|expected)\b/i,'A test compares an observed result with a rule. Start with a known case, then try one right at the boundary.']
]
const codeLanguages=new Set(['cs','objcs','js','java','objjava','cpp','objcpp','ts','py','go','rust','node','objpy','objjs','front','react','back','lua','php','ruby'])
// A framework example has more specific semantics than a keyword such as class.
const django = new Map([
 ['return render(request,"trips.html",ctx)', 'A context entry named trips supplies the list that the template loops over. Check the response for a known trip name.'],
 ['class Trip(models.Model):', 'Declare fields such as destination on the model. Django uses those fields as columns. Apply the migration before saving a Trip or querying Trip.objects.'],
 ['form.is_valid()', 'Submit a booking with a required field missing. Validation should fail and the form should report the field error without writing a row.'],
 ['client.get("/trips/")', 'The Django test client exercises the URL pattern and view together. Check both the status code and a trip name in the response.'],
 ['with transaction.atomic():', 'If ticket creation raises an exception that leaves the block, Django rolls back the seat change too. Check that the seat is still available.']
])
export function lessonContext(c,r,title,code,why,practice){
 const unit=c.units[r.j]
 const specialist=c.kit?.units.find(u=>u.good===code&&u.lesson===why)
 if(specialist)return {title:specialist.topic,idea:specialist.lesson,sample:c.kit.script.split('\n').slice(Math.max(0,specialist.line-3),specialist.line+1).join('\n'),trace:'Check line '+specialist.line+' in '+c.kit.file+'. '+specialist.err,changes:[['Show the fault',specialist.bad,specialist.err]]}
 if(practice)return {title,idea:practice.why,sample:code,trace:why}
 if(c.kit){
  const source=c.units.find(u=>u.extra?.[0][0]===code && u.extra[0][1]===why)
  if(source){
   const topic=source.title
   const previous=c.units.indexOf(source)-1
   const prior=c.kit.units[previous]
   const [before,effect]=prior?[prior.good,prior.lesson]:c.units[previous].extra[0]
   const trace=(c.kit.name==='Django' && django.get(code)) ||
     'Compare with the earlier step in '+c.kit.name+' · '+before+'\n'+effect
   return {title:topic,idea:why,sample:code,trace,excerpt:true}
  }
 }
 const language=codeLanguages.has(c.id)
 const matches=notes.filter(([rule,hint])=>{
  if(hint.startsWith('Check the device map') && !['modbus','stm32','pi','arduino','i2c'].includes(c.id))return false
  if(hint.startsWith('A class describes') && ['html','css','front','react'].includes(c.id))return false
  return rule.test(code)
 })
 const exact=c.base?.lessons.find(l=>l.example.includes(code)&&code.length>7&&c.lessons.some(x=>x.key===l.key&&x.p<=r.p))
 const anchor=c.lessons.slice(0,r.p).reverse().find(x=>x.j===r.j&&x.kind==='Existing')
 const earlier=anchor&&c.base?.lessons[anchor.old]
 const idea=language?'In '+unit.title+', focus on this part of the program. '+why:why
 if(exact)return {title,idea,sample:exact.example,trace:exact.because}
 if(earlier && !matches.length && r.k!==8 && c.lessons.filter(x=>x.j===r.j&&x.p<=r.p&&x.kind==='Existing').length===c.lessons.filter(x=>x.j===r.j&&x.p<=r.p&&x.info).length){
  return {title,idea,sample:code,trace:'Earlier in this chapter\n'+earlier.because,
    changes:[['Earlier example',earlier.example,earlier.read.split('|').join('\n')]],excerpt:language}
 }
 const trace=matches[0]?.[1]
 return {title,idea,sample:code,trace:trace||'',excerpt:language}
}

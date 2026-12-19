// Shared by the three-step laboratory and guided practice. Revisit links
// point at the lesson that introduced a skill, never at a model solution.
const vocabulary=[
 [/\b(print|println|puts|echo|console|WriteLine|cout)\b/i,'Output','Information the program shows you. Quotes mark text in code and usually disappear in the result.'],
 [/\bvariable|(?<![=!<>])=(?!=|>)/,'Variable','A name associated with a value. A single equals sign often assigns a value, while a comparison asks a question.'],
 [/\b(string|text)\b/i,'String','Text such as "12". Its characters can look like a number, but the text has to be converted before you can do arithmetic with it.'],
 [/\b(boolean|bool|true|false)\b/i,'Boolean','A yes or no value. For example, three being less than five is true.'],
 [/\b(index|array|list|tuple)\b/i,'Index','A position in a collection. Starting at zero gives the first three items positions 0, 1 and 2. Check the convention for your language.'],
 [/\b(call|function|parameter|argument|def|method)\b/i,'Function','A named action you can run. Its parameters are names in the definition. Its arguments are the actual inputs used on a call.'],
 [/\b(return|yield)\b/,'Return','Send a result back to the code that called you. A caller can keep it, display it or pass it to another operation.'],
 [/\b(if|else|condition)\b/i,'Condition','A question the program can answer yes or no to choose what happens next.'],
 [/\b(loop|while|foreach|iteration|iterate)\b/i,'Iteration','One pass through a repeated action. Check how the next pass differs and what makes repetition stop.'],
 [/\b(class|object|instance)\b/i,'Instance','One particular object, such as one ticket. Other tickets can have the same structure with different values.'],
 [/\b(private|encapsulat\w*)\b/i,'Encapsulation','Keep a value behind operations that protect its rules. A wallet can refuse a withdrawal instead of letting anyone change the balance.'],
 [/\b(async|promise|await|concurrent)\b/i,'Asynchronous work','A task can finish later. Code that needs the result must wait for it or arrange what to do when it arrives.'],
 [/\b(invariant|constraint)\b/i,'Invariant','A rule that must remain true after each allowed operation. A booking count staying within capacity is one example.'],
 [/\b(schema|table|join)\b/i,'Schema','A description of the data a system accepts, including its fields and the rules connecting records.'],
 [/\b(model|training|prediction|baseline)\b/i,'Baseline','A simple result used for comparison. A more complicated method should earn its extra work.'],
 [/\b(test|assert|expected|regression)\b/i,'Regression','A change that breaks behaviour that previously worked. Save the failing example as a check against it happening again.'],
 [/\b(exception|error|failure)\b/i,'Failure','Compare what happened with the smallest example that should have worked. Identify the first difference before changing anything.'],
 [/\b(frame|packet|response|register)\b/i,'Protocol','An agreement about the meaning and order of exchanged information. Use the format specified for this device or service.']
]
export function orient(host,c,r,library,show){
 const block=document.createElement('details')
 block.className='orientation13 review'
 const add=(tag,text)=>{
  const node=document.createElement(tag)
  node.textContent=text
  block.append(node)
  return node
 }
 const clean=x=>String(x).replace(/~([^~\n]+)~/g,'$1')
 const refs=r.skill.refs
 add('summary','Learning goal & earlier skills')
 add('p',clean(r.foundation ? r.skill.goal : r.skill.teaches))
 if(!r.p&&c.design)add('p',c.design.primer)
 if(!refs.length)add('small',c.prior)
 else for(const ref of refs){
  const source=library[ref.ci]
  const b=add('button',ref.reason+' · '+(c===source?'':source.name+' · ')+(ref.p+1)+' · '+ref.title)
  b.className='subtle'
  b.onclick=()=>show(ref.ci,ref.p)
 }
 const text=[r.title,r.skill.teaches,r.info?.[0],c.base?.lessons[r.old]?.example].join(' ')
 for(const [,term,note] of vocabulary.filter(([re])=>re.test(text)).slice(0,3)){
  add('b',term);add('p',note)
 }
 host.append(block)
}


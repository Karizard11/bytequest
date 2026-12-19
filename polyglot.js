// Each row describes one public operation. State-changing missions are called twice.
export const langs=['Python','Java','JavaScript','C#','C++']
export const ids=['objpy','objjava','objjs','objcs','objcpp']
const rows=`Badge read points~get~v+1~v~An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.~Return the exact points stored during construction.
Ticket cost price~get~v*2~v*3~A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.~Return the price of three tickets.
Meter offset reading~get~v+2~v-2~The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.~Report the reading minus two without changing the original.
Crate volume side~get~v*v~v*v*v~A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.~Return the volume of a cube of the stored side length.
Player award score~calc~v+x~v+x*2~A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.~Return score plus twice x without changing the score.
Basket subtotal count~calc~v+x~v*x~A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.~Treat x as the unit price and return the cost of all stored items.
Clock later hour~calc~v+x~(v+x)%24~A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.~Return the hour after x nonnegative hours on a 24-hour clock.
Trip remaining length~calc~v+x~v-x~Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.~Return length minus x as a signed difference.
Counter add count~state~v+1~v+x~An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.~Increase count by x, save it and return the new count.
Battery use charge~state~v+x~v-x~The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.~Subtract x from charge on every call and return the new balance.
Wallet deposit balance~guard~x>=0~x>0~An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.~Accept positive x only. Add it to balance and return the resulting balance.
Bank spend balance~spend~x<v~x<=v~An exact spend should succeed. A guard belongs before the mutation so a failed spend leaves the object unchanged.~Subtract x only if the nonnegative cost is affordable, including equality. Return balance.
Tank refill level~cap~v+x<=12~v+x<=10~A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.~Add x only when the new level would be at most 10. Return the level.
Stock reserve units~spend~x<=v~x<v~Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.~Take x units only if at least one will remain. Return the current stock.
Record improve best~replace~x<v~x>v~Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.~Keep the larger of x and best, storing and returning it.
Thermostat set target~replace~x<=25~x<=30~Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.~For nonnegative x replace target only up to 30 inclusive. Return the resulting target.
Timer reset elapsed~state~v+x~x~A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.~Replace elapsed with x and return the stored value.
Score bonus points~helper~v+x~v+x*3~A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.~Make the helper compute points plus three times x and call it from bonus.
Receipt total fee~helper~v*x~v+x~The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.~Use the helper to add the fixed fee to x and return the total.
Ledger reward credits~update~v+x~v+2*x~A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.~Use the helper to add double x to credits. Store the result and return the new credits each time.
Premium price rate~inherit~x*2~x*3~A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.~Override price so a Premium instance returns three times x.
Express days speed~inherit~x+2~x+1~A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.~Override days to return x plus one.
Gold award tier~extend~base(x)+1~base(x)+5~Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.~Use the parent result of twice x and add five.
Member shipping plan~extend~base(x)+2~base(x)-1~An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.~Reuse the parent shipping cost and subtract one.
Square measure side~composition~v+x~v*x~Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.~Have the helper object multiply its stored side by x. The outer measure method delegates to the helper.
Invoice amount price~composition~v+x~v*x+2~A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.~Delegate to the price rule. It should multiply price by x and add a fixed two.
Route estimate distance~composition~v*x~v+x~A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.~Make the inner rule add the supplied detour x to its stored distance.
Station add total~nested~v+x~v+x*2~A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.~Delegate to one persistent rule object. Increase its total by twice x on every call and return its new total.
Workshop charge bill~nested~v+x~v+x+1~A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.~Add x and a service fee of one to the inner bill per call. Return the new bill.
Pass ride credits~safe~x<v~x<=v~Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.~Complete the composed pass. Debit x when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits.`
const exp=(s,v,x)=>Function('v','x','base','return '+s)(v,x,t=>2*t)
export function poly(add,which){
 const lang=langs[which],py=which===0,js=which===2,java=which===1,cs=which===3,cpp=which===4,typed=!(py||js)
 const guide=py?'self is the instance passed to a method. __init__ sets up each new object. Indentation defines the body.':js?'The constructor runs when new creates an object. Inside a method this names the current instance.':cpp?'The constructor shares the class name. this-> accesses a member through the current object pointer. End a class with a semicolon.':cs?'The constructor shares the class name. this refers to the instance. Mark a base method virtual and its replacement override.':'A constructor shares the class name and has no return type. this refers to the current instance. A private field is visible only inside its class.'
 rows.split('\n').forEach((row,i)=>{
 let [names,mode,demo,target,why,goal]=row.split('~')
 const [name,method,field]=names.split(' ')
 if(i===10)demo='x>=3'
 const parameter=['','','','','reward',py?'unit_price':'unitPrice','hours','traveled','increment','cost','amount','cost','amount','requested','candidate','degrees','seconds','reward','subtotal','reward','units','days','points','distance','width','quantity','detour','reading','amount','fare'][i]
 const describe=s=>parameter?s.replace(/\bx\b/g,parameter):s
 const protectedState=[10,11,12,13,29].includes(i)
 const access=py?'Use _balance to tell other Python programmers it is internal. This naming convention does not block writes.':js?'The #balance field can only be used inside Bank. A public balance field would let callers skip spend.':'Keep balance private. Outside code should ask the public spend method to check a request.'
 if(i===11){
  why='Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. '+access
  goal='Start with a nonnegative balance. Spend x only when it is nonnegative and affordable, including an exact payment. Otherwise leave the balance unchanged. Return the stored balance. '+access
 }
 if([11,12,13,29].includes(i)){
  demo='x>=0&&'+demo
  target='x>=0&&'+target
  if(i!==11)goal+=' Reject negative requests without changing the stored value.'
 }
 goal=describe(goal)
 why=describe(why)
 const child=['inherit','extend'].includes(mode),composed=['composition','nested','safe'].includes(mode),helper=['helper','update'].includes(mode),mutate=['guard','state','spend','cap','replace','update','nested','safe'].includes(mode)
 const member=i===11&&py?'_balance':i===11&&js?'#balance':field
 const action=py?'self.':cpp?'this->':'this.'
 const parent=py||js?'super'+(py?'()':'')+'.':java?'super.':cs?'base.':'Policy::'
 const plain=mode==='get'
 const literal=py?'initial':'initial'
 const expr=raw=>raw.replace(/([*+%<>-]=?)/g,' $1 ').replace(/\bv\b/g,action+member).replace('base(x)',parent+method+'(x)').replace('&&',py?' and ':' && ')
 const semi=py?'':';',pad=py?'    ':'  '
 const ind=(s)=>s.split('\n').map(x=>pad+x).join('\n')
 function block(top,s,ending=''){return top+(py?':':' {')+'\n'+ind(s)+(py?'':'\n}'+ending)}
 function klass(n,b,inherits=false){return block('class '+n+(inherits?(py?'(Policy)':cpp?' : public Policy':cs?' : Policy':' extends Policy'):'') ,b,cpp?';':'')}
 function methodBody(n,s,x=true,flag=''){
  const args=py?'self'+(x?', x':''):x?(typed?'int x':'x'):''
  const head=py?'def ':js?'':(cpp?'':'public ')+((cpp||cs)&&flag==='base'?'virtual ':cs&&flag?'override ':'')+'int '
  return block(head+n+'('+args+')'+(cpp&&flag==='sub'?' override':''),s)
 }
 function setup(n,inner=false){
  const f=inner?'rule':member
  const def=typed?(cpp?'private:\n':'private ')+(inner?'Rule':'int')+' '+f+';\n'+(cpp?'public:\n':''):js&&i===11?'#balance;\n':''
  const cn=py?'def __init__(self, initial)':js?'constructor(initial)':(cpp?'':'public ')+n+'(int initial)'
  if(cpp&&inner)return def+cn+' : rule(initial) {}'
  return def+block(cn,action+f+' = '+(inner?(py?'':'new ')+'Rule(initial)':literal)+semi)
 }
 function classCode(raw,stub=false){
  const e=expr(raw),v=action+member
  const ret=s=>'return '+s+semi
  const missing=py?'# Write the method body here\npass':'// Write the method body here'
  if(child){
   const root=klass('Policy',(cpp?'public:\n':'')+methodBody(method,ret(mode==='extend'?'x * 2':'x'),true,'base'))
   return root+'\n\n'+klass(name,(cpp?'public:\n':'')+methodBody(method,stub?missing:ret(e),true,'sub'),true)
  }
  let body=ret(e)
  if(mutate){
   if(['guard','spend','cap','replace','safe'].includes(mode)){
    const value=mode==='replace'?'x':v+(['guard','cap'].includes(mode)?' + x':' - x')
    body=block(py?'if '+e:'if ('+e+')',v+' = '+value+semi)+'\n'+ret(v)
   }else body=v+' = '+(helper?action+'calculate(x)':e)+semi+'\n'+ret(v)
  }
  const first=setup(composed?'Rule':name)
  const addon=helper?'\n'+methodBody('calculate',stub?missing:ret(e)):''
  if(mode==='helper')body=ret(action+'calculate(x)')
  const code=klass(composed?'Rule':name,first+addon+'\n'+methodBody(composed?'apply':method,stub&&!helper?missing:body,!plain))
  return !composed?code:code+'\n\n'+klass(name,setup(name,true)+'\n'+methodBody(method,ret(action+'rule.'+'apply(x)')))
 }
 const make=(v,x)=>{
  const input=child?'':String(v),call=method+'('+(plain?'':x)+')'
  return (py?name+'('+input+')':cpp?name+'('+input+')':'new '+name+'('+input+')')+'.'+call
 }
 const evalStep=(v,x,formula)=>{
  const out=exp(formula,v,x)
  if(['guard','cap'].includes(mode))return out?v+x:v
  if(mode==='replace')return out?x:v
  if(['spend','safe'].includes(mode))return out?v-x:v
  return out
 }
 const cases=(plain?[[4],[8],[0],[2]]:child?[[2],[5],[1],[8]]:[[4,2],[8,5],[0,0],[3,3],[6,1],[2,9],[8,30],[5,25],[2,0]])
 if(protectedState)cases.push([4,-2],[0,-1],[4,4],[4,5])
 const solve=([a,b],formula)=>{
  const x=child?a:b,v=child?0:a,first=evalStep(v,x,formula)
  return first
 }
 const call=arr=>make(child?0:arr[0],child?arr[0]:arr[1])
 const changed=cases.find(x=>solve(x,demo)!==solve(cases[0],demo))
 const invocation='@'+call(cases[0])+'@'+call(changed)+'@'
 const snippet=classCode(demo)
 const program=snippet+'\n\n'+(py?'print('+invocation+')':js?'console.log('+invocation+');':cpp?'int main() {\n  std::cout << '+invocation+' << "\\n";\n}':cs?'class Program {\n  static void Main() {\n    Console.WriteLine('+invocation+');\n  }\n}':'class Main {\n  public static void main(String[] args) {\n    System.out.println('+invocation+');\n  }\n}')
 const header=cpp?'#include <iostream>\n\n':cs?'using System;\n\n':''
 const probes=cases.map(arr=>[call(arr),solve(arr,target)])
 if(i===11)probes.unshift(...probes.splice(-3))
 if(mutate)for(const [j,[v,x,y]] of [[8,2,3],[3,3,1],[5,1,5],...(protectedState?[[4,-2,1],[4,9,4]]:[])].entries()){
  const obj='unit'+j
  const init=(py?obj+' = '+name+'('+v+')\n':'const '+obj+' = new '+name+'('+v+');\n')+obj+'.'+method+'('+x+')'+(py?'':';')
  probes.push([obj+'.'+method+'('+y+')',evalStep(evalStep(v,x,target),y,target),init])
 }
 const lesson=header+describe(program),answer=header+describe(classCode(target))
 let start=header+describe(classCode(target,true))
 if(i===11&&typed){
  start=start.replace('private','public')
  goal='First change the field from public to private. '+goal.replace(access,'')
 }
 const lines=lesson.split('\n'),at=lines.findIndex(s=>s.includes('@'))+1
 const mark=lines.findIndex(s=>s.includes(describe(expr(demo))))+1
 const whyCall=call(cases[0])+' gives '+solve(cases[0],demo)+'. '+(child?'The replacement method belongs to '+name+'.':plain?'The value 4 is stored by the constructor.':'The first argument 4 initializes the object and 2 goes to '+method+'.')
 const options=[...new Set([...cases.map(x=>String(solve(x,demo))),...cases.map(x=>String(solve(x,target))),'No output'])].slice(0,3)
 const title=(i===29?'Project · ':'')+['Instance methods','Computed getters','Fields and parameters','Derived quantities','Passing arguments','Modeling a basket','Wrap-around time','Independent receivers','Persistent state','Signed changes','Validate before mutation','Encapsulation · Protect a balance','Capacity checks','Reserve an item','Keep a personal best','Controlled replacement','Reset a lifetime','Extract a helper','Stable public interfaces','Queries and commands','Override a method','Honor a signature','Call the parent','Adapt inherited behavior','Object composition','Delegate pricing','Wrap a service','Retain a collaborator','Coordinate state changes','Transit pass'][i]
 const test={probes,hint:goal+' '+guide}
 const settings={lang,poly:{which,name,method,child,plain,mutate,privateField:typed&&protectedState?field:null},group:['Classes and state','Encapsulation and rules','Inheritance and composition'][Math.floor(i/10)],tour:at+'|'+whyCall+' / '+(header?3:1)+'|'+guide+' / '+mark+'|'+why+' / '+at+'|The returned number goes back to the output line. '+whyCall}
 if(js&&i===11)test.need='#balance'
 if(i===11){
  const stateLine=lines.findIndex(s=>s.includes(member)&&!s.includes('return'))+1
  const checkLine=lines.findIndex(s=>s.trim().startsWith('if '))+1
  settings.tour=stateLine+'|'+access+' / '+at+'|The constructor stores four credits. We then ask to spend two. / '+checkLine+'|The name cost tells us what the number means. The first test rejects negative amounts. The example also rejects an exact payment. Which comparison needs to change? / '+(checkLine+1)+'|A valid request subtracts two from four and stores two. Failed requests skip this line. / '+at+'|The method returns the remaining balance. Try spending the full four in Mission.'
  settings.changed='A different account starts with eight credits. Spending five leaves three. An exact payment should also be possible in your mission.'
  settings.gap=start.indexOf(typed?'public':py?'# Write':'// Write')
 }
 add(title,why,guide+'|Read ~'+call(cases[0])+'~ from left to right. First create the object, then call ~'+method+'~.|'+(mutate?'The mission also calls the same object again. Write down its new state after every change.':'Use Compare languages to see how this design looks in another language.'),lesson,options,whyCall,{output:String(solve(changed,demo)),hint:'Replace only the selected object creation and method call.'},goal+' Complete the missing method body. '+(mutate?'The tests reuse your object, so update its field.':''),start,answer,test,settings)
 })
}
export const objectCourses=langs.map((l,i)=>[ids[i],l+' · Object design','Build classes in '+l+'. Protect state, override a policy, delegate work and compare five implementations.',['python','coffee','javascript','braces','cplusplus'][i],['#84d8ff','#ffbc87','#ffdb66','#caadff','#87caff'][i],'After '+l,'Transit pass',add=>poly(add,i)])


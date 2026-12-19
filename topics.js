// A pipe in a lesson is used only to separate the two explanation paragraphs.
// Walkthrough stops refer to lines in the example, not the mission starter.
export const rows=(expr,pairs,need)=>({expr,rows:pairs,need})
export const probes=(steps,need)=>({probes:steps,need})
export function make(add,lang){
 return (title,why,read,example,choices,because,edit,tour,goal,start,answer,test,hint)=>{
  add(title,why,read,example,choices,because,String(edit),goal,start,answer,{...test,hint},{lang,tour})
 }
}
export function typescript(add){
 const a=make(add,'TypeScript')
 a('Your first type','TypeScript checks JavaScript before it runs. A type describes which values a name can hold. Try an invalid value and read the line number in the error.',
 'A colon after a variable name introduces its type. ~number~ accepts numeric values.|The compiler removes these annotations before JavaScript runs. Text inside quotes has the type string.',
 'const coins: number = @4@7@;\nconsole.log(coins + 1);',['5','41','4'],'Four is a number. The plus operator adds one.',8,
 '1:number|Check the value on the right against the annotation. / 2|Only after checking does JavaScript compute the sum.',
 'Use an explicit string annotation for a constant named zone. Store Harbor and log zone.','const zone: number = "Harbor";\nconsole.log(zone);','const zone: string = "Harbor";\nconsole.log(zone);',{output:'Harbor',need:'zone\\s*:\\s*string'},'The string annotation belongs after the variable name.')
 a('Inference and reassignment','A type can come from the first assigned value. Inference keeps obvious declarations brief while still catching incompatible updates.',
 'A let variable can change. The initial number tells TypeScript what future values should look like.|A string can be converted explicitly with ~Number~ before assigning it.',
 'let speed = 2;\nspeed = Number("@9@4@");\nconsole.log(speed + 1);',['10','91','3'],'Number converts the text to 9 before the assignment.',5,
 '1|Infer number from the initial 2. / 2|Convert the new input. / 3|Add one using arithmetic.',
 'Keep the numeric counter. Convert the text "8" and add it to 2 before logging count.','let count = 2;\nconst text = "8";\n','let count = 2;\nconst text = "8";\ncount += Number(text);\nconsole.log(count);',{output:'10',need:'Number\\s*\\(text'},'Adding the unconverted text would concatenate it.')
 a('Typed functions','A function signature describes what a caller supplies and what the caller receives. It can catch a missing return before the game runs.',
 'Annotate each parameter after its name. Put a return type after the closing parenthesis.|Returning a value lets another function use it. Logging it is a separate job.',
 'function twice(n: number): number {\n  return n * 2;\n}\nconsole.log(twice(@3@5@));',['6','3','undefined'],'The argument 3 and result 6 both satisfy number.',10,
 '4|Supply the argument. / 1|Check the input and promised result types. / 2|Return a product.',
 'Write cost(hours) with a numeric parameter and an explicit numeric return. Charge 6 per hour.','function cost(hours: number): number {\n  \n}','function cost(hours: number): number { return hours * 6; }',rows('cost',[[[2],12],[[0],0],[[5],30]],'\\)\\s*:\\s*number'),'Multiply and return the result.')
 a('Type aliases','A single concept such as a position needs several related fields. Name the shape once and reuse it.',
 '~type~ assigns a name to a description. Each property has its own type.|A value must have all the required properties. Access them with a dot.',
 'type Point = { x: number; y: number };\nconst p: Point = { x: @2@6@, y: 3 };\nconsole.log(p.x + p.y);',['5','23','2'],'Both coordinates are numbers, so the sum is numeric.',9,
 '1|Name the two-coordinate shape Point. / 2|Check that both coordinates exist. / 3|Read the checked properties.',
 'Define a type Pilot with name as string and xp as number. Return the xp in score(p).','type Pilot = {};\nfunction score(p: Pilot) {\n  \n}','type Pilot = {name:string; xp:number};\nfunction score(p: Pilot) { return p.xp; }',rows('score',[[[{name:'Jo',xp:5}],5],[[{name:'Ada',xp:0}],0]],'type\\s+Pilot[\\s\\S]*name\\s*:\\s*string'),'Declare both fields inside braces.')
 a('Interfaces','An interface gives a shared name to a shape. Code that only needs a name can accept different objects that provide one.',
 'Write ~interface~ and a name, then put required properties inside braces.|TypeScript compares shapes. An existing value can have more fields than the function uses.',
 'interface Named { name: string }\nfunction read(p: Named) { return p.name; }\nconst pilot = {name:"@Jo@Ada@",xp:9};\nconsole.log(read(pilot));',['Jo','9','A type error'],'The extra xp property is fine on the variable. It has the name read needs.','Ada',
 '1|Define the minimum required information. / 3|The pilot includes both name and xp. / 4|read can use this variable because its shape fits.',
 'Declare interface Sized with a numeric size. Return true from fits(item) when its size is no greater than 5.','interface Sized {}\nfunction fits(item: Sized) {\n}','interface Sized {size:number}\nfunction fits(item: Sized) { return item.size <= 5; }',rows('fits',[[[{size:5}],true],[[{size:6}],false],[[{size:1}],true]],'interface\\s+Sized'),'Read item.size and include the boundary.')
 a('Typed arrays','A list needs a type for its elements. This protects a numeric calculation from accidental text entries.',
 '~number[]~ means an array of numbers. Empty arrays are allowed.|Start a sum at zero. In a for…of loop each item has the array’s element type.',
 'const values: number[] = [1, @3@5@];\nlet sum = 0;\nfor (const n of values) sum += n;\nconsole.log(sum);',['4','13','2'],'The typed loop adds both numbers.',6,
 '1|Check every entry. / 3|n first holds 1 and then 3. / 4|The final sum is 4.',
 'Write total(values) for a number array. Return the sum, including 0 for an empty array.','function total(values: number[]): number {\n}','function total(values: number[]): number {\n  let sum = 0;\n  for (const n of values) sum += n;\n  return sum;\n}',rows('total',[[[[2,4]],6],[[[]],0],[[[-1,3]],2]]),'Declare the running sum outside the loop.')
 a('Union types','A field sometimes arrives as text and sometimes as a number. A union records that choice without giving up type checking.',
 'A vertical bar joins alternatives. ~typeof~ lets a branch narrow the type to one possibility.|Convert both paths to the same output shape so callers can use the result directly.',
 'function plus(x: string | number) {\n  if (typeof x === "string") return Number(x) + 1;\n  return x + 1;\n}\nconsole.log(plus(@"4"@6@));',['5','41','4'],'The string branch explicitly converts before adding.',7,
 '5|Send text into plus. / 2|Narrow to string and convert. / 3|A numeric input would use the remaining branch.',
 'Write scale(x) for number or numeric string. Convert the input and multiply by 3.','function scale(x: number | string) {\n}','function scale(x: number | string) { return Number(x) * 3; }',rows('scale',[[['5'],15],[[3],9],[['0'],0]],'\\|'),'Number works for either input type.')
 a('Optional information','A missing nickname should not break a profile. Make absence part of the contract.',
 '~nickname?~ means the property may be absent. Reading it can give undefined.|~??~ chooses a fallback for undefined or null. An empty string is still a supplied value.',
 'type User = { nickname?: string };\nfunction label(u: User) { return u.nickname ?? "Guest"; }\nconsole.log(label(@{}@{nickname:"Kai"}@));',['Guest','undefined','Kai'],'The object supplies no nickname, so the fallback is used.','Kai',
 '1|The question mark permits omission. / 3|Pass an empty object. / 2|Return the fallback instead of accessing a missing value.',
 'Write bonus(p) for {xp?:number}. Return xp if supplied, otherwise 10. Preserve zero.','function bonus(p: {xp?:number}) {\n}','function bonus(p: {xp?:number}) { return p.xp ?? 10; }',rows('bonus',[[[{}],10],[[{xp:0}],0],[[{xp:7}],7]]),'A truthiness check would treat 0 as absent.')
 a('Literal choices','For a small set of allowed modes, accepting arbitrary text makes typos easy. A literal union lists the exact permitted values.',
 'Put the quoted alternatives in a type alias. A misspelled value now fails checking.|A conditional expression uses a question mark for the true result and a colon for the alternative.',
 'type Mode = "day" | "night";\nfunction light(m: Mode) { return m === "day" ? 1 : 0; }\nconsole.log(light("@day@night@"));',['1','0','day'],'The argument is one of the permitted strings and matches day.',0,
 '1|Only these two values are legal. / 2|Choose a result using the current mode. / 3|Try an unsupported spelling to see a compiler diagnostic.',
 'Define Pass as "basic" or "plus". Return 2 for basic and 5 for plus from fee(p).','type Pass = "basic" | "plus";\nfunction fee(p: Pass) {\n}','type Pass = "basic" | "plus";\nfunction fee(p: Pass) { return p === "plus" ? 5 : 2; }',rows('fee',[[['basic'],2],[['plus'],5]],'p\\s*:\\s*Pass'),'Compare the string to one allowed value.')
 a('Generics','A helper can preserve an input type even when that type changes between calls. A generic parameter names that type for one call.',
 '~<T>~ declares a type parameter. Repeating T on the input and result connects their types.|The caller usually lets the compiler infer T. This keeps the relationship even for arrays and objects.',
 'function echo<T>(value: T): T { return value; }\nconsole.log(echo(@12@"go"@));',['12','T','value'],'The first call infers number. A string call would infer a string type.','go',
 '1|T stands for the type supplied to this call. / 2|Pass a number and get the same number back.',
 'Write pair<T>(value) to return a T array containing the value twice.','function pair<T>(value:T): T[] {\n}','function pair<T>(value:T): T[] { return [value,value]; }',rows('pair',[[[2],[2,2]],[['Jo'],['Jo','Jo']]],'pair\\s*<T>'),'Use T[] for the returned array and repeat the input inside square brackets.')
 a('Discriminated unions','A success has a result. A failure has a reason. One object with both fields optional makes it possible to forget both.',
 'Give each shape a distinct literal tag. Checking that tag narrows the available fields.|Inside a narrowed branch the matching data is required, so no fallback is necessary.',
 'type Reply = {ok:true; n:number} | {ok:false; why:string};\nfunction show(r:Reply) { return r.ok ? r.n : r.why; }\nconsole.log(show(@{ok:true,n:4}@{ok:false,why:"Wait"}@));',['4','Wait','true'],'The true tag selects the numeric branch.','Wait',
 '1|These two shapes carry different payloads. / 2|The boolean tag determines the safe property. / 3|Only the matching field is supplied.',
 'Return points for a win, or 0 for a loss. Use the supplied Result type.','type Result = {win:true; points:number} | {win:false};\nfunction award(r: Result) {\n}','type Result = {win:true; points:number} | {win:false};\nfunction award(r: Result) { return r.win ? r.points : 0; }',rows('award',[[[{win:true,points:8}],8],[[{win:false}],0],[[{win:true,points:0}],0]]),'Check r.win before accessing r.points.')
 const project='type Entry = {kind:"earn"; xp:number} | {kind:"reset"};\nfunction balance(log: Entry[]): number {'
 a('Project · Event ledger','Build an experience balance from a sequence of typed events. A reset must clear only the points earned before it.',
 'Read the events in order. Keep a running balance outside the loop.|Check the event kind before reading fields. A reset needs no amount.',
 'type Move = {amount:number};\nconst moves:Move[] = [{amount:5},{amount:@2@4@}];\nlet n=0;\nfor(const m of moves) n += m.amount;\nconsole.log(n);',['7','2','5'],'Both entries contribute to the stored total.',9,
 '2|Build a list of typed records. / 3|Initialize the balance once. / 4|Each event changes that balance. / 5|Read it after the final event.',
 'Complete balance(log). Start at zero. An earn event adds its xp. A reset event clears the balance. Return the final number.',project+'\n  \n}',project+'\n  let n=0;\n  for(const e of log) {\n    if(e.kind==="reset") n=0;\n    else n+=e.xp;\n  }\n  return n;\n}',rows('balance',[[[[]],0],[[[{kind:'earn',xp:8},{kind:'reset'},{kind:'earn',xp:2}]],2],[[[{kind:'earn',xp:3},{kind:'earn',xp:7}]],10],[[[{kind:'reset'}]],0]],'log\\s*:\\s*Entry\\[\\]'),'Inside the loop, check kind and change the same balance variable.')
}

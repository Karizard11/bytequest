// First contact with the editor. Model the visible effect before showing a quiz.
const intros={
 py:[['Ahoy','Welcome','Hello crew'],'Pick a greeting for the harbour sign.','print("§")','Python displays the text you put between the quotes.'],
 js:[['On air','Live','Streaming'],'Choose the badge listeners see when they tune in.','badge.textContent = "§";','The badge is a page element. Assigning textContent changes the words people see.'],
 cs:[['Shield up','Heal','Respawn'],'Pick a game event to record in a C# console.','Console.WriteLine("§");','WriteLine displays the event and moves to the next line.'],
 cpp:[['North','South','West'],'Send a direction to the C++ output stream.','std::cout << "§" << "\\n";','Each << sends a value to the stream. The final newline ends the reading.'],
 java:[['Queued','Printing','Complete'],'Trace a print job through a Java service.','System.out.println("§");','System.out is the standard output stream. The lab supplies the main method.'],
 rust:[['Orbit','Landing','Survey'],'Pick a signal for the rover radio.','println!("Rover {}", "§");','The println! macro fills the braces with the next value.',x=>'Rover '+x],
 go:[['200','404','503'],'Choose a response code for the request log.','fmt.Println("HTTP", §)','Println puts a space between the label and the number.',x=>'HTTP '+x],
 ruby:[['Otters','Owls','Foxes'],'Choose a team and hear the home chant.','team = "§"\nputs "Go #{team}!"','Interpolation inserts the team name into a double-quoted string.',x=>'Go '+x+'!'],
 php:[['Expo','Meetup','Code Jam'],'Pick an event and inspect the HTML the server sends.','echo "<h1>§</h1>";','echo sends markup as text. The PHP opening tag is supplied.',x=>'<h1>'+x+'</h1>'],
 lua:[['Crystal','Key','Pearl'],'Open a chest and choose its drop.','print("Loot " .. "§")','Two dots join the reward label to the item name.',x=>'Loot '+x],
 ts:[['Paid','Pending','Refunded'],'Choose an order label for a typed field.','const state: string = "§";\nconsole.log(state);','The string annotation tells TypeScript to expect text.'],
 html:[['Gig guide','Tickets','Artists'],'Rename the main heading on a festival page.','<h1>§</h1>','The opening and closing h1 tags mark the page heading.']
}
const experiments={
 css:["Choose a colour. The selector picks the heading and color changes its letters.",["Navy","Teal","Purple"],x=>"h1 { color: "+x.toLowerCase()+"; }",()=>"Departure board"],
 sql:["Choose a column to see one value from a table with a single trip.",["name","gate","seats"],x=>"SELECT "+x+" FROM trips;",x=>({name:"Harbor",gate:"East",seats:"12"})[x]],
 linux:["Try a command in a sample folder. Read the result below it.",["pwd","ls","cat note"],x=>x,x=>({pwd:"/work",ls:"note","cat note":"Gate open"})[x]],
 gitops101:["Try these commands in a sample repository. The file has one edit waiting to be saved.",["cat route","git status --short","git diff"],x=>x,x=>({"cat route":"Hill","git status --short":" M route","git diff":"-Bay\\n+Hill"})[x]]
}
export function firstStep(id){
 if(experiments[id]){
  const [intro,names,make,show]=experiments[id]
  return {id,intro,names,make,show,explain:intro}
 }
 const entry=intros[id]
 if(!entry)return
 const [names,intro,code,explain,show]=entry
 return {id,names,intro,explain,show,make:text=>code.replace('§',text),html:id==='html'}
}
export function firstDemo(root,card,play){
 const demo=document.createElement('div')
 demo.className='first11'
 demo.innerHTML='<div><small>What you write</small><pre></pre><small>What appears</small><output aria-live="polite"></output></div><div class="variants26"></div>'
 const names=card.names
 const pick=n=>{
  demo.querySelector('pre').textContent=card.make(names[n])
  const out=demo.querySelector('output')
  out.textContent=card.show?card.show(names[n]):names[n]
  if(card.id==="css")out.style.cssText="background:white;padding:6px;color:"+names[n]
  if(card.id==="gitops101")out.style.whiteSpace="pre-wrap"
  demo.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 }
 for(const [i,name] of names.entries()){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=name
  b.className='subtle'
  b.onclick=()=>{pick(i);play?.win(demo.querySelector('output').textContent)}
  demo.lastElementChild.append(b)
 }
 root.append(demo)
 pick(0)
}

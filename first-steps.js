// First contact with the editor. Model the visible effect before showing a quiz.
const intros={
 py:['print("§")','print is a built-in action. Parentheses tell Python to do it now. Put the message between the quotation marks.'],
 js:['console.log("§");','console is the place for messages. The dot selects its log action. The parentheses contain the message. The semicolon ends this instruction.'],
 cs:['Console.WriteLine("§");','Console is the text screen. The dot selects WriteLine, which displays a message and moves to the next line. Put the message inside the parentheses. The semicolon ends the instruction.'],
 cpp:['std::cout << "§" << "\\n";','std::cout is the destination for text. Each << sends something there. The final \\n moves to a new line. A semicolon ends this instruction.'],
 java:['System.out.println("§");','System.out is where Java sends text. println displays the message in parentheses and moves to a new line. The game supplies the main method that starts the program.'],
 rust:['println!("§");','println! tells Rust to display a line. The ! is part of this tool’s spelling. Put the message in parentheses. The semicolon finishes this instruction.'],
 go:['fmt.Println("§")','fmt is a group of tools that comes with Go. The dot selects Println, which displays the value inside parentheses and starts a new line.'],
 ruby:['puts "§"','puts is the action. Put a space and then the message in quotes. Ruby prints the message on its own line.'],
 php:['echo "§";','echo displays the message after it. The semicolon marks the end of this instruction. The editor supplies the PHP opening tag.'],
 lua:['print("§")','print displays a value on the screen. Parentheses pass the message to that action. Lua starts the next message on a new line.'],
 ts:['console.log("§");','This is also valid JavaScript. TypeScript can check what kind of data you use before you run it. The dot selects the log action.'],
 html:['<h1>§</h1>','The opening tag <h1> begins a top-level heading. The slash in </h1> ends it. The browser shows the words between them.']
}
export function firstStep(id){
 const entry=intros[id]
 if(!entry)return
 const html=id==='html'
 return {intro:id==='py'?'Python follows the instructions you write. The ~print~ instruction shows a message. Choose a word below and watch how the code and its output change.':html?'HTML describes a page. Change the words between the tags to change the heading.':'Code is a set of instructions for a computer. Output is what you see after those instructions run. Quotation marks tell the computer which characters are text. Choose a message to see the output.',explain:entry[1],make:text=>entry[0].replace('§',text),html}
}
export function firstDemo(root,card){
 const demo=document.createElement('div')
 demo.className='first11'
 demo.innerHTML='<div><small>What you write</small><pre></pre><small>What appears</small><output aria-live="polite"></output></div><div class="variants26"></div>'
 const names=['Welcome','Ready','Go!']
 const pick=n=>{
  demo.querySelector('pre').textContent=card.make(names[n])
  demo.querySelector('output').textContent=names[n]
  demo.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 }
 for(const [i,name] of names.entries()){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=name
  b.className='subtle'
  b.onclick=()=>pick(i)
  demo.lastElementChild.append(b)
 }
 root.append(demo)
 pick(0)
}

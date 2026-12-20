import {references} from "./concepts"

const cues={
 Python:["What should happen on the first line that changes a value? Write down its value before and after that line.","Trace the smallest input by hand. If a function should send a value back, check whether return is inside the right block."],
 JavaScript:["Which value changes when you run the next line?","Follow one input through the function. Compare the value you return with the one you see in the console."],
 SQL:["Which rows belong in the result? Pick one that should stay and one that should go.","Start with the table after FROM. Check the rows left by WHERE before you count, group or sort them."],
 HTML:["Which part of the page should a visitor be able to find or use?","Trace the opening and closing tags. Check that each attribute belongs to the element it describes."],
 CSS:["Which element should change? Find it in the HTML before changing the style.","Read the selector separately from its rule. If it matches more elements than intended, include the surrounding class."],
 Git:["Which copy are you changing, the file you edit, the staged copy, or the saved history?","Check git status before and after one command. A file can have both staged and unstaged changes."],
 Shell:["Where are you standing in the folder tree? Which file can you reach from there?","Run just the first command in the practice terminal. Check its printed lines and the files it changes before adding the next command."]
}
function cue(t){
 if(t.file==="Prediction.txt")return ["Which value does the last instruction read? Follow just that value from the start.","Work through the example once with the new input. Check whether the question wants a value, a count or the exact printed text."]
 if(t.spec?.output!=null)return ["Compare your first output line with the target, including capital letters.","Check each printed line in order. Keep spaces inside the quotes and look for missing or extra line breaks."]
 if(t.spec?.fieldLab)return ["What does one row represent? Choose one record and follow it through your rule.","Try draft on a single example. Compare the value and its type with the requested measurement before combining results."]
 if(t.spec?.webTest?.kind==="express")return ["Which request should reach your handler?","Match both the method and path. Check the response status before checking its body."]
 if(t.spec?.ops)return ["Which part of the starting state must change?","Try one scenario. Compare the requested end state with the first place your steps diverge."]
 return cues[t.l?.lang]||["Pick one requirement. What would you see if that part alone worked?","Start with the smallest example. Write down the expected result, run your draft and compare the first difference."]
}
export const nudgeFor=t=>cue(t)[0]
export function stepHint(t,lead){
 const hint=t.hint?.trim()
 if(hint&&hint!==nudgeFor(t)&&![lead,t.guide?.idea,t.answer?.length>12?t.answer:null].some(s=>s&&hint.includes(s)))return hint
 return cue(t)[1]
}
export function studyGuide(open,esc,c,t,g){
 const lang=t.l?.lang||({py:"Python",js:"JavaScript",html:"HTML",css:"CSS",sql:"SQL",linux:"Shell",gitops101:"Git"})[c.id]||c.name
 const terms=references({lang,example:g?.sample||"",answer:t.topic||"",view:t.l?.view})
 const note=t.spec?.shell||t.spec?.git?"Here you can practise safely in a temporary workspace. In your own terminal, commands can change real files. Check the folder before making changes.":
  t.spec?.replay?"This activity checks a small part of the language. The downloaded project includes the surrounding code and instructions for running it on your computer.":
  t.spec?.ops?"This simulator uses local examples. Running a similar configuration on a real service can change a live deployment.":null
 open('<h2>'+esc(c.name)+' · Guide</h2><p>'+esc(g?.idea||t.caption)+'</p>'+
  (g?.sample?'<pre>'+esc(g.sample)+'</pre><p>'+esc(g.trace)+'</p>':'')+
  '<h3>Words you can look up</h3>'+terms.map(([name,def,sample])=>'<details class="review"><summary>'+esc(name)+'</summary><p>'+esc(def)+'</p><pre>'+esc(sample)+'</pre></details>').join("")+
  (note?'<details class="review"><summary>On your computer</summary><p>'+esc(note)+'</p></details>':""))
}

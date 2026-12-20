import {walkthrough} from './worked-examples';

// Short, ungraded demonstrations. These examples use a different input or
// situation from the check. The learner can revisit them without using a hint.
const lessons = new Map();
function lesson(course, position, title, idea, sample, trace, changes = []) {
  lessons.set(course + "/" + position, { title, idea, sample, trace, changes });
}
const py=(...args)=>lesson("py",...args);
const rust=(...args)=>lesson("rust",...args);

py(1, "From code to the console",
  "The console is where your program writes messages. Python calls the print function to display the value inside its parentheses.",
  'print("Dock 4")',
  'The quotes mark the beginning and end of the text. The console shows Dock 4 without the quotes.',
  [["Change the text","print('Dock 7')","The console now shows Dock 7. Single quotes work too, as long as they match."]]);
py(3,"Display messages in order",
  "Python follows these instructions from top to bottom. Each print puts its message on a new line.",
  'print("Arrive")\nprint("Board")',
  "You see Arrive first and Board below it. To change the order on screen, move the instructions.",
  [["Swap the lines",'print("Board")\nprint("Arrive")',"Now Board appears first. The words stayed the same. Only the order changed."],
   ["Add a note",'# At the dock\nprint("Arrive")\nprint("Board")',"The line starting with # is a note for people. The display still shows Arrive then Board."]]);
py(5,"Choose a name someone else can read",
  "A variable gives a value a name. Put the name to the left of = and the value to the right. A teammate reading the code should be able to tell what you counted.",
  "crates_on_deck = 8\nprint(crates_on_deck + 1)",
  "The first line records eight crates. The + sign adds the two numbers, so the second line displays 9. The name makes the reason for the calculation clear.",
  [["Rename it","n=8\nprint(n+1)","The answer is still 9. The computer can use n, but a person has to guess what it counts. Spaces around = are a readability choice."]]);
py(8, "How Python reads a line",
  "You have printed messages and used names. The rules Python uses to read your code are called syntax. When a symbol is missing, Python can stop before running any line.",
  'print("Dock")',
  'Look for two pairs. The quotes mark the text Dock. The parentheses surround what print receives. The console shows Dock.',
  [["Remove )",'print("Dock"','The quotes still match, but the call never ends. Python reports a SyntaxError. Put ) after the closing quote.'],
   ["Remove a quote",'print("Dock)','The text starts with a quote but never ends. Close the text before closing the call.'],
   ["Change the message","print('Pier')","Changing the text is fine. Both quotes match and the call is complete, so Python displays Pier."]]);

rust(3,"Place a value in a message",
  "The first part of println! is the text to display. Inside it, {} marks a gap. Rust fills that gap with the value after the comma.",
  'let port = "Bay";\nprintln!("Dock at {}", port);',
  "The name port holds Bay. Rust fills the gap and displays Dock at Bay. The quotes and braces stay in the code.",
  [["Change the port",'let port = "Pier";\nprintln!("Dock at {}", port);',"The display now says Dock at Pier. The second line can stay the same."],
   ["Use a number",'let seats = 4;\nprintln!("Seats {}", seats);',"The same gap can show a number. This displays Seats 4."]]);
rust(4,"Give a whole number a type",
  "A type tells Rust what kind of value it can store. In u8, u means unsigned (zero or positive) and 8 means eight bits. That gives 256 possible values, from 0 to 255.",
  "let crates = 7u8;",
  "let gives a value a local name. The u8 suffix after 7 tells Rust which type to use. This is called inferring the type of crates from the value.",
  [["Move the type","let crates: u8 = 7;","The colon puts the same type next to the name. The value is still 7."],
   ["Try 256","let crates = 256u8;","This is too large for u8. A wider type such as u32 can store 256."]]);
rust(5,"Fixed and local values",
  "Use const to name a fixed value Rust can calculate before the program runs. Use let for a local value, such as a sensor reading taken while it runs. By default, neither can be reassigned.",
  "const SEATS: u32 = 8;\nlet taken = 3;\nprintln!(\"{}\", SEATS - taken);",
  "SEATS is the constant. After the colon, u32 means a 32-bit whole number that cannot be negative. The = gives it a value and ; ends the statement. println! puts 8 − 3 into {} and displays 5.",
  [["Take 2 seats",'const SEATS: u32 = 8;\nlet mut taken = 3;\ntaken += 2;\nprintln!("{}", SEATS - taken);',
    "mut lets us update taken. The += adds 2 to its current value, so 5 seats are taken. The limit stays 8 and the display shows 3 seats left."],
   ["Omit the type","const SEATS = 8;","Rust requires an explicit type on a constant. Restore : u32 after SEATS. A local let binding can often omit its type."]]);
rust(8,"Find and repair a type mismatch",
  "Rust checks code before running it. A message like src/main.rs:2:5 means line 2, column 5 of that file. Start counting at 1. For a type mismatch, compare the two kinds of numbers.",
  "let crates = 4u8;\nlet more = 1u32;\nlet total = crates + more;",
  "Both counts are whole numbers, but u8 and u32 use different sizes. Rust cannot add them directly. Convert the smaller one first.",
  [["Convert first","let crates = 4u8;\nlet more = 1u32;\nlet total = u32::from(crates) + more;","u32::from keeps the 4 and stores it in the wider type. The sum is now 5."],
   ["Read a location","src/main.rs:3:13","Go to line 3. Count characters, including spaces. The 13th character starts crates. Check that name and the other number in the addition."]]);

// Replace recognition of lesson titles with decisions that use the example.
export function beginnerPlan(ci,p,question) {
  const key=(ci===36?"rust":ci===0?"py":"")+"/"+p;
  const guide=lessons.get(key);
  if(!guide)return;
  const ask=(prompt,answer,other,why,feedback={})=>({...question(prompt,answer,other,why),guide,feedback});
  let tasks;
  if(key==="rust/5"){
    tasks=[
      ask("A rover can carry at most 10 cells. The number loaded comes from a sensor after the rover starts. Which value belongs in a const?",
        "The fixed capacity of 10",["The sensor reading","The number of empty slots"],
        "The capacity is known before the program runs. The sensor reading and the free space are only known when it runs.",
        {"The sensor reading":"The sensor reports after the rover starts. A local let can store that reading.",
         "The number of empty slots":"You need the sensor reading to calculate empty slots. Which value do you already know before the rover starts?"}),
      {application:true,l:{lang:"Rust"},spec:{capacity:10},caption:"Show the remaining space",
       topic:"The lab supplies loaded, the number of cells on board. Declare a u32 constant worth 10. Choose its name. Print the number of free slots using your constant and loaded.",
       start:'const ___: u32 = 10;\nprintln!("{}", ___);',answer:'const LIMIT: u32 = 10;\nprintln!("{}", LIMIT - loaded);',
       target:"Loaded → free slots\n3 → 7     0 → 10     10 → 0",
       why:"Subtract the loaded cells from the fixed capacity. Use the constant name in your calculation so a change to the capacity also changes the result."}
    ];
  } else if(key==="rust/3"){
    tasks=[ask('What will the console show?\nlet code = "B";\nprintln!("Gate {}", code);',"Gate B",["Gate code","Gate {}"],"Rust fills the gap with the value B stored under code."),
      {application:true,l:{lang:"Rust"},caption:"Label a seat count",topic:"Use the supplied name seats in the message. Display Seats 4.",start:'let seats = 4;\nprintln!("Seats {}" , ___);',answer:'let seats = 4;\nprintln!("Seats {}", seats);',spec:{output:"Seats 4",swaps:[["let seats = 4","let seats = 7","Seats 7"]]},why:"Put the value to display after the comma. The braces mark its position."}];
  } else if(key==="rust/4"){
    tasks=[ask("A sensor can send 300. Which declaration can store this value?","let reading = 300u32;",["let reading = 300u8;","let reading: u8 = 300;"],"Both ways of specifying u8 share the same limit of 255. The wider u32 has room for 300."),
      {application:true,l:{lang:"Rust"},caption:"Give the counter room",topic:"Keep the name count and the value 300. Change its type to u32 so the display can show it.",start:'let count: u8 = 300;\nprintln!("{}", count);',answer:'let count: u32 = 300;\nprintln!("{}", count);',spec:{output:"300",need:"\\blet\\s+count\\s*(?::\\s*u32\\s*=|=\\s*300u32\\b)"},why:"The type can follow the name after a colon or follow the number as a suffix."}];
  } else if(key==="rust/8"){
    tasks=[ask("Where does Rust suggest looking first?\nsrc/main.rs:3:7","Line 3, column 7",["Line 7, column 3","Line 3, column 1"],"Read the line first, then the column."),
      ask("A count is 6u8. You need to add 2u32. Which change keeps both values and lets Rust add them?","Widen the count to u32 first.",["Change the count to zero.","Rename both counts."],"u32::from(count) keeps 6 and gives both numbers the same type, so the total is 8.")];
  }
  if(!tasks)return;
  return {lead:guide.idea,example:guide.sample,meaning:guide.trace,focus:guide.title,guide,mode:"Rover workshop",tasks};
}

export function conceptGuide(id,p,title,idea) {
  return lessons.get(id+"/"+p) || walkthrough(id,p,title,idea);
}

export function syntaxCheck(question) {
  return {...question('Why can’t Python run this line?\nprint("Launch"','The function call is missing its closing parenthesis.',
    ["The message needs a second opening quote.","Python cannot display the word Launch."],
    "The quotes already form a pair. Add ) after the last quote to finish the call."),
    feedback:{"The message needs a second opening quote.":"Count the quotes around Launch. There is one on each side already. Now check the parentheses.",
      "Python cannot display the word Launch.":"Python treats Launch as text because it is inside matching quotes. Which other symbol still needs a partner?"},
    guide:lessons.get("py/8")};
}

// Every guided question has a lesson before it. Projects and case studies
// use the failure or decision rationale as the explanation.
import {withPredictionReading} from "./prediction-reading"
import {withOpeningTrace} from './opening-traces'
import {withSkillExamples} from "./skill-examples"
export function prepareGuide(c,r,model,step) {
  const guide = withPredictionReading(c.id,withOpeningTrace(c,guideFor(c,r,model,step)),model.tasks)
  return withSkillExamples(c,r,model.tasks[step],guide)
}
function guideFor(c,r,model,step) {
  const current=model.tasks[step];
  if(current.guide)return current.guide;
  if(!current.choices){
    const l=current.l
    if(l?.example && l.read)return {title:l.title,idea:l.why,sample:l.example,trace:l.because,changes:[['Follow the lines',l.example,l.read.split('|').join('\n')]]}
    // A second activity can share the teaching screen with its question.
    // On reload reconstruct that screen even without a previous render.
    return step?guideFor(c,r,model,step-1):null
  }
  const lesson=conceptGuide(c.id,r.p,r.title,r.info?.[1] || model.meaning);
  if(lesson && step===0)return lesson;
  const example=c.ai ? model.facts?.[step % model.facts.length]?.[2] : model.example;
  return {title:r.title,idea:current.why || model.meaning || model.lead,
    sample:example || "",trace:!c.ai && current.why!==model.meaning ? model.meaning : ""};
}

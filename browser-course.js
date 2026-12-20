import {predict} from "./workshop-common"

const chapters=["Change a page","Forms and events","A list that remembers","An offline trip feed","An interactive trip planner"]
const lessons=[]
const text=(s,v)=>["textContent",s,v], click=(s="#go")=>["click",s], type=v=>["type","input",v]
const attr=(s,k,v)=>["attr",s,k,v], cls=(s,k,v=true)=>["class",s,k,v]
const key=k=>["key","input",k], submit=["submit","form"], wait=["wait"],reload=["reload"]
const out=v=>text("#out",v), value=v=>["value","input",v], saved=(k,v)=>["stored",k,v]
const rows=(...a)=>["rows","li",a], request=["requests",1]
const status='<p id="out" aria-live="polite">Ready</p>'
const button='<button id="go">Go</button>'
const field='<label>Stop <input></label>'
const form='<form>'+field+button+'</form>'+status
const panel=button+status
const feed=["Bay","Hill"]
const $out='document.querySelector("#out")'
const $go='document.querySelector("#go")'
const $input='document.querySelector("input")'
const event=(body)=>$go+'.addEventListener("click", () => {\n  '+body.replaceAll("\n","\n  ")+'\n});'
const onSubmit=body=>'document.querySelector("form").addEventListener("submit", e => {\n  e.preventDefault();\n  '+body.replaceAll("\n","\n  ")+'\n});'
function lesson(title,html,idea,sample,trace,question,answer,topic,code,steps,hint,start="",extra={}){
  const tests=steps.length?[{steps}] : []
  lessons.push({title,html,idea,sample,trace,question,answer,topic,code,hint,start,lab:{tests,...extra}})
}

lesson("Find one element",'<h2 id="title">Trip</h2>'+status,
 "The browser turns HTML into objects you can change. Together they form the document object model, or DOM. A selector tells the browser which object to find.",
 'const note = document.querySelector("#note");\nnote.textContent = "Open";',
 "Imagine a paragraph with id=\"note\". The # means ‘look for this id’. The first line finds the paragraph. The next replaces its words with Open.",
 'A page has <p id="day">Sun</p>. Which word appears after document.querySelector("#day").textContent = "Mon"?',"Mon",
 "Change the heading with id title to Departures. Leave the paragraph alone.",
 'const heading = document.querySelector("#title");\nheading.textContent = "Departures";',
 [text("#title","Departures"),out("Ready")],"Copy the heading’s id after the #. Change the text on the object you found.",'const heading = document.querySelector("___");\nheading.textContent = "Departures";')
lesson("Read before writing",'<b id="port">Bay</b>'+status,
 "Reading textContent gives you the current words. You can use that value in another message.",
 'const name = document.querySelector("#name").textContent;\ndocument.querySelector("p").textContent = "Hi " + name;',
 "If the name is Jo, the paragraph shows Hi Jo. A selector without # can match a tag such as p.",
 'The name changes to Sam. What does the greeting now say?',"Hi Sam",
 "Read #port and show Next Bay in #out. Use the port on the page, including when the name changes.",
 'const port = document.querySelector("#port").textContent;\n'+$out+'.textContent = "Next " + port;',
 [out("Next Bay")],"Read the text from the first element before building the message.","",
 {tests:[{steps:[out("Next Bay")]},{html:'<b id="port">Lake</b>'+status,steps:[out("Next Lake")]}]})
lesson("Fix a selector",'<b class="port">Hill</b>'+status,
 "A class can belong to several elements. Use a dot to look for a class, and # for one id.",
 'const item = document.querySelector(".stop");\nitem.textContent = "Pier";',
 "If two items have class stop, querySelector finds the first. A missing match gives null, so check the selector before blaming the text.",
 'Two paragraphs have class stop. How many does querySelector(".stop") select?',"1",
 "The draft searches for an id that does not exist. Copy the port name into #out.",
 $out+'.textContent = document.querySelector(".port").textContent;',
 [out("Hill")],"Compare the punctuation in your selector with the attribute in the HTML.",$out+'.textContent = document.querySelector("#port").textContent;')
lesson("Add a class",'<p class="label" id="out">Ready</p>',
 "Classes can describe a state, such as a selected stop. Adding one class keeps the others.",
 'const card = document.querySelector("p");\ncard.classList.add("open");',
 "A paragraph that already has the class note now has both note and open. Pass a plain name to add. A dot belongs in a selector.",
 "A card has one class. Adding a different class leaves how many classes?","2",
 "Add the class active to #out. Keep its label class and text.",
 $out+'.classList.add("active");',[cls("#out","active"),cls("#out","label"),out("Ready")],"Use classList to change one name without replacing the whole list.")
lesson("Remove a stale warning",'<p id="out" class="label late">Late</p>',
 "When the state changes, update both the words and the class that describes them.",
 'const card = document.querySelector("p");\ncard.classList.remove("busy");\ncard.textContent = "Done";',
 "Only busy disappears. Any other classes and the paragraph itself remain.",
 'A paragraph has classes busy and quiet. Which class remains after removing busy?',"quiet",
 "Replace Late with On time and remove only the late class.",
 'const card = '+$out+';\ncard.classList.remove("late");\ncard.textContent = "On time";',
 [out("On time"),cls("#out","late",false),cls("#out","label")],"Remove a class by its name, then replace the visible words.",'const card = '+$out+';\ncard.classList.remove("label");\ncard.textContent = "On time";')
lesson("Label a control",'<button id="go">+</button>',
 "An attribute gives an element extra information. An aria-label gives an icon button a name a screen reader can announce.",
 'const b = document.querySelector("button");\nb.setAttribute("aria-label", "Remove stop");',
 "The first argument names the attribute and the second supplies its value. This leaves the symbol inside the button alone.",
 'A button shows −. After the example, which symbol is still visible?',"−",
 "Give the + button the accessible name Add stop. Keep the visible +.",
 $go+'.setAttribute("aria-label", "Add stop");',[attr("#go","aria-label","Add stop"),text("#go","+")],"Set the attribute on the button. Its visible text belongs to a different property.")
lesson("Read a data attribute",'<article data-gate="B4">Bay</article>'+status,
 "A data attribute can hold information that the page has not displayed yet.",
 'const code = document.querySelector("article").getAttribute("data-code");',
 "For data-code=\"04\" the value is the text 04. Reading an attribute keeps the leading zero.",
 'For data-code="07" what text is stored in code?',"07",
 "Read the article’s data-gate attribute and display Gate B4 in #out. Check the attribute name in the draft.",
 $out+'.textContent = "Gate " + document.querySelector("article").getAttribute("data-gate");',
 [out("Gate B4")],"The attribute includes the data- prefix.",$out+'.textContent = "Gate " + document.querySelector("article").getAttribute("gate");')
lesson("Disable a sold-out trip",panel,
 "A button has a disabled property. A true value stops people activating the button.",
 'const save = document.querySelector("button");\nsave.disabled = true;',
 "The button stays visible. Setting disabled to false enables it again. Use the Boolean values without quotes.",
 "A button starts disabled. Set disabled to false. Can you click it now? Type yes or no.","yes",
 "Disable #go and replace the status with Sold out.",$go+'.disabled = true;\n'+$out+'.textContent = "Sold out";',
 [["disabled","#go",true],out("Sold out")],"Use a Boolean for the control and text for the message.")
lesson("Update every matching stop",'<p class="stop">Bay</p><p class="stop">Hill</p>'+status,
 "querySelectorAll finds every matching element. forEach runs your change once for each match.",
 'const notes = document.querySelectorAll(".note");\nnotes.forEach(note => note.classList.add("new"));',
 "With three notes the function runs three times. On each visit note means just the current element.",
 "Four paragraphs have class note. How many times does the function run?","4",
 "Add the class open to both stops. Leave the status unchanged.",
 'document.querySelectorAll(".stop").forEach(stop => stop.classList.add("open"));',
 [["rows",".stop.open",["Bay","Hill"]],cls("#out","open",false),out("Ready")],"Use a class selector to leave the status out of the selection.")
lesson("Build a departure card",'<article data-port="Pier"><h2>Trip</h2>'+panel+'</article>',
 "Plan a change in three parts. Find the source, read its value and decide which elements should change.",
 'const card = document.querySelector("article");\nconst name = card.getAttribute("data-name");\ncard.querySelector("h2").textContent = name;',
 "Starting a search at card limits it to that card’s children. Inside a card with data-name=\"Ferry\", the heading becomes Ferry.",
 null,null,"Read data-port from the article into its heading. Set #out to Boarding and add class active to it. Give #go the accessible name Board followed by a space and the port.",
 'const port = document.querySelector("article").getAttribute("data-port");\ndocument.querySelector("h2").textContent = port;\nconst message = '+$out+';\nmessage.textContent = "Boarding";\nmessage.classList.add("active");\n'+$go+'.setAttribute("aria-label", "Board " + port);',
 [text("h2","Pier"),out("Boarding"),cls("#out","active"),attr("#go","aria-label","Board Pier")],"Keep the port in a variable. Use it twice, once for the heading and once for the button name.")

lesson("Wait for a click",panel,
 "A listener is a function the browser calls when something happens. Register it now and let the visitor choose when it runs.",
 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  button.textContent = "Saved";\n});',
 "Nothing changes when the listener is registered. The first click changes the button to Saved. The braces hold the work that waits.",
 "The button says Save at first. What does it say before any clicks?","Save",
 "Leave #out at Ready until #go is clicked. Then show Welcome.",
 event($out+'.textContent = "Welcome";'),[out("Ready"),click(),out("Welcome")],"Move the assignment inside the function that waits for a click.")
lesson("Count several clicks",panel,
 "A variable declared outside a listener can remember a value between clicks.",
 'let n = 0;\ndocument.querySelector("button").addEventListener("click", () => {\n  n += 2;\n  document.querySelector("p").textContent = n;\n});',
 "Each click adds two to the previous value. Assigning a number to textContent displays it as text.",
 "What number is displayed after three clicks?","6",
 "Leave Ready in place until the first click. Count clicks from 1. Repair the reset that happens on every click.",
 'let n = 0;\n'+event('n += 1;\n'+$out+'.textContent = n;'),
 [out("Ready"),click(),out("1"),click(),out("2"),click(),out("3")],"Initialise the count once, before registering the listener.",event('let n = 0;\nn += 1;\n'+$out+'.textContent = n;'))
lesson("Echo a changing field",field+status,
 "Use the input event for changes while someone types. Read the current value from the field.",
 'const field = document.querySelector("input");\nfield.addEventListener("input", () => {\n  document.querySelector("p").textContent = field.value;\n});',
 "Typing Lake sets the value to Lake. Erasing the text triggers another event with an empty value.",
 "You type Lake and erase the last letter. What does the paragraph show?","Lak",
 "Show the current input text in #out every time it changes, including when cleared.",
 'const field = '+$input+';\nfield.addEventListener("input", () => {\n  '+$out+'.textContent = field.value;\n});',
 [type("Reef"),out("Reef"),type(""),out("")],"Read value inside the listener so each edit gets a fresh reading.")
lesson("Keep a form on the page",form,
 "A form normally sends the page somewhere when submitted. The event object lets your handler cancel that navigation.",
 'document.querySelector("form").addEventListener("submit", event => {\n  event.preventDefault();\n  document.querySelector("p").textContent = "Sent";\n});',
 "The browser supplies event when the form submits. Calling preventDefault keeps this page open. It does not stop your own code running.",
 "The visitor types, then submits. What message appears after submission?","Sent",
 "Cancel submission and show Booked only when the form submits.",onSubmit($out+'.textContent = "Booked";'),
 [type("Bay"),out("Ready"),submit,out("Booked")],"Listen on the form itself. Cancel its default action inside the handler.")
lesson("Trim the stop name",form,
 "A space at the edge is easy to overlook. trim returns a copy without spaces at the beginning or end.",
 'const clean = "  Blue Bay  ".trim();',
 "The result is Blue Bay. The middle space remains. Read field.value before using trim on that text.",
 'What text remains after "  West End ".trim()?',"West End",
 "Cancel submission and show the trimmed field in #out. Preserve spaces inside the name.",
 onSubmit($out+'.textContent = '+$input+'.value.trim();'),[type(" West End  "),submit,out("West End"),type(" A "),submit,out("A")],"Call trim on the field’s current value, then display the returned text.")
lesson("Reject a blank entry",form,
 "Check the cleaned value before deciding whether a name is usable. An empty string is false in a condition.",
 'const name = "  ".trim();\nconst label = name ? name : "Missing";',
 "The question mark chooses between two values. The first is used for a nonempty name. Here trimming leaves no characters, so label becomes Missing.",
 'For a name of "Tree", what does the example choose?',"Tree",
 "Cancel submission. Display the trimmed stop or Enter a stop if the field is blank. The draft accepts spaces.",
 onSubmit('const stop = '+$input+'.value.trim();\n'+$out+'.textContent = stop ? stop : "Enter a stop";'),
 [type("   "),submit,out("Enter a stop"),type(" Bay "),submit,out("Bay")],"Clean the text before you decide whether there is anything to save.",onSubmit('const stop = '+$input+'.value;\n'+$out+'.textContent = stop ? stop : "Enter a stop";'))
lesson("Support Escape",field+status,
 "The keydown event tells you which key was pressed. Compare event.key with the exact name of the shortcut.",
 'const field = document.querySelector("input");\nfield.addEventListener("keydown", e => {\n  if (e.key === "Enter") field.value = "";\n});',
 "Only Enter clears this example. A different key leaves the field alone. The empty string clears its visible value.",
 "The field contains Oak. You press ArrowRight. What text remains?","Oak",
 "Clear the input only on Escape. Keep the current text for other keys.",
 'const field = '+$input+';\nfield.addEventListener("keydown", e => {\n  if (e.key === "Escape") field.value = "";\n});',
 [type("Bay"),key("a"),value("Bay"),key("Escape"),value("")],"Check e.key inside the listener. Pay attention to the capital E.",'const field = '+$input+';\nfield.addEventListener("keydown", e => { field.value = ""; });')
lesson("Move focus back",form,
 "Focus decides where the next keystroke goes. After a button action you can move it back to a field.",
 'const field = document.querySelector("input");\nfield.value = "";\nfield.focus();',
 "Clearing a field and moving the cursor are separate actions. focus lets the visitor type immediately.",
 "Which method moves the cursor to the field? Type its name without parentheses.","focus",
 "Cancel submission, empty the field and focus it for the next stop.",
 onSubmit('const field = '+$input+';\nfield.value = "";\nfield.focus();'),[type("Hill"),submit,value(""),["focus","input"]],"Use two steps after cancelling. Clear the stored text, then move keyboard focus.")
lesson("Explain a disabled button",form,
 "Availability can change while someone types. Recompute it after every edit, including when someone deletes the last character.",
 'const field = document.querySelector("input");\nconst empty = !field.value.trim();',
 "The ! reverses the truth of a value. An empty string becomes true, which is the right disabled state for an empty form.",
 'For the text "Bay", is empty true or false?',"false",
 "Disable #go at the start and whenever the trimmed input is empty. Enable it for a real stop.",
 'const field = '+$input+';\nconst go = '+$go+';\ngo.disabled = true;\nfield.addEventListener("input", () => { go.disabled = !field.value.trim(); });',
 [["disabled","#go",true],type("Bay"),["disabled","#go",false],type(" "),["disabled","#go",true]],"Set the starting state once. Keep it up to date using the input event.")
lesson("Build a check-in form",form,
 "Give both mouse and keyboard users a way through the form. Keep the error message until someone fixes the input or cancels.",
 'const field = document.querySelector("input");\nfield.addEventListener("keydown", e => {\n  if (e.key === "Escape") field.value = "";\n});',
 "The key handler has one job. A separate submit handler can decide what to display without repeating the key check.",
 null,null,"Cancel submission. Show Enter a stop for blank input. Otherwise show Booked followed by a space and the trimmed name. Escape in the input clears it and restores Ready.",
 'const field = '+$input+';\nconst note = '+$out+';\n'+onSubmit('const name = field.value.trim();\nnote.textContent = name ? "Booked " + name : "Enter a stop";')+'\nfield.addEventListener("keydown", e => {\n  if (e.key === "Escape") {\n    field.value = "";\n    note.textContent = "Ready";\n  }\n});',
 [type("  "),submit,out("Enter a stop"),type(" Pier "),submit,out("Booked Pier"),key("ArrowLeft"),out("Booked Pier"),key("Escape"),value(""),out("Ready")],"Register two listeners. Keep the submit work on the form and the shortcut on the input.")

const list='<ul id="list"></ul>'
const draw='const list = document.querySelector("ul");\nlist.replaceChildren();\nstops.forEach(name => {\n  const row = document.createElement("li");\n  row.textContent = name;\n  list.append(row);\n});'
const drawExample='const stops = ["A", "B"];\n'+draw
const storeIntro="This lab gives you a private localStorage. The checks can reopen the page with the same saved text. A new run starts fresh."
lesson("Remember a selection",panel,
 "A variable can remember whether a stop is selected. The screen should show the current state after every change.",
 'let open = false;\nopen = !open;\nopen = !open;',
 "The first change turns false into true. Repeating the same change turns it back to false.",
 "Start at false. After three changes, is open true or false?","true",
 "Start at Ready. Alternate the status between Selected and Ready each time #go is clicked.",
 'let selected = false;\n'+event('selected = !selected;\n'+$out+'.textContent = selected ? "Selected" : "Ready";'),
 [out("Ready"),click(),out("Selected"),click(),out("Ready"),click(),out("Selected")],"Keep the Boolean outside the click handler. Flip it before choosing the label.")
lesson("Make a list item",list,
 "Creating a new element and placing it on the page take separate steps.",
 'const item = document.createElement("li");\nitem.textContent = "Park";\ndocument.querySelector("ul").append(item);',
 "createElement makes a list item in memory. append places it at the end of the selected list. Until that last line there is nothing new to see.",
 "An empty list gets one new item, then a second new item. How many rows are visible?","2",
 "Create an li containing Pier and attach it to the empty list.",
 'const li = document.createElement("li");\nli.textContent = "Pier";\ndocument.querySelector("ul").append(li);',
 [rows("Pier")],"Call append on the list with the new element as its argument.",'const li = document.createElement("li");\nli.textContent = "Pier";')
lesson("Draw a list from data",'<ul><li>Loading</li></ul>',
 "Replace old children before drawing the current list. Each entry needs a fresh element.",
 drawExample,"replaceChildren with no arguments clears the previous rows. Creating a new li inside forEach makes one row per name.",
 "A list starts with five rows. After the example how many remain?","2",
 "Replace Loading with two list items, Bay and Hill, in that order.",
 'const stops = ["Bay", "Hill"];\n'+draw,[rows("Bay","Hill")],"Clear the list once before adding rows. Keep the creation of a new row inside the callback.")
lesson("Append typed words safely",field+button+list,
 "Treat a visitor’s input as text. Assigning textContent keeps angle brackets visible as ordinary characters.",
 'const row = document.createElement("li");\nrow.textContent = "<b>Hi</b>";\ndocument.querySelector("ul").append(row);',
 "The row displays the tags literally. No bold element is created. This works even when you do not know what someone will type.",
 "How many new b elements does the example create?","0",
 "On each click append the current input as one li. Keep existing entries. Display text such as <b>A</b> literally.",
 event('const row = document.createElement("li");\nrow.textContent = '+$input+'.value;\ndocument.querySelector("ul").append(row);'),
 [type("Bay"),click(),type("<b>A</b>"),click(),rows("Bay","<b>A</b>"),["rows","li b",[]]],"Read the current input inside the click handler and set the row’s textContent.")
const choices='<ul><li>Bay</li><li>Hill</li></ul>'+status
const delegate='document.querySelector("ul").addEventListener("click", e => {\n  if (e.target.matches("li")) '+$out+'.textContent = e.target.textContent;\n});'
lesson("Listen on the parent",choices,
 "A click on a child travels up to its parent. One listener can handle all the rows. This is called event delegation.",
 'document.querySelector("ul").addEventListener("click", e => {\n  if (e.target.matches("li")) console.log(e.target.textContent);\n});',
 "target is the element that received the click. matches checks whether it is a list item. Clicking the space around the rows fails that test.",
 "A visitor clicks the li containing Lake. Which word gets logged?","Lake",
 "Listen on the ul. Show the clicked item’s text in #out. Ignore a click on the list itself. Newly added rows must work too.",
 delegate,[click("li"),out("Bay"),click("li:last-child"),out("Hill"),click("ul"),out("Hill"),["append","ul","Pier"],click("li:last-child"),out("Pier")],"Use the target to read the clicked row. The parent’s text would include every row.")
lesson("Remove a chosen row",choices,
 "An element can remove itself. A listener on the list stays available when individual rows disappear.",
 'document.querySelector("ul").addEventListener("click", e => {\n  if (e.target.matches("li")) e.target.remove();\n});',
 "Clicking the second of three rows leaves two siblings. The list itself is still on the page.",
 "A list has four rows. You remove two different rows. How many remain?","2",
 "Repair the listener. Remove just the clicked li. Keep the ul even after its last child disappears.",
 delegate.replace($out+'.textContent = e.target.textContent','e.target.remove()'),
 [click("li:last-child"),rows("Bay"),click("li"),rows(),click("ul"),rows()],"Compare the listener’s element with the original target of the click.",'document.querySelector("ul").addEventListener("click", e => { e.currentTarget.remove(); });')
lesson("Save a favourite",field+button,
 storeIntro,'localStorage.setItem("colour", "red");\nlocalStorage.setItem("colour", "blue");',
 "The first argument is the key. The second is the text to store. Saving again under the same key replaces red with blue.",
 'Save "sun" and then "rain" under weather. What remains?',"rain",
 "On a click, save the input under the key stop. Typing by itself should leave storage untouched.",
 event('localStorage.setItem("stop", '+$input+'.value);'),[type("Bay"),saved("stop",null),click(),saved("stop","Bay"),type("Hill"),click(),saved("stop","Hill")],"Put setItem inside the listener so a keystroke alone does not save.",event('localStorage.setItem("stop", "Bay");'))
lesson("Restore saved text",status,
 storeIntro,'const theme = localStorage.getItem("theme");\ndocument.querySelector("p").textContent = theme ?? "Light";',
 "getItem reads the text at a key. A missing key returns null. The ?? operator uses its right side for null or undefined, but keeps an empty string.",
 "If theme is missing, which word appears?","Light",
 "Display the saved value of stop. Use No stop only when the key is missing.",
 $out+'.textContent = localStorage.getItem("stop") ?? "No stop";',[],"Check for a missing key separately from a stored empty string.","",
 {tests:[{steps:[out("No stop")]},{initial:{stop:"Lake"},steps:[out("Lake")]},{initial:{stop:""},steps:[out("")]}]})
lesson("Store a list",button+list,
 "Storage holds strings. Convert arrays to JSON text before saving. Parse the text to get a list back.",
 'const tags = ["red", "gold"];\nlocalStorage.setItem("tags", JSON.stringify(tags));\nconst saved = JSON.parse(localStorage.getItem("tags") ?? "[]");',
 "stringify preserves the boundaries between entries. The fallback text [] represents an empty array when there is no saved list.",
 "After restoring the two tags, what is saved.length?","2",
 "Save the list Bay, Hill under stops as JSON text when #go is clicked. Fix the draft that loses the array structure.",
 event('localStorage.setItem("stops", JSON.stringify(["Bay", "Hill"]));'),[click(),["json","stops",feed]],"Pass the array through JSON.stringify before storing it.",event('localStorage.setItem("stops", ["Bay", "Hill"]);'))
const saveList='const stops = JSON.parse(localStorage.getItem("stops") ?? "[]");\nfunction render() {\n  '+draw.replaceAll("\n","\n  ")+'\n}\nrender();\n'+event('const name = '+$input+'.value.trim();\nif (!name) return;\nstops.push(name);\nlocalStorage.setItem("stops", JSON.stringify(stops));\nrender();')
lesson("Build a saved itinerary",field+button+list,
 "Keep one array as the record of the trip. Draw it when the page opens and again after each edit.",
 'const tags = JSON.parse(localStorage.getItem("tags") ?? "[]");\ntags.push("gold");\nlocalStorage.setItem("tags", JSON.stringify(tags));',
 "A change to the in-memory array has to be written back. Calling a render function after saving keeps the screen and the stored version in agreement.",
 null,null,"Load stops from localStorage as a JSON list, defaulting to an empty list. Display each stop in its own li.\nClick #go to append a trimmed stop, save and redraw. Ignore blank names. Keep the order on reload.",
 saveList,[rows(),type(" Bay "),click(),type("   "),click(),rows("Bay"),type("Hill"),click(),rows("Bay","Hill"),["json","stops",feed],reload,rows("Bay","Hill")],"Separate loading, rendering and saving. Clear the old children each time you render.")

const fetchNote="The lab supplies an offline fetch. Ask for /trips to get a response. No internet connection is needed."
const getData='const response = await fetch("/trips");\nconst names = await response.json();'
const load=body=>'async function load() {\n  '+body.replaceAll("\n","\n  ")+'\n}\nload();'
const handle=(body,failure="Offline")=>'try {\n  '+body.replaceAll("\n","\n  ")+'\n} catch {\n  '+$out+'.textContent = "'+failure+'";\n}'
const count=getData+'\n'+$out+'.textContent = names.length;'
const reply=(data,...steps)=>({feed:data,steps:[wait,request,...steps]})
lesson("Request a local feed",status,fetchNote,
 load('const reply = await fetch("/trips");\nconsole.log(reply.status);'),
 "Calling load starts the async function. await pauses it until the reply arrives. A successful reply here has status 200. A missing resource has status 404.",
 "The requested resource is missing. Which number does the example log?","404",
 "On opening, fetch /trips once and show the numeric response status in #out.",
 load('const reply = await fetch("/trips");\n'+$out+'.textContent = reply.status;'),[],"Wait for the reply before reading status.","",{feed,tests:[reply(feed,out("200")),reply("missing",out("404"))]})
lesson("Read the response body",status,
 "The response describes the request. Its json method reads the body and returns another promise.",
 load(getData+'\nconsole.log(names[0]);'),
 "The first await gets the response. The second reads its array. With Bay and Hill, index 0 gives Bay.",
 'The reply contains ["East", "West"]. What does the example log?',"East",
 "On opening, fetch /trips once. Show the number of names. Repair the missing wait.",
 load(count),[],"One await for the response and another for its body.",load(count.replace("await response","response")),{feed,tests:[reply(feed,out("2")),reply([],out("0"))]})
lesson("Give a loading signal",status,
 "While a request is waiting, the visitor needs to know that the page is working.",
 load($out+'.textContent = "Waiting";\n'+getData+'\n'+$out+'.textContent = names[0];'),
 "The first assignment happens before the pause. When a list arrives the first name replaces Waiting.",
 "What word is on the page while the response is still pending?","Waiting",
 "Show Loading immediately. Fetch /trips on opening and replace Loading with the number of names.",
 load($out+'.textContent = "Loading";\n'+count),[],"Set the first message before either await.","",{feed,tests:[{feed,steps:[out("Loading"),wait,request,out("2")]},{feed:[],steps:[out("Loading"),wait,out("0")]}]})
const first=getData+'\n'+$out+'.textContent = names.length ? names[0] : "No trips";'
lesson("Handle an empty feed",status,
 "A successful response can contain no trips. Check the length before picking a name.",
 load(getData+'\nconsole.log(names.length ? names[0] : "None");'),
 "An empty array has length 0. That makes the condition false, so the example prints None.",
 'The reply contains ["Pier"]. What gets printed?',"Pier",
 "Fetch /trips and show the first name. Show No trips when the list is empty.",
 load(first),[],"An empty list is still a valid reply. Use its length to choose the message.","",{feed,tests:[reply(feed,out("Bay")),reply([],out("No trips")),reply(["Pier"],out("Pier"))]})
lesson("Handle a missing route",status,
 "A 404 response still reaches your code. Its ok property is false. Check that before trying to use the body.",
 load('const r = await fetch("/trips");\nconsole.log(r.ok ? "Found" : "Missing");'),
 "A 200 response has ok set to true. A 404 response has ok set to false. Both complete the await.",
 "Which word is printed for a 200 response?","Found",
 "Fetch /trips. Show Online for a successful response and Missing for a 404.",
 load('const r = await fetch("/trips");\n'+$out+'.textContent = r.ok ? "Online" : "Missing";'),[],"The request can finish even when the server reports a missing route.","",{feed,tests:[reply(feed,out("Online")),reply("missing",out("Missing"))]})
lesson("Recover from a failed request",status,
 "With a lost connection there is no response to inspect. Use try and catch around the awaited operation.",
 load(handle('await fetch("/trips");\n'+$out+'.textContent = "Done";',"Retry")),
 "On a connection failure the await throws. JavaScript skips the rest of try and runs catch instead.",
 "The connection fails. What word replaces Ready?","Retry",
 "Fetch /trips once and show the number of names. Show Offline if the connection fails.",
 load(handle(count)),[],"Keep the request and the body read together inside try. Give catch its own message.","",{feed,tests:[reply(feed,out("2")),reply("offline",out("Offline"))]})
lesson("Catch broken JSON",status,
 "A response can arrive but contain unreadable data. Keep the body read in the same protected section.",
 load(handle(first,"Unreadable")),
 "If json() cannot parse the body, its promise rejects. Awaiting it inside try sends that failure to catch too.",
 "What message does the example show if the body is broken?","Unreadable",
 "Fetch /trips. Display the first name or No trips for an empty list. Show Bad data for malformed JSON or a failed connection.",
 load(handle(first,"Bad data")),[],"Use one catch around both waits. Keep the empty array separate from a parsing failure.",load(handle(first,"No trips")),{feed,tests:[reply(feed,out("Bay")),reply([],out("No trips")),reply("broken",out("Bad data")),reply("offline",out("Bad data"))]})
const retry=body=>'async function refresh() {\n  '+body.replaceAll("\n","\n  ")+'\n}\n'+$go+'.addEventListener("click", refresh);'
lesson("Retry on demand",panel,
 "A named function can be the listener itself. Leave off the parentheses to give the browser the function to call later.",
 retry(handle(count)),
 "The request waits for a click. When it fails, the button is still available for another attempt.",
 "A visitor clicks twice. How many requests does the example make?","2",
 "Wait for a click to fetch /trips. Show the first name or No trips. A failed connection should show Offline. The next click tries again.",
 retry(handle(first)),[],"Register the listener once. Start a fresh request each time it runs.","",{feed,tests:[{feed:"offline",steps:[["requests",0],click(),wait,out("Offline"),["reply",feed],click(),wait,["requests",2],out("Bay")]},{feed:[],steps:[click(),wait,out("No trips")]}]})
const guard='const response = await fetch("/trips");\nif (!response.ok) throw new Error("Missing");\nconst names = await response.json();'
lesson("Use one failure path",status,
 "You can send a bad status to the same catch as a lost connection. throw stops the current path immediately.",
 load(handle('const r = await fetch("/trips");\nif (!r.ok) throw new Error("Route missing");\n'+$out+'.textContent = "Found";',"Try again")),
 "new Error creates an error with a reason. Throwing it inside try jumps to catch. The assignment after throw is skipped.",
 "The server responds with 404. What appears?","Try again",
 "Fetch /trips on opening. Show the number of names or Unavailable for a bad status, unreadable body or connection error.",
 load(handle(count.replace(getData,guard),"Unavailable")),[],"Check ok before reading the body. A thrown error can share the same catch.","",{feed,tests:[reply(feed,out("2")),...["offline","missing","broken"].map(x=>reply(x,out("Unavailable")))]})
const incoming=retry($out+'.textContent = "Loading";\ndocument.querySelector("ul").replaceChildren();\n'+handle(guard+'\nconst stops = names;\n'+draw+'\n'+$out+'.textContent = names.length ? "Loaded" : "No trips";',"Unavailable"))
const traffic=[{feed,steps:[["requests",0],click(),out("Loading"),wait,request,out("Loaded"),rows(...feed),["reply",[]],click(),wait,out("No trips"),rows()]},...["offline","broken","missing"].map(x=>({feed:x,steps:[click(),wait,out("Unavailable"),rows()]}))]
lesson("Publish a trip board",panel+list,
 "A refresh can change a full page into an empty one. Clear the old rows as soon as a new request starts.",
 retry(handle(first,"Unavailable")),
 "The button lets the visitor decide when to load. Trace what should stay on screen if a second request gets an empty list.",
 null,null,"Click #go to fetch /trips. Show Loading and clear old rows first.\nRender each name as an li and show Loaded, or No trips if empty. Show Unavailable for a bad status, broken body or lost connection.",
 incoming,[],"Give every outcome its own visible state. Keep the list empty on an error.","",{feed,tests:traffic})

const tools='export function label(name) { return "Trip " + name; }'
const moduleExample='import { label } from "./tools.js";\ndocument.querySelector("p").textContent = label("Lake");'
lesson("Keep a name local",status,
 "Scope means the part of a program where a name is available. A name declared inside a function belongs to that function.",
 'const word = "Day";\nfunction show() {\n  const word = "Night";\n  return word;\n}\nconsole.log(show());\nconsole.log(word);',
 "The function reads its own word and returns Night. Outside it the original word is still Day. A new declaration inside does not replace the outer name.",
 "Change Night to Noon. Which word does the last line log?","Day",
 "Repair the scope error. Show Trip Bay by using the return value of title().",
 'function title() {\n  const name = "Bay";\n  return "Trip " + name;\n}\n'+$out+'.textContent = title();',[out("Trip Bay")],"The local name disappears from reach after the function returns. Call the function where you need its value.",'function title() {\n  const name = "Bay";\n  return "Trip " + name;\n}\n'+$out+'.textContent = name;')
const counter='function makeCounter() {\n  let n = 0;\n  return () => { n += 1; return n; };\n}'
lesson("Remember a private count",panel,
 "A function can return another function. The inner function remembers the variables around it. This is a closure.",
 counter+'\nconst next = makeCounter();\nconsole.log(next(), next());',
 "Creating next sets up one counter. Its first call returns 1 and the second returns 2. Calling makeCounter again creates a different count.",
 "Call next once more. Which number comes back?","3",
 "Repair the draft so successive clicks show 1, 2, 3. Create the counter only once.",
 counter+'\nconst next = makeCounter();\n'+event($out+'.textContent = next();'),
 [click(),out("1"),click(),out("2"),click(),out("3")],"Keep the returned function between clicks.",counter+'\n'+event($out+'.textContent = makeCounter()();'))
lesson("Keep two counters apart",'<button id="a">A</button><button id="b">B</button>'+status,
 "Each call to a factory function can give a separate control its own memory.",
 counter+'\nconst a = makeCounter();\nconst b = makeCounter();\na(); a(); console.log(b());',
 "Two calls to a leave b untouched. Its first call still gives 1.",
 "After the example, what will the next call to b return?","2",
 "Wire both buttons to independent counts. Display A 1 or B 1 on each first click, then the new count on later clicks.",
 counter+'\nconst a = makeCounter(), b = makeCounter();\ndocument.querySelector("#a").addEventListener("click", () => { '+$out+'.textContent = "A " + a(); });\ndocument.querySelector("#b").addEventListener("click", () => { '+$out+'.textContent = "B " + b(); });',
 [click("#a"),out("A 1"),click("#b"),out("B 1"),click("#a"),out("A 2"),click("#b"),out("B 2")],"Call makeCounter once per button, then connect each listener to its own function.",counter)
lesson("Use a helper from another file",status,
 "A module is a file with its own scope. export makes a name available to other files. import asks for that name from a path. The lab supplies tools.js.",
 tools+'\n\n// In your page module\n'+moduleExample,
 "Read these as two files. tools.js exports label. The page imports that same name in braces. Calling it with Lake gives Trip Lake.",
 'What does label("Park") produce?',"Trip Park",
 "Import label from ./tools.js and use it to show Trip Pier in #out.",
 'import { label } from "./tools.js";\n'+$out+'.textContent = label("Pier");',[out("Trip Pier")],"Copy the exported name exactly, including capitalisation.",'import { label } from "./tools.js";\n'+$out+'.textContent = label("Bay");',{module:tools,usesImport:true})
lesson("Export a formatter",status,
 "A named export lets another module call your function with values you have never seen.",
 'export function welcome(name) {\n  return "Hi " + name;\n}',
 "Another file can import welcome and call it with Jo to get Hi Jo. A useful formatter returns text instead of changing the page itself.",
 'What does welcome("Sam") return?',"Hi Sam",
 "Export a function named gate. Return Gate followed by a space and the supplied number. Display gate(2) in #out.",
 'export function gate(n) { return "Gate " + n; }\n'+$out+'.textContent = gate(2);',
 [out("Gate 2"),["export","gate",8,"Gate 8"],["export","gate",0,"Gate 0"]],"Keep the number as a parameter. Put export before the function declaration.","",{module:tools})
lesson("Connect a helper to a form",form,
 "Keep formatting in one file and page events in another. A listener can call an imported function whenever a new value arrives.",
 moduleExample,"label returns text immediately. Inside a listener you can pass the current input instead of a fixed name.",
 'The visitor enters Park. What text does label("Park") return?',"Trip Park",
 "Import label from ./tools.js. Cancel submission and show the formatted, trimmed stop. Keep Ready until the first submission.",
 'import { label } from "./tools.js";\n'+onSubmit($out+'.textContent = label('+$input+'.value.trim());'),
 [type(" Bay "),out("Ready"),submit,out("Trip Bay"),type("Reef"),submit,out("Trip Reef")],"Read and trim the field inside the submit listener.","",{module:tools,usesImport:true})
lesson("Remove only one saved setting",panel,
 "removeItem forgets a single key. This is useful when someone clears a favourite without resetting their other choices.",
 'localStorage.removeItem("colour");\nconsole.log(localStorage.getItem("colour"));',
 "A missing key reads as null. The other stored keys keep their previous values.",
 "The store has two keys. You remove one of them. How many remain?","1",
 "Click #go to remove the saved stop. Keep the theme and show Cleared. Repair the draft that wipes both.",
 event('localStorage.removeItem("stop");\n'+$out+'.textContent = "Cleared";'),
 [saved("stop","Bay"),click(),saved("stop",null),saved("theme","day"),out("Cleared")],"Choose the operation that takes one key.",event('localStorage.clear();\n'+$out+'.textContent = "Cleared";'),{initial:{stop:"Bay",theme:"day"}})
lesson("Save the selected row",choices,
 "One listener can update both a visible selection and the stored choice. Restore the previous choice before handling new clicks.",
 'const name = localStorage.getItem("name") ?? "Guest";\n'+$out+'.textContent = name;',
 "Opening the page reads an old value first. Registering the click listener after that lets the visitor change it.",
 "The stored name is Lee. What appears on opening?","Lee",
 "Click an li to save its text as stop and show it in #out. On opening, restore that value or display Ready.",
 $out+'.textContent = localStorage.getItem("stop") ?? "Ready";\n'+delegate.replace('e.target.matches("li")) ','e.target.matches("li")) {\n    localStorage.setItem("stop", e.target.textContent);\n    ').replace(';\n});',';\n  }\n});'),
 [out("Ready"),click("li"),out("Bay"),saved("stop","Bay"),reload,out("Bay"),click("li:last-child"),saved("stop","Hill"),out("Hill")],"Check for a stored value once on opening. Save again on each row click.")
lesson("Avoid a double request",panel,
 "While a request is running, disable the button. A finally block runs after either success or failure, so it is a useful place to enable the button again.",
 retry('const button = '+$go+';\nbutton.disabled = true;\ntry { await fetch("/trips"); } catch { button.textContent = "Retry"; }\nfinally { button.disabled = false; }'),
 "Even a rejection takes the path through finally. A disabled button ignores another click.",
 "The request fails. Is the button disabled after finally runs? Type true or false.","false",
 "On a click disable #go until /trips replies. Show the count or Offline on connection failure. Enable the button in both cases.",
 retry($go+'.disabled = true;\n'+handle(count)+' finally {\n  '+$go+'.disabled = false;\n}'),[],"Put the cleanup after catch. Test a second click while the first reply is pending.","",
 {feed,tests:[feed,"offline"].map(data=>({feed:data,steps:[click(),["disabled","#go",true],click(),wait,request,["disabled","#go",false],out(data===feed?"2":"Offline")]}))})
const planner=$out+'.textContent = localStorage.getItem("stop") ?? "Ready";\n'+retry(handle(guard+'\nconst stops = names;\n'+draw+'\nif (!names.length) '+$out+'.textContent = "No trips";',"Offline"))+'\n'+delegate.replace('e.target.matches("li")) ','e.target.matches("li")) {\n    localStorage.setItem("stop", e.target.textContent);\n    ').replace(';\n});',';\n  }\n});')
lesson("Build a trip planner",panel+list,
 "Think through one visit from opening the page to returning later. Keep the selection separate from the list so you can restore it before a fresh request.",
 'const chosen = localStorage.getItem("stop");\n'+$out+'.textContent = chosen ?? "Ready";',
 "First show the last choice. Let the visitor request new trips. Handle row clicks on the list so newly created rows can be selected.",
 null,null,"Restore stop from localStorage into #out, defaulting to Ready. Click #go to fetch /trips and replace the list with one li per name.\nClick a row to show and save its name as stop. Show No trips for an empty list and Offline on failure.",
 planner,[],"Build in stages. Check the saved name, then loading, then row selection. Reopen the page to test the saved choice.","",
 {feed,tests:[{feed,steps:[out("Ready"),click(),wait,request,rows(...feed),click("li:last-child"),out("Hill"),saved("stop","Hill"),reload,out("Hill"),click(),wait,click("li"),out("Bay"),saved("stop","Bay")]},{feed:[],steps:[click(),wait,out("No trips"),rows()]},...["offline","missing","broken"].map(x=>({feed:x,steps:[click(),wait,out("Offline")]}))]})

export const browserEdges=[
 ["A new card has data-port set to Cove. What should the button’s accessible name be?","Board Cove","Board Pier","Cove","Both the accessible label and heading should follow the current port.",{html:'<article data-port="Cove"><h2>Trip</h2>'+panel+'</article>',steps:[attr("#go","aria-label","Board Cove"),text("h2","Cove")]}],
 ["You submit Oak, then press Escape. Which status remains?","Ready","Booked Oak","Enter a stop","The shortcut restores the initial status regardless of the last submission.",{steps:[type("Oak"),submit,key("Escape"),out("Ready")]}],
 ["A saved trip contains Pier. You add Lake. Which stop is first after reopening?","Pier","Lake","None","Restoring the saved array before adding a stop preserves the earlier order.",{initial:{stops:'["Pier"]'},steps:[type("Lake"),click(),reload,rows("Pier","Lake")]}],
 ["A refresh returns three identical names. How many list items appear?","3","1","0","The board creates an item for every entry, including duplicates.",{feed:["A","A","A"],steps:[click(),wait,rows("A","A","A")]}],
 ["After loading West and East, you select West and reopen the page. Which name appears?","West","East","Ready","The selected name is saved independently of the order of the feed.",{feed:["West","East"],steps:[click(),wait,click("li"),reload,out("West")]}]
]
const extras=[
 ["Set the status to Closed and disable the button.",$out+'.textContent = "Closed";\n'+$go+'.disabled = true;',[out("Closed"),["disabled","#go",true]]],
 ["Cancel submission, display the trimmed name or Missing, then clear the input.",onSubmit('const field = '+$input+';\n'+$out+'.textContent = field.value.trim() || "Missing";\nfield.value = "";'),[type(" Bay "),submit,out("Bay"),value(""),submit,out("Missing")]],
 ["Save the trimmed input as route on each click. Ignore blank text.",event('const name = '+$input+'.value.trim();\nif (name) localStorage.setItem("route", name);'),[type(" Bay "),click(),saved("route","Bay"),type(" "),click(),saved("route","Bay")]],
 ["Wait for a click. Fetch /trips and show the last name or Empty for no names.",retry(getData+'\n'+$out+'.textContent = names.length ? names[names.length - 1] : "Empty";'),[click(),wait,out("Hill"),["reply",[]],click(),wait,out("Empty")]],
 ["Fetch /trips on a click and save the first name as start. Show it in #out. The reply is always nonempty.",retry(getData+'\nlocalStorage.setItem("start", names[0]);\n'+$out+'.textContent = names[0];'),[click(),wait,out("Bay"),saved("start","Bay"),["reply",["Pier"]],click(),wait,out("Pier"),saved("start","Pier")]]
]
const reviews=[
 ["Show Open in #out and add class ready to the button.",$out+'.textContent = "Open";\n'+$go+'.classList.add("ready");',[out("Open"),cls("#go","ready")]],
 ["Handle form submission without navigation. Show the trimmed name or Unknown.",onSubmit($out+'.textContent = '+$input+'.value.trim() || "Unknown";'),[type(" Hill "),submit,out("Hill"),submit,type(" "),submit,out("Unknown")]],
 ["On a click save the input under trip and show the same text in #out.",event('localStorage.setItem("trip", '+$input+'.value);\n'+$out+'.textContent = '+$input+'.value;'),[type("North"),click(),saved("trip","North"),out("North")]],
 ["Fetch /trips on a click and show the number of names or Offline if the request fails.",retry(handle(count)),[click(),wait,out("2"),["reply","offline"],click(),wait,out("Offline")]]
]
function work(row,blind=false){
 const {title,idea,sample,trace,topic,html,code,start,lab,hint,question,answer}=row
 const guide={title,idea,sample,trace}
 const spec={browserLab:lab,workshopId:"js",ext:"js",blind}
 const task={guide,caption:title,topic,answer:code,start,l:{lang:"JavaScript",view:true,fixture:html},spec,hint,why:trace,application:true}
 return {task,guide,forecast:question?predict(guide,[question,answer,trace]):null,mode:blind?"Mini-project":start?"Debug":"Practice"}
}
function extra(j,review){
 const [topic,code,steps]=(review?reviews:extras)[j]
 const row=lessons[10*j+9]
 return work({...row,title:(review?"Revisit ":"Independent check · ")+chapters[j],html:[panel,form,field+panel,panel,panel][j],
   topic,code,start:"",lab:{feed,tests:[{steps}]}},true).task
}
export function browserCheck(j){return extra(j-5,false)}
export function installBrowser(c){
 chapters.forEach((title,j)=>{c.units[j+5].title=title})
 lessons.forEach((row,i)=>{
  const r=c.lessons[50+i],{j,k}=r
  const current=work(row,k===9)
  if(k===6&&j>5)current.recall={...extra(j-6,true),priorChapter:j}
  if(r.kind==="Existing"){r.kind="Browser lab";r.browserAnchor=true}
  Object.assign(r,{title:row.title,group:c.units[j].title,info:[row.sample,row.trace],
    foundation:{...current,requires:[r.p]}})
 })
}

// Each follow-up changes one observable rule while retaining the earlier
// edge cases. Both the previous answer and a near miss must now fail.
export function browserRevision(j,t){
 const [reason,from,to,accept]=[
  ["Replace Boarding with Departing everywhere.","Boarding","Departing","Departing"],
  ["Use Confirmed followed by a space and the stop instead of Booked.","Booked ","Confirmed ","Confirmed Pier"],
  ["The store has moved. Use the key journey for both loading and saving.",'"stops"','"journey"',"journey"],
  ["When the list is empty use the message Check later in place of No trips.","No trips","Check later","Check later"],
  ["Use Choose a trip instead of Ready when there is no saved selection.","Ready","Choose a trip","Choose a trip"]
 ][j-5]
 const tests=structuredClone(t.spec.browserLab.tests)
 for(const test of tests)for(const step of test.steps){
   if(step[0]==="textContent"&&step[1]==="#out")step[2]=step[2].replace(from,to)
   if(j===7&&step[0]==="json")step[1]=accept
 }
 return {answer:t.answer.replaceAll(from,to),topic:t.topic+"\nChange request · "+reason,hint:"Keep the existing interactions. Check that the new wording or key is used every time.",
  spec:{browserLab:{...t.spec.browserLab,tests}}}
}

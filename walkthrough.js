// Each stop names a source line, an optional fragment and the explanation for that moment.
const tours={
py:[
'1:print|Start with the action. Python already knows how to print, so you can use it in your very first program. / 1:"Hello"|This value has five letters. The two quote marks tell Python to treat them as text. / 1:("Hello")|The parentheses call the action with that value. Look below the editor after you run it. You should see Hello without the quotes.',
'1|This line is for the person reading the code. A useful comment explains a reason, such as why supplies must be checked. / 2|This is the first instruction Python runs. It writes Map and moves to the next output line. / 3|Now Tent appears below Map. Swap the two instructions and run again to see the order change.',
'1:"Pip"|Read the right side first. It gives us the text Pip. / 1:name|The equals sign stores that value under the name on the left. A descriptive name such as pilot is easier to understand than x. / 2:name|Without quotes, name asks Python to look up the stored value. Try printing "name" with quotes to see the difference.',
'1:3 * 4|Multiplication takes priority. This part becomes 12. / 1:2 + 3 * 4|Add 2 to 12. The answer is 14. Try (2 + 3) * 4 to make the addition happen first.',
'1:"4"|The quotes make this text, just like data typed into a form. / 1:int("4")|The inner call produces the whole number 4. Now adding 2 gives 6. / 1|Remove int and its parentheses, leaving "4" + 2. Python explains why it cannot mix those two types.',
'1|Notice the spaces inside the quotes. They are part of the stored value. / 2:signal.strip()|This makes a new string without the outer spaces. The original signal still has them. / 2:.upper()|Now the cleaned value becomes GO. Try .lower() for the opposite effect.',
'1|A single equals sign assigns 3. / 2:fuel >= 3|The question is whether 3 is at least 3. Equality counts, so the answer is True. Try > to exclude the boundary.',
'1|There is one unit of energy. / 2|Is 1 greater than 0? Yes. The colon introduces the indented instructions for that case. / 3|This line runs because the test succeeded. / 5|Python skips this alternative. Change the starting energy to 0 to make this line run instead.',
'1|Read the three positions as 0, 1 and 2. Each holds one string. / 2:gear[1]|Position 1 holds map. To read the last entry you could use gear[2] or gear[-1].',
'1|An empty list contains zero items. / 2|append changes the existing list. It now contains key. / 3|The list is now key followed by gem. / 4|Counting backwards, -1 means the last item. You get gem.',
'1|Start the running total at zero, outside the loop. / 2|Take the first number. The name n now means 2. / 3|The new total is 0 + 2, which gives 2. / 2|Take the next number. Now n means 3. / 3|The total becomes 2 + 3, which gives 5. / 4|This line is back at the left edge. It runs once after the loop. Indent it to see both totals.',
'1:range(1, 3)|Start at 1 and stop before 3. The values are 1 and 2. / 2|First n is 1, so print displays 1. / 2|Now n is 2, so print displays 2. The loop ends before n can become 3.',
'1|Begin with 2. / 2|The condition 2 > 0 is true. / 3|Display 2. / 4|Subtract 1 to leave 1. Without a change the loop could repeat forever. / 3|The condition is still true. Display 1. / 4|The charge falls to 0. / 2|Now 0 > 0 is false, so the loop stops.',
'1|The key fuel identifies the number 6. A dictionary lets you look things up by name. / 2|The key exists. You receive 6. The fallback 0 is only used for a missing key. Try looking up food.',
'1|Define a reusable action. Defining it does not run its body yet. / 4:double(4)|Call the function with 4. Inside the function n means 4. / 2|Return 8 to the caller. The function has finished. / 4|The outer print now receives 8. Keeping display separate lets other calculations use the same function.',
'7|Call high with three values. / 2|Create a fresh result for this call. / 4|1 and 2 fail the greater-than test. The loop skips append both times. / 5|3 passes, so append stores it. / 6|Return [3] after the loop. Returning inside the loop would miss later items.',
'1|Try a conversion that might fail. / 2|The word bad contains no digits. int raises ValueError before print runs. / 3|This handler catches only that kind of error. Other mistakes remain visible. / 4|Tell the user to retry. With valid digits this entire handler is skipped.',
'1|Bot defines a type of object. We can create many bots from one definition. / 5|This creates one bot and supplies Pip as its name. / 2|Python supplies the new object as self. The second input receives Pip. / 3|Store Pip on this particular object. Another instance could hold a different name. / 6|The dot reads the name back from the bot we made.',
'6|Create one counter. Its initializer sets n to 0. / 7|Call add on this same counter with amount 2. / 5|The counter remembers 0 + 2. / 8|Call add again with 3. / 5|This time n starts at 2. The new value is 5. / 9|Read the stored value. Keeping the update inside a method gives you one place to enforce rules.',
'1|Start with an empty dictionary for the counts. / 2|The first item is map. / 3|There is no map key yet. get gives 0, then we add 1 and store it under map. / 3|The second map finds 1. Add 1 again to store 2. / 4|Read one result. In your project, return the whole dictionary so another part of the program can choose what to display.'
],
js:[
'1:console|Think of the console as a place to leave messages for the developer. / 1:.log|The dot selects an action belonging to console. This one writes a message. / 1:("Hello")|Call that action with a text value. Only the five letters appear. Try changing the words while keeping both quotes.',
'1:"Mia"|Evaluate the text on the right. / 1:const player|Give the value a stable name. const prevents assigning another value to that name. / 2|Looking up player finds Mia. Quoting "player" would show the word player.',
'1|Use let because the score will change. / 2|Read 5, add 2, then store 7 back in score. / 3|This reads the updated value. Try -= to subtract instead.',
'1|The quotes mean the value is text. / 2:Number(text)|Convert to the number 2 before adding. The sum is 5. / 2|Try removing Number and its parentheses. Text plus a number joins them into 23.',
'1|Store the number 3. / 2|The backticks create a template. The dollar sign and braces insert the value of n, producing Keys followed by a colon, a space and 3.',
'1:"3"|This is a string, even though it looks like a number. / 1:===|Strict equality checks types too. The number on the right has a different type, so this is false.',
'1|The tank contains 2 units. / 2|Two is below the required 3. The condition is false. / 3|Skip this block. / 5|The alternative runs and logs Wait. Try exactly 3 to test the boundary.',
'1|The array contains map at position 0. / 2|push changes the contents. const still points to the same array. / 3|The first value remains map. The new item key lives at position 1.',
'1|Two properties describe the same bot. Name holds text and fuel holds a number. / 2|The dot selects a property. Changing the property after the dot changes the value you read.',
'1|Set total once. / 2|The loop creates a new n for each value. First it is 2. / 3|Add 2. The total becomes 2. / 3|On the next pass n is 4. The total becomes 6. / 5|Outside the braces, log the final total once.',
'1|Define an action with one input called n. / 4:triple(2)|Supply 2 when calling it. / 2|The return value is 6. / 4|Log receives that value. Another caller could use it in a further calculation.',
'1|Start with two numbers, 1 and 3. / 2:n => n * 2|Each number enters this small function. It produces 2 and then 6. / 3|The new array becomes readable text with a comma and a space between entries.',
'1:n > 2|Check each value. Only 4 passes. The value 2 equals the boundary. / 2|The result contains one item. Joining it needs no separators.',
'1|The outer single quotes delimit JavaScript text. The double quotes around coins belong to JSON. / 1:JSON.parse|Parsing produces an object with a numeric coins property. / 2|Read 8 and add 1 to display 9.',
'5|Call load. It immediately gives the caller a promise for a result. / 2|The inner await pauses this function until the promise supplies 4. / 3|Return 5. That fulfills the promise from load. / 5|The outer await obtains 5 and log displays it.',
'1|Each player has a name and points. / 2|Only Kai meets the threshold of 5. The filtered array contains one object. / 3|Turn that object into the name Kai. / 4|Display the names. The project returns an array so another screen can format it.'
],
html:[
'1:<h1>|The opening tag tells the browser that a main heading begins here. The number is the heading level. / 1:Welcome|This word becomes visible on the page. / 1:</h1>|The slash closes the heading. Add a paragraph after this point and it has a separate role.',
'1|A level-two heading introduces a section. Choose its level based on the page structure. / 2|The paragraph belongs below the heading. The browser supplies space between the two elements.',
'1|This declaration asks the browser to use modern HTML rules. / 2|The html element contains the document. / 3|The head holds information about the page. The lab shows the title below the preview. / 4|The body supplies the visible page. Visitors see Hike in the heading.',
'1:<p>|Begin a normal paragraph. / 1:<strong>water</strong>|Mark just this word as important. Closing strong before the period leaves the punctuation outside the emphasis.',
'1:#camp|A link beginning with # points to a location on the same page. / 2:id="camp"|The matching id identifies the destination. The preview keeps navigation disabled so your lesson stays open.',
'1|ol starts an ordered list. The browser handles numbering. / 2|Each li creates one list item. / 3|The second item is numbered 2. Change both ol tags to ul to get bullets instead.',
'1:src="gem.svg"|The source tells the browser where the image lives. This one is bundled in the game. / 1:alt="Crystal"|Describe what matters for visitors who cannot see the image. / 1:width="36"|Set a width in pixels. Leaving height unset preserves the proportions.',
'1|The header gives context for the page. / 2|Main holds its central topic. A screen reader can use this region to skip repeated content. / 3|A footer can carry an author name or related information.',
'1:type="button"|This button waits for an action to be attached. It will not submit a form. / 1:Start|The visible name helps people understand the action. JavaScript can supply the behavior later.',
'1:for="pet"|This label names the control with id pet. / 2:id="pet"|Click the label and watch this input receive focus. / 2:name="pet"|The name identifies the value when a form is submitted. required asks the browser to check for an entry.',
'1|The table describes relationships between data. / 2|The first tr creates a row. Its th names the column below it. / 3|The next row contains a regular data cell. Reading down the column associates the 5 with XP.',
'1|Group the controls so the visitor can submit them together. / 2|Look for a matching id on the next line. / 3|The email type asks the browser to check the shape of the address. required rejects blanks. / 4|Try submitting an empty field in the preview. The browser supplies feedback before any request could be sent.'
],
css:[
'1:.box|The dot means class. Open View HTML to find the element with class="box". / 1:color|This property affects the letters. / 1:blue|The value comes after the colon. Try red and run again to compare.',
'1|Choose the element before writing its declarations. / 2|Set the letters to white. / 3|Give them a dark surface to stand out against. Change both together to keep the text readable.',
'1:font-size: 18px|This sets the text size in CSS pixels. / 1:font-weight: 700|A weight of 700 usually selects bold. Use 400 to compare normal weight.',
'1:background: gold|The background makes the padded area visible. / 1:8px 16px|With two values, the first sets top and bottom. The second sets left and right. The letters stay the same size.',
'1:2px solid blue|The border uses a thickness, a line style and a color. / 1:border-radius: 0|Zero makes square corners. Increase the radius to round them.',
'1:background: gold|Gold marks the inside of the box. / 1:margin-bottom: 4px|This gap sits outside the colored area. Increase it and watch the lower item move.',
'1:width: 120px|The target width is 120 pixels. / 1:padding: 10px|The two horizontal spaces take 20 pixels in total. / 1:box-sizing: border-box|The padding counts toward 120, leaving 100 for the content. Remove this declaration to see the box grow.',
'2|The div selector matches both elements. / 1|The class selector matches only one. It is more specific, so its blue wins there even though the red rule comes later.',
'1:display: flex|The parent arranges its children in a row by default. / 1:gap: 6px|The two gaps are each 6 pixels. Add flex-direction: column to change the direction.',
'1:height: 90px|Give the items vertical room to move. / 1:justify-content: center|The default main axis runs along the row. Center the group horizontally. / 1:align-items: center|The other axis runs vertically. Center each item on it too.',
'1:display: grid|The parent controls placement. / 1:1fr 1fr|Divide the available width into two equal shares. Item three falls onto a new row. / 1:gap: 4px|Gaps take space before those shares are calculated.',
'1:width: 100%|Begin with the entire available width. / 1:max-width: 150px|Stop growing at 150 pixels. In a 120-pixel parent the box can still shrink to 120.'
],
front:[
'1:"#note"|The hash sign means find an element with this id. Look for it in View HTML. / 1:const note|Keep the element itself in a variable. / 2|Replace its displayed text. The element keeps the same id.',
'1|Find the paragraph. / 2|Changing style.color adds an inline CSS declaration. JavaScript spells background-color as backgroundColor.',
'1|Find the existing button. / 2|Register a function to run later. Nothing has been clicked yet. / 3|Click Press in the preview to reach this line. Only then does its label change.',
'1|Create the count once, outside the click handler. / 3|The handler can still reach that count after setup ends. / 4|Click twice. The first click adds 1 to 0. The next adds 1 to 1. / 5|Each click copies the current count into the label.',
'1|Find the field. / 2|Wait for an edit, including a paste or deletion. / 3:field.value|Read what is in the field at that moment. / 3|Type Jo to see the prefix joined with your text.',
'1|Find the input. / 3|Type only spaces. trim returns an empty string. / 4|An empty string acts like false here, so the result is Empty. Type a letter to switch to OK.',
'2|The paragraph starts visible because hidden is false. / 3|Wait for a button press. / 4|The exclamation mark flips the current value. False becomes true, then another click changes it back.',
'1|Create an item in memory. It has no parent on the page yet. / 2|Add the visible text while the item is still detached. / 3|Append it to the list. Calling createElement again gives you a separate item.',
'1|Find the whole form so pressing Enter can work too. / 2|The browser supplies an event describing the submission. / 3|Cancel the default navigation so the page stays in place. / 4|Now the local confirmation can stay visible.',
'8|The first call supplies Map with spaces on both sides. / 3|After trimming, Map still has letters, so keep going. / 5|Write the cleaned name into a new item. / 6|Attach the item to the list. / 9|The next call supplies only a space. The guard ends that call before another item is created.'
],
react:[
'1|The lab asks React to render App. React calls your function. / 2|The return value describes a heading. React puts a real heading in the preview.',
'2|The local variable n holds 2. / 3:{n * 3}|Inside the braces, JavaScript calculates 6. Outside them, XP is ordinary text.',
'1|Define the markup for one Star. / 3|App requests two copies. Editing the shared definition updates both copies on the next run.',
'2|App passes the name Jo to Pilot. / 1:{name}|The function receives an object of properties. The braces here pick out name. / 1:<h2>{name}</h2>|These braces insert its value in the heading.',
'4|App passes the Boolean false. / 2|The condition chooses the second string, Wait. Try a quoted "false" and see why sending the correct type matters.',
'2|The two names are unique in this example. / 3|map produces one list item per name. A stable key helps React match that item to its earlier version when the list changes.',
'2|React stores 0 for the first render and gives you a function to request changes. / 3:setN(n + 1)|Click the button to request 1. / 2|React calls App again. This time n is 1. / 3:{n}|The label now displays the new value.',
'2|Start with the name Jo. / 4:value={name}|State supplies the field value. / 4:e.target.value|After typing, the event contains the new text. Request a state change. / 5|React renders again and shows the same text in the paragraph.',
'2|Start the count at 2. / 3|After rendering, the effect synchronizes the title with the current count. / 4|Clicking requests a new count. / 3:[n]|React sees a changed dependency and runs the effect again.',
'5|App owns the selected name, initially None. / 6|App passes a name and the state setter to the child. / 2|Click the button. The child calls the supplied function with Jo. / 6|App renders again with Jo in the paragraph. A second button can share the same setter.'
],
node:[
'1:console.log|Node sends a message to the terminal. In this lab the Output panel stands in for that terminal. / 1:"Booting"|The quotes mark a string. Run the file to see the text once, then try adding another log on the next line.',
'1:process.argv|Read the words used to start this program. Our simulated command is node app.js Sky 4. / 1:[2]|Count from zero. Node occupies 0, the file occupies 1, and Sky occupies 2.',
'1:process.env.REGION|A setting comes from outside the program. Here REGION is east. / 1:??|The value exists, so the local fallback is skipped. Try an absent key to take the other path.',
'1|Load a module by its built-in name and keep its tools under path. / 2|Read the last segment of the text path. No file needs to exist for this operation.',
'1|The value exposed to other files is a function. Its arrow means take n and return n plus 2. / 2|Call that same function with 3. The result is 5.',
'1|Get access to the temporary files in this lab. / 2|Wait for note.txt and decode its contents as text. / 3|Display Ready. A fresh run restores the original files.',
'2|Writing creates log.txt with A. A second write would replace A. / 3|Appending keeps A and adds B at the end. / 4|Read back the result AB to verify the operation.',
'2|Create an emitter. Think of it as a place to register listeners. / 3|Register a function for join before the event happens. / 4|Emit join with Jo as the extra argument. / 3|The listener now receives Jo and logs the name.',
'6|The caller asks for note.txt. / 3|await keeps the read inside the error handler while it is pending. / 4|When a file is missing the promise rejects. This fallback then returns Missing. / 6|The outer await gets either the text or the fallback before logging.',
'2|Register a handler that accepts one request and a response object. / 5|The lab simulates a client asking for /ping. / 3|The handler ends its reply with the requested path as text. / 5|The lab reads the body. You can change the reply independently of the path.'
],
back:[
'1:method: "GET"|A client is asking to read something. / 1:path: "/camp"|This tells the service which thing to read. / 2|Pick out the method. Try logging req.path to inspect the other half of the request.',
'4|The caller asks reply for an object. / 2|Build the status and body fields together. / 4:.status|Read just the numeric status. A client could use that number to decide whether to show an error.',
'5|A test client asks for /camp. / 2|Compare the entire path, including the slash. The early return ends this call with 200. / 3|Only unmatched paths reach 404. Try /camps to check that case.',
'5|The incoming method is GET. / 2|The handler recognizes it and returns 200. / 3|Other methods reach the 405 response. Your project adds POST before this fallback.',
'1|Convert the object to JSON text. The text contains a quoted key and a numeric value. / 2:JSON.parse(text)|Reconstruct an object from the text. / 2:.id|Read 3 as a number. Logging the original text would include the braces.',
'1|The parsed query still holds the string "2". / 2:Number(query.limit)|Convert to a number first. / 2|Add 1 to get 3. Without conversion you would join the text into 21.',
'1|Here the body contains a name. Real requests may omit it. / 2:trim()|Remove outer spaces. A name containing only spaces becomes empty. / 2:.length|Count what remains. Check that the field is a string before using these methods in your mission.',
'1|A record pairs the number 1 with Ice. / 2|find returns the first record with a matching id. / 3|The record exists, so read Ice. For a missing record the optional access gives undefined and the fallback supplies Missing.',
'1|The original row records an unfinished quest. / 2:...row|Copy its fields into a new object. / 2:done: true|Override just this field in the copy. / 3|The updated result is true. Try logging row.done to confirm the original remains false.',
'1|Create storage once for the whole run. / 2|A successful create operation adds a name. Your handler should check it before saving. / 3|Reading the list now finds Reef. The project tests create and read in sequence, so storage must outlive any one request.'
]}
export function walkthrough(course,index){
 const example=course.lessons[index].example.split('\n')
 return (course.lessons[index].tour||tours[course.id][index]).split(' / ').map(part=>{
 const [at,note]=part.split('|')
 const [line,...rest]=at.split(':')
 const fragment=rest.join(':')||example[+line-1]
 if(!fragment||!example[+line-1].includes(fragment)||!note)throw Error('Check walkthrough '+course.id+index+' '+part)
 return {line:+line,fragment,note}
 })
}

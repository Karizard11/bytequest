// The editor focuses on a statement or method. Show program reveals its runnable context.
export const isLab=lang=>['C#','C++','Java'].includes(lang)
const print=(lang,x)=>lang==='C++'?'std::cout << '+x+' << "\\n";':lang==='Java'?'System.out.println('+x+');':'Console.WriteLine('+x+');'
export function wholeProgram(lang,code,check){
 const cpp=lang==='C++',cs=lang==='C#'
 const header=cpp?'#include <iostream>\n#include <string>\n#include <vector>\n\n':cs?'using System;\nusing System.Collections.Generic;\n\nclass Program {\n':'import java.util.ArrayList;\n\nclass Main {\n'
 const indent=(text,count)=>text.split('\n').map(s=>' '.repeat(count)+s).join('\n')
 const method=code.match(cpp?/^\s*int\s+\w+\s*\(/:/^\s*(?:public\s+)?static\s+/)
 let body=code,top=''
 if(method){
  const last=code.lastIndexOf('}')
  top=indent(code.slice(0,last+1),cpp?0:2)+'\n\n'
  body=code.slice(last+1).trim()
  if(!body&&check?.rows)body=check.rows.map(([args])=>print(lang,check.expr+'('+args.map(a=>JSON.stringify(a)).join(', ')+')')).join('\n')
 }
 return header+top+(cpp?'int main() {\n':cs?'  static void Main() {\n':'  public static void main(String[] args) {\n')+indent(body,cpp?2:4)+(cpp?'\n  return 0;\n}':'\n  }\n}')
}
function language(lang,add){
 const cs=lang==='C#',cpp=lang==='C++',java=lang==='Java'
 const pick=(a,b,c)=>cs?a:cpp?b:c
 const title=pick('Beacon','Rover','Ticket')
 const printCode=x=>print(lang,x), msg=pick('Console.WriteLine','std::cout','System.out.println')
 const str=pick('string','std::string','String'),bool=java?'boolean':'bool',constant=java?'final':'const'
 const total=pick(8,14,11),item=pick('power','meters','points'),phrase=pick('Lights on','Path clear','Pass issued')
 const lines=(...parts)=>parts.join('\n')
 function a(name,why,read,example,choices,because,practice,tour,goal,answer,test,hint,need,start=''){
  add(name,why,read,example,choices,because,String(practice),goal,start,answer,typeof test==='object'?{...test,hint}:{output:String(test),need,hint},{lang,tour})
 }
 const first=pick('C# runs instructions inside a program. Console is a library class. Its WriteLine method displays one line of text.','C++ sends information to streams. The standard output stream is std::cout. The double angle brackets send a value into that stream.','A Java program usually starts in a method called main. System.out is the standard output stream. Calling println displays a line.')
 a('Your first '+lang+' program',first+' Open Full program to see the surrounding code the lab supplies.',
 'The text inside double quotes is called a string. Only the contents of the string appear in the output.|'+pick('A dot selects the WriteLine action. Put the value inside parentheses and end the statement with a semicolon.','The prefix std:: selects a name from the standard library. The quoted ~\\n~ moves to a new line. End the statement with a semicolon.','Dots connect System to out and then to println. Put the message inside parentheses. A semicolon finishes the instruction.'),
 printCode('"@Hello@Ready@"'),['Hello','"Hello"',msg],'Quotation marks identify where the text starts and ends. The program displays the five letters.','Ready',
 '1:'+msg+'|This is the output tool provided by '+lang+'. / 1:"Hello"|The text is a value supplied to that tool. Replace only the letters to change what the user sees.',
 'Display the message ~'+phrase+'~ on one line. Use the same output operation as the example.',printCode('"'+phrase+'"'),phrase,'Keep the double quotes around your message and the semicolon at the end.')
 a('Declare a whole number','A variable gives a stored value a readable name. In '+lang+', a declaration describes what kind of value belongs there.',
 '~int~ means a whole number. Read the value to the right of = first, then store it under the name to the left.|Pass the name to the output instruction without quotes. Names are case sensitive.',
 lines('int '+item+' = @4@9@;',printCode(item)),['4',item,'9'],'The second line looks up the stored number instead of printing the name.',9,
 '1:int|Choose a whole number. / 1:'+item+'|Name the storage after the quantity it represents. / 2|Read that value back. Try putting quotes around its name.',
 'Declare an int named ~'+item+'~ with value '+total+' and display the variable.',lines('int '+item+' = '+total+';',printCode(item)),total,'Use int, a name and an equals sign on the first line.','int '+item+' = .*'+item)
 a('Change a value','A program can update what it remembers as the game changes. A value declared once can be used in later calculations.',
 '~+=~ adds to the current value and stores the result. ~-=~ subtracts from it.|Use ~'+constant+'~ before int to protect a fixed amount such as a cost. Choose names that describe the units.',
 lines(constant+' int bonus = @2@5@;','int score = 7;','score += bonus;',printCode('score')),['9','7','2'],'The bonus stays constant while the score changes from seven to nine.',12,
 '1|The bonus cannot be reassigned. / 2|Start score at 7. / 3|Read both values, add them, then store 9 back into score. / 4|Display the updated number.',
 'Start '+item+' at '+total+'. Declare a fixed int called cost worth 3. Subtract cost with -= and display '+item+'.',lines('int '+item+' = '+total+';',constant+' int cost = 3;',item+' -= cost;',printCode(item)),total-3,'Use '+constant+' int cost before subtracting it.',constant+' int cost[\\s\\S]*'+item+' -=')
 a('Division and remainders','Suppose a crate holds four items. How many complete crates can you fill, and what is left over?',
 'Dividing two integers with ~/~ drops the fractional part. With positive counts you get the number of complete groups.|The remainder operator ~%~ gives the leftovers. A divisor of zero cannot form a group.',
 lines('int pieces = 11;',printCode('pieces @/@%@ 4')),['2','3','2.75'],'There are two full groups of four, with three pieces left over.',3,
 '1|Begin with eleven pieces. / 2|Two groups use eight pieces. Change the operator to ask for the three left over.',
 'Split '+(total+5)+' items into packs of 4. Display the full packs first and leftovers on a second line. Calculate both from an int named items.',
 lines('int items = '+(total+5)+';',printCode('items / 4'),printCode('items % 4')),Math.floor((total+5)/4)+'\n'+((total+5)%4),'Use the same input with / and then %.','items / 4[\\s\\S]*items % 4')
 const compare=pick('name.ToUpper()','name.substr(0, 3)','name.toUpperCase()')
 a(pick('Strings and methods','Strings and substrings','String methods'),pick('A C# string stores text. A method such as ToUpper returns a new string. The original stays available.','Use std::string for text that needs operations like extracting a route prefix. The full program includes the string header.','Java String begins with a capital S. A String cannot be edited in place. A method returns a new value.'),
 '~'+str+'~ declares a text variable. Use a dot after its name to access an operation.|'+pick('Write ~ToUpper()~ with parentheses to call the method. Use its result or the conversion is lost.','~substr(0, 3)~ starts at position zero and takes three characters. The second argument is a count.','Call ~toUpperCase()~ with parentheses. Method names are case sensitive.'),
 lines(str+' name = "@Maple@Ridge@";',printCode(compare)),[cpp?'Map':'MAPLE','Maple','name'],cpp?'The first three characters are M, a and p.':'The uppercase result is printed. The original is still Maple.',cpp?'Rid':'RIDGE',
 '1|Store the five letters Maple. / 2:'+compare+'|'+(cpp?'Take positions 0, 1 and 2.':'Produce a capitalized copy. Try displaying name on the next line too.'),
 cpp?'Store "Orion" in a std::string called name and display its first two characters.':'Store "North" in a '+str+' called name. Display its uppercase form followed by the original on the next line.',
 lines(str+' name = "'+(cpp?'Orion':'North')+'";',printCode(cpp?'name.substr(0, 2)':compare))+(cpp?'':'\n'+printCode('name')),cpp?'Or':'NORTH\nNorth','Keep the original name and pass the method result directly to output.',pick('ToUpper','substr','toUpperCase'))
 a('Decide with a condition','A condition asks a question and gives a true or false result. Use that result to select which block of instructions runs.',
 '~'+bool+'~ holds true or false. ~>=~ means at least. The equals part includes a value exactly at the cutoff.|Put the condition in parentheses after if. Braces group the chosen instructions. An else group handles the opposite answer.',
 lines('int charge = @5@4@;',bool+' ready = charge >= 5;','if (ready) {','  '+printCode('"Go"'),'} else {','  '+printCode('"Wait"'),'}'),['Go','Wait','5'],'Exactly five meets the threshold, so only the first branch runs.','Wait',
 '2|Compare five with five. The result is true. / 3|Use that result as the decision. / 4|Display Go and skip the alternative.',
 'Declare '+item+' as '+total+'. Use if and else to display "Ready" when '+item+' is at least '+total+', or "Low" otherwise.',
 lines('int '+item+' = '+total+';','if ('+item+' >= '+total+') {','  '+printCode('"Ready"'),'} else {','  '+printCode('"Low"'),'}'),'Ready','Check the boundary with >=. Use both branches.','if .*>= .*else')
 a('Repeat a known number of times','A for loop combines a starting value, a test and an update. Repeating one line is easier to maintain than duplicating it.',
 'The three parts inside the parentheses are separated by semicolons. ~i++~ adds one after each pass.|~i < 3~ stops before 3. Starting at zero gives three passes, for 0, 1 and 2.',
 lines('int sum = 0;','for (int i = 0; i < @3@4@; i++) {','  sum += i;','}',printCode('sum')),['3','6','2'],'Adding zero, one and two gives three. Increasing the limit includes the next number too.',6,
 '1|Start the sum once, outside the loop. / 2|The loop visits 0, 1 and 2. / 3|The running sum becomes 0, then 1, then 3. / 5|The output runs only after the loop stops.',
 'Use a for loop to add the numbers 1 through '+pick(4,5,6)+' inclusive. Display the total once.',
 lines('int sum = 0;','for (int i = 1; i <= '+pick(4,5,6)+'; i++) {','  sum += i;','}',printCode('sum')),pick(10,15,21),'Start at 1. Use <= for an inclusive end.','for .*\\+\\+')
 const array=(v,k='values')=>cpp?'std::vector<int> '+k+' = {'+v+'};':'int[] '+k+' = {'+v+'};'
 const len=pick('Length','size()','length')
 a(cpp?'Vectors and indices':'Arrays and indices','Keep a group of numbers in one ordered collection. '+pick('An int[] has a fixed length after creation.','A std::vector<int> owns a sequence of integers and can grow.','An int[] is a fixed-length array of integers.'),
 'Curly braces supply the initial entries. Square brackets read an entry by its index. Counting starts at zero.|~values.'+len+'~ tells you how many entries there are. The final valid index is one less.',
 lines(array('6, 2, 9'),printCode('values[@1@2@]')),['2','6','9'],'Index 1 is the second position. The third is at index 2.',9,
 '1|Positions zero, one and two hold 6, 2 and 9. / 2|Read exactly one position. An index of 3 would be outside this collection.',
 'Keep the supplied values. Print the first entry and then the collection length on separate lines.',
 lines(array('8, 3, 6, 1'),printCode('values[0]'),printCode('values.'+len)),cs?{output:'8\n4',arrays:true}:'8\n4','Use index 0 and the collection size '+len+'.','values \\[ 0 \\].*values \\. '+len.split('(')[0],array('8, 3, 6, 1')+'\n')
 const loop=cs?'foreach (int n in values) {':'for (int n : values) {'
 a(pick('Visit items with foreach','Range-based for','Enhanced for loops'),'When the position does not matter, visit each value directly. This removes index arithmetic and the risk of stepping past the end.',
 '~'+loop.slice(0,-2)+'~ gives n one entry per pass. The loop stops after the last entry.|Combine a condition and a running total to include only values matching a rule.',
 lines(array('1, 4, 6'),'int sum = 0;',loop,'  if (n > @3@4@) sum += n;','}',printCode('sum')),['10','11','6'],'The 1 is skipped. The values 4 and 6 pass the filter.',6,
 '3|Visit 1, then 4, then 6. / 4|Add only values above three. The sum changes twice. / 6|Display the combined total after the loop.',
 'Count how many values in the starter collection are at least 5. Display the count. Use the loop from the example.',
 lines(array('2, 5, 8, 1, 5'),'int count = 0;',loop,'  if (n >= 5) count++;','}',printCode('count')),3,'Increase the count by one each time a value qualifies.',(cs?'foreach':'for')+' .*>=',array('2, 5, 8, 1, 5')+'\n')
 const list=pick('List<int> values = new List<int>();','std::vector<int> values = {};','ArrayList<Integer> values = new ArrayList<Integer>();'),push=pick('Add','push_back','add'),size=pick('Count','size()','size()')
 a(pick('Grow a List<int>','Grow a vector','ArrayList and Integer'),'When entries arrive one at a time, use a collection that grows. '+pick('List<int> stores integers and starts empty when constructed with new.','A vector can grow by appending at the end. This avoids guessing a capacity.','ArrayList uses the wrapper type Integer inside angle brackets. Java converts an int as you add it.'),
 'The angle brackets describe which element type belongs in the collection. ~'+push+'~ appends one item.|Use ~'+size+'~ to read the number of entries. '+(java?'Call ~get(0)~ for the first entry.':'Use square brackets to read an entry.'),
 lines(list,'values.'+push+'(4);','values.'+push+'(@7@9@);',printCode(java?'values.get(1)':'values[1]')),['7','4','2'],'The second insertion ends up in position one.',9,
 '1|Create an empty collection. / 2|The first insertion fills position 0. / 3|The next insertion fills position 1. / 4|Read that second entry back.',
 'Append 5 and then 12 to the starter collection. Display the number of entries and then the first entry.',
 lines(list,'values.'+push+'(5);','values.'+push+'(12);',printCode('values.'+size),printCode(java?'values.get(0)':'values[0]')),'2\n5','Append both values before reading the size.',push+' .*'+push+' .*'+size.split('(')[0],list+'\n')
 const prefix=cpp?'int ':'static int ',fn=cs?'DoubleValue':'doubleValue',calc=cs?'Price':'price'
 a(cpp?'Write a function':'Write a static method','A named calculation can be reused with several inputs. Its declared return type tells the caller what kind of value comes back.',
 '~'+prefix.trim()+'~ '+(cpp?'before the function name promises an integer result.':'declares an integer result on a method that belongs to the class. The lab places this method outside main.')+' The parameter is a local name for an input.|~return~ passes the result to the caller. Displaying a value is a separate action. Open Full program to see the call site.',
 lines(prefix+fn+'(int n) {','  return n * 2;','}',printCode(fn+'(@3@5@)')),['6','3','2'],'The caller supplies 3. The function returns 6 to the display instruction.',10,
 '4|The program passes 3 into the calculation. / 1|The name n receives 3. / 2|Return the product. The caller now displays it.',
 'Write '+calc+'(int hours) to return 2 plus 4 per hour. The game calls your code with several inputs.',
 lines(prefix+calc+'(int hours) {','  return 2 + 4 * hours;','}'),{expr:calc,rows:[[[0],2],[[1],6],[[5],22]]},'Keep the signature and return the expression.',null,prefix+calc+'(int hours) {\n  \n}')
 const project=pick('Brightness','travel','fare'),params=pick('int level','int fuel, int distance','int riders, boolean express'),body=pick('  if (level < 0) return 0;\n  if (level > 100) return 100;\n  return level;','  if (fuel <= 0 || distance <= 0) return 0;\n  if (distance > fuel * 3) return fuel * 3;\n  return distance;','  if (riders <= 0) return 0;\n  if (express) return riders * 7;\n  return riders * 4;')
 a('Project · '+title+' controller',pick('A beacon has a safe brightness range. Keep the rule in one method so every control behaves consistently.','A rover can only cover the distance allowed by its energy supply. Keep the energy rule separate from navigation.','One ticket calculator should handle the standard and express rates. Use a boolean parameter to represent the choice.'),
 'A guard is an early return for a special case. Once it runs, the rest of the method is skipped.|'+pick('Handle the lower and upper boundaries before returning an unchanged value in the middle.','Use ~||~ for OR. If either input makes a trip impossible, the function can return early.','Test the boolean directly inside if. Compare the same group at both prices to verify the rule.'),
 lines(prefix+'safe(int n) {','  if (n < 0) return 0;','  return n;','}',printCode('safe(@-2@5@)')),['0','-2','5'],'The negative input triggers the guard. A positive input passes through unchanged.',5,
 '5|Call safe with a negative number. / 2|Return zero immediately. / 3|The normal path runs only for nonnegative numbers.',
 pick('Finish Brightness. Return 0 below zero, 100 above 100 and the original level otherwise.','Finish travel. A unit of fuel covers 3 distance units. Return the smaller of requested distance and possible travel. Return 0 for either nonpositive input.','Finish fare. Return 0 for nonpositive rider counts. Standard trips cost 4 per rider and express trips cost 7 per rider.'),
 prefix+project+'('+params+') {\n'+body+'\n}',{expr:project,rows:pick([[[-1],0],[[0],0],[[57],57],[[100],100],[[145],100]],[[[2,8],6],[[3,2],2],[[0,3],0],[[-1,4],0],[[5,-3],0],[[3,9],9]],[[[2,true],14],[[2,false],8],[[0,true],0],[[-1,false],0],[[5,true],35]])},'Check unusual inputs first. Every path must return an integer.',null,prefix+project+'('+params+') {\n  \n}')
}
export const csharp=a=>language('C#',a),javaCourse=a=>language('Java',a),cppCourse=a=>language('C++',a)

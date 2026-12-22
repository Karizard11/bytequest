import {rubyOpening} from "./src/curriculum/ruby-opening"
import {phpOpening} from "./src/curriculum/php-opening"
export const scriptCourses=[
 ['ruby','Ruby','Build a game scoreboard. Use blocks, symbols, hashes, classes and methods in offline Ruby.','ruby','#ff8d96',add=>write(add,false),'No experience needed','Team scoreboard'],
 ['php','PHP','Process event registrations. Work with arrays, forms, validation, functions and JSON in offline PHP.','php','#b6baff',add=>write(add,true),'No experience needed','Event registration']
]
function write(add,php){
 const lang=php?'PHP':'Ruby'
 const chapters=[...(php?['Registration page','Check form fields','Web responses']:['Team introductions','Scoreboard blocks','Match reports']),...(php?['Arrays and fields','Validate a form','Build a response']:['Lists and blocks','Names and scores','Design a team'])]
 let i=0
 function L(title,why,read,trace,marked,out,trial,because,goal,task,answerValue,need,variants=[],hint=trace){
  const source=marked.replaceAll('¤',php?'$':''),full=task.replaceAll('¤',php?'$':'').replaceAll('＠','@')
  const gap=full.indexOf('«'),start=full.replace(/«[^»]*»/g,''),answer=full.replace(/[«»]/g,'')
  const first=answer.split('\n')[0],lhs=first.split(' = ')[0]
  const swaps=variants.map(([v,w])=>[first,lhs+' = '+v+(php?';':''),String(w)])
  const lines=source.split('\n'),line=lines.findIndex(x=>x.includes('@'))+1
  const clean=x=>x.replaceAll('~','').replaceAll(' / ',' ÷ ').replaceAll('|',' or ')
  const tour=[[1,read],[line,trace],[lines.length,because]].map(([idx,s])=>idx+'|'+clean(s)).join(' / ')
  const opts=[...new Set([out,trial,typeof out==='number'?out+1:'No output','No output','Error'].map(String))].slice(0,3)
  if(gap<0||!line||out===trial)throw Error(title)
  add(title,why,read+'|'+trace,source,opts,because,{output:String(trial),hint:trace},goal,start,answer,{output:String(answerValue),need:need.replaceAll('＠','@'),swaps,hint},{lang,tour,gap,group:chapters[Math.floor(i++/5)],changed:'Now the program displays '+trial+'. '+clean(trace),contrast:clean(hint)})
 }
 if(php)phpOpening(L)
 else rubyOpening(L)
 if(php)desk(L)
 else team(L)
 if(i!==30)throw Error(lang+' '+i)
}
function team(L){
 L('Choose an array entry','An array stores values in order. Use it for the players in a lineup.',
 'Square brackets enclose the entries. The first one is at position zero.','Use another pair of brackets to look up a position. Count from zero.',
 'names = ["Ivy", "Neo", "Pip"]\nputs names[@0@2@]','Ivy','Pip','Position zero refers to Ivy.',
 'Display the second name by index.','names = ["Jo", "Max", "Ada"]\n«puts names[1]»','Max','names\\s*\\[',[['["Eve", "Jay"]','Jay']])
 L('Append a new player','A team can grow during registration. Add the new name without replacing earlier entries.',
 'An array remembers insertion order.','The double angle operator adds one entry to the end. The last method reads it.',
 'team = ["Sky"]\nteam << "@Jo@Pip@"\nputs team.last','Jo','Pip','The most recent entry is Jo.',
 'Append the name Ada and display the new team size.','team = ["Kai", "Sam"]\n«team << "Ada"\nputs team.length»',3,'<<|\\.push',[['[]',1]])
 L('Visit scores with each','A block is a piece of code passed to a method. The each method runs your block once for every entry.',
 'Start with a list of scores and an empty total.','Between the vertical bars, n names the current item. The block adds that item to total.',
 'scores = [3, @2@6@]\ntotal = 0\nscores.each { |n| total += n }\nputs total',5,9,'Three is added first and two is added next.',
 'Use each to add twice every score to total.','scores = [2, 3, 1]\ntotal = 0\n«scores.each { |n| total += n * 2 }»\nputs total',12,'\\.each',[['[]',0],['[4, 1]',10]])
 L('Transform a list with map','Use map when each input should produce one output. It returns a new array.',
 'Every score needs the same bonus.','The block result becomes the corresponding entry in the new array. The join method combines entries as text.',
 'scores = [1, 3]\nextra = scores.map { |n| n + @1@2@ }\nputs extra.join(",")','2,4','3,5','Each score grows by one. Their order stays the same.',
 'Create doubled with map. Double each score and leave the original array alone.','scores = [3, 5]\n«doubled = scores.map { |n| n * 2 }»\nputs doubled.join(",")','6,10','\\.map',[['[7, 0, 2]','14,0,4']])
 L('Filter with select','A selection keeps only items that pass a test. The result can be shorter than the input.',
 'Each entry is a candidate.','The comparison inside the block decides whether to keep the current value.',
 'scores = [1, 4, 7]\nkept = scores.select { |n| n >= @4@5@ }\nputs kept.length',2,1,'Four and seven qualify. The length is two.',
 'Use select to keep scores of ten or more. Display the number that qualify.','scores = [10, 1, 12]\n«puts scores.select { |n| n >= 10 }.length»',2,'\\.select',[['[9, 10]',1],['[]',0]])
 L('Build a hash with symbols','A hash connects a key to a value. Named fields help readers understand a record.',
 'In the literal, points followed by a colon creates a symbol key.','Read that field with the symbol :points inside brackets. A symbol is a name you can use as a key.',
 'player = {name: "Sam", points: @4@7@}\nputs player[:points]',4,7,'The points key selects four.',
 'Display the value of the name field.','player = {name: "Nova", points: 5}\n«puts player[:name]»','Nova',':name',[['{name: "Jo"}','Jo']])
 L('Choose a default with fetch','An absent field can have a different meaning from a real score of zero. Supply a fallback for missing data.',
 'This record contains points only.','Fetch checks whether a key exists before using the default. Try a missing key in Practice.',
 'player = {points: 4}\nputs player.fetch(:@points@wins@, 0)',4,0,'The stored score wins over the fallback.',
 'Fetch lives with a default of three. Keep zero if it is present.','player = {}\n«puts player.fetch(:lives, 3)»',3,'\\.fetch',[['{lives: 0}',0],['{lives: 2}',2]])
 L('Format a scoreboard','Interpolation puts a computed value inside a string. Keep the display format in one place.',
 'Store the score as a number.','Inside double quotes, a hash sign and braces insert the result of an expression.',
 'score = @4@7@\nputs "Points #{score}"','Points 4','Points 7','The expression reads four and inserts it after the space.',
 'Use interpolation to display Rank followed by a space and the position.','position = 2\n«puts "Rank #{position}"»','Rank 2','puts',[['5','Rank 5']])
 L('Define a reusable method','A method gives a calculation a name. A parameter stands for a value supplied later.',
 'The keyword def introduces the method. The last evaluated expression is returned.','The call supplies the number for n. Use the returned result as the input to puts.',
 'def bonus(n)\n  n + 3\nend\nputs bonus(@2@4@)',5,7,'The method returns two plus three.',
 'Define triple(n) to return three times n.','score = 4\n«def triple(n)\n  n * 3\nend»\nputs triple(score)',12,'def\\s+triple',[['0',0],['6',18]])
 L('Reject invalid scores early','A guard clause handles a special input before the ordinary calculation. This keeps the main rule short.',
 'Return exits the method immediately.','The trailing if applies the return only to negative inputs. Other values reach the last expression.',
 'def safe(n)\n  return 0 if n < 0\n  n\nend\nputs safe(@-2@4@)',0,4,'A negative value takes the early exit.',
 'Write capped(n). Return ten when the score exceeds ten and leave other scores unchanged.','score = 11\n«def capped(n)\n  return 10 if n > 10\n  n\nend»\nputs capped(score)',10,'def\\s+capped',[['10',10],['5',5]])
 L('Create a player class','A class describes how to create objects with their own data. Each player gets a separate name.',
 'Calling new creates an instance and runs initialize. A name beginning with an at sign belongs to that instance.','The name method reads the saved value from this player.',
 'class Player\n  def initialize(name)\n    ＠name = name\n  end\n  def name\n    ＠name\n  end\nend\nputs Player.new("@Lee@Ash@").name','Lee','Ash','The new player remembers Lee and its method returns that name.',
 'Finish the reader method to return the saved score.','points = 7\nclass Player\n  def initialize(n)\n    ＠score = n\n  end\n  def score\n    «＠score»\n  end\nend\nputs Player.new(points).score',7,'＠score',[['2',2]])
 L('Expose a reader','A reader gives other code permission to inspect a value. Keep updates inside the class.',
 'attr_reader defines a method for a named instance variable.','The constructor stores points. Calling points retrieves that value.',
 'class Team\n  attr_reader :points\n  def initialize(n)\n    ＠points = n\n  end\nend\nputs Team.new(@4@9@).points',4,9,'The generated reader returns four.',
 'Use attr_reader to expose wins.','total = 5\nclass Team\n  «attr_reader :wins»\n  def initialize(n)\n    ＠wins = n\n  end\nend\nputs Team.new(total).wins',5,'attr_reader',[['0',0]])
 L('Change state with a method','An object can control how its total changes. Give the operation a name that explains its purpose.',
 'The constructor sets the starting points.','Each call updates the instance variable. The reader shows the latest value.',
 'class Team\n  attr_reader :score\n  def initialize\n    ＠score = 0\n  end\n  def add(n)\n    ＠score += n\n  end\nend\nt = Team.new\nt.add(@3@5@)\nputs t.score',3,5,'The object adds three to its own score.',
 'Implement add. Only add positive points.','points = 3\nclass Team\n  attr_reader :score\n  def initialize\n    ＠score = 2\n  end\n  def add(n)\n    «＠score += n if n > 0»\n  end\nend\nt = Team.new\nt.add(points)\nputs t.score',5,'if|unless|\\.positive',[['-3',2],['6',8]])
 L('Combine a filter and a sum','Method chaining passes one result directly to the next operation. Keep each step easy to read.',
 'Start with positive and negative events.','Select the scores that qualify, then call sum on that smaller array.',
 'events = [-2, 2, @4@8@]\nputs events.select { |n| n > 0 }.sum',6,10,'The negative event is removed. Two plus four remains.',
 'Use select and sum to add only scores of five or more.','events = [4, 5, 8]\n«puts events.select { |n| n >= 5 }.sum»',13,'\\.select',[['[]',0],['[5, -2]',5]])
 L('Project · Team scoreboard','A scoreboard should calculate a total from the events it receives. Separate the rule for accepting scores from the final display.',
 'Each event is a hash. Fetch reads the points with a safe default.','Map creates a list of numbers. Filter that list before adding the accepted scores.',
 'events = [{points: @4@7@}, {}, {points: -1}]\nvalues = events.map { |e| e.fetch(:points, 0) }\nputs values.select { |n| n > 0 }.sum',4,7,'The missing value becomes zero. Only the positive four survives.',
 'Define total(events). Sum positive points from the hashes. Missing points count as zero. Display the returned number.','events = [{points: 5}, {}, {points: -2}, {points: 3}]\n«def total(events)\n  values = events.map { |e| e.fetch(:points, 0) }\n  values.select { |n| n > 0 }.sum\nend»\nputs total(events)',8,'def\\s+total',[['[]',0],['[{points: -2}, {}]',0],['[{points: 2}, {points: 6}]',8]],'Start by getting one number from each hash. Keep only positives, then sum them inside the method.')
}
function desk(L){
 L('Read an array','An array holds several related values. Use one to keep the names of event sessions in order.',
 'Square brackets surround a list. Strings need quotes and commas separate the values.','The first index is zero. Put a position in square brackets after the name.',
 '$talks = ["Apps", "Games", "Data"];\necho $talks[@0@2@];','Apps','Data','Zero selects the first session.',
 'Display the second session by index.','$talks = ["Art", "Ruby", "Go"];\n«echo $talks[1];»','Ruby','talks\\s*\\[',[['["A", "B"]','B']])
 L('Add a registration','Append a new entry without calculating its position. Count the array when you need its current size.',
 'Begin with a small list of names.','Empty square brackets on the left append one entry. A nested array would count as a single entry, so here we add names individually.',
 '$names = [@"A"@"A", "B"@];\n$names[] = "Jo";\necho count($names);',2,3,'One original entry and Jo make two.',
 'Append Kai to names. Display the new number of entries.','$names = ["Ivy", "Bo"];\n«$names[] = "Kai";\necho count($names);»',3,'\\[\\s*\\]\\s*=',[['[]',1]])
 L('Loop with foreach','A foreach loop visits the values in an array. This works even when you do not know how many bookings will arrive.',
 'The total starts at zero.','Read as as giving a temporary name to the current value. The body adds that value once.',
 '$groups = [2, @3@6@];\n$total = 0;\nforeach ($groups as $size) {\n  $total += $size;\n}\necho $total;',5,8,'Two plus three makes five attendees.',
 'Use foreach to add every group size to total.','$groups = [3, 2, 4];\n$total = 0;\n«foreach ($groups as $size) {\n  $total += $size;\n}»\necho $total;',9,'foreach',[['[]',0],['[5, 1]',6]])
 L('Give fields a key','An associative array stores a value under a meaningful key. Read a form field by name instead of guessing its position.',
 'The double arrow connects each string key to the value it stores.','Put the key in quotes inside square brackets. Change the requested key to read another field.',
 '$form = ["name" => "Pip", "city" => "Bay"];\necho $form["@name@city@"];','Pip','Bay','The key name leads to the text Pip.',
 'Display the value under the event key.','$form = ["event" => "Games", "name" => "Jo"];\n«echo $form["event"];»','Games','form\\s*\\[',[['["event" => "Web"]','Web']])
 L('Default a missing field','An optional field might be missing from the submission. Set a fallback before displaying it.',
 'The form has a name but no city.','The two question marks choose the fallback if the requested field is missing or null.',
 '$form = ["name" => "Max"];\necho $form["@city@name@"] ?? "Unknown";','Unknown','Max','City is missing, so the default is used.',
 'Read seats with a default of one. Keep an actual zero.','$form = [];\n«echo $form["seats"] ?? 1;»',1,'\\?\\?',[['["seats" => 0]',0],['["seats" => 5]',5]])
 L('Trim the name','A registration containing only spaces should count as empty. Clean the input before making a decision.',
 'Spaces between quotes belong to the string.','Trim removes whitespace at the edges. Internal spaces between words remain.',
 '$raw = "  @Jo Lee@Ada@  ";\necho trim($raw);','Jo Lee','Ada','The space between Jo and Lee stays in the name.',
 'Display raw after trimming both ends.','$raw = "   Sol ";\n«echo trim($raw);»','Sol','trim\\(',[['" A B  "','A B']])
 L('Join a confirmation message','Build a message from a fixed greeting and a field that changes for each person.',
 'Keep the name separate from the greeting.','A dot concatenates text in PHP. Include the separating space inside the greeting.',
 '$name = "@Eli@Ivy@";\necho "Hi " . $name;','Hi Eli','Hi Ivy','The dot joins the two strings in order.',
 'Join the prefix Ticket and a space to the supplied code.','$code = "A4";\n«echo "Ticket " . $code;»','Ticket A4','\\.',[['"Z9"','Ticket Z9']])
 L('Normalize a short code','A short event code might arrive in mixed case. Standardize its spelling before matching it.',
 'The codes in this exercise use only ASCII letters.','Use strtoupper after trim. Read the inner call first.',
 '$raw = " @vip@web@ ";\necho strtoupper(trim($raw));','VIP','WEB','Trim produces vip and the outer call converts it to VIP.',
 'Clean the outer spaces and return the code in lowercase with strtolower.','$raw = " Go ";\n«echo strtolower(trim($raw));»','go','strtolower',[['" VIP  "','vip']])
 L('Check the type as well as the value','A text field containing a digit is still text. Strict comparison helps you distinguish it from an integer.',
 'Quotes make the initial value a string.','Three equals signs require both the same type and the same value. Change the text to a number and test again.',
 '$value = @"1"@1@;\necho ($value === 1) ? "number" : "other";','other','number','The text looks like one, but its type is different from the integer.',
 'Display yes only when flag is the exact string "1". Display no otherwise.','$flag = "1";\n«echo ($flag === "1") ? "yes" : "no";»','yes','===',[['1','no'],['"0"','no']])
 L('Validate a required field','Validation means deciding whether input meets the rules before accepting it. A missing name and a blank name both need attention.',
 'The form may have no name. Supply empty text in that case.','Trim before comparing with the empty string. This catches a name made only of spaces.',
 '$form = ["name" => "@Jo@   @"];\n$name = trim($form["name"] ?? "");\necho ($name === "") ? "Missing" : "OK";','OK','Missing','Jo survives trimming, so the form passes.',
 'Read city from form. Display Missing if absent or blank. Otherwise display its trimmed value.','$form = ["city" => "  Bay "];\n«$city = trim($form["city"] ?? "");\necho ($city === "") ? "Missing" : $city;»','Bay','trim',[['[]','Missing'],['["city" => "  "]','Missing']])
 L('Define a typed function','Give a pricing rule a name so the same calculation can run for different orders. Type declarations document what the function expects.',
 'The parameter is an integer. The type after the parentheses describes the result.','Return sends the calculated price back. Echo displays it.',
 'function fee(int $n): int {\n  return $n * 3;\n}\necho fee(@2@4@);',6,12,'The call supplies two. The fee is two times three.',
 'Write fee with an integer parameter and integer return type. Charge five per seat plus two per order.','$seats = 3;\n«function fee(int $n): int {\n  return $n * 5 + 2;\n}»\necho fee($seats);',17,'function\\s+fee\\s*\\(\\s*int\\s+\\$\\w+\\s*\\)\\s*:\\s*int',[['1',7],['4',22]])
 L('Return early on invalid input','A guard clause ends a function early for an input it cannot accept. Keep rejected orders away from the pricing calculation.',
 'An integer enters the function.','The first return handles invalid counts. Only valid counts reach the multiplication.',
 'function total(int $n): int {\n  if ($n < 1) { return 0; }\n  return $n * 2;\n}\necho total(@0@4@);',0,8,'Zero takes the early exit.',
 'Define total. Return zero when the count falls below one or exceeds four. Charge three per seat otherwise.','$seats = 2;\n«function total(int $n): int {\n  if ($n < 1 || $n > 4) { return 0; }\n  return $n * 3;\n}»\necho total($seats);',6,'function\\s+total',[['0',0],['4',12],['5',0]])
 L('Count accepted forms','A list of submissions is an array of arrays. Check each record separately before counting it.',
 'Each entry supplies one record. Some records may lack a field.','Use the current record inside the loop. Increment only when its status matches.',
 '$forms = [["ok" => true], ["ok" => @false@true@]];\n$count = 0;\nforeach ($forms as $form) {\n  if ($form["ok"] ?? false) { $count++; }\n}\necho $count;',1,2,'Only the first record is approved.',
 'Count forms with a nonblank name. Skip missing names and spaces.','$forms = [["name" => "Kai"], [], ["name" => " "]];\n$count = 0;\n«foreach ($forms as $form) {\n  if (trim($form["name"] ?? "") !== "") { $count++; }\n}»\necho $count;',1,'foreach',[['[]',0],['[["name"=>"Lee"],["name"=>"Sky"]]',2]])
 L('Encode a JSON response','A client can read a structured result more reliably than a sentence. JSON represents records as text with named fields.',
 'Build a record with a string key and a number.','Use json_encode to handle quotes and punctuation. Leave the number as an integer.',
 '$record = ["seats" => @2@5@];\necho json_encode($record);','{"seats":2}','{"seats":5}','The number appears without quotes inside the JSON object.',
 'Use json_encode to display a record with one key, total, holding the input integer.','$count = 4;\n«echo json_encode(["total" => $count]);»','{"total":4}','json_encode',[['0','{"total":0}'],['8','{"total":8}']])
 L('Project · Event registration','Combine validation and a response. A single function should make a decision from the supplied form, then the caller can encode it.',
 'The input is a local example of form data. No network request is involved.','A guard handles out-of-range counts. Accepted requests receive a different status.',
 '$form = ["seats" => @2@0@];\nfunction status(array $form): string {\n  $n = $form["seats"] ?? 0;\n  if ($n < 1) { return "Closed"; }\n  return "Open";\n}\necho status($form);','Open','Closed','Two is positive so the function returns Open.',
 'Write register to return an array. Reject absent or blank names and integer seat counts outside 1 through 4 with a single error field equal to Invalid. Otherwise return the trimmed name and total at five per seat, in that order. The last line displays JSON.','$form = ["name" => " Sky ", "seats" => 2];\n«function register(array $form): array {\n  $name = trim($form["name"] ?? "");\n  $n = $form["seats"] ?? 0;\n  if ($name === "" || $n < 1 || $n > 4) {\n    return ["error" => "Invalid"];\n  }\n  return ["name" => $name, "total" => $n * 5];\n}»\necho json_encode(register($form));','{"name":"Sky","total":10}','function\\s+register',[['[]','{"error":"Invalid"}'],['["name"=>" ", "seats"=>2]','{"error":"Invalid"}'],['["name"=>"Kai", "seats"=>5]','{"error":"Invalid"}'],['["name"=>"Pip", "seats"=>4]','{"name":"Pip","total":20}']],'Use trim with a fallback of empty text and a seat fallback of zero. Return the error record early. Let json_encode deal with punctuation.')
}

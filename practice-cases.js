// Code fragments for discussion. Each case includes an ordinary example, a revealing example and a related executable lesson.
// [title, brief, preferred snippet, alternative, explanation, typical, edge, course, lesson (one-based)]
export const cases16={
 java:[
 ['Encapsulation · Protect a balance','A game wallet starts with four credits. Other classes may spend credits but must never set the balance directly. Which design keeps that promise?',
 'private int balance = 4;\npublic void spend(int cost) {\n  if (cost >= 0 && cost <= balance)\n    balance -= cost;\n}',
 'public int balance = 4;\npublic void spend(int cost) {\n  if (cost >= 0 && cost <= balance)\n    balance -= cost;\n}',
 'Encapsulation puts data and its rules together. Both methods check the cost, but a public field lets another class skip the check. Keeping the field private and offering spend protects the rule that the balance never goes below zero. An unrestricted public setter would reopen the same hole.',
 ['wallet.spend(2)','2 credits','2 credits'],['Another class writes wallet.balance = -3','Java rejects the direct write','The wallet now holds −3'],'objjava',12],
 ['Compare the contents of strings','A ticket reader receives a Java String from another system. Accept the text GO even when it was built separately.',
 'return "GO".equals(code);','return code == "GO";',
 'For objects, == asks whether two references point to the same object. String.equals compares characters. Calling equals on the literal also handles a null code by returning false.',
 ['code is the literal "GO"','true','true'],['code is new String("GO")','true','false'],'java',5]
 ],
 py:[
 ['Independent lists for each player','Each new player needs a separate inventory. The caller can also provide an existing list.',
 'def pickup(item, bag=None):\n    if bag is None:\n        bag = []\n    bag.append(item)\n    return bag',
 'def pickup(item, bag=[]):\n    bag.append(item)\n    return bag',
 'Python creates a default list when the function is defined. Reusing it leaks items between calls. None signals that this call needs a new list. This design still lets a caller deliberately share one.',
 ['First call with "key"','["key"]','["key"]'],['Next call with "map" and no bag','["map"]','["key", "map"]'],'oop',4],
 ['Handle the expected exception','A parser accepts a text value and returns None for a malformed integer. A programming mistake such as passing None should remain visible.',
 'try:\n    return int(text)\nexcept ValueError:\n    return None',
 'try:\n    return int(text)\nexcept Exception:\n    return None',
 'Catch the error you know how to handle. A broad catch here also hides TypeError, which tells the developer the caller broke its agreement to supply text.',
 ['text is "?"','None','None'],['text is None','TypeError reaches the caller','None hides the mistake'],'py',17]
 ],
 js:[
 ['Keep a meaningful zero','A player can turn the volume down to zero. Use 50 only when no value was saved.',
 'const volume = saved ?? 50;','const volume = saved || 50;',
 'The nullish operator ?? uses its fallback only for null or undefined. The OR operator also replaces zero, false and empty text. Ask which of those are valid data.',
 ['saved is undefined','50','50'],['saved is 0','0 · silent','50 · sound returns'],'js',26],
 ['Copy before sorting','Build a leaderboard while preserving the original arrival order. Both versions sort numbers from high to low.',
 'const ranked = [...scores]\n  .sort((a, b) => b - a);','const ranked = scores\n  .sort((a, b) => b - a);',
 'Array.sort changes the array it receives. Spreading into a new array gives the leaderboard its own order. This shallow copy still shares any objects inside.',
 ['Original scores after sorting [9, 2]','[9, 2]','[9, 2]'],['Original scores after sorting [2, 9]','[2, 9]','[9, 2]'],'js',21]
 ],
 cs:[
 ['Protect a property','The game should display Health. Only the character class should be able to set it.',
 'public int Health { get; private set; } = 5;','public int Health { get; set; } = 5;',
 'A public getter allows reading. The private setter keeps writes inside the class. Its damage method must still check the value before storing it. Practice that rule with an integer field in the object lab.',
 ['Read hero.Health','5','5'],['Another class assigns hero.Health = -1','Compiler rejects the write','Health becomes −1'],'objcs',12],
 ['Dispose resources on every return','A method reads the first line of a file and may return early. The file should close on both paths.',
 'using var file = File.OpenText(path);\nif (skip) return "";\nreturn file.ReadLine();',
 'var file = File.OpenText(path);\nif (skip) return "";\nvar text = file.ReadLine();\nfile.Dispose();\nreturn text;',
 'A using declaration arranges disposal when execution leaves the scope. A hand-written cleanup at the bottom is easy to skip on an early return or exception.',
 ['Read succeeds','File closed','File closed'],['skip is true','File closed','Cleanup skipped'],'cs',11]
 ],
 cpp:[
 ['Avoid copying a collection','Count entries in a vector without editing the caller’s list or copying its contents.',
 'std::size_t count(const std::vector<int>& ids) {\n  return ids.size();\n}',
 'std::size_t count(std::vector<int> ids) {\n  return ids.size();\n}',
 'The reference & lets this call read the existing vector. const rules out changing it through that parameter. Passing by value makes a separate vector when the caller supplies an existing named vector. A copy is useful if the function needs its own working data.',
 ['Named vector with three IDs','Returns 3','Returns 3'],['Named vector with 50,000 IDs','Reads the existing vector','Copies 50,000 IDs into the parameter'],'cpp',8],
 ['Own memory with a container','A loader needs a temporary array. An early return must release its memory.',
 'std::vector<int> data(n);\nif (skip) return;\nuse(data.data());',
 'int* data = new int[n]{};\nif (skip) return;\nuse(data);\ndelete[] data;',
 'With RAII, a resource follows the lifetime of its owner. A local vector releases its storage as it leaves scope. The raw array needs a matching delete[] on every path. Here use only reads during the call.',
 ['Normal return','Storage released','Storage released'],['Skip the load','Vector releases storage','Allocation leaked'],'cpp',10]
 ],
 ts:[
 ['Check unknown data','A value arrives from JSON as unknown. Use zero unless the incoming value really is a number.',
 'const score = typeof raw === "number"\n  ? raw : 0;','const score = raw as number;',
 'A type assertion changes what the checker believes. It has no effect on the actual value at runtime. A typeof check inspects the value and lets TypeScript narrow its type.',
 ['raw is 8','8','8'],['raw is "eight"','0','The string "eight" survives'],'ts',20],
 ['Declare a read-only input','A helper only reads scores. Ask TypeScript to warn you if a later edit mutates the array through this parameter.',
 'function first(xs: readonly number[]) {\n  return xs[0];\n}','function first(xs: number[]) {\n  return xs[0];\n}',
 'readonly expresses intent at the function boundary. It prevents writes through this reference during type checking. Other references can still change the array.',
 ['Read first([7, 4])','7','7'],['Insert xs.pop() into the helper','Type error','Last element removed'],'ts',15]
 ],
 rust:[
 ['Borrow when you only need to read','Show the length of a String and let the caller use the original again without making a copy.',
 'fn size(s: &str) -> usize { s.len() }\nlet n = size(&name);',
 'fn size(s: String) -> usize { s.len() }\nlet n = size(name);',
 'A borrow gives the function temporary access. Passing a String by value moves ownership. When only a text view is needed, &str can read both a borrowed String and a literal.',
 ['name contains "Kai"','Length 3','Length 3'],['Print name after this call','Kai','Compiler reports a moved value'],'rust',17],
 ['Decide what absence means','An optional reading may be missing. Display zero in that case and continue.',
 'let shown = reading.unwrap_or(0);','let shown = reading.unwrap();',
 'Option represents a present value as Some and an absent one as None. unwrap_or states the display policy. If a missing value differs from zero in later calculations, keep the Option until display time.',
 ['Some(7)','7','7'],['None','0','Program panics'],'rust',26]
 ],
 go:[
 ['Distinguish missing from zero','A map stores available seats. Show "unknown" only when a station is absent. An existing zero means "full".',
 'n, ok := seats[key]\nif !ok { return "unknown" }\nif n == 0 { return "full" }',
 'n := seats[key]\nif n == 0 { return "unknown" }',
 'Reading a missing integer map entry gives zero. The second result, often called ok, tells you whether the key actually exists. These fragments show the checks before normal booking continues.',
 ['Missing station','unknown','unknown'],['Station exists with 0 seats','full','unknown'],'go',24],
 ['Return a conversion error','Parse a ticket count with strconv.Atoi. The caller must know whether the text was valid.',
 'n, err := strconv.Atoi(text)\nif err != nil { return 0, err }\nreturn n, nil',
 'n, _ := strconv.Atoi(text)\nreturn n, nil',
 'Go lets a function return a value and an error. The blank identifier discards a result. If the caller must distinguish bad text from zero, pass the error on.',
 ['text is "0"','0, nil','0, nil'],['text is "abc"','0 and a conversion error','0, nil hides the error'],'go',28]
 ],
 lua:[
 ['Keep temporary names local','A pickup handler should add a temporary bonus without changing a global bonus used by the next level.',
 'local bonus = 5\nscore = score + bonus','bonus = 5\nscore = score + bonus',
 'With no existing local binding, a plain assignment writes into the environment. local gives this block its own temporary value. This keeps unrelated scripts from changing each other’s settings.',
 ['Score starts at 10','15','15'],['Global bonus started at 2','Still 2','Changed to 5'],'lua',12],
 ['Preserve an explicit false','Music defaults to on only if the setting is missing.',
 'local on = settings.music\nif on == nil then on = true end','local on = settings.music or true',
 'Lua treats false and nil as false in a condition. An explicit nil check respects a player who switched the sound off.',
 ['No setting','true','true'],['music is false','false','true'],'lua',22]
 ],
 ruby:[
 ['Give a missing key a default','A setting may be explicitly false. Only a missing key should turn hints on.',
 'show = settings.fetch(:hints, true)','show = settings[:hints] || true',
 'Hash#fetch uses the default when the key is absent. A stored false remains a valid choice. The OR expression also replaces false.',
 ['No hints key','true','true'],['hints is false','false','true'],'ruby',22],
 ['Offer a reader and a guarded method','Show the score while preventing ordinary callers from replacing it directly. Both versions live inside Player.',
 'attr_reader :score\ndef award(n)\n  @score += n if n > 0\nend',
 'attr_accessor :score\ndef award(n)\n  @score += n if n > 0\nend',
 'attr_reader creates a method for reading. attr_accessor also creates a writer that can bypass award. Only expose the operations other code should perform.',
 ['From 4, call award(2)','6','6'],['Caller runs player.score = -2','No writer method','Score becomes −2'],'ruby',27]
 ],
 php:[
 ['Compare the expected type','Only the integer zero is a valid success status. A string from an unchecked form should fail.',
 'return $status === 0;','return $status == 0;',
 'The strict equality operator checks both type and value. Loose equality can treat a numeric string as a number. Validate and convert input explicitly when conversion is part of the contract.',
 ['Integer 0','true','true'],['String "0"','false','true'],'php',24],
 ['Trim before validation','A required display name must contain more than ordinary spaces. The name "0" is valid.',
 'return trim($name) !== "";','return !empty($name);',
 'empty treats the string "0" as empty and a string of spaces as present. Trimming first and comparing with the empty string expresses this specific rule.',
 ['Name is "Jo"','Accepted','Accepted'],['Name is three spaces','Rejected','Accepted'],'php',25]
 ],

 sql:[
 ['Handle missing data explicitly','Return the names of pilots whose callsign is missing.',
 'SELECT name FROM pilots\nWHERE callsign IS NULL;',
 'SELECT name FROM pilots\nWHERE callsign = NULL;',
 'SQL uses NULL for missing information. Ordinary equality with NULL produces an unknown result. WHERE keeps only true results, so use IS NULL to test for absence.',
 ['Pilot has callsign Fox','Excluded','Excluded'],['Pilot has NULL callsign','Included','Excluded'],'sql',5],
 ['Count actual matches','A LEFT JOIN keeps every pilot even without a flight. Count flights per pilot using the non-null flight ID.',
 'SELECT b.id, COUNT(f.id)\nFROM pilots b LEFT JOIN flights f\nON f.pilot_id = b.id GROUP BY b.id;',
 'SELECT b.id, COUNT(*)\nFROM pilots b LEFT JOIN flights f\nON f.pilot_id = b.id GROUP BY b.id;',
 'An unmatched pilot still produces one result row. COUNT(*) counts it. COUNT(f.id) skips the missing flight ID. Choose the thing you actually want to count.',
 ['Pilot with 2 flights','2','2'],['Pilot with no flights','0','1'],'sql',12]
 ],
 html:[
 ['Prefer a native control','Create a Save action that a keyboard user can reach and activate without extra keyboard handlers. Both elements have a click listener.',
 '<button type="button">Save</button>','<div class="button">Save</div>',
 'A button has a role, a place in the tab order and keyboard behavior. A class name may change appearance, but it adds none of those behaviors to a generic div.',
 ['Mouse click','Activates Save','Activates Save'],['Tab then press Space','Activates Save','Tab skips the div'],'html',9],
 ['Connect a label to its input','Make the visible Name text label the input. Selecting that text should focus the field.',
 '<label for="player">Name</label>\n<input id="player">',
 '<span>Name</span>\n<input id="player">',
 'The for attribute matches the unique ID of the input. This association provides an accessible name and makes the label an additional click target.',
 ['Click the input','Field focused','Field focused'],['Click Name','Field focused','Focus stays elsewhere'],'html',10]
 ],
 css:[
 ['Let controls wrap','A toolbar contains four fixed 100px buttons with no gap. Keep them within the container when space runs out.',
 '.tools { display: flex;\n  flex-wrap: wrap; }',
 '.tools { display: flex;\n  flex-wrap: nowrap; }',
 'A flex container defaults to a single row. With buttons that cannot shrink, wrapping lets whole controls move onto another row.',
 ['Container is 420px wide','One row','One row'],['Container is 220px wide','Two rows','Overflows by 180px'],'css',25],
 ['Preserve a visible focus indicator','A keyboard user needs to see the focused button on a dark background. Assume no other focus styles.',
 'button:focus-visible {\n  outline: 3px solid white;\n  outline-offset: 3px;\n}',
 'button:focus {\n  outline: none;\n}',
 'A visible outline helps the player see which control will respond. It does not occupy layout space. When replacing browser focus styling, supply a clearly visible replacement.',
 ['Button has no focus','Normal appearance','Normal appearance'],['Tab to focus the button','Visible ring','No focus cue'],'css',23]
 ],
 react:[
 ['Keep list identity stable','Rows have unique, stable IDs. A player types in the second row. The list can be reordered.',
 'items.map(item =>\n  <Row key={item.id} item={item} />)',
 'items.map((item, i) =>\n  <Row key={i} item={item} />)',
 'React uses keys to associate components with data across renders. An index follows a position. When items move, state stored inside a row should follow its item.',
 ['List order stays fixed','Text stays with player','Text stays with player'],['Swap first and second rows','Text follows its player','Text stays in the second slot'],'react',6],
 ['Use the previous state','Two pickups happen in one click. Both should increase the same score during the same event.',
 'setScore(s => s + 1);\nsetScore(s => s + 1);',
 'setScore(score + 1);\nsetScore(score + 1);',
 'The event handler sees the score from its render. Functional updates use each queued result in order. Passing the same calculated number twice replaces the state with that same number.',
 ['Starting at 4, first update alone','5','5'],['Both updates in the same event','6','5'],'react',21]
 ],
 node:[
 ['Wait for a file result','An async function reads a small text file with fs/promises before trimming the text.',
 'const text = await readFile(path, "utf8");\nreturn text.trim();',
 'const text = readFile(path, "utf8");\nreturn text.trim();',
 'The call returns a Promise, a handle to a later result. await gives the function the resolved string before it calls trim. Handle a failed read here or let the caller handle the error.',
 ['Start a successful read','Reading begins','Reading begins'],['File contains " Kai " and trim is called','"Kai"','Promise has no trim method'],'node',24],
 ['Finish one HTTP response','Send a 404 for an unknown path and avoid a second response. Only /crew is supported.',
 'if (req.url !== "/crew") {\n  res.statusCode = 404;\n  return res.end("Missing");\n}\nres.end("Crew");',
 'if (req.url !== "/crew") {\n  res.statusCode = 404;\n  res.end("Missing");\n}\nres.end("Crew");',
 'Ending a response sends the final data. Execution can still continue in the handler. Returning from the rejected path keeps success code from running too.',
 ['Request /crew','One success response','One success response'],['Request /other','One 404 response','Attempts to write after end'],'node',28]
 ],
 solar:[
 ['Keep the site time zone','A site log records local noon in Johannesburg. Preserve that moment before using the timestamp in a pvlib calculation.',
 'time = pd.Timestamp(day, tz="Africa/Johannesburg")',
 'time = pd.Timestamp(day, tz="UTC")',
 'The input day here is a local date and time with no zone. Attaching UTC gives the same clock reading a different meaning. Once localized correctly, convert zones if your analysis needs UTC.',
 ['Displayed clock in its assigned zone','12:00','12:00'],['Same entry expressed in UTC','10:00 UTC','12:00 UTC'],'solar',4],
 ['Distinguish power and energy','Each value is average power in watts over an equal interval. Calculate watt-hours for a daily energy report.',
 'energy_wh = sum(watts) * minutes / 60',
 'energy_wh = sum(watts)',
 'Power is a rate. Multiply each interval average by the duration in hours. If intervals vary, compute each contribution with its own duration before summing.',
 ['One hour averaging 100 W','100 Wh','100 reported as Wh'],['Two 30-minute intervals at 100 W','100 Wh','200 reported as Wh'],'solar',29]
 ],
 three:[
 ['Use the expected angle unit','A Three.js slider supplies degrees. The rotation around Y expects radians.',
 'mesh.rotation.y = THREE.MathUtils.degToRad(degrees);',
 'mesh.rotation.y = degrees;',
 'Keep the slider friendly and convert once where the angle enters the scene. The same numeric value describes very different turns in degrees and radians.',
 ['Slider at 0°','No rotation','No rotation'],['Slider at 90°','Quarter turn','90 radians'],'three',16],
 ['Share unchanged geometry','A fence needs 100 posts of identical shape with independent positions. One geometry is sufficient.',
 'const shape = new THREE.BoxGeometry();\nfor (let i = 0; i < 100; i++) {\n  addPost(shape, i);\n}',
 'for (let i = 0; i < 100; i++) {\n  addPost(new THREE.BoxGeometry(), i);\n}',
 'Each post can have its own transform while referring to the same shape. Sharing the geometry saves duplicate data. If you edit the geometry itself, all users of that geometry see the change.',
 ['Post count','100','100'],['Geometry objects created','1','100'],'three',22]
 ],
 blender:[
 ['Keep a reference to the object','A Blender file already contains an object named Cube. Move only the cube that your script just added.',
 'bpy.ops.mesh.primitive_cube_add()\npost = bpy.context.object\npost.location.x = 4',
 'bpy.ops.mesh.primitive_cube_add()\npost = bpy.data.objects["Cube"]\npost.location.x = 4',
 'In Object Mode the new cube is active after adding it. Keep that reference immediately. A lookup using a default name can select an older object. These are native Blender examples for discussion.',
 ['Fresh scene with no Cube','New cube moves','New cube moves'],['Cube already exists','New cube moves','Older cube moves'],'blender',11],
 ['Place objects from a formula','Rebuild a row of posts from a known origin. Running the layout again on the same objects should not move them twice.',
 'for i, post in enumerate(posts):\n    post.location.x = i * 2',
 'for i, post in enumerate(posts):\n    post.location.x += i * 2',
 'An absolute position makes repeating a layout predictable. Adding a displacement is useful for motion. It accumulates when used in a setup script.',
 ['Three posts initially at zero, first run','0, 2, 4','0, 2, 4'],['Run on the same posts again','0, 2, 4','0, 4, 8'],'blender',23]
 ]
}


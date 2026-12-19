const notes={
 Ruby:[
 [/puts/,'Output','puts displays a value and finishes its line. Strings use quotes in the source.','puts "Ready"'],
 [/ = /,'Variable','A lowercase name stores a value you can read or change later.','seats = 3'],
 [/\.map|\.each|\.select/,'Block','A block gives instructions to a method. Each value is available under the name between the vertical bars.','[2, 5].map { |n| n * 2 }'],
 [/:points|:name|\.fetch/,'Hash','A hash pairs each key with a value. A symbol such as :name is a common Ruby key.','player = {name: "Sky"}\nputs player[:name]'],
 [/def /,'Method','Call a method to perform a named action. Its last expression usually becomes the return value.','def twice(n)\n  n * 2\nend'],
 [/\bclass /,'Instance','An object created from a class keeps its own state. Instance variables begin with an at sign.','@score = 0']
 ],
 PHP:[
 [/echo/,'Output','echo writes text or a calculated value. A semicolon finishes the statement.','echo "Ready";'],
 [/\$/,'Variable','A PHP variable starts with a dollar sign. Names are case sensitive.','$count = 3;'],
 [/=>/,'Associative array','A key identifies one value in a record. Use brackets and the same key to read it.','$form = ["name" => "Ivy"];\necho $form["name"];'],
 [/foreach/,'Iteration','Visit each entry once. The name after as represents the current value.','foreach ($groups as $n) { echo $n; }'],
 [/function /,'Function','A named group of statements can accept arguments. Return sends a value back to the caller.','function twice(int $n): int { return $n * 2; }'],
 [/\?\?/,'Fallback','Use the second value if the first is absent or null. Zero and empty text still count as present.','$form["seats"] ?? 1']
 ],
 Rust:[
 [/println!/, 'println!', 'A macro that writes a line. In a format string each pair of braces can take the next value after the comma.', 'println!("Score {}", 4);'],
 [/\blet /, 'Binding', 'A name attached to a value. The name stays fixed unless you opt into changes with mut.', 'let count = 4;'],
 [/\bmut /,'Mutation','A change to an existing value. Only request mutation if the program needs to update this binding.','let mut count = 4;\ncount += 1;'],
 [/String::from/,'Owned text','A String owns its storage. Assigning it directly to a second name usually moves that ownership.','let label = String::from("Sky");\nlet owner = label;'],
 [/&[A-Za-z0-9]/,'Borrow','A reference lets you read a value without taking it away from the owner. A shared reference begins with &.','let view = &label;'],
 [/clone\(/,'Clone','Make an independent copy of this String. Consider borrowing if you only need to read the text.','let copy = label.clone();'],
 [/vec!/,'Vector','A growable sequence. Positions begin at zero. Calling push on a mutable vector adds an item at the end.','let mut ids = vec![2, 5];\nids.push(8);'],
 [/unwrap_or/,'Option','Some carries a value. None records that no value is available. A fallback handles the missing case.','let n = Some(3).unwrap_or(0);'],
 [/fn |i32/,'i32','A signed integer type that uses 32 bits. It can represent negative, zero and positive whole numbers.','let height: i32 = -2;'],
 [/for /,'Range','The two-dot form excludes the upper bound. Use ..= to include it.','for n in 1..=3 { println!("{}", n); }']
 ],
 Go:[
 [/fmt\./,'Package','A named collection of Go code. The game imports fmt so that Println is available.','fmt.Println("Done")'],
 [/:=/,'Short declaration','Create a new variable inside a function. Go infers its type from the value. Later assignments can use =.','seats := 4\nseats = 5'],
 [/\[\]int/,'Slice','A view of an array with a length. Index zero gives the first entry in a nonempty slice.','xs := []int{3, 8}\nfmt.Println(xs[0])'],
 [/append/,'Append','Return a slice containing the old entries followed by the new ones. Keep the result.','xs = append(xs, 5)'],
 [/range/,'Range','For a slice, range produces an index and the value at that position. Use _ to ignore one of them.','for _, n := range xs { fmt.Println(n) }'],
 [/map\[/,'Map','Keys select values. Here each text key looks up a count. Reading a missing key returns the zero value for int.','counts := map[string]int{"bay": 2}'],
 [/func\(/,'Function value','A variable can store a function. Call it with parentheses. A return statement ends that call.','twice := func(n int) int { return n * 2 }'],
 [/break/,'Break','Leave the nearest loop immediately and continue after its closing brace.','if n > free { break }']
 ],
 Lua:[
 [/print\(/,'print','Evaluate the expression between the parentheses and write its value on a new output line.','print(2 + 3)'],
 [/local /,'Local variable','A name that belongs to its enclosing block. Prefer local names so unrelated code cannot accidentally change them.','local coins = 4'],
 [/\{/,'Table','A collection of keys and values. A sequence starts at position one. A record can also use names as keys.','local bag = {"key", "coin"}\nprint(bag[1])'],
 [/ipairs/,'ipairs','Visit consecutive entries starting at one. The first absent value ends the loop.','for i, item in ipairs(bag) do print(item) end'],
 [/ or /,'nil','An absent value. In Lua only nil and false cause or to use the right hand operand. Zero still counts as true.','print(nil or 3)'],
 [/function /,'Function','A reusable block that accepts arguments. It can return several values or perform an action.','local function double(n) return n * 2 end'],
 [/self\./,'Receiver','Inside a method declared with a colon, self names the table that received the call.','function hero:add(n) self.score = self.score + n end'],
 [/\.\./,'Concatenation','Two dots join text. Supply a space inside the quotes if the result should include one.','print("Hi " .. "Kai")']
 ]
}
export function languageTerms(l){
 return notes[l.lang]?.filter(([test])=>test.test(l.example+'\n'+l.answer)).map(row=>row.slice(1)).reverse()
}

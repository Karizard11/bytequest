// Put a short worked example on the teaching screen before the first question.
// One-based lesson numbers match the course directory. Reuse examples only when
// the same operation is needed, even if a learner starts with a specialist path.
const examples = new Map()
function teach(places, code, trace) {
  for (const place of places.split(" ")) {
    const [id, ...numbers] = place.split("/")
    for (const n of numbers) {
      const key = id + "/" + n
      if (!examples.has(key)) examples.set(key, [])
      examples.get(key).push([code, trace])
    }
  }
}

teach("gitops101/2 studio3/1", "git status --short\n M menu.txt\nA  logo.png",
  "Only the first line is a command. The two columns below it describe changes. The M on the right means you edited the menu but haven’t staged it. The A on the left means the new logo is ready for the next commit.")
teach("studio3/1", "git init",
  "This starts a Git repository in the current folder. It creates the place where Git will keep history. The lab has already done this for you.")
teach("studio3/2", "git branch posters",
  "A branch is a name pointing to a saved version. This gives the current version another name, posters. You are still working on your original branch.")
teach("gitops101/23 studio3/3", 'git switch posters\necho June > month.txt\ncat month.txt',
  "Switch to the existing posters branch first. The shell sends June into month.txt, replacing its contents. The last line reads the file back. Nothing has been committed yet.")
teach("studio3/5", 'git add month.txt\ngit commit -m "Set June date"',
  "The first command stages a copy of month.txt as it looks now. The second saves the staged work. The text after -m is the message you’ll see in the history.")
teach("studio3/13 gitops101/6", "git add menu.txt\ngit diff --staged",
  "Imagine you changed tea to coffee and then staged the file. Look for −tea and +coffee. A later edit stays out of this comparison until you stage it too.")
teach("studio3/15", "git diff",
  "You staged coffee and then typed juice. This compares your working file with the staged copy, so you see coffee removed and juice added.")
teach("gitops101/17", "git diff menu.txt\ngit restore menu.txt",
  "Read the changes first. In this practice folder, restore replaces the working file with its staged copy. Any edits you made to this file since staging it are lost.")
teach("studio3/21 gitops101/22", "git switch -c posters",
  "The -c option creates posters and switches to it in one step. Leave out -c when the branch already exists.")
teach("studio3/23", "git tag spring",
  "This gives the current commit a label. When you make another commit, spring still points to the version you marked.")
teach("studio3/25", "git show spring:menu.txt",
  "Read the part before the colon as the version and the part after it as the file. Git prints the old menu without replacing the one you’re editing.")
teach("gitops101/25", "git merge-base release posters",
  "Suppose both branches started at commit A. One continued to B and the other to C. Git prints the ID of A, their most recent shared starting point in this history.")
teach("gitops101/26 studio3/52", "git switch release\ngit merge posters",
  "Read these lines in order. You move to release, then bring the work from posters into release. Check which branch you are on before merging.")
teach("gitops101/27", "git merge --no-ff posters",
  "If the current branch could simply move ahead to posters, --no-ff asks Git to record a separate merge commit so you can see where the work came together.")
teach("gitops101/30", "git switch release\ngit status --short",
  "After saving work on a new branch, switch back to the original branch to inspect it. A clean working folder produces no short status lines.")
teach("gitops101/36", "git fetch origin\ngit merge-base release origin/release",
  "Fetch updates your local picture of the remote history. Compare the local branch with that picture to find their shared commit. Fetch leaves your working files alone.")
teach("studio3/71", "git fetch team",
  "If a remote is named team, this updates your view of its branches. Your current branch stays in place until you choose how to bring the work in.")
teach("gitops101/38", "git push origin posters",
  "Here origin is the remote repository and posters is the local branch to publish. If the remote accepts the update, your teammates can fetch those commits.")
teach("studio3/83", "git revert HEAD~2",
  "HEAD names the current commit. Walk back two first-parent steps to select the older change. Revert makes a new commit that undoes that change while keeping the history.")
teach("studio3/93", "git cherry-pick posters~2",
  "Start at posters and step back twice along the first parent. Git tries to apply just that commit’s change to your current branch.")

teach("studio2/1", "pwd\n/home/river",
  "The first line asks where you are. The second is one possible answer, the full path to your current folder. In the lab, look for the folder you start in.")
teach("studio2/21", "head -n 2 menu.txt",
  "If the file has tea, coffee and juice on separate lines, you see tea and coffee. Head starts at the top. The number after -n tells it how many lines to keep.")
teach("studio2/31", "grep West stops.csv",
  "Imagine two lines, West,8 and East,3. Only West,8 contains West, so grep prints that entire line. It looks for a match anywhere in a line.")
teach("linux/25", 'echo "$1"\necho "$2"',
  "If the script receives blue then red, the first line prints blue and the second prints red. The numbers refer to the order of the arguments.")
teach("linux/36", 'jobs -l\nkill "$WORKER"',
  "Suppose WORKER holds the process ID of your practice job. Check that ID in the list first. The second command asks that process to stop.")
teach("linux/50", "exit 3",
  "This ends the script immediately. A program that started it can read the status 3. Zero usually means success and a nonzero status signals a problem.")
teach("linux/85", "ls\nrm draft.txt",
  "In this practice folder, check the name before removing the file. The second line removes draft.txt without moving it to a trash folder.")

teach("css/7", ".note { background: ivory; }",
  "The background fills the area behind the text, including the space inside its border. The letters keep their own colour.")
teach("css/58", ".link { text-decoration-line: underline;\n  text-decoration-style: double; }",
  "The first declaration puts a line under the text. The second makes it two strokes. A style by itself won’t add an underline.")
teach("css/95", ".photo { position: relative; z-index: 2; }\n.tag { position: relative; z-index: 3; }",
  "Imagine these two neighbours overlap in the same stacking context. The tag covers the photo because 3 is higher than 2. The numbers control which sits in front.")
teach("css/97", ".stamp { margin-left: 8px; }",
  "The gap goes outside the stamp’s left edge. If the stamp has a border, the gap is on the far side of that border.")
teach("css/100", "body { --sea: teal; }\n.title { color: var(--sea); }\n.flag { background: var(--sea); }",
  "The two dashes start a custom property. The body gives it a value that its children inherit. var reads that value. Switch teal to purple and both the title text and flag background change together.")
teach("css/104", ".badge { --accent: teal;\n  border: 2px solid var(--accent); }",
  "Two dashes begin a name you choose. The first line stores teal under that name. Read var(--accent) as ‘use the value stored here’. Changing teal to red changes the border.")
teach("css/106", ".label { padding-top: 6px; }",
  "The text starts six pixels below the inside of the top border. The label’s background also covers that space.")

teach("ts/18", 'const stops = [{city: "Lima"}];\nstops[1]?.city ?? "Unknown"',
  "There is no second stop. The ?. stops the lookup safely and produces undefined. The ?? supplies Unknown when the result is undefined or null. Try index 0 in your head and you get Lima.")
teach("js/51", '<p id="note">Closed</p>',
  "This is the starting HTML for the example above. The p means paragraph. Its id names it note, so #note points to this one paragraph.")
teach("js/67", 'document.querySelector("input").addEventListener("keydown", e => {\n  console.log(e.key);\n});',
  "When a key is pressed the browser supplies an event. Pressing the left arrow logs ArrowLeft. Try naming a different key to decide which shortcut to handle.")
teach("js/73", 'const names = ["Jo", "Lin"];\nnames.forEach(name => console.log(name));',
  "With two names the callback runs twice. Replace the log with the steps for making a row and each name can have its own place on the page.")
teach("js/80", 'function redraw() {\n  document.querySelector("ul").replaceChildren();\n}\nredraw();',
  "This small function clears the old rows each time you call it. Add the steps that draw the current stops inside the same function so you can reuse it after an edit.")
teach("js/191", 'const prices = new Map([["tea", 4], ["milk", 2]]);\n[...prices.keys()]',
  "keys gives the names stored in the map. Collecting them with three dots gives tea then milk, in insertion order.")
teach("js/116", '"  BAY ".trim().toLowerCase()',
  "Read from left to right. trim removes the outside spaces, leaving BAY. toLowerCase then gives bay. Now two spellings can be compared on equal terms.")
teach("js/123", "const a = [1, 2, 3, 4];\na.slice(-2).reverse()",
  "A negative start counts back from the end. slice makes a copy containing 3 and 4. reverse changes that copy to [4, 3], so a keeps its original order.")
teach("js/157", '"Bay 2".startsWith("Ba")',
  "The first two letters match, so this gives true. Changing Ba to ba gives false because the comparison checks capital letters too.")
teach("ts/16", "[1, 2, 3].filter(n => n < 3)",
  "Test each item separately. The first two numbers pass, so filter gives [1, 2]. A later map would only see those two numbers.")
teach("ts/28 studio24/31", '"  North Bay  ".trim()',
  "The result is North Bay. Only the spaces at the ends disappear. The space between the words stays.")
teach("ts/48", 'const tags = new Set(["red", "blue", "red"]);\n[...tags]',
  "A Set keeps each distinct value once. The three dots copy those values into an array in the order they first appeared, giving red then blue.")
teach("ts/74 studio27/41", '"Bay 2".toUpperCase()',
  "This gives a new string, BAY 2. The space and the digit stay as they were. Use the returned string wherever the capitalised text should appear.")
teach("studio27/31", 'storage.setItem("colour", "blue");\nstorage.setItem("colour", "green");',
  "Think of a labelled drawer. The first argument names the drawer and the second is the text to keep. Reusing the name replaces blue with green. Inside a click handler this happens only when the button is clicked.")
teach("studio6/1", "CREATE TABLE fruit(id INTEGER PRIMARY KEY);\nINSERT INTO fruit VALUES (5);\nSELECT COUNT(*) FROM fruit;",
  "The first line creates an empty table. The next adds one row. The last counts the rows, giving 1. Adding 5 again would break the rule that each primary key must be unique.")
teach("js/154", 'const counts = new Map([["red", 2], ["blue", 1]]);\n[...counts.values()]',
  "values reads the stored counts in the order the keys were added. The three dots collect them into a new array, [2, 1].")
teach("js/168", 'const tags = new Set(["red", "blue"]);\ntags.delete("red");',
  "After deletion only blue remains. Removing red a second time leaves the set alone. This lets you handle a repeated request to remove an item.")
teach("js/191", '["waiting", "sent"].includes("sent")',
  "Look for a whole entry that equals the value in parentheses. Here the result is true. Looking for just the letters sen would give false.")
teach("studio6/52", "BEGIN;\nUPDATE books SET copies = 2 WHERE id = 7;\nCOMMIT;",
  "BEGIN starts a group of changes. COMMIT finishes the group and keeps the new count. Until then you could use ROLLBACK to cancel the group.")
teach("studio6/83", "SELECT id, title, price\nFROM books JOIN prices USING (id);",
  "Match a book with a price when both rows have the same id. If books has IDs 1 and 2 and prices has only 2, just book 2 appears. If both tables have a title, write books.title to choose one.")

teach("go/56", "scores := []int{3, 8}\nfor _, score := range scores {\n  fmt.Println(score)\n}",
  "The loop visits each entry in order, printing 3 and then 8. range gives you a position and a value. The underscore discards the position because only the value is needed.")
teach("lua/56", "local scores = {3, 8}\nfor i, score in ipairs(scores) do\n  print(i, score)\nend",
  "ipairs visits consecutive entries starting at 1. The first pair is 1 and 3, the next is 2 and 8. The lines between do and end run once for each pair.")
teach("ruby/56", "[3, 8].each do |score|\n  puts score\nend",
  "The lines between do and end form a block. each runs it twice. The name between the bars holds 3 on the first visit and 8 on the second.")
teach("cpp/128", "class Shape {\npublic:\n  virtual ~Shape() = default;\n};",
  "Everything after public here is accessible from outside Shape. The tilde marks cleanup. If a Shape pointer owns a Circle, virtual lets deletion through that pointer run Circle’s cleanup too.")
teach("cpp/129", 'std::map<int, int> points{{2, 7}};\nauto it = points.find(9);',
  "The map holds one key, 2. Searching for 9 gives points.end(), the marker for no match. A search only reads the map. In contrast, points[9] would insert the missing key.")
teach("java/102", 'String label = null;\nboolean ready = "Ready".equals(label);',
  "null means label points to no object. Calling a method on label would fail. The word Ready is a real string, so it can safely check whether the other value is the same text.")
teach("rust/114", "enum Light { Red, Green }\nlet light = Light::Red;\nmatch light { Light::Red => 0, Light::Green => 1 }",
  "An enum names the possible forms of a value. Here light can be Red or Green. Each branch of match, called an arm, handles one possibility. Leaving Green out would leave a case uncovered.")

teach("studio1/83 studio9/25 studio10/13", "a = [6, 4]\nb = [2, 1]\nsum(v - w for v, w in zip(a, b))",
  "zip pairs the first entries, then the second entries. Stop when either list ends. Subtract within each pair to get 4 and 3. sum adds them to make 7.")
teach("ds/76", "list(range(3))",
  "Read 3 as the stopping point. Counting starts at 0 and stops before 3, so the list holds [0, 1, 2]. These are exactly the positions in a three-item list.")
teach("studio1/51", "pairs = [[1, 2], [3, 4]]\n[a + b for a, b in pairs]",
  "Read the part after for first. Each pair supplies a and b. Add those numbers to make one entry per pair. The two sums give [3, 7].")
teach("studio1/53", "flags = [True, False, False]\nsum(not flag for flag in flags)",
  "Flip each result with not. That gives False, True, True. When added up, each True counts as 1 and each False counts as 0. Two checks failed.")
teach("studio1/55", "len(set([True, True, False]))",
  "A set keeps one copy of each distinct value. Two kinds of results appeared here. If every result were True, the set would have only one member.")
teach("ds/18 studio4/45 studio9/55", 'words = ["up", "out", "up"]\n[i for i, word in enumerate(words) if word == "up"]',
  "enumerate gives you both the position and the word. The pairs are 0 and up, 1 and out, 2 and up. Keep the positions where the test passes and you get [0, 2].")
teach("ds/20", 'names = ["A", "B", "A"]\nlist(enumerate(names))',
  "Each entry now carries its position. The pairs (0, A) and (2, A) have the same name but different positions. Decide which part your answer should keep.")
teach("ds/26 studio8/55 llmai/93", '"-".join(["sun", "rise", "walk"])',
  "The text before the dot goes between consecutive strings. The result is sun-rise-walk. There is no extra dash at either end.")
teach("ds/58 llmai/33", 'counts = {"tea": 3, "water": 1}\nfor drink, n in counts.items():\n    print(drink, n)',
  "items gives each key together with its value. You see tea with 3, then water with 1. Looping over counts alone would give only the names.")
teach("ds/78 evalai/88 studio11/11", "min([5, 2, 7])",
  "Compare the numbers. The smallest is 2. min returns that value, even though it is in the middle of the list.")
teach("algo/16 llmai/28 agentai/8 ragai/33 studio9/13 studio19/15", "scores = [7, 12, 4]\nmax(scores)",
  "Start with 7. Replace it when you see 12, then keep 12 when you see 4. max returns the largest value. The original order stays the same.")
teach("algo/36", "min([1, 6, 9], key=lambda n: abs(n - 5), default=-1)",
  "The short function after key measures distance from 5. The distances are 4, 1 and 4. The smallest distance belongs to 6, so min returns 6. An empty list would give the default, −1.")
teach("algo/58", 'list(dict.fromkeys(["B", "A", "B"]))',
  "A dictionary can hold each key once. The second B uses the key already present. Reading the keys back as a list gives B then A, in first-seen order.")
teach("trainai/33 ds/88 studio10/75", "list(map(abs, [-4, 2]))",
  "map passes each value to the same function. Here abs gives the distance from zero for each number. list collects the results into [4, 2].")
teach("ds/88 studio4/75 studio5/35", 'counts = {"sun": 2, "rain": 1}\nlist(counts.values())',
  "values gives just the stored counts. You get [2, 1] in the order the names were added, with the names left out.")
teach("trainai/83 evalai/8 studio17/3 studio9/65 studio19/75", 'n = 0\nlabel = "open" if n > 0 else "full"',
  "Check the condition in the middle first. Zero is not above zero, so take the value after else. With n set to 2 you would get open instead.")
teach("studio5/13 studio8/5 studio10/45 studio11/5 studio15/15 studio17/4 studio18/1 studio19/1 llmai/1 agentai/6", 'items = ["sun", "sun", "rain"]\nlen(items)',
  "Count each entry once, even if the same word appears twice. len gives 3 here. An empty list has length 0.")
teach("llmai/98", 'words = ["red", "blue", "red"]\ncounts = {}\nfor i in range(len(words)):\n    w = words[i]\n    counts[w] = counts.get(w, 0) + 1',
  "The loop visits positions 0, 1 and 2. get reads the old count, using 0 for a new word. The first red sets its count to 1. The next red brings it to 2.")
teach("agentai/11 studio4/3 studio17/5", 'sorted(set(["red", "blue", "red"]))',
  "Work from the inside out. set removes the repeated red. sorted puts the remaining words in alphabetical order, giving blue then red.")
teach("ragai/41 algo/28", "sorted([7, 1, 4], reverse=True)",
  "Sorting produces a new list. With reverse turned on, the largest comes first, giving [7, 4, 1]. The original list is unchanged.")
teach("ragai/98", 'title, score = ["Sky", 4]',
  "The names on the left take the values on the right in order. title gets Sky and score gets 4. This is called unpacking.")
teach("agentai/18 evalai/28", 'note = "   "\ntext = note.strip() if note else ""',
  "strip removes spaces at both ends. This note contains only spaces, so the result is empty. For a note like ‘  red fox  ’ the space between the words stays.")
teach("agentai/23 studio5/15 studio9/11 studio10/3 studio11/33 studio18/33 py/76", "sum([2, 5, 1])",
  "Begin at zero and add one value at a time. The running total goes from 2 to 7 to 8. With an empty list the total stays at zero.")
teach("evalai/18", 'a = set(["red", "blue", "red"])\na.intersection(["blue", "green"])',
  "The set keeps red once. The intersection keeps only values found on both sides, so just blue remains. An empty result would mean no overlap.")
teach("evalai/58", "all(n > 0 for n in [4, 0, 7])",
  "The first comparison passes. Zero fails the next comparison, so all can already return False. Every item would have to pass to produce True.")
teach("studio4/25", "[n for n in [3, 0, 1] if n > 0]",
  "Visit each number in order. The test after if keeps 3 and 1. Zero fails, so the new list has just two items.")
teach("studio5/3", '["red", "blue", "red"].count("red")',
  "The first and third entries match. count returns 2. Asking for a colour that never appears gives 0.")
teach("studio8/13 studio9/41", "abs(3 - 7)",
  "The difference is −4. abs measures distance from zero, which gives 4 regardless of which number you subtract first.")
teach("studio8/23", "round(4.276, 2)",
  "The second argument asks for two places after the decimal point. The next digit is 6, so 4.27 rounds up to 4.28.")
teach("studio8/43 studio16/45", '"Gate " + str(7)',
  "str turns the number into text. Now both parts are strings, so + joins them into Gate 7.")
teach("studio11/63", 'list(enumerate(["red", "blue"]))',
  "enumerate pairs each entry with its position starting at zero. list collects the pairs so you can read them again, first (0, red), then (1, blue).")
teach("studio15/5", 'path = "/map/east"\n[p for p in path.split("/") if p]',
  "Cut at every slash. The first piece is empty because the path starts with a slash. The test if p drops empty pieces, leaving map and east.")
teach("studio15/13", '"Bay".upper()',
  "This returns the text BAY. Save the result if you need it later. The original text stays as it was.")
teach("studio16/61 studio17/1 studio18/1", 'list(("Bay", "Hill"))',
  "The inner pair is a tuple, a sequence with fixed entries. list copies those entries into a list, giving two place names in the same order.")
teach("studio16/65 studio17/33", '"sun,rain".split(",")',
  "Cut at each comma and keep the pieces in order. The resulting list has two entries, sun and rain. The separator disappears.")
teach("studio17/15 studio19/95", 'bool("")\nbool("0")',
  "An empty string gives False. The second string contains a character, so it gives True even though that character is the digit zero.")
teach("studio17/85 studio19/13", 'sum(int(s) for s in ["3", "5"])',
  "Convert the two strings into whole numbers first. Adding those numbers gives 8. Joining the original text would have given 35.")
teach("studio18/75", 'int("12") + 1',
  "int turns the digits into a whole number, so the addition gives 13. A word such as twelve cannot be converted this way.")
teach("studio20/61", 'xs = ["2", "", "4"]\n[float(v) if v else i for i, v in enumerate(xs)]',
  "Take each position and its text. Convert a filled entry into a number. For the empty entry, use its position instead. You get [2.0, 1, 4.0].")
teach("studio23/85", "String(42) + 1",
  "String converts 42 to text. The plus now joins text, producing the three characters 421. A numeric addition would give 43.")
teach("studio28/11", 'string city = "Lima";\nConsole.WriteLine(city.Length);',
  "The property after the dot gives the length of the string. Lima has four letters, so the line displays 4. There are no parentheses after Length.")

teach("py/27", '"LuNa".lower()',
  "This gives the text luna. If you want to compare two names without worrying about capital letters, convert both to lowercase before comparing.")
teach("py/87", 'with open("poem.txt") as poem:\n    line = poem.readline()',
  "open finds a file for reading. Inside the indented block, poem is your way to read it. readline takes one line. Leaving the block closes the file automatically.")
teach("py/100", 'groups = {}\ngroups.setdefault("A", []).append(4)',
  "The first time A appears, setdefault stores an empty list. It hands back that list so append can add 4. The next time, you get the same list back.")
teach("py/129", 'dict([("tea", 4), ("milk", 2)])',
  "Each pair becomes a key and a value. In the new dictionary the key tea gives 4 and milk gives 2.")
teach("py/130", "a = [1]\na.extend([2, 3])",
  "extend adds the new entries one at a time. The list now holds [1, 2, 3]. Using append with the whole list would put a list inside a list.")
teach("py/152", 'if age < 0:\n    raise ValueError("Age must be positive or zero")',
  "If age is −2, raise stops normal work and reports the problem. A surrounding try block can catch this kind of error. For age 0, execution continues.")
teach("py/155", '"Map 4".startswith("Ma")',
  "Look at the beginning of the text. The first two letters match exactly, so the test gives True. Lowercase ma would fail.")
teach("py/169", 'a = {"tea": 2, "milk": 3}\nset(a.values()).union({3, 4})',
  "values supplies the counts 2 and 3. The union keeps every distinct number from either side, so you get 2, 3 and 4 with no repeated 3.")
teach("py/197", "tuple([2, 5])",
  "This copies two entries into a tuple, (2, 5). The order stays the same. You can read either position, but you cannot replace it in the tuple.")
teach("py/199", 'for n in [2, 0, 4]:\n    if n == 0:\n        break\n    print(n)',
  "The loop prints 2. When it reaches zero, break leaves the loop altogether. It never gets to 4.")

teach("trainai/1 evalai/1 llmai/7", "labels = []\nfor item in ['A', 'B']:\n    labels.append(item)",
  "Start with an empty list. The indented line runs once per item. append adds the current item at the end, so the list grows from [] to ['A'] and then ['A', 'B'].")
teach("evalai/4", "hits = 0\nfor n in [2, 0]:\n    if n > 0:\n        hits += 1",
  "The line below if only runs for a positive number. The second value is zero, so the counter stays at one.")
teach("trainai/8 llmai/8 evalai/8", "def extra(n):\n    return n + 1\nresult = extra(3)",
  "def defines a reusable rule. Inside extra, n is the number supplied by the caller. Calling extra(3) runs the indented code and return sends four back to result.")
teach("evalai/10", "size = 1\nif size == 0:\n    label = 'empty'\nelif size == 1:\n    label = 'single'\nelse:\n    label = 'many'",
  "With size set to one the first test fails. elif tries another condition, which succeeds, so the else block is skipped.")
teach("trainai/23", "list(zip([1, 2], [3, 5]))",
  "zip pairs the first value on the left with the first value on the right, and so on. The pairs are (1, 3) and (2, 5).")
teach("ragai/31", 'sorted({"west", "east"})',
  "A set has no fixed display order. sorted returns a list in order, so east always appears before west.")

// Shared question and coding steps must keep the same guide identity, even
// when resuming directly on the second step.
const enriched = new WeakMap()
export function withSkillExamples(c, r, task, guide) {
  if (!guide || task === r.foundation?.recall) return guide
  const demonstrations = examples.get(c.id + "/" + (r.p + 1))
  if (!demonstrations) return guide
  const cached = enriched.get(guide)
  if (cached?.demonstrations === demonstrations) return cached
  const result = {...guide, demonstrations}
  enriched.set(guide, result)
  return result
}

// Short transfer examples for the Studio courses. These run through the
// relevant operation on a different value before it appears in a task.
teach("studio2/1",'echo "Ready"\necho "$HOME"',
 "echo prints its arguments. The first line prints Ready. The second asks the shell to look up the current user’s home directory.")
teach("studio6/21","CREATE TABLE pier(id INTEGER PRIMARY KEY, fee INTEGER DEFAULT 3);\nINSERT INTO pier(id) VALUES (7);\nSELECT fee FROM pier;",
 "DEFAULT supplies a value when an insert leaves out a column. This row has id 7 and fee 3.")
teach("studio6/24","CREATE TABLE ride(pier_id INTEGER REFERENCES pier(id));\nINSERT INTO ride VALUES (7);\nSELECT fee FROM ride JOIN pier ON pier.id=ride.pier_id;",
 "Continue the earlier pier example. The matching id connects the ride to its pier and returns 3. An unmatched row has no partner in this inner join.")
teach("studio6/31","CREATE TABLE loads(n INTEGER);\nINSERT INTO loads VALUES (1),(2),(5);\nSELECT SUM(n) FROM loads WHERE n>1;",
 "WHERE keeps two and five. SUM combines the surviving numbers, giving seven. An index changes the lookup work but not that answer.")
teach("studio6/51","BEGIN;\nUPDATE pier SET fee=6 WHERE id=7;\nCOMMIT;",
 "In the earlier pier table, COMMIT keeps the new fee of 6. ROLLBACK in its place would leave the original 3.")
teach("studio7/11",'<input id="first"><input id="skip" disabled>\n<input id="note" readonly><input id="last" tabindex="-1">',
 "Pressing Tab from before this group visits first and then note. Disabled controls are skipped. Read-only fields can still receive focus. A negative tabindex removes an element from the normal Tab order.")
teach("studio7/31",'<form><input aria-label="Town" name="town" value="Bay">\n<button aria-disabled="true">Send</button></form>',
 "The form can submit town=Bay. aria-label supplies the accessible name. aria-disabled announces a state but does not stop the click by itself.")
teach("studio7/81",'<span id="note">Leaves at dusk</span>\n<button aria-describedby="note">Board</button>',
 "The span holds a description. The button still has the name Board, with Leaves at dusk as additional information.")
teach("studio5/6 studio11/4 studio16/19",'result = {"port": "Bay", "seats": 3}\nprint(len(result))',
 "len counts the items of a list, characters of a string or keys of a dictionary. This dictionary has two keys, so the call prints 2.")
teach("studio24/11",'const count = req.body.count ?? 2',
 "The fallback applies only to null or a missing value. A supplied zero stays zero. An empty body object gives 2.")
teach("studio30/1","var fares = new[] { 2, 6, 9 };\nvar regular = fares.Where(f => f >= 6);\nConsole.WriteLine(regular.Count());",
 "Where tests each item. Read the arrow as ‘keep f when’. Only 6 and 9 survive, so Count gives 2.")
teach("studio31/1","var stops = new[] { 2, 5, 8 };\nConsole.WriteLine(stops.Count());",
 "Count() reports the number of items, here 3. In the project, a database query counts saved rows. A newly created object may still be outside that query.")
teach("studio31/71",'var route = "South Pier";\nConsole.WriteLine(route.Contains("Pier"));',
 "Contains checks whether this piece of text occurs in the name. Here it prints True. Case rules can depend on the database.")
teach("studio32/41",'String a = new String("Bay");\nSystem.out.println(a.equals("Bay"));',
 "equals compares these strings by their text. The result is true even though the strings can be different objects.")
teach("studio32/65",'String code = "Pier";\nSystem.out.println(code.length());',
 "length() counts UTF-16 units in a Java string. These four simple letters occupy four units.")
teach("studio32/72 studio35/1","Integer key = null;\nSystem.out.println(key == null);",
 "An Integer reference can hold null before a key is assigned. The comparison prints true. Zero would be a number instead.")
teach("studio35/2 studio35/21",'var labels = java.util.List.of("A", "B");\nSystem.out.println(labels.contains("B"));\nSystem.out.println(labels.size());',
 "The list contains B and holds two elements. In a Hibernate session, contains asks whether that particular entity is managed by the session.")
teach("studio37/1","std::optional<int> score = 0;\nstd::cout << std::boolalpha << score.has_value();",
 "An optional can contain zero. has_value() prints true here. An empty optional would give false.")
teach("studio37/52","std::vector<int> path{6, 9};\nstd::cout << path.front();",
 "front() reads the first item, here 6. Check that a container is nonempty before reading its front.")
teach("studio40/12","var err error = nil\nfmt.Println(err == nil)",
 "A nil error means this operation reported no failure. The comparison prints true. Check the error separately from the numeric result.")
teach("studio40/31","stops := []int{4, 7, 9}\nfmt.Println(len(stops))",
 "len counts the elements of this slice. The three numbers give a length of 3.")
teach("studio41/21",'let stops = vec![4, 7, 9];\nprintln!("{}", stops.len());',
 "The vector has three elements. Its len method counts items, not the sum of their values.")
teach("studio45/2",'echo strlen("Pier");',
 "strlen counts bytes. Pier contains four one-byte letters, so this prints 4.")
teach("studio45/5",'echo strtoupper("Bay");',
 "strtoupper changes ASCII letters to uppercase. Bay becomes BAY, leaving the original value alone.")
teach("studio45/32",'echo max(0, 3 - 5);',
 "max keeps the larger value. It chooses zero over negative two, which is useful when a result must not fall below zero.")
teach("studio45/33",'echo array_sum([2, 4, 5]);',
 "array_sum adds numeric elements. Here two plus four plus five produces 11.")
teach("studio45/75",'echo strtolower("WEST");',
 "strtolower converts ASCII capitals to lowercase. This example outputs west.")
teach("studio45/83",'$row = ["seat" => 0];\necho isset($row["seat"]) ? "present" : "missing";',
 "isset checks that the key exists and is not null. A zero seat count still gives present.")

teach("fp/6",'const seats = [4, 8, 3];\nconst pair = seats.slice(0, 2);',
 "Start at index 0 and stop before index 2. The new array is [4, 8]. The original still has all three seats.")
teach("fp/25",'const names = ["Zoe", "Ada"];\nconst ordered = [...names].sort();',
 "sort changes the array it receives. Spread makes a copy first, so ordered begins with Ada and names still begins with Zoe.")
teach("fp/38",'const present = [true, false, true];\npresent.map(flag => Number(flag));',
 "Number turns true into 1 and false into 0. Here the three flags become [1, 0, 1]. Adding those values would count two people.")
teach("fp/46",'[6, 8, 1].every(n => n >= 2)',
 "every tests each item until one fails. The last number is below 2, so the whole expression gives false.")
teach("fp/48",'[8, 1, 4].findIndex(n => n < 3)',
 "The first match is the number 1 at index 1. With [8, 7, 4] no value qualifies and findIndex gives −1.")
teach("fp/68",'const stops = ["Bay", "Hill", "Bay"];\n[...new Set(stops)]',
 "A Set keeps one copy of each value, in order of first appearance. Spread puts Bay and Hill back into an array.")
teach("data/1 ml/4",'values = [0, None, 8]\nlen(values)',
 "len counts all three positions. A missing value still occupies a position. A table with three rows likewise has length 3.")
teach("data/4",'sites = ["B", "C", "A", "B"]\nsorted(set(sites))',
 "The set removes the duplicate B. sorted returns a list in order, so the result is A, B, C.")
teach("data/8",'missing = [False, True, True]\nint(sum(missing))',
 "Each True adds one. int returns the resulting count as a Python integer, here 2.")
teach("data/36",'import pandas as pd\na = pd.Series([5, None, 0])\na.count()',
 "count skips missing entries. Both 5 and 0 are recorded, so the answer is 2. len(a) would count all three positions.")
teach("ml/16 rs485/4",'error = 4 - 7\nabs(error)',
 "The signed difference is −3. abs measures its size, so the distance is 3. Reversing the subtraction changes the sign and keeps the size.")
teach("ml/48",'label = "review" if 4 > 3 else "keep"',
 "Check the comparison first. Four is greater than three, so Python chooses review. A tie would choose keep.")
teach("ml/56 rs485/28 netplus/98",'counts = [2, 0, 3]\nsum(counts)',
 "sum adds the three entries to give 5. len would give 3 because it counts the entries instead.")
teach("ml/65 solar/36 rs485/26 modbus/59 i2c/76",'readings = [3, 7, 5]\nmax(readings)',
 "max keeps the largest reading, 7. With two arguments, max(0, −3) would keep zero. This can set a lower limit.")
teach("i2c/38",'values = [None, 0, 4]\n[v for v in values if v is not None]',
 "Take one item at a time and keep it only when it is present. This leaves [0, 4]. A zero reading is still a response.")
teach("i2c/48",'pairs = [(4, 2), (9, None)]\nsum(k for k, v in pairs if v is not None)',
 "Read each pair as a key and a reading. Only the first pair has a reading. The sum uses its key 4, while its reading is 2.")
teach("i2c/88",'values = [1, 8, 6]\n[i for i, v in enumerate(values) if v >= 5]',
 "enumerate supplies an index and a value together. The values 8 and 6 qualify. The expression returns their positions [1, 2].")
teach("rs485/8",'int(3 > 1) - int(3 < 1)',
 "int converts True to 1 and False to 0. The subtraction is 1 minus 0, giving 1. Reversing the two comparisons would give −1.")
teach("modbus/47",'bool([])\nbool([0])',
 "An empty list gives False. A list holding one zero gives True because a reply arrived. Inspect its contents separately.")
teach("netplus/4",'label = "Room " + str(7)',
 "str converts a number or address to its text representation. Here joining the two strings produces Room 7.")
teach("netplus/26",'groups = [[3, 4], [8, 9]]\nnext(g for g in groups if 8 in g)',
 "Check each group in order. next returns the first match, [8, 9]. Without a match or a default it raises StopIteration.")
teach("netplus/74",'int("42") + 1',
 "int turns the decimal text into the whole number 42. Adding one gives 43. Address objects also expose a numeric value through int.")
teach("front/28 react/28",'const name = "Bay";\nname.toUpperCase();',
 "The call produces BAY. The original string stored in name is still Bay. Use the returned text when updating a label.")
teach("front/29 react/29 back/48",'const typed = "  Bay ";\ntyped.trim().toLowerCase();',
 "trim removes the surrounding spaces, then toLowerCase converts Bay to bay. Compare both strings in the same case.")
teach("db/1","CREATE TABLE seats (id INTEGER PRIMARY KEY);\nINSERT INTO seats VALUES (7), (9);\nSELECT COUNT(*) FROM seats;",
 "CREATE makes an empty table. INSERT adds two rows. SELECT asks a question about the table. COUNT(*) counts rows, giving 2.")
teach("db/6","CREATE TABLE fares (amount INTEGER CHECK (amount > 0));\nINSERT OR IGNORE INTO fares VALUES (3), (-1), (5);\nSELECT SUM(amount) FROM fares;",
 "The check excludes −1. OR IGNORE skips that row and keeps the other two. SUM adds 3 and 5 to give 8.")
teach("db/7","PRAGMA foreign_keys = ON;\nCREATE TABLE docks (id INTEGER PRIMARY KEY);\nCREATE TABLE boats (dock INTEGER, FOREIGN KEY (dock) REFERENCES docks(id));\nINSERT INTO docks VALUES (4);\nINSERT INTO boats VALUES (4);",
 "The boat points to an existing dock, so its row is accepted. Trying dock 5 would break the foreign key rule because that dock is missing.")
teach("db/9","CREATE TABLE stock (id INTEGER, qty INTEGER);\nINSERT INTO stock VALUES (1, 7), (2, 9);\nUPDATE stock SET qty=4 WHERE id=2;\nSELECT qty FROM stock WHERE id=1;",
 "UPDATE changes the second row only. Reading the first row still gives 7. Without WHERE the change would affect both rows.")
teach("oop/16 objpy/16","available = 3\nrequest = 5\nleft = 0 if request > available else available - request",
 "A conditional expression chooses one value. Here the request exceeds the supply, so left is 0. A request of 2 would leave 1.")
teach("react/111 objjs/124 three/104","function admit(count) {\n  if (count > 5) return false;\n  return true;\n}\nadmit(6)",
 "A function groups a decision under a name. The first return ends the call immediately. Six exceeds five, so the second return never runs.")
teach("blender/104","def label(width):\n    if width > 4:\n        return 'wide'\n    return 'small'\n\nlabel(3)",
 "The indented lines define a function. Three is at most four, so the first return is skipped. The last return sends small back to the caller.")

teach("node/76 arch/54 patterns/44 jslibs/66",'[2, 5, 1].filter(n => n >= 2)',
 "filter keeps each item whose test succeeds. Here it keeps 2 and 5, in that order. It leaves the original list unchanged.")
teach("node/116",'function accepts(n) {\n  return n >= 2;\n}\naccepts(3)',
 "The name before the parentheses selects the function. It receives 3 and returns true. Test 1 to see the other branch.")
teach("arch/46",'"Bay".toUpperCase()', "The result is BAY. Changing case can make labels comparable even if their original spelling differs.")
teach("arch/55 solid/46",'const ports = new Set(["A", "B", "A"]);\n[...ports]',
 "A set keeps each value once. Spreading it back into an array preserves the first appearance of A, then B.")
teach("arch/56",'const fees = [10, 2];\n[...fees].sort((a,b) => a-b);',
 "Copy the list before sorting. Subtraction compares numbers, producing 2 then 10. Without that comparison they sort as text.")
teach("arch/64",'[2, 5].map(n => n * 2)',
 "map builds a new list by calling the same rule once per item. The result is [4, 10].")
teach("arch/66",'"Bay 5".startsWith("Bay")',
 "This checks the start only. Bay 5 passes and East Bay fails.")
teach("arch/68 solid/45",'"Port".toLowerCase()',
 "The result is port. Apply the same conversion to both sides of a case-insensitive comparison.")
teach("arch/78",'const copy = Object.freeze({seats: 4});',
 "Freezing protects this object’s own fields from reassignment. Nested objects need separate protection.")
teach("arch/95 solid/64 patterns/46",'["east", "west"].includes("east")',
 "includes tests membership. It returns true here. The uppercase spelling EAST would fail.")
teach("solid/14",'"  Blue Bay ".trim()', "This removes the outer spaces and keeps the space between the words.")
teach("patterns/8",'"A-A".replace("A", "B")', "A plain search string replaces just its first match. This returns B-A.")
teach("patterns/58",'const stops = ["A", "B"];\n[...stops].reverse();',
 "reverse changes the array it acts on. Reversing a copy gives B then A while stops keeps its original order.")
teach("patterns/88",'[Boolean(0), Boolean(3), Boolean("0")]',
 "Zero becomes false. A nonzero number and a nonempty string both become true, even when the string contains a zero.")
teach("jslibs/88",'[[1, 2], [3]].flatMap(group => group.map(n => n * 2))',
 "Double each item inside its group. flatMap joins the resulting groups by one level, giving [2, 4, 6].")
teach("jslibs/90",'button.addEventListener("click", () => {\n  output.textContent = "Ready";\n});',
 "The browser saves the function now and calls it after a click. Setting textContent replaces the visible text.")
teach("rust/46",'let values = [3, 7];\nfor v in values {\n    println!("{}", v);\n}',
 "The loop binds v to 3 on its first visit and 7 on the second. Each visit executes the code between the braces.")
teach("php/102",'$saved = null;\necho $saved ?? "unknown";',
 "null represents an absent value. The fallback prints unknown. If the saved value were zero the fallback would be skipped.")
teach("engai/8",'def price(count):\n    return count * 3\n\nprice(4)',
 "def defines a function. When the caller supplies 4, count holds 4 and the indented return sends 12 back. A return value can feed another calculation.")
teach("engai/10",'def label(n):\n    return "open" if n > 0 else "full"',
 "Read the test in the middle first. With 2 seats the result is open. When there are zero seats the else value is full.")
teach("engai/40",'def left(capacity, used):\n    return max(0, capacity - used)',
 "max keeps the larger value. When 5 places are used but only 3 exist, this returns 0 instead of −2.")

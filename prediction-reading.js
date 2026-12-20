// These rules belong on the worked example, before any guess. Match the
// expression in the question, so a reordered lesson keeps its explanation.
const minimum=[/Math\.min\(/,"Math.min keeps the smaller number. Math.min(12, 7) gives 7."]
const maximum=[/Math\.max\(/,"Math.max keeps the larger number. Math.max(0, -9) gives 0, so a negative amount can be clipped to zero."]
const insert=[/INSERT (?:OR IGNORE )?INTO/i,"INSERT adds rows. Each parenthesised group after VALUES supplies one row in the listed column order."]
const count=[/COUNT\(\*\)/i,"COUNT(*) counts rows left after filtering. Two rows containing the same value still count as two."]
const sum=[/\bSUM\(/i,"SUM adds the selected values after filtering. Two rows with 4 and 6 contribute 10."]
const readings={
 ts:[
  maximum,
  [/Math\.abs\(/,"Math.abs measures distance from zero. Both Math.abs(-7) and Math.abs(7) give 7."],
  [/Array\.isArray\(/,"Array.isArray returns true only for arrays. An empty list [] passes. A string such as 'Bay' fails."]
 ],
 node:[[/\.filter\(/,"filter keeps items that pass the test after the arrow. For [1, 4, 6], filtering with n => n > 3 keeps [4, 6]. Its length is 2."]],
 back:[[/\.toLowerCase\(/,"trim() removes spaces at the ends. toLowerCase() then turns capitals into lowercase letters. For example, ' Bay ' becomes 'bay'."]],
 db:[insert,count,sum],
 qa:[minimum],
 cpp:[[/\bvalue_or\(/,"value_or uses the stored value when present and the supplied fallback when empty. An empty optional with value_or(9) gives 9."]],
 systems:[[/\.shift\(/,"shift() removes the first element of an array and returns it. Starting with [5, 9], one shift leaves [9]."]],
 studio6:[insert,count,sum],
 studio12:[
  [/\bx\.center\b/,"The dot selects a named value from x. If center is 7, x.center reads 7 regardless of the other coordinates."],
  minimum,maximum
 ],
 studio15:[[/\.isdecimal\(/,"isdecimal() checks for a nonempty string of decimal digits. For '04' the test passes and int('04') gives 4. For '4.5' it fails."]],
 studio22:[
  [/\.write_text\(/,"write_text saves characters to a file. read_text reads them back. Saving str(8) stores the one character 8."],
  [/\bmax\(0,/,"max takes the larger value. max(0, -2) gives 0, so remaining capacity cannot become negative."]
 ],
 studio24:[[/Number\.isInteger\(/,"Number.isInteger checks the value and its type. It accepts the number 3 but rejects 3.5 and the string '3'."]],
 studio27:[[/state\.count\b/,"JSON.parse turns the saved text into an object. The dot in state.count reads the field called count."]],
 studio30:[[/\.Take\(/,"Length counts entries. Take(k) keeps up to the first k in order. ToArray() collects those entries into an array."]],
 studio31:[
  [/\.SaveChanges\(/,"Add marks an object for insertion. SaveChanges writes pending changes to the database. Count() on the table reads saved rows."],
  [/\.AsNoTracking\(/,"AsNoTracking reads a separate copy. Changing that copy alone does not update the stored row."]
 ],
 studio32:[
  [/\.getBean\(/,"getBean asks the application context for a registered object of the given type. Read its configured fields."],
  [/\.getStatus\(/,"perform sends a simulated request. getStatus reads its numeric HTTP response code, independently of the response body."]
 ],
 studio34:[
  minimum,maximum,
  [/\.getAsInt\(/,"getAsInt() runs the supplied function to obtain a number. With () -> 6, the supplied number is 6."]
 ],
 studio35:[
  [/\.beginTransaction\(/,"beginTransaction starts a group of database operations. A new object in memory needs to be persisted before the database can store it."],
  [/\.flush\(\)/,"flush sends pending changes to the database inside the transaction. clear detaches the managed objects. A later find can reload a row."]
 ],
 studio37:[
  [/\.begin\(\)/,"begin() points at the first item. Subtract it from a position in the same sequence to get the zero-based offset."],
  [/std::accumulate\(/,"accumulate starts from the supplied initial value and combines each item in order. Adding [3, 5] to an initial 2 gives 10."]
 ],
 studio41:[[/\.iter\(\)/,"iter() visits borrowed items. Follow the transformation for each item. collect() gathers the results into a collection."]],
 studio42:[[/\.map\s*\{/,"map applies its rule once per item. Doubling [2, 5] gives [4, 10]. sum() would then give 14."]],
 studio43:[[/\.contains\(/,"A closed range includes both endpoints. (1...3).contains(3) is true."]],
 studio44:[[/\.map\(/,"map transforms one item at a time. toList saves those results. reduce combines them, for example by adding 2 and 5 to get 7."]],
 studio45:[
  [/\bgettype\(/,"gettype reports the type of a value. A quoted '12' has type string even though it looks numeric."],
  [/\bfilter_var\(/,"With FILTER_VALIDATE_INT, filter_var returns an integer for valid input and false on failure. A valid zero differs from false."],
  [/\bjson_decode\(/,"Passing true as the second argument of json_decode turns a JSON object into an associative array. Read entries by their keys."]
 ]
}

// Adjacent prediction and coding steps often share a single screen.
// Preserve its identity and leave the stored lesson and retry hints alone.
const prepared=new WeakMap()
export function withPredictionReading(id,guide,tasks){
 const rules=readings[id]
 if(!guide||!rules)return guide
 const prediction=tasks.find(t=>t.guide===guide&&t.file==="Prediction.txt")
 if(!prediction)return guide
 if(prepared.has(prediction))return prepared.get(prediction)
 const notes=rules.filter(([pattern])=>pattern.test(prediction.source)).map(([,text])=>text)
 const result=notes.length?{...guide,trace:[guide.trace,...notes].join(" ")}:guide
 prepared.set(prediction,result)
 return result
}

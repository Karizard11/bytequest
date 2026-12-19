export const chapters=['First signals','Gate logic','Label shop','Loading bay','Night shift']
export const fleet=[]
export const langName=l=>l?'JavaScript':'Python'
export const cargoKey=(i,l)=>'cargo'+l+'_'+i
function station(title,params,goal,teach,sample,tip,initial,solution,items,rule,trace){
 const names=params.split(', ')
 const format=(l,body)=>{
  const s=(Array.isArray(body)?body[l]:body).replace(/^/gm,'    ')
  return l?'function sortCargo('+params+') {\n'+s+'\n}':'def sortCargo('+params+'):\n'+s
 }
 const cases=items.map(x=>{
  const args=names.length===1?[x]:x
  return {args,want:rule(...args),why:trace(...args)}
 })
 fleet.push({title,names,goal,teach,sample,tip,initial,solution,cases,format,rule,trace})
}
station('Power the scanner','weight',
 'Every crate has a weight in kilograms. Send the same weight back to the scanner.',
 'A function is a named instruction. The belt calls sortCargo once per crate. Each time, weight holds a new number. The word return hands a value back to the scanner. Printing it only shows it on a screen.',
 'If size holds 5, then return size hands back 5.',
 'Replace the zero after return with the name between the parentheses. Keep the line indented.',
 'return 0','return weight',[3,7,1,0,12,28,4],x=>x,x=>'The belt sets weight to '+x+'. Returning weight copies that number onto the label.')
station('Pack the crate','weight',
 'The wooden case weighs 2 kg. Return the combined weight of the case and its contents.',
 'An expression is a calculation that produces a value. The plus sign adds two numbers. Use the name weight so one calculation works on every crate.',
 'A 6 kg box with 1 kg of wrapping weighs 6 + 1 = 7 kg.',
 'Write weight plus 2 after return. The empty case still weighs 2.',
 'return weight','return weight + 2',[4,0,7,2,18,12,6],x=>x+2,x=>'Contents '+x+' kg + case 2 kg = '+(x+2)+' kg.')
station('Fill the hold','capacity, used',
 'Return the number of slots still free. The first input is the total number of slots and the second is the number already taken.',
 'The names inside parentheses are parameters. Their order matters. The first number goes into capacity and the second into used. Subtract occupied slots from the total.',
 'With ten hooks and three in use, 10 - 3 leaves seven.',
 'When all slots are used, the difference must be zero. Subtract in the order the values arrive.',
 'return used - capacity','return capacity - used',[[8,3],[4,4],[10,0],[9,1],[3,2],[20,13],[0,0]],(a,b)=>a-b,(a,b)=>a+' slots minus '+b+' in use leaves '+(a-b)+'.')
station('Print the invoice','boxes, price',
 'Each box costs price credits. Add a single handling fee of 3 credits to the whole order. Return the total.',
 'The star multiplies numbers. Work out the box cost first. A local variable gives that result a useful name and exists for just one call.',
 ['cost = 2 * 4\nreturn cost + 1','const cost = 2 * 4\nreturn cost + 1'],
 'Multiply boxes by price before adding 3. Even an empty order pays the fee.',
 ['cost = boxes + price\nreturn cost','const cost = boxes + price\nreturn cost'],
 ['cost = boxes * price\nreturn cost + 3','const cost = boxes * price\nreturn cost + 3'],
 [[3,4],[1,9],[0,10],[5,0],[7,2],[2,11],[4,5]],(a,b)=>a*b+3,(a,b)=>a+' × '+b+' = '+a*b+' for boxes. Add 3 once to get '+(a*b+3)+'.')
station('Test the lift','weight',
 'The lift can carry up to 10 kg, including exactly 10. Return a Boolean indicating whether this crate fits.',
 'A Boolean holds one of two answers, true or false. A comparison produces a Boolean directly. Less than excludes a tie. Less than or equal includes it.',
 ['4 < 4 gives False. 4 <= 4 gives True.','4 < 4 gives false. 4 <= 4 gives true.'],
 'Use the operator with an equals sign so the last kilogram counts.',
 'return weight < 10','return weight <= 10',[10,11,8,1,0,19,9],x=>x<=10,x=>x===10?'At 10 kg the crate just fits. Include equality.':x+' kg is '+(x<10?'below':'over')+' the 10 kg limit.')
station('Check the seal','weight, limit',
 'Approve a crate only if its weight is positive and no greater than the supplied limit. A zero reading means the scale failed.',
 'Two comparisons can be combined into a single decision. Both must pass. If either fails, the gate stays closed.',
 ['return age > 0 and age <= 12','return age > 0 && age <= 12'],
 ['Join the comparisons with and.','Use && between two comparisons. A chained inequality in JavaScript compares a Boolean with a number.'],
 'return weight <= limit',['return weight > 0 and weight <= limit','return weight > 0 && weight <= limit'],
 [[0,6],[7,7],[6,5],[-1,7],[4,9],[12,10],[1,1],[0,0]],(a,b)=>a>0&&a<=b,(a,b)=>a<=0?'A reading of '+a+' is invalid even though it is below the limit.':a+' is positive and '+(a<=b?'fits within':'exceeds')+' the limit of '+b+'.')
station('Choose a lane','weight',
 'Return the text "heavy" for crates over 8 kg. Every other crate goes to "light".',
 'An if statement chooses whether to run a block. A return ends the current call. A second return after the block provides the fallback. Quotes tell the computer a word is text.',
 ['if size > 5:\n    return "large"\nreturn "small"','if (size > 5) {\n    return "large"\n}\nreturn "small"'],
 'At exactly 8 the answer is light. Make the first branch handle only heavier crates.',
 ['if weight >= 8:\n    return "heavy"\nreturn "light"','if (weight >= 8) {\n    return "heavy"\n}\nreturn "light"'],
 ['if weight > 8:\n    return "heavy"\nreturn "light"','if (weight > 8) {\n    return "heavy"\n}\nreturn "light"'],
 [8,9,4,7,12,1,11],x=>x>8?'heavy':'light',x=>x>8?x+' exceeds 8. Take the first exit.':x+' is at most 8. Skip the first exit.')
station('Divert a shipment','weight, label',
 'Send anything over 12 kg or labelled "glass" to "manual". Return "auto" for everything else.',
 'An OR condition succeeds if at least one test passes. Test each reason alone, then try both together. Equality checks whether the full label matches the quoted text.',
 ['if size > 5 or tag == "cold":\n    return "check"','if (size > 5 || tag === "cold") {\n    return "check"\n}'],
 ['Use or to join the tests and == to compare the label.','Use || to join the tests and === for exact equality.'],
 'return "auto"',['if weight > 12 or label == "glass":\n    return "manual"\nreturn "auto"','if (weight > 12 || label === "glass") {\n    return "manual"\n}\nreturn "auto"'],
 [[4,'glass'],[13,'tools'],[12,'books'],[18,'glass'],[6,'tools'],[12,'glass'],[15,'food']],(a,b)=>a>12||b==='glass'?'manual':'auto',(a,b)=>a>12?'The crate is over 12 kg, which alone requires manual handling.':b==='glass'?'Glass needs manual handling at any weight.':'Both checks failed. Use the automatic belt.')
station('Read a prefix','label',
 'Return just the first character of each nonempty label. It tells the crew which dock to visit.',
 'Text is an ordered sequence. A position in a sequence is an index. Square brackets read one position. Index zero is the first character, index one the second.',
 '"BOX"[0] gives "B". "BOX"[1] gives "O".',
 'Read index 0. A one-letter label has no second character.',
 'return label[1]','return label[0]',['A17','R23','Q','C40','Z','N03','P11'],s=>s[0],s=>'Position 0 of "'+s+'" holds "'+s[0]+'".')
station('Clean the labels','label',
 'Remove spaces from both ends, then convert the label to uppercase. Keep spaces between words.',
 'A method is a function attached to a value. A dot selects the method and parentheses run it. The cleaned text is a new value. Chain another method to transform it further.',
 ['" Blue ".strip().lower() gives "blue".','" Blue ".trim().toLowerCase() gives "blue".'],
 ['Call strip() first and upper() second.','Call trim() first and toUpperCase() second.'],
 ['return label.strip()','return label.trim()'],['return label.strip().upper()','return label.trim().toUpperCase()'],
 [' dock ','a 2','UP',' north','x ','  ','Box B'],s=>s.trim().toUpperCase(),s=>'Trimming leaves "'+s.trim()+'". Uppercase gives "'+s.trim().toUpperCase()+'".')
station('Split a barcode','code',
 'Each barcode has the form "zone-item". Return the item text after the single dash. Preserve leading zeroes.',
 'Splitting text creates an ordered collection. The separator disappears. A dash creates two pieces here. The zone occupies index 0 and the item occupies index 1.',
 '"RED-X".split("-") gives ["RED", "X"].',
 'Read the second piece with [1]. Converting it to a number would lose leading zeroes.',
 'return code.split("-")[0]','return code.split("-")[1]',['A-07','BLUE-19','C-X','D-000','N-14','TEST-B2','R-01'],s=>s.split('-')[1],s=>'The two pieces are '+JSON.stringify(s.split('-'))+'. Return the second.')
station('Build the tracking ID','zone, number',
 'Join the zone, a dash and the numeric shipment number into one piece of text.',
 'Numbers and text have different types. Convert the number explicitly so the plus signs join strings consistently. Keep the dash inside quotes.',
 ['"bay" + str(4) gives "bay4".','"bay" + String(4) gives "bay4".'],
 ['Use str(number) as the last piece.','Use String(number) for the last piece.'],
 'return zone',['return zone + "-" + str(number)','return zone + "-" + String(number)'],
 [['B',12],['NW',3],['T',0],['X',81],['A',8],['SEA',135],['P',1]],(a,b)=>a+'-'+b,(a,b)=>'"'+a+'" + "-" + "'+b+'" makes "'+a+'-'+b+'".')

const batches=[[2,5,3],[],[0],[1,1,4,7],[10,8],[9],[0,3,0,5]]
station('Count the shipment','weights',
 'The input holds one weight per crate. Return the number of crates, including any zero readings.',
 'An ordered collection is called a list in Python and an array in JavaScript. The number of elements is its length. A list with one zero still has one element.',
 ['len([4, 7]) gives 2.','[4, 7].length gives 2.'],
 ['Pass the whole list to len().','Read the length property without parentheses.'],
 'return 1',['return len(weights)','return weights.length'],batches,a=>a.length,a=>a.length?'There are '+a.length+' entries. Count positions, even when values repeat.':'There are no entries, so the answer is 0.')
station('Weigh a batch','weights',
 'Return the sum of all crate weights. An empty batch weighs zero.',
 'A loop repeats a block once for each entry. Start a running total at zero before the loop. Add the current weight on each pass. Return only when every entry has been processed.',
 ['count = 0\nfor item in items:\n    count += 1\nreturn count','let count = 0\nfor (const item of items) {\n    count += 1\n}\nreturn count'],
 'Add each weight instead of overwriting the total. Keep return outside the loop.',
 ['total = 0\nfor weight in weights:\n    total = weight\nreturn total','let total = 0\nfor (const weight of weights) {\n    total = weight\n}\nreturn total'],
 ['total = 0\nfor weight in weights:\n    total += weight\nreturn total','let total = 0\nfor (const weight of weights) {\n    total += weight\n}\nreturn total'],batches,a=>a.reduce((s,n)=>s+n,0),a=>'Running total '+[0,...a.map((_,i)=>a.slice(0,i+1).reduce((s,n)=>s+n,0))].join(' → ')+'.')
station('Pull heavy crates','weights',
 'Return a new collection containing only weights greater than 4, in their original order. Keep duplicates.',
 'Filtering keeps items that satisfy a condition. Prepare an empty collection, inspect each weight and add it only when the check succeeds. Adding to the collection changes it in place.',
 ['if value > 0:\n    result.append(value)','if (value > 0) result.push(value)'],
 'Test weight > 4 inside the loop. Return the collection itself after the loop.',
 ['result = []\nfor weight in weights:\n    result.append(weight)\nreturn result','const result = []\nfor (const weight of weights) {\n    result.push(weight)\n}\nreturn result'],
 ['result = []\nfor weight in weights:\n    if weight > 4:\n        result.append(weight)\nreturn result','const result = []\nfor (const weight of weights) {\n    if (weight > 4) result.push(weight)\n}\nreturn result'],
 [[2,7,4,5],[5,5],[],[1,2,3],[8,6,9],[4],[10,1]],a=>a.filter(n=>n>4),a=>a.map(n=>n+(n>4?' keep':' skip')).join(' · ')||'No entries to inspect. Return an empty collection.')
station('Protect the glass','weights',
 'A protective cover adds 2 kg to every crate. Return all new weights in order.',
 'Mapping transforms every item and preserves the number of entries. Compare this with filtering, which can shorten the result. Use the same calculation on each weight.',
 ['for n in values:\n    result.append(n * 2)','for (const n of values) result.push(n * 2)'],
 'Put weight + 2 inside append or push. Leave the original collection alone.',
 ['packed = []\nfor weight in weights:\n    packed.append(2)\nreturn packed','const packed = []\nfor (const weight of weights) {\n    packed.push(2)\n}\nreturn packed'],
 ['packed = []\nfor weight in weights:\n    packed.append(weight + 2)\nreturn packed','const packed = []\nfor (const weight of weights) {\n    packed.push(weight + 2)\n}\nreturn packed'],
 batches,a=>a.map(n=>n+2),a=>a.map(n=>n+' → '+(n+2)).join(' · ')||'No crates means no covers. Keep the result empty.')
station('Read a manifest','crate',
 'Each crate is a record with "zone" and "weight" fields. Return only the zone text.',
 'An object in JavaScript or a dictionary in Python associates names called keys with values. A string key inside square brackets retrieves the corresponding value.',
 'If box holds {"size": 4}, then box["size"] gives 4.',
 'Replace the quoted field name with "zone". Keep the quotes so the computer treats the key as text.',
 'return crate["weight"]','return crate["zone"]',
 ['A','B','R','SEA','W','C','A'].map((zone,i)=>({zone,weight:i+2})),o=>o.zone,o=>'The zone key points to "'+o.zone+'". The weight '+o.weight+' belongs to a different field.')
station('Apply a priority fee','crate',
 'Charge 2 credits per kilogram. A crate with speed "rush" also pays a flat 5 credits. Return the total.',
 'Read the two fields separately. Use the same base calculation for all crates. Change the result only for rush orders. This avoids maintaining two copies of the weight formula.',
 ['fee = parcel["size"] * 3\nif parcel["type"] == "cold":\n    fee += 1','let fee = parcel["size"] * 3\nif (parcel["type"] === "cold") fee += 1'],
 'Use a variable for the base fee. A rush order weighing zero still pays 5.',
 ['fee = crate["weight"] * 2\nreturn fee','let fee = crate["weight"] * 2\nreturn fee'],
 ['fee = crate["weight"] * 2\nif crate["speed"] == "rush":\n    fee += 5\nreturn fee','let fee = crate["weight"] * 2\nif (crate["speed"] === "rush") fee += 5\nreturn fee'],
 [3,3,0,1,8,7,4].map((weight,i)=>({weight,speed:i%2?'normal':'rush'})),o=>o.weight*2+(o.speed==='rush'?5:0),o=>'Base fee '+o.weight+' × 2 = '+o.weight*2+'. '+(o.speed==='rush'?'Add 5 once for rush handling.':'No extra fee applies.'))
station('Find a missing crate','labels, target',
 'Return the index of the first matching label. If no match exists, return -1.',
 'Search the labels in order. Return the current index as soon as a label matches. Only choose the missing value after checking every label. Index zero is a successful search.',
 ['for i in range(len(items)):\n    value = items[i]','for (let i = 0; i < items.length; i++) {\n    const value = items[i]\n}'],
 'Compare labels[i] with target. Returning -1 inside the loop will give up after the first miss.',
 'return -1',
 ['for i in range(len(labels)):\n    if labels[i] == target:\n        return i\nreturn -1','for (let i = 0; i < labels.length; i++) {\n    if (labels[i] === target) return i\n}\nreturn -1'],
 [[['A','B','A'],'A'],[['R','B'],'B'],[[],'A'],[['N','X'],'W'],[['A','C','C'],'C'],[['Z'],'Z'],[['C','B','D'],'D']],(a,t)=>a.indexOf(t),(a,t)=>a.indexOf(t)<0?'No matching label. Use -1 to distinguish this from a match at position 0.':'The earliest "'+t+'" is at index '+a.indexOf(t)+'.')
station('Last train out','weights, capacity',
 'Load crates in order. Stop at the first crate that would exceed capacity, even if a later one fits. Return the number loaded. Weights are positive.',
 'Track two facts. One variable holds the total kilograms already loaded. The other counts accepted crates. Check the proposed new total before you update either variable. The word break ends a loop early.',
 ['for cost in prices:\n    if cost > budget:\n        break\n    budget -= cost','for (const cost of prices) {\n    if (cost > budget) break\n    budget -= cost\n}'],
 'Start both counters at zero. Break when total + weight > capacity. Otherwise add the weight and increase the count by one.',
 ['total = 0\ncount = 0\nreturn count','let total = 0\nlet count = 0\nreturn count'],
 ['total = 0\ncount = 0\nfor weight in weights:\n    if total + weight > capacity:\n        break\n    total += weight\n    count += 1\nreturn count','let total = 0\nlet count = 0\nfor (const weight of weights) {\n    if (total + weight > capacity) break\n    total += weight\n    count += 1\n}\nreturn count'],
 [[[3,4,1],6],[[3,2],5],[[9,1],4],[[],10],[[1,1,2,4],4],[[1],0],[[2,3,6],12],[[5,5,5],10]],(a,b)=>{let n=0;for(const w of a){if(w>b)break;b-=w;n++}return n},(a,b)=>{let path=[];for(const w of a){if(w>b){path.push('stop before '+w+' kg');break}b-=w;path.push(b+' kg left')}return path.join(' → ')||'No crates in line. Load zero.'})


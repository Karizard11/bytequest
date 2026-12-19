import _ from 'lodash'
import * as d3 from 'd3-array'
import fs from 'node:fs'
const rows=`Chunk a list~Break a stream into fixed-size groups. The last group can be shorter. This is useful for paginating cards.~Split xs into groups of three.~_.chunk(xs,@2@3@)
Remove duplicate entries~Uniq preserves the first appearance of each value. Sorting changes the display order and can erase information about arrival time.~Return distinct numbers in their original order.~_.uniq(xs)@.sort((a,b)=>a-b)@@
Choose a prefix~Take selects from the beginning while takeRight selects from the end. Neither needs to modify the source array.~Return the last two entries in their original order.~_.@take@takeRight@(xs,2)
Drop a batch~Dropping entries skips the requested count. A short input can produce an empty list.~Skip the first three entries.~_.drop(xs,@1@3@)
Intersection~An intersection retains distinct items found in both arrays. The first array determines the result order.~Find values shared with 2, 3 and 4.~_.intersection(xs,[@1,2@2,3,4@])
Difference~Difference keeps entries from the first list whose values do not occur in the exclusion list. Surviving repetitions stay present.~Remove all occurrences of 1 and 4.~_.difference(xs,[@1,2@1,4@])
Split by a rule~Partition produces a pair of lists. The first contains items passing the predicate. The second contains everything else.~Split even values from odd values with evens first.~_.partition(xs,v=>v%2===@1@0@)
Group related rows~GroupBy creates an object with one list per key. The classifier determines which entries belong together.~Group words by their first letter.~_.groupBy(xs,w=>w[@w.length-1@0@])~words
Count categories~CountBy records a total for each key without retaining every source row. Choose it when only the frequencies are needed.~Count words of each length.~_.countBy(xs,w=>w@ [0]@.length@)~words
Stable ordering~SortBy supports a computed key. Entries that tie keep their original order, making the outcome predictable.~Sort words by length from shortest to longest.~_.sortBy(xs,w=>@w@w.length@)~words
Flatten hierarchy~A single flatten removes one array level. Deep flatten continues through nested levels until reaching individual values.~Flatten all levels of xs.~_.@flatten@flattenDeep@(xs)~nested
Select fields~Pick builds an object from explicitly named fields. It helps keep internal properties out of a display model.~Return the id and xp of each row, omitting other fields.~xs.map(x=>_.pick(x,[@'id'@'id','xp'@]))~records
Create an index~KeyBy stores one row per key. A later row replaces a previous row with the same key. This differs from grouping.~Index rows by id.~_.keyBy(xs,'@xp@id@')~records
Summarize records~SumBy applies a projection before adding. It can work directly on rows without building a second array first.~Return total xp across all records.~_.sumBy(xs,'@id@xp@')~records
Combine operations~A chain records steps in order. Value asks Lodash for the finished result instead of a wrapper.~Keep distinct values, order ascending and return the smallest two.~_.chain(xs).uniq().sortBy().@takeRight@take@(2).value()
Minimum and maximum~An extent reports both endpoints. Repeated values do not change those limits. Chart axes often start with this pair.~Return the two-element extent of xs.~@d3.min(xs)@d3.extent(xs)@
Summarize the center~A median is determined by rank and is less sensitive than a mean to one distant observation.~Return the median.~d3.@mean@median@(xs)
Cumulative totals~Each cumulative entry includes all previous contributions. D3 returns a typed array here. Spread converts it to a normal array.~Return cumulative totals as an ordinary array.~@d3.sum(xs)@[...d3.cumsum(xs)]@
Quantiles~An interpolated quantile can lie between observations. D3 uses a fraction from zero to one for the requested rank.~Return the upper quartile.~d3.quantile(xs,@0.25@0.75@)
Index of an extreme~An extremum is the value itself. Its index tells a chart where to draw an annotation. A tie selects the first match.~Return the index of the highest value.~d3.@max@maxIndex@(xs)
Adjacent pairs~Pairs creates one result for each adjacent pair. A custom function can turn the two values into a change.~Return each next value minus its predecessor.~d3.pairs(xs,(a,b)=>b@+@-@a)
Range for marks~An evenly spaced index sequence assigns positions to chart marks. The stop value is excluded.~Return all even positions starting at zero and less than the input length.~d3.range(0,xs.length,@1@2@)
Number bins~A domain sets the outer limits. Thresholds divide that domain. Each bin stores the original observations in its interval.~For the domain 0 to 10, split at 5 and return the two counts.~d3.bin().domain([0,10]).thresholds([@3@5@])(xs).map(b=>b.length)
Group into a Map~D3 group returns a map whose keys can be numbers. Spread its entries to return a serializable list of pairs.~Group words by length and return the key and word-list pairs.~[...d3.group(xs,w=>w@[0]@.length@)]~words
Reduce grouped rows~Rollup groups first and calls the reducer once per group. Use a count for a compact frequency table.~Return pairs of initial letter and word count.~[...d3.rollup(xs,g=>g.length,w=>w[@w.length-1@0@])]~words
Sorted insertion points~BisectLeft goes before matching values. BisectRight goes past them. Both expect an ascending array.~Return the insertion position after any 3s in a sorted copy.~d3.@bisectLeft@bisectRight@(d3.sort(xs),3)
Array sets~Set operations remove duplicates. Array spread turns the returned set into a list in encounter order.~Return values shared with 1, 2 and 3 in first-seen order.~[...d3.@union@intersection@(xs,[1,2,3])]
Transpose a matrix~Columns become rows after a transpose. Each new row contains values from the same position of each old row.~Transpose xs and return a sum for each new row.~@xs@d3.transpose(xs)@.map(row=>d3.sum(row))~matrix
Weighted totals~The optional accessor chooses a numeric contribution for each record. A business rule can use several fields in that calculation.~Sum id times xp over the input records.~d3.sum(xs,r=>r.xp@+@*@r.id)~records
Project · Chart summary~A chart summary can report the range, central value and recent changes together. Each part answers a separate question about the same ordered readings.~Return an object with range as the extent, mid as the median and changes as consecutive differences.~{range:d3.extent(xs),mid:d3.@mean@median@(xs),changes:d3.pairs(xs,(a,b)=>b-a)}`
const pools={a:[[4,1,3,4,2],[3,3,1],[8,2,4,9],[1,1,1,1,3,7]],words:[['sky','sea','air'],['up','map','a'],['hi','hero','ice']],nested:[[[1,[2]],3],[[4],[5,[6]]],[[]]],records:[[{id:2,xp:3,n:'Jo'},{id:1,xp:4,n:'Mia'}],[{id:4,xp:9,n:'Hal'}],[]],matrix:[[[1,3],[4,5]],[[2,1],[5,6]],[[7,3]]]}
const result=rows.split('\n').map(row=>{
 const [title,why,goal,raw,key='a']=row.split('~'),parts=raw.split('@'),inputs=pools[key]
 const [expr,answer]=parts.length===2?parts:[1,2].map(i=>parts[0]+parts[i]+parts[3])
 const solve=s=>inputs.map(xs=>Function('_','d3','xs','return '+s)(_,d3,xs))
 const examples=solve(expr),values=solve(answer),shown=examples.map(x=>JSON.stringify(x))
 if(new Set(shown).size<2||JSON.stringify(examples)===JSON.stringify(values))throw Error(title)
 return {title,why,goal,expr,answer,inputs,examples,values,shown}
})
fs.writeFileSync('tools-course.json',JSON.stringify(result))

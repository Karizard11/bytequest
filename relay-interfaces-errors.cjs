// Test fixtures only. These variants should run, but get a result wrong.
const node=[
 ["+10","+1"],[".filter(Boolean)",""],["new Set(log).size","log.length"],
 ['request(server,"/status").status===','request(server,"/status").status!=='],
 ["s===process.argv[2]","s!==process.argv[2]"],['"/archive.txt"','"/crew.txt"'],
 ["Math.ceil","Math.floor"],["[...new Set(events)]","events"],[")>0",")>=0"],
 [".filter(Boolean))].sort()",".filter(Boolean))]"]
]
const libs=[
 ["_.sum(_.uniq(_.flatten(x)))","_.sum(_.flatten(x))"],
 ["_.intersection(x[0],x[1]).length","_.union(x[0],x[1]).length"],
 [".length>1",".length>=1"],[".reverse(),2)",",2)"],["Math.max","Math.min"]
]
const server=[
 ["trip.aboard-1","trip.aboard"],["Math.floor","Math.ceil"],["No crossing","Try again"],["n>6","n>=6"]
]
exports.interfaceMiss=(id,j,answer)=>{
 let pair
 if(id==="node")pair=node[j]
 else if(id==="jslibs")pair=j<5?libs[j]:['"Bar "+(i+1)','"Bar "+i']
 else if(id==="front"||id==="react")pair=['e.key==="Escape"',"true"]
 else if(id==="back")pair=['"second"','"first"']
 else if(id==="qa")pair=[/\n[^\n]+$/,""]
 else if(id==="three"||id==="blender")pair=[/((?:position\.set|location=)\()(-?[\d.]+)/,(_,prefix,n)=>prefix+(Number(n)+1)]
 else if(id==="studio12")pair=[/pier\.position\.set\(-?[\d.]+/,"pier.position.set(3"]
 else if(id==="studio21")pair=["t.customdata=x.load.map(","t.customdata=x.load.slice(1).map("]
 else if(id==="studio22")pair=j===6?["(0,0),",""]:[/def test_.*?\n\n/s,""]
 else if(id==="studio23")pair=server[j-5]||["setCount(start)","setCount(limit)"]
 else if(id==="studio24")pair=['post("/preview"','get("/preview"']
 else if(id==="studio25")pair=["count.value=start","count.value=limit"]
 else if(id==="studio26")pair=['"data-summary"','"data-value"']
 else if(id==="studio27")pair=['"input",review','"change",review']
 const wrong=answer.replace(...pair)
 if(wrong===answer)throw Error("No mistake applied to "+id+" chapter "+(j+1))
 return wrong
}

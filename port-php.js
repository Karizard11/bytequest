import {groups,instructions,lab} from "./series-lab"
const data=[["Bay","3",8],["East","bad",4],["Pier","0",5],["Dock","8",8],["West","11",6],["Lake","-1",7],["Cove","7",8]]
function fields(i){
 const [port,raw,limit]=data[i],n=Number(raw),parsed=Number.isInteger(n),valid=parsed&&n>=0&&n<=limit,free=valid?limit-n:null
 return {port,raw,limit,n,parsed,free,valid}
}
function context(j,i){
 const {port,raw,limit,n,parsed,free,valid}=fields(i)
 const prefix='declare(strict_types=1);\n$port="'+port+'"; $raw="'+raw+'"; $limit='+limit+';\n'
 const lab=(idea,extra,...parts)=>({idea,setup:prefix+extra,parts})
 const load='$n=filter_var($raw,FILTER_VALIDATE_INT);\n'
 const seats='function seats(string $text,int $cap): ?int {\n    $n=filter_var($text,FILTER_VALIDATE_INT);\n    return ($n===false || $n<0 || $n>$cap) ? null : $cap-$n;\n}\n'
 const model='final readonly class Trip {\n    public function __construct(public string $port,public int $capacity){}\n}\n$trip=new Trip($port,$limit);\n'
 const payload={port,free}
 switch(j){
 case 0:return lab("A form field starts out as text. With strict types a numeric string is still a string. Convert deliberately and validate before calculating.","",
  ["PHP type of the raw input","gettype($raw)","string"],["Number of characters in the port","strlen($port)",port.length],["Capacity times two","$limit * 2",2*limit],["Uppercase port","strtoupper($port)",port.toUpperCase()])
 case 1:return lab("A nullable int can represent an invalid count. Zero remaining places is a successful result. Use ?? to fall back only for null.",seats+'$left=seats($raw,$limit);',
  ["Remaining seats or -1","$left ?? -1",free??-1],["One for missing, zero otherwise","(int)($left === null)",+!valid],["Value at two per free seat or zero","($left ?? 0)*2",(free??0)*2],["Remaining seats for a known empty trip",'seats("0",$limit)',limit])
 case 2:return lab("Loose checks conflate zero and false. FILTER_VALIDATE_INT returns the boolean false on failure. Test identity before using the value.",load,
  ["One if the parse failed, zero otherwise","(int)($n === false)",+!parsed],["One for a parsed zero, zero otherwise","(int)($n === 0)",+(n===0)],["Original text","$raw",raw],["Parsed count or -1 on failure","$n === false ? -1 : $n",parsed?n:-1])
 case 3:return lab("An array preserves insertion order. Append a valid result, including zero. Skip only null.",seats+'$values=[0,$limit];\n$left=seats($raw,$limit);\nif($left!==null)$values[]=$left;',
  ["Length of the list","count($values)",valid?3:2],["Maximum","max($values)",limit],["Sum of all entries","array_sum($values)",limit+(free??0)],["Last value","$values[array_key_last($values)]",free??limit])
 case 4:return lab("JSON preserves null as a distinct value. Build an associative array in the requested key order. Send JSON text once, without extra quotation marks.",seats+'$left=seats($raw,$limit);',
  ["JSON string for the port","json_encode($port)",JSON.stringify(port)],["JSON value for the nullable result","json_encode($left)",JSON.stringify(free)],["JSON array containing port then free seats","json_encode([$port,$left])",JSON.stringify([port,free])],["JSON object with port then free","json_encode(['port'=>$port,'free'=>$left])",JSON.stringify(payload)])
 case 5:return lab("Validate the form before updating a record. Trim a label and distinguish an integer zero from a rejected value.",'$form=["name"=>" ".$port." ", "party"=>$raw];\n'+load,
  ["Trimmed name","trim($form['name'])",port],["One for a valid zero to limit, zero otherwise","(int)($n!==false && $n>=0 && $n<=$limit)",+valid],["Number of fields","count($form)",2],["Raw party text","$form['party']",raw])
 case 6:return lab("A readonly value object keeps its properties together. Create a new object to represent a different capacity.",model+'$next=new Trip($trip->port,$trip->capacity+2);',
  ["Original port","$trip->port",port],["Original capacity","$trip->capacity",limit],["New capacity","$next->capacity",limit+2],["JSON for the new object","json_encode($next)",JSON.stringify({port,capacity:limit+2})])
 case 7:return lab("Keep lookup separate from the pricing rule. The repository returns a nullable Trip. The null-safe operator avoids dereferencing a missing row.",model+'function find(array $rows,string $id): ?Trip { return $rows[$id] ?? null; }\n$repo=[$port=>$trip];',
  ["Stored capacity","find($repo,$port)->capacity",limit],["Unknown capacity with -1 fallback",'find($repo,"Unknown")?->capacity ?? -1',-1],["Number of stored records","count($repo)",1],["Stored port in lowercase","strtolower(find($repo,$port)->port)",port.toLowerCase()])
 case 8:return lab("Decode a response as an associative array. Check key presence separately from whether the value is non-null.",'$body='+JSON.stringify(JSON.stringify(payload))+';\n$row=json_decode($body,true,512,JSON_THROW_ON_ERROR);',
  ["Port from the decoded body","$row['port']",port],["One for a present free key, zero otherwise","(int)array_key_exists('free',$row)",1],["One if free is not null, zero otherwise","(int)isset($row['free'])",+valid],["Free seats or -1","$row['free'] ?? -1",free??-1])
 default:return lab("Simulate an event intake request. A valid input includes zero and the exact capacity. Build the status, response and audit record from one decision.",seats+'$left=seats($raw,$limit);',
  ["Status 422 for invalid data, 201 otherwise","$left===null ? 422 : 201",valid?201:422],["JSON object with port then free","json_encode(['port'=>$port,'free'=>$left])",JSON.stringify(payload)],["Audit label PORT:raw using uppercase port",'strtoupper($port).":".$raw',port.toUpperCase()+":"+raw],["One if the valid trip is full, zero otherwise","(int)($left===0)",+(free===0)])
 }
}
export function phpInput(j,i){
 return [context(j,i).setup,fields(i)]
}
export function phpLab(c,j,k){
 const ids=groups[k],{idea,parts}=context(j,0)
 const code=list=>list.map(i=>"echo ("+parts[i][1]+"), PHP_EOL;").join("\n")
 const replay=(k>=9?[0,1,3,4]:[0,1,2]).map(i=>{
  const {setup,parts}=context(j,i)
  return [setup,ids.map(n=>parts[n][2]).join("\n")]
 })
 const test=context(j,k%3),index=Math.floor(k/3)%4
 const example=context(j,(k+1)%3),worked=k<9?index:(ids.at(-1)+1)%4
 const sample=example.setup+"\n"+code([worked])
 const edge=context(j,4),correct=String(edge.parts[3][2])
 return lab(c,j,k,{lang:"PHP",ext:"php",idea,answer:code(ids),sample,trace:"Read "+example.parts[worked][0]+". For this input the output is "+example.parts[worked][2]+". PHP_EOL ends the line.",
  title:parts[ids.at(-1)][0],goal:"Use PHP 8.3. The declarations in the panel run first. Omit the opening tag. Print the following results in order, one per line.\n"+instructions(parts,ids),
  start:k>=8?"":ids.length>1?code(ids.slice(0,-1)):"echo 'TODO', PHP_EOL;",
  forecast:["Predict this PHP output. Preserve any JSON quotes.\n"+test.setup+"\n"+code([index]),test.parts[index][2],idea],
  edge:["Trace this request.\n"+edge.setup+"\n"+code([3]),correct,"false (boolean)","Parse error"],
  spec:{replay,blind:k>=9,workshopId:c.id,phpProject:true}})
}
export function phpFiles(replay){
 return {"Expected.json":JSON.stringify(replay,null,2),"verify.php":`<?php
declare(strict_types=1);
$files=array_merge(glob("Part-*-Solution.php"),glob("Check.php"));
if(count($files)!==1)throw new RuntimeException("Keep one solution beside this file.");
$code=file_get_contents($files[0]);
foreach(json_decode(file_get_contents("Expected.json"),true,512,JSON_THROW_ON_ERROR) as [$setup,$expected]){
    $file=tempnam(sys_get_temp_dir(),"trip");
    try {
        file_put_contents($file,"<?php ".$setup."\\n".$code);
        $lines=[];
        exec(escapeshellarg(PHP_BINARY)." ".escapeshellarg($file),$lines,$status);
        if($status!==0 || implode("\\n",$lines)!==$expected)throw new RuntimeException("Expected ".$expected);
    } finally { unlink($file); }
}
echo "All scenarios passed\\n";
`,"Run tests.txt":"Use PHP 8.3 CLI. Run php verify.php in the extracted project. Edit the solution file and try again. Only run trusted code."}
}

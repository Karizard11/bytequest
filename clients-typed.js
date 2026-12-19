
export function typed(add,fn){
 function calc(id,title,brief,sig,task,hint,body,rows){
  const [name,...params]=sig.split(' ')
  const head=(id==='cpp'?'':'static ')+'int '+name+'('+params.map(x=>'int '+x).join(', ')+') {\n  '
  add(id,title,brief,task,hint,head+'// TODO\n  return -9999;\n}',head+body.replaceAll('\n','\n  ')+'\n}',{expr:name,rows:rows.map(a=>[a.slice(0,-1),a.at(-1)])})
 }
 calc('cs','Parking garage tariff','A garage offers a grace period before starting the meter.','charge minutes','Reject negative minutes with −1. First 15 minutes free, then 8 per started hour. Cap the charge at 40.','Subtract the grace period before rounding up.','if (minutes < 0) return -1;\nif (minutes <= 15) return 0;\nint cost = (minutes - 15 + 59) / 60 * 8;\nif (cost > 40) return 40;\nreturn cost;',[[15,0],[16,8],[75,8],[76,16],[-1,-1],[450,40]])
 calc('cs','Warehouse replenishment','The stock desk orders sealed cartons.','cartons stock pending target size','Return the fewest extra cartons needed after pending stock arrives. Return −1 for nonpositive size. Never order for a surplus.','Count units still needed before rounding up.','if (size <= 0) return -1;\nint need = target-stock-pending;\nif (need <= 0) return 0;\nreturn (need+size-1)/size;',[[10,2,25,4,4],[4,0,4,2,0],[2,1,7,2,2],[5,7,3,5,0],[1,2,4,0,-1]])
 calc('cs','Support response clock','A service team tracks elapsed working minutes across shifts.','elapsed days start end','A shift has 480 working minutes. Given complete shift boundaries crossed and two offsets from 0 to 480 inclusive, return elapsed minutes or −1 for invalid or reversed times.','Convert both offsets to a common timeline.','if (days < 0 || start < 0 || start > 480 || end < 0 || end > 480) return -1;\nint span = days*480+end-start;\nif (span < 0) return -1;\nreturn span;',[[1,460,30,50],[0,200,199,-1],[2,10,10,960],[1,481,5,-1],[0,0,0,0]])
 calc('cpp','Image buffer alignment','A graphics team stores RGB pixels in rows aligned to memory blocks.','bytes width height block','Return total bytes for positive dimensions and block size. Each pixel costs 3 bytes. Pad each row separately to a multiple of block. Otherwise return −1. Assume results fit int.','Round the row stride before multiplying by height.','if (width<=0 || height<=0 || block<=0) return -1;\nint stride = (width*3+block-1)/block*block;\nreturn stride*height;',[[3,2,4,24],[4,2,4,24],[1,3,8,24],[1,1,0,-1],[5,3,4,48]])
 calc('cpp','Rolling audio buffer','A mobile player stores samples in a circular buffer.','cursor start shift size','Move a valid cursor forward or backward by shift, wrapping at size. Return −1 for invalid initial position or nonpositive size.','A negative remainder needs a second normalisation.','if (start<0 || start>=size) return -1;\nint offset=(start+shift)%size;\nreturn (offset+size)%size;',[[2,3,4,1],[0,-1,4,3],[1,-11,4,2],[3,2,3,-1],[0,1,0,-1]])
 calc('cpp','Batch production simulator','A printer consumes one unit of ink per label and a cleaning unit after every third label before starting another.','labels ink demand','Return the number of labels completed before ink or demand runs out. Inputs are nonnegative.','Before positions 4, 7 and 10 account for the extra cleaning cost.','int done=0;\nwhile (ink>0 && done<demand) {\n  if (done>0 && done%3==0) ink--;\n  if (ink>0) {ink--; done++;}\n}\nreturn done;',[[3,7,3],[4,7,3],[5,9,4],[10,4,4],[0,3,0],[9,8,7]])
 calc('java','Leave balance service','An HR service must preserve employee balances when leave requests fail.','remaining earned used days','Return the new balance after a positive request within the available days. Leave the balance unchanged for a rejected request. Return −1 for invalid initial data (negative or used above earned).','Validate existing state before processing a new command.','if (earned<0 || used<0 || used>earned) return -1;\nint left=earned-used;\nif (days<=0 || days>left) return left;\nreturn left-days;',[[20,4,2,14],[1,0,2,1],[4,5,0,-1],[3,0,-1,3],[8,2,6,0]])
 calc('java','Library overdue statement','The circulation team wants predictable fines across a renewal.','fine days renewal','Negative days cost zero. A renewal flag of 1 grants seven extra days. Charge 2 per overdue day for the first five, then 4 per day. Cap at 50.','Apply the renewal before using the two pricing bands.','if (renewal==1) days-=7;\nif (days<=0) return 0;\nif (days<=5) return days*2;\nif (days>=15) return 50;\nreturn 10+4*(days-5);',[[5,0,10],[6,0,14],[7,1,0],[20,1,42],[22,1,50],[-1,0,0]])
 calc('java','Cinema row allocation','The booking desk sells contiguous groups in equal rows.','row sold seats group','Rows start at 1. Return the first row that can hold the next group after sold consecutive seats. Skip a partially filled row if needed. Invalid counts or groups over a row return −1.','Find the active row from integer division and compare remaining seats.','if (sold<0 || seats<=0 || group<=0 || group>seats) return -1;\nint next=sold/seats+1;\nif (sold%seats+group>seats) next++;\nreturn next;',[[0,8,3,1],[6,8,2,1],[6,8,3,2],[8,8,1,2],[0,8,9,-1],[20,6,5,5]])
 const ts=(t,b,s,g,h,body,rows)=>{
  const head='function '+s+' {\n  '
  add('ts',t,b,g+' Keep the typed signature.',h,head+'// TODO\n  throw Error("TODO");\n}',head+body+'\n}',{expr:s.split('(')[0],rows:rows.map(([a,y])=>[[a],y]),need:'function\\s+\\w+\\s*\\(\\s*\\w+\\s*:'})
 }
 ts('Shipment labels','A carrier has optional postcode fields.','label(x:{town:string,zip?:string}):string','Trim both fields and return town followed by a space and zip only when zip is present and nonblank. Preserve leading zeros.','Treat postal codes as identifiers.','const z=(x.zip??"").trim();\n  return x.town.trim()+(z?" "+z:"");',[[{town:' Bay ',zip:'0123'},'Bay 0123'],[{town:'Jet'},'Jet'],[{town:'Hill',zip:' '},'Hill'],[{town:'Cape',zip:' 1 '},'Cape 1']])
 ts('Payment states','A receipt screen needs type-safe payment messages.','summary(x:{ok:true,cents:number}|{ok:false,reason:string}):string','Return “Paid ” plus cents on success and “Retry ” plus reason on failure.','Use ok to narrow the union before reading its variant-specific data.','if(x.ok===true)return "Paid "+x.cents;\n  return "Retry "+x.reason;',[[{ok:true,cents:100},'Paid 100'],[{ok:false,reason:'late'},'Retry late'],[{ok:true,cents:0},'Paid 0'],[{ok:false,reason:'busy'},'Retry busy']])
 ts('Maintenance due list','A fleet records next service distances, sometimes still unknown.','due(items:{id:string,km:number|null}[]):string[]','Return IDs with a known distance of zero or less, in input order.','Narrow null explicitly. Zero means due now.','return items.filter(x=>x.km!==null && x.km<=0).map(x=>x.id);',[[[{id:'A',km:0},{id:'B',km:null}],['A']],[[],[]],[[{id:'C',km:2}],[]],[[{id:'Z',km:-5},{id:'Q',km:0}],['Z','Q']]])
 const objects=[
  ['oop','Pantry','take','Pantry withdrawals','A kitchen wants to reject overdrawn ingredient orders.',0],
  ['oop','Shelf','add','Shelf restocking','A grocer must reject deliveries that cannot fit on a ten-slot shelf.',1],
  ['oop','Bid','offer','Auction high bid','A fundraiser only accepts strictly higher bids.',2],
  ['objpy','Battery','charge','E-bike charger','A rental station tops up batteries to 100 units.',3],
  ['objpy','Wallet','spend','Prepaid meal wallet','A café enforces a prepaid limit on purchases.',0],
  ['objpy','Thermostat','setpoint','Room controller','A hotel accepts only set points from 16 to 26.',4],
  ['objjava','Account','withdraw','Encapsulated cash account','A credit union needs a balance that cannot be changed externally or overdrawn.',0],
  ['objjava','Locker','reserve','Locker bank','A gym accepts group reservations only if the ten-locker bank can fit the entire group.',1],
  ['objjava','Score','submit','Tournament personal best','An events desk records only improvements to a high score.',2],
  ['objjs','Cart','append','Order quantity limit','An online store rejects additions beyond ten items.',1],
  ['objjs','Progress','advance','Download progress','A download widget accumulates percentage increments up to 100.',3],
  ['objjs','Quota','consume','Local usage quota','An offline editor cannot spend more tokens than remain.',0],
  ['objcs','Volume','adjust','Mixer channel','A mixer accepts only level settings from 16 to 26 on the demo channel.',4],
  ['objcs','Pass','ride','Travel credit pass','A transit service refuses fares above remaining credit.',0],
  ['objcs','Meter','record','Peak demand recorder','A facility records its highest observed load.',2],
  ['objcpp','Tank','fill','Tank visualiser','A simulation caps the fluid indicator at 100 units.',3],
  ['objcpp','Arena','allocate','Memory arena','An allocator rejects blocks larger than the remaining budget.',0],
  ['objcpp','Rack','load','Equipment rack','A rack manager rejects packages that exceed ten slots.',1]
 ]
 const rules=[
 ['Subtract a positive amount only when fully covered.','n > 0 && n <= VALUE','VALUE - n',[[8,3,1,4],[4,9,1,3],[6,-2,6,0],[3,3,4,0],[0,1,2,0]]],
 ['Add a positive amount only if the new total stays at or below 10.','n > 0 && VALUE + n <= 10','VALUE + n',[[3,2,1,6],[8,4,1,9],[0,-2,10,10],[10,1,3,10],[9,1,-2,10]]],
 ['Replace the current value only when n is strictly higher.','n > VALUE','n',[[1,4,2,4],[5,2,8,8],[0,-1,0,0],[2,2,2,2],[8,3,1,8]]],
 ['Add positive increments. Clamp the result at 100.','n > 0','VALUE + n',[[20,40,5,65],[80,25,1,100],[0,-1,8,8],[95,5,-1,100],[100,2,3,100]]],
 ['Replace the current value only when n falls between 16 and 26 inclusive.','n >= 16 && n <= 26','n',[[20,16,28,16],[20,15,26,26],[21,0,10,21],[20,25,23,23],[19,16,15,16]]]
 ]
 for(const [id,name,method,t,b,r] of objects){
  const py=id==='oop'||id==='objpy',cpp=id==='objcpp',js=id==='objjs'
  const [rule,cond,expr,rows]=rules[r]
  const ref=py?'self._value':js?'this.#value':cpp?'this->value':'this.value'
  const fix=s=>s.replaceAll('VALUE',ref).replaceAll('&&',py?'and':'&&')
  const head=py?`class ${name}:\n    def __init__(self, initial):\n        self._value = initial\n\n    def ${method}(self, n):\n        `:`class ${name} {\n  ${js?'#value;':cpp?'private:\n  int value;\npublic:':'private int value;'}\n  ${js?'constructor':(cpp?'':'public ')+name}(${js?'':'int '}initial) {\n    ${ref} = initial;\n  }\n  ${js?'':cpp?'int ':'public int '}${method}(${js?'':'int '}n) {\n    `
  const end=py?'':'\n  }\n}'+(cpp?';':'')
  const body=py?`if ${fix(cond)}:\n            ${ref} = ${fix(expr)}\n        ${r===3?'if self._value > 100:\n            self._value = 100\n        ':''}return ${ref}`:`if (${fix(cond)}) { ${ref} = ${fix(expr)}; }\n    ${r===3?'if ('+ref+' > 100) { '+ref+' = 100; }\n    ':''}return ${ref};`
  const probes=rows.map(([initial,a,n,y],i)=>['item'+i+'.'+method+'('+n+')',y,(py?'':'const ')+'item'+i+' = '+(py?'':'new ')+name+'('+initial+')'+(py?'\n':';\n')+'item'+i+'.'+method+'('+a+')'+(py?'':';')])
  add(id,t,b,rule+' Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.','Each test calls '+method+' twice on the same object. Check that a rejected operation preserves the last valid value. '+(py?'A leading underscore signals internal state by convention.':'Keep the field private so updates go through the public method.'),head+(py?'# TODO\n        return None':'// TODO\n    return -9999;')+end,head+body+end,{probes,...(js?{need:'#value'}:{})},{sequences:rows,...(!py&&!js?{poly:{name,privateField:'value'}}:{})})
 }
}


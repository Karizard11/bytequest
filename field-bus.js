import {unit} from "./field-unit"
const chips=[[72,[1,128,25,0]],[48,[255,255,0,10]],[17,[128,0,255,244]]]
const chip=(idea,rows,q,pre="")=>({...unit(idea,chips,pre,rows,q),transaction:!!pre,
 intro:"x = [seven-bit address, register bytes]. bus.read(address, register) models a register selection and one-byte read. It returns None for an absent address. "+(pre?"Make exactly the reads shown in the setup, in that order.":"Use the supplied data directly.")})
const i2c=[
 chip("Each address frame sends eight bits and one acknowledgement clock. START and STOP are bus conditions outside those nine pulses.",`write address byte (twice the address)|x[0]*2
read address byte (write plus one)|x[0]*2+1
eight-bit binary string for the write byte|format(x[0]*2,'08b')
clock count for one address frame and all data frames|9*(1+len(x[1]))`,"How many clocks carry two acknowledged bytes?|18|16|9"),
 chip("Shift the seven address bits left one place to make space for the direction bit. The address itself stays the same.",`address in hex using hex()|hex(x[0])
binary address padded to seven bits|format(x[0],'07b')
upper four bits of the seven-bit address|x[0]>>3
pair of write then read bytes|[x[0]<<1,(x[0]<<1)+1]`,"Which direction does the low bit 1 request?|Read|Write|Stop"),
 chip("Select a register before reading it. A repeated START changes direction without giving up the bus.",`first byte|a
second byte|b
high-first word|256*a+b
little-endian word|256*b+a`,"After high byte 1 and low byte 0 what is the word?|256|1|10","a=bus.read(x[0],0)\nb=bus.read(x[0],1)"),
 chip("An address NACK ends this attempt. A final data NACK from the controller instead signals the end of a successful read.",`whether the first probe failed|a is None
recovered byte as a one-item list|[b]
recovered byte or −1 if absent|b if b is not None else -1
list of nonmissing values from both probes|[v for v in (a,b) if v is not None]`,"Who sends the last data NACK on a one-byte read?|Controller|Target|Neither","a=bus.read(x[0]+1,0)\nb=bus.read(x[0],0)"),
 chip("Probe three neighbouring addresses. A returned zero is valid data and must count as a response.",`list of responding addresses|[a for a,v in pairs if v is not None]
list of missing addresses|[a for a,v in pairs if v is None]
responding bytes only|[v for a,v in pairs if v is not None]
sum of responding addresses|sum(a for a,v in pairs if v is not None)`,"Which check accepts a zero byte as present?|v is not None|bool(v)|v > 0","pairs=[(a,bus.read(a,2)) for a in range(x[0]-1,x[0]+2)]"),
 chip("Registers 2 and 3 store the high and low parts of one sample. Keep the register order fixed across devices.",`high byte|h
low byte|l
unsigned word|h*256+l
word in units of 1/256|h+l/256`,"Which byte contributes multiples of 256?|High|Low|Address","h=bus.read(x[0],2)\nl=bus.read(x[0],3)"),
 chip("A signed 16-bit reading uses values 32768 and above for negative numbers. Subtract 65536 before scaling.",`unsigned word|w
negative flag|w>=32768
signed word|w-65536 if w>=32768 else w
signed temperature at 1/256 °C per count|(w-65536 if w>=32768 else w)/256`,"What signed count does 65535 represent?|−1|0|32767","w=256*bus.read(x[0],0)+bus.read(x[0],1)"),
 chip("In this arbitration exercise two controllers send different write addresses together. The first differing zero wins because low dominates.",`competing address with bit 2 flipped|b
winning address|min(a,b)
losing address|max(a,b)
winning write byte|min(a,b)*2`,"One controller sends 1 but reads 0. What should it do?|Yield|Force high|Send STOP","a=x[0]\nb=a^4"),
 chip("A register schedule is ordered. Read status last and avoid sorting the returned bytes.",`first scheduled value|v[0]
last scheduled value|v[-1]
all values in scheduled order|v
indices in the result with values at least 128|[i for i,b in enumerate(v) if b>=128]`,"When reading registers 2, 3, 0 which is last?|0|2|3","v=[bus.read(x[0],r) for r in [2,3,0]]"),
 chip("Report both measurements with their units. Register 0 is humidity in half-percent steps and 2–3 encode unsigned temperature in 1/256 °C.",`humidity percent|h/2
humidity above 100 percent flag|h>200
temperature in degrees|w/256
temperature minus 20 degrees|w/256-20`,"What does humidity byte 100 mean here?|50 percent|100 percent|1 percent","h=bus.read(x[0],0)\nw=256*bus.read(x[0],2)+bus.read(x[0],3)")
]
const slots=[[[0,3],[6,8]],[[1,4],[5,9]],[[3,6],[10,14]]]
const line=(idea,rows,q,pre="",cases=slots,intro="x is sorted, non-overlapping occupied [start,end) intervals in milliseconds. bus.send(start,duration) returns True on a free slot. Each trial uses the original schedule.")=>({...unit(idea,cases,pre,rows,q),intro,transaction:pre.includes("bus.")})
const rs485=[
 line("For this receiver use A minus B in millivolts. A difference strictly inside ±200 is indeterminate.",`signed difference|a-b
absolute margin above 200 (negative inside the band)|abs(a-b)-200
whether the reading is indeterminate|abs(a-b)<200
1 at or above +200, −1 at or below −200, else 0|int(a-b>=200)-int(a-b<=-200)`,"What state is +199 mV under this rule?|Indeterminate|High|Low","a,b=x",[[600,400],[300,550],[120,120]],"x = [A,B] in mV."),
 line("A linear trunk has two endpoints. A device in the middle is a tap, even if it has the largest ID.",`first ID|x[0]
last ID|x[-1]
middle IDs only|x[1:-1]
IDs that need end termination|[x[0],x[-1]]`,"How many ends does a linear trunk have?|2|1|One per tap","",[[2,5,4],[9,1],[3,9,8,7]],"x lists station IDs in cable order."),
 line("Cable marks give absolute distance. Subtract adjacent marks to measure individual spans.",`total length|x[-1]-x[0]
span lengths|spans
longest span|max(spans)
count of spans over 10 m|sum(d>10 for d in spans)`,"Marks 7 and 18 are how far apart?|11 m|18 m|25 m","spans=[b-a for a,b in zip(x,x[1:])]",[[0,5,19],[3,13,23],[5,9,25,27]],"x lists increasing marks in metres."),
 line("A driver must release before another sender starts. An interval ending at 3 leaves instant 3 free.",`first release time|x[0][1]
gap after first release|x[1][0]-x[0][1]
whether a two-ms trial at 3 succeeds|ok
earliest start after all reservations|x[-1][1]`,"Can a send start exactly at a release time with no guard and no other driver?|Yes|Never|Only for one byte","ok=bus.send(3,2)"),
 line("Leave one millisecond for turnaround after the first release. A trial must fit completely before the next driver.",`trial start|t
trial end|t+2
whether the trial collides|not ok
remaining time before next driver, negative if late|x[1][0]-t-2`,"Release at 4 with a 1 ms guard permits a reply at what time?|5|4|6","t=x[0][1]+1\nok=bus.send(t,2)"),
 line("A character here has one start bit, eight data bits and one stop bit. One parity bit is added when enabled.",`bits per character|bits
total bits|bits*n
one character in milliseconds|1000*bits/rate
packet in milliseconds|1000*bits*n/rate`,"How many bits per character with parity enabled?|11|10|8","rate,n,parity=x\nbits=10+parity",[[9600,8,0],[19200,4,1],[38400,10,1]],"x = [bits per second, characters, parity flag]."),
 line("Measure idle time between transmissions, then compare the reply start against a three-ms deadline.",`first busy duration|x[0][1]-x[0][0]
idle time|gap
whether reply is late|gap>3
milliseconds beyond deadline, minimum zero|max(0,gap-3)`,"An idle gap equal to the maximum is what?|On time|Late|A collision","gap=x[1][0]-x[0][1]"),
 line("A collision means overlapping drive times. Compare an early attempt to a retry after the bus clears.",`first success flag|a
retry success flag|b
successful trial count|int(a)+int(b)
start of first success|0 if a else t`,"If a retry works, what happens to the original collision?|It remains in the trace|It disappears|It becomes a reply","t=x[-1][1]+1\na=bus.send(0,2)\nb=bus.send(t,2)"),
 line("Utilisation divides time occupied by total observed time, starting at zero. Idle time before the first driver counts.",`occupied time|busy
observation length|end
idle milliseconds|end-busy
busy fraction|busy/end`,"Two busy ms out of eight gives what fraction?|0.25|0.75|4","busy=sum(b-a for a,b in x)\nend=x[-1][1]"),
 line("Poll in the first gap if three milliseconds fit. Otherwise wait for the last release. Record exactly one transmission.",`gap size|gap
poll start|t
finish time|t+3
poll success flag|ok`,"A two-ms gap is available for a three-ms poll. What should the scheduler do?|Wait|Start anyway|Shorten the frame","gap=x[1][0]-x[0][1]\nt=x[0][1] if gap>=3 else x[-1][1]\nok=bus.send(t,3)")
]

const meter=(idea,rows,q,start=0,n=2,bad=false)=>{
 const pre="a=x[0]\np=[a,3,0,"+start+",0,"+n+"]\nf=p+crc(p)\n"+(bad?"lost=bus.exchange(p+[0,0])\n":"")+"r=bus.exchange(f)\nw=[256*h+l for h,l in zip(r[3:-2:2],r[4:-2:2])]"
 return {...unit(idea,[[7,[2300,18,410,95]],[12,[2040,100,500,70]],[1,[2400,0,650,0]]],pre,rows,q),transaction:true,
 intro:"x = [unit ID, holding registers]. Use bus.exchange on a function 3 read. Append crc(payload) low byte first. Match the setup’s request order. The reply contains unit, function, byte count, high-first words and two CRC bytes. Adapt the supplied setup."}
}
const modbus=[
 meter("A unit number selects the meter. The starting offset and count select a contiguous register range.",`unit ID|r[0]
requested count|p[5]
word list|w
first word|w[0]`,"Which number selects a meter on this virtual bus?|Unit ID|Byte count|CRC"),
 meter("A two-register request carries a count in words. The reply reports a count in bytes.",`request without checksum|p
checksum pair|f[-2:]
reply byte count|r[2]
reply data bytes|r[3:-2]`,"How many data bytes carry two words?|4|2|8",1),
 meter("Voltage is stored in tenths of a volt and current in tenths of an amp. Multiply the converted values to estimate DC watts.",`volts|w[0]/10
amps|w[1]/10
watts|w[0]*w[1]/100
kilowatts|w[0]*w[1]/100000`,"What does 2300 in tenths of a volt mean?|230 V|2300 V|23 V"),
 meter("Read the length before slicing data. Check the two trailing CRC bytes against the reply payload.",`entire reply|r
reply length|len(r)
last two reply bytes|r[-2:]
whether checksum matches|crc(r[:-2])==r[-2:]`,"Which two bytes come last in RTU?|Checksum|Address|Quantity",0,3),
 meter("A bad request checksum yields silence in this simulation. Retry once with a corrected checksum before interpreting any measurement.",`first reply|lost
whether retry received data|bool(r)
successful data bytes|r[3:-2]
first recovered word|w[0]`,"What power reading does a silent meter give?|Unknown|Zero watts|Rated power",0,1,true),
 meter("An offline reading is missing. Report the retry separately from the threshold so zero current remains meaningful.",`whether first attempt timed out|not lost
recovered current in amps|w[0]/10
whether current is strictly above 5 A|w[0]>50
amps above 5, minimum zero|max(0,w[0]/10-5)`,"At exactly 5 A is the over-5 alarm active?|No|Yes|Only on retry",1,1,true),
 meter("Register 2 is PV power in watts. Register 3 is charge percent. A percent cannot be added directly to watts.",`PV watts|w[0]
charge fraction|w[1]/100
PV kilowatts|w[0]/1000
charge percentage points left to full|100-w[1]`,"Which quantity can you add to watts?|Other watts|Percent|Hours",2),
 meter("In this exercise usable capacity is 4 kWh. Multiply the charge fraction by capacity and keep a 20 percent reserve.",`charge percent|w[0]
stored kWh|4*w[0]/100
kWh above reserve, minimum zero|max(0,w[0]-20)*4/100
kWh needed to fill|4*(100-w[0])/100`,"How much is the reserve for a 4 kWh pack?|0.8 kWh|0.2 kWh|2 kWh",3,1),
 meter("Flag low charge below 20 percent and high charge above 90. Preserve the original percentage alongside the label.",`raw percentage|w[0]
low flag|w[0]<20
high flag|w[0]>90
label low, high or normal|'low' if w[0]<20 else 'high' if w[0]>90 else 'normal'`,"Which label applies at 90 percent?|normal|high|low",3,1),
 meter("Compare simulated DC load with PV output for the same instant. A positive balance means surplus.",`load in watts from decivolts and deciamps|w[0]*w[1]/100
PV minus load in watts|w[2]-w[0]*w[1]/100
whether PV covers the load|w[2]>=w[0]*w[1]/100
all four raw words|w`,"Which sign means a deficit for PV minus load?|Negative|Positive|Always zero",0,4)
]
const net=(idea,rows,q,pre="")=>({...unit(idea,[["192.168.5.7/24","192.168.5.8",3,1,12],["10.0.1.10/28","10.0.1.20",8,0,28],["172.16.3.5/26","172.16.3.63",2,2,0]],"import ipaddress as ip\nhost=ip.ip_interface(x[0])\nnet=host.network\npeer=ip.ip_address(x[1])"+(pre?"\n"+pre:""),rows,q),intro:"Offline snapshot x = [host CIDR, peer IP, total clients, failed clients, latency ms]. Use Python ipaddress. Return addresses and networks as strings."})
const netplus=[
 net("An interface has a host address and a network prefix. The network address identifies the whole subnet.",`host IP|str(host.ip)
prefix length|net.prefixlen
network address|str(net.network_address)
subnet mask|str(net.netmask)`,"Which part of /24 gives the number of network bits?|24|8|32"),
 net("For these classroom subnets exclude network and broadcast addresses when counting usable hosts.",`all address count|net.num_addresses
usable count|net.num_addresses-2
first usable address|str(net.network_address+1)
last usable address|str(net.broadcast_address-1)`,"How many usable addresses in this /28?|14|16|28"),
 net("Splitting a subnet in half adds one prefix bit. The two smaller ranges are disjoint.",`first child CIDR|str(parts[0])
second child CIDR|str(parts[1])
child containing the host as CIDR|str(next(p for p in parts if host.ip in p))
addresses per child|parts[0].num_addresses`,"Which prefix halves a /24?|/25|/23|/12","parts=list(net.subnets())"),
 net("Membership includes the broadcast address. Check separately whether a peer is a usable local host.",`peer in network flag|peer in net
peer equals broadcast flag|peer==net.broadcast_address
peer outside subnet flag|peer not in net
usable local peer flag|peer in net and peer not in [net.network_address,net.broadcast_address]`,"Can the broadcast address identify one classroom PC?|No|Yes|Only on Wi-Fi"),
 net("Client counts and percentages answer different questions. A small group can have few failures and a high failure rate.",`connected clients|x[2]-x[3]
failure fraction|x[3]/x[2]
success percentage|100*(x[2]-x[3])/x[2]
whether all clients failed|x[3]==x[2]`,"One of four clients fails. What percent succeeded?|75|25|100"),
 net("Reserve one usable IP per client. Include failed clients because a repair should let them reconnect.",`usable addresses|capacity
unallocated count after reservations|capacity-x[2]
fraction allocated|x[2]/capacity
whether ten more clients fit|capacity>=x[2]+10`,"Should failed clients keep a reservation in this inventory?|Yes|No|Only at night","capacity=net.num_addresses-2"),
 net("The checklist requires no failures and latency at most 20 ms. A zero latency entry denotes a missing observation.",`whether a measurement exists|x[4]>0
whether all clients connected|x[3]==0
latency check flag|0<x[4]<=20
whether both checks pass|x[3]==0 and 0<x[4]<=20`,"A missing probe is encoded as zero. Does it pass?|No|Yes|Only if local"),
 net("This classroom policy permits usable local peers only. Evaluate membership before checking exclusions.",`peer as integer|int(peer)
peer equals network address flag|peer==net.network_address
peer equals broadcast flag|peer==net.broadcast_address
decision allow or deny|'allow' if net.network_address<peer<net.broadcast_address else 'deny'`,"Which peer is always excluded by this rule?|Network address|Every local PC|First usable address"),
 net("Escalate total outages before partial loss. Slow replies have their own ticket when everyone is connected.",`failed count|x[3]
all clients affected flag|x[2]==x[3]
latency exceeds 20 flag|x[4]>20
ticket outage, partial, slow or ok in priority order|'outage' if x[3]==x[2] else 'partial' if x[3] else 'slow' if x[4]>20 else 'ok'`,"All clients failed and the probe is slow. Which ticket wins?|outage|slow|partial"),
 net("Verify local addressing, client recovery and a measured latency within 20 ms. Track failures independently for the handoff.",`peer inside subnet flag|peer in net
zero failed clients flag|x[3]==0
measured latency in 1–20 flag|0<x[4]<=20
number of failed checks out of these three|sum([peer not in net,x[3]!=0,not 0<x[4]<=20])`,"Two checks pass out of three. How many need follow-up?|1|2|3")
]
export const buses={i2c,rs485,modbus,netplus}

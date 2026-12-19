import {make,rows,probes} from './topics'
export function objects(add){
 const a=make(add,'Python')
 a('Blueprints and instances','A class describes a kind of thing. An instance is one individual thing created from that class. Imagine two different drones built from the same plan.',
 '~class~ begins the definition. Indent the lines that belong to it. ~pass~ is a placeholder for an empty body.|Calling the class makes a new instance. A dot reads or writes an attribute on that object.',
 'class Drone:\n    pass\nscout = Drone()\nscout.name = "@Pip@Sky@"\nprint(scout.name)',['Pip','Drone','name'],'The name is attached to the particular drone called scout.','Sky',
 '1|Define the blueprint without creating a drone. / 3|Create one real instance. / 4|Attach data to that object. / 5|Read the same attribute back.',
 'Define a class named Ship. Create a Ship called ferry and set ferry.name to Bay.','class Ship:\n    pass\n','class Ship:\n    pass\nferry = Ship()\nferry.name = "Bay"',probes([['isinstance(ferry, Ship)',true],['ferry.name','Bay']]),'Use Ship() to create the object, then assign its name.')
 a('Initialize every instance','It is easy to forget to set a field on a new object. Initialization gives every instance a predictable starting point.',
 '~__init__~ runs when Python initializes an instance. ~self~ is the object receiving the values.|The caller supplies the other arguments. Assigning ~self.name = name~ keeps the input after initialization finishes.',
 'class Bot:\n    def __init__(self, name):\n        self.name = name\nb = Bot("@Ada@Jo@")\nprint(b.name)',['Ada','name','Bot'],'The argument Ada becomes the stored name of b.','Jo',
 '4|Ask Python to create a bot. / 2|The new instance becomes self. / 3|Store its name for later reads.',
 'Define Pilot(name, xp) and store both attributes on the new pilot.','class Pilot:\n    def __init__(self, name, xp):\n        pass','class Pilot:\n    def __init__(self, name, xp):\n        self.name = name\n        self.xp = xp',probes([['Pilot("Jo",2).name','Jo'],['Pilot("Ada",5).xp',5],['Pilot("Sky",0).xp',0]]),'An attribute needs self. on the left of the assignment.')
 a('Methods change state','A method is a function called on an object. It can update the object’s stored state without the caller knowing where that state lives.',
 'Declare a method inside the class with self as the first parameter.|A call like ~c.add(3)~ passes c as self and 3 as the next argument.',
 'class Counter:\n    def __init__(self):\n        self.n = 0\n    def add(self, x):\n        self.n += x\nc = Counter()\nc.add(2)\nc.add(@3@7@)\nprint(c.n)',['5','3','0'],'The second call starts with the value left by the first.',9,
 '6|Start at zero. / 7|The counter remembers two. / 8|Add to the same field again. / 9|Read the cumulative value.',
 'Build Meter with a total of 0. Its record(amount) method adds to total.','class Meter:\n    pass','class Meter:\n    def __init__(self):\n        self.total = 0\n    def record(self, amount):\n        self.total += amount',probes([['m.total',0,'m=Meter()'],['m.total',7,'m.record(2)\nm.record(5)']]),'Initialize the total once, then update it in record.')
 a('Avoid shared lists','An attribute defined on a class is shared through the class. A mutable list there can cause a new player to inherit another player’s inventory.',
 'Create a new list in __init__ for each independent inventory.|Appending changes an existing list. It does not automatically make a copy for the current player.',
 'class Bag:\n    def __init__(self):\n        self.items = []\na = Bag()\nb = Bag()\na.items.append("Key")\nprint(len(@b@a@.items))',['0','1','2'],'The two constructors made different lists. Only a contains the key.',1,
 '3|This line creates a fresh list on every call. / 6|Only a is changed. / 7|The other bag stays empty.',
 'Give each Team its own members list and an add(name) method.','class Team:\n    members = []\n    def add(self,name):\n        self.members.append(name)','class Team:\n    def __init__(self):\n        self.members = []\n    def add(self, name):\n        self.members.append(name)',probes([['a.members',['Jo'],'a=Team()\nb=Team()\na.add("Jo")'],['b.members',[]],['a.members',['Jo'],'b.add("Kai")']]),'Move the list creation inside __init__ and attach it to self.')
 a('Protect an invariant','An invariant is a rule that should hold after every operation. A battery should never have negative charge. Put the rule next to the state it protects.',
 'A leading underscore signals an internal field by convention in Python. It does not enforce privacy.|A method can reject invalid requests or limit the result to a safe range.',
 'class Cell:\n    def __init__(self):\n        self._n = 4\n    def spend(self, n):\n        self._n = max(0, self._n - n)\nc = Cell()\nc.spend(@6@1@)\nprint(c._n)',['0','-2','6'],'The maximum of 0 and -2 is 0.',3,
 '3|Start with four units. / 7|Ask to spend six. / 5|Limit the stored result so it cannot fall below zero.',
 'Build Wallet with balance 5. spend(n) must reject nonpositive or unaffordable amounts and return False. On success subtract n and return True.','class Wallet:\n    def __init__(self):\n        self.balance = 5\n','class Wallet:\n    def __init__(self):\n        self.balance = 5\n    def spend(self, n):\n        if n <= 0 or n > self.balance:\n            return False\n        self.balance -= n\n        return True',probes([['w.spend(6)',false,'w=Wallet()'],['w.spend(-1)',false],['w.balance',5],['w.spend(5)',true],['w.balance',0]]),'Check both invalid cases before changing balance.')
 a('Compose smaller objects','Composition means giving one object a collaborator. A ship has an engine. The ship can delegate work and the engine can change independently.',
 'Pass an object into the constructor. Keep the reference on self.|When a method delegates, it asks the smaller object to do the work. A replacement needs the same operation.',
 'class Engine:\n    def power(self): return @4@9@\nclass Ship:\n    def __init__(self, engine): self.engine = engine\n    def speed(self): return self.engine.power() * 2\nprint(Ship(Engine()).speed())',['8','4','2'],'The ship requests power from its engine and doubles it.',18,
 '6|Create an engine and put it inside a ship. / 4|Remember the supplied engine. / 5|Ask the collaborator for power at call time.',
 'Write Lamp(cell). Its lit() returns whether the supplied cell.charge is above zero. Read the current value every time.','class Lamp:\n    pass','class Lamp:\n    def __init__(self, cell):\n        self.cell = cell\n    def lit(self):\n        return self.cell.charge > 0',probes([['lamp.lit()',true,'class Cell:\n    charge=3\nc=Cell()\nlamp=Lamp(c)'],['lamp.lit()',false,'c.charge=0']]),'Store the whole cell. Reading only the initial charge would go stale.')
 a('Inherit shared behavior','A specialized type can reuse a more general type’s behavior. Inheritance fits when each specialized object can stand in for its parent.',
 'The name in parentheses after a class name is its parent. Python looks there for missing methods.|Start with a small parent contract. Avoid inheritance when an object simply owns another object.',
 'class Vehicle:\n    def wheels(self): return @2@4@\nclass Bike(Vehicle):\n    pass\nprint(Bike().wheels())',['2','0','None'],'Bike inherits wheels without defining its own version.',4,
 '3|Declare the parent class. / 5|Call a method on Bike. / 2|Method lookup finds the implementation on Vehicle.',
 'Keep the supplied Animal. Define Dog as an Animal and inherit its rest method.','class Animal:\n    def rest(self): return "sleep"\n','class Animal:\n    def rest(self): return "sleep"\nclass Dog(Animal):\n    pass',probes([['isinstance(Dog(),Animal)',true],['Dog().rest()','sleep']]),'Put Animal in parentheses after Dog. Use pass for an empty body.')
 a('Override one operation','A child can specialize one method while using the other behavior supplied by its parent. Keep the meaning of inputs and outputs consistent.',
 'Give the method the same name. Python starts lookup on the actual object’s class.|A caller can ask either type the same question. Avoid changing the expected return type.',
 'class Pass:\n    def fee(self): return 6\nclass Youth(Pass):\n    def fee(self): return @3@2@\nprint(Youth().fee())',['3','6','9'],'The child provides its own fee, so the parent version is skipped.',2,
 '5|Ask Youth for a fee. / 4|This implementation is found first. / 2|Creating a regular Pass would still return six.',
 'Keep Pass.fee() at 6. Define FreePass as a subclass that returns 0 from fee.','class Pass:\n    def fee(self): return 6\n','class Pass:\n    def fee(self): return 6\nclass FreePass(Pass):\n    def fee(self): return 0',probes([['isinstance(FreePass(),Pass)',true],['FreePass().fee()',0],['Pass().fee()',6]]),'Override fee on the child only.')
 a('Polymorphism without type checks','Polymorphism lets one operation work with several kinds of object. In Python the shared method can be enough, even without a shared parent.',
 'Think about the capability the caller needs. Here every item offers price().|Loop over the objects and ask each one for its result. A new item can join without adding another branch.',
 'class A:\n    def price(self): return 4\nclass B:\n    def price(self): return @2@5@\nprint(sum(x.price() for x in [A(),B()]))',['6','4','2'],'A returns four and B returns two. The caller adds their answers.',9,
 '5|The generator visits two different objects. / 2|A supplies four. / 4|B supplies two. The caller needs no type comparisons.',
 'Write total(items). Add the result of price() for each object. Return 0 for an empty list.','def total(items):\n    pass','def total(items):\n    return sum(item.price() for item in items)',probes([['total([])',0],['total([A(),B(),A()])',10,'class A:\n    def price(self): return 2\nclass B:\n    def price(self): return 6'],['total([B()])',6]]),'Call the shared method once for each item.')
 a('Project · Cargo hold','Design a hold that enforces a weight limit, remembers its cargo and can report free capacity. Callers should not need to recalculate the limit themselves.',
 'Keep capacity and current load on each instance. Calculate remaining space from those values.|Check the proposed load before committing it. A rejected operation must leave the original state intact.',
 'class Hold:\n    def __init__(self, limit): self.limit = limit\n    def fits(self, weight): return weight <= self.limit\nprint(Hold(5).fits(@5@6@))',['True','False','5'],'An exact fit is allowed. A heavier item would exceed the limit.','False',
 '4|Construct a hold with capacity five. / 2|Remember its limit. / 3|Compare the requested weight against that limit.',
 'Build Hold(limit). free() reports space remaining. load(n) accepts only positive weights that fit, returning a boolean. Track successful loads independently for each hold.','class Hold:\n    def __init__(self, limit):\n        self.limit = limit\n','class Hold:\n    def __init__(self, limit):\n        self.limit = limit\n        self.used = 0\n    def free(self):\n        return self.limit - self.used\n    def load(self, n):\n        if n <= 0 or n > self.free():\n            return False\n        self.used += n\n        return True',probes([['a.free()',6,'a=Hold(6)\nb=Hold(8)'],['a.load(4)',true],['a.load(3)',false],['a.free()',2],['a.load(-1)',false],['a.load(0)',false],['a.load(2)',true],['a.free()',0],['b.free()',8]]),'Initialize used to zero. Call free() to decide whether to accept each load.')
}

function exercise(add){
 const a=make(add,'Python')
 return (title,why,read,code,choices,reason,practice,tour,goal,sig,body,pairs,hint,need)=>{
  const start='def '+sig+':\n    '
  a(title,why,read,code,choices,reason,practice,tour,goal,start+'pass',start+body.replaceAll('\n','\n    '),rows(sig.split('(')[0],pairs,need),hint)
 }
}
export function structures(add){
 const x=exercise(add)
 x('Lists and slices','A list keeps items in order. Use it when a position matters or when values can repeat.',
 'Index 0 holds the first item. A negative index counts from the end.|A slice such as ~a[1:3]~ copies entries from position 1 up to, but excluding, position 3.',
 'a = [4, 7, 2, 9]\nprint(a[1:@3@4@])',['[7, 2]','[4, 7]','[7, 2, 9]'],'Indices 1 and 2 are included. The end is excluded.','[7, 2, 9]',
 '1|Label positions zero through three. / 2|Start at seven. Stop just before nine.',
 'Return the first three entries as a new list. Shorter lists should work too.','preview(items)','return items[:3]',[[[[1,2,3,4]],[1,2,3]],[[['A']],['A']],[[[]],[]]],'Omit the start position to begin at zero.')
 x('Tuples as records','A coordinate has two positions whose meanings should stay fixed. A tuple groups values together and prevents assigning a replacement to one slot.',
 'Use commas to form a tuple. Assigning it to two names unpacks the values in order.|The order is a contract. Keep horizontal and vertical coordinates consistent.',
 'point = (@2@5@, 3)\nx, y = point\nprint(x + y)',['5','23','3'],'The first value becomes x and the second becomes y.',8,
 '1|Build a pair in horizontal, vertical order. / 2|Give each slot a meaningful name. / 3|Use those names in arithmetic.',
 'Accept x and y and return a tuple with y first and x second.','flip(x, y)','return (y, x)',[[[3,1],[1,3]],[[0,2],[2,0]]],'Use parentheses and a comma.','return\\s*\\(')
 x('Stacks and undo','When undoing edits, the newest change must be removed first. This order is called last in, first out.',
 'A Python list can act as a stack. ~append~ pushes a new value onto the end.|~pop()~ removes and returns the last entry. Check for an empty stack first.',
 'history = ["Map", "Bag"]\nhistory.append("@Tent@Rope@")\nprint(history.pop())',['Tent','Map','Bag'],'The most recent addition is the first one removed.','Rope',
 '1|Map is at the bottom and Bag is at the top. / 2|Tent becomes the new top. / 3|Remove Tent, revealing Bag.',
 'Copy the input into a stack. Return entries in reverse order by repeatedly popping until empty.','undo(items)','stack = items[:]\nresult = []\nwhile stack:\n    result.append(stack.pop())\nreturn result',[[[[1,2,3]],[3,2,1]],[[[]],[]],[[['A','B']],['B','A']]],'A nonempty list is true in a while condition.','\\.pop\\(')
 x('Queues and fairness','A queue processes the oldest request first. This is first in, first out, the order used by a checkout line.',
 'Append new items at the back. With a short list, ~pop(0)~ removes the person at the front.|Removing index zero shifts the later entries. For a busy production queue, a deque supports fast removal at the front.',
 'line = ["@Ada@Jo@", "Kai"]\nline.append("Pip")\nprint(line.pop(0))',['Ada','Kai','Pip'],'Pip joined last, so the person who was already first leaves next.','Jo',
 '1|Read the queue from the left. / 2|Pip joins on the right. / 3|Remove the person at position zero.',
 'Join newcomer to the end, serve one person from the front, then return the remaining list.','serve(line, newcomer)','q = line[:]\nq.append(newcomer)\nq.pop(0)\nreturn q',[[[['A','B'],'C'],['B','C']],[[[], 'X'],[]],[[['A'],'B'],['B']]],'Append first so even an initially empty line can serve someone.')
 x('Sets for membership','A guest list can contain repeated scans. A set stores each distinct value once, so it is useful when membership matters more than order.',
 'Construct a set with ~set(items)~. Use ~in~ to ask whether a value is present.|Calling len on the set counts different values. Do not depend on the order in which a set displays them.',
 'names = ["Jo","Kai","@Jo@Bo@"]\nprint(len(set(names)))',['2','3','1'],'Jo appears twice in the list but once in the set.',3,
 '1|Count three scans. / 2|Collapse duplicates, then count two names.',
 'Return the number of repeated scans beyond the first occurrence of each name.','repeats(names)','return len(names) - len(set(names))',[[[['A','A','A','B']],2],[[[]],0],[[['A','B']],0]],'Subtract the unique count from the total count.','set\\(')
 x('Dictionaries as indexes','A dictionary pairs a unique key with a value. A lookup by key usually needs less work than scanning a long list.',
 'Use ~table[key]~ for a known key. Use ~get(key, default)~ when a key may be missing.|Assigning the same key replaces its old value. Choose a stable key such as a record ID.',
 'prices = {"map": 5, "tent": 9}\nprint(prices.get("@map@rope@", 0))',['5','0','9'],'The key map is present, so its stored value wins.',0,
 '1|Pair each item name with a number. / 2|Look up map. An unknown name uses zero.',
 'Build a dictionary mapping every label to its length. Duplicate labels need one entry.','sizes(labels)','result = {}\nfor s in labels:\n    result[s] = len(s)\nreturn result',[[[['Jo','Kai','Jo']],{Jo:2,Kai:3}],[[[]],{}]],'Start with an empty dictionary and assign by label inside the loop.')
 x('Grids and coordinates','A board can be a list of rows. Each row is itself a list of cells. Changing the order of the two indices points to a different location.',
 'Read the row first, then the column. Both begin at zero.|The width is the length of a row. The height is the number of rows.',
 'board = [[1,2,3], [4,5,6]]\nprint(board[@1@0@][2])',['6','3','5'],'Row 1 is the second row. Column 2 is its last entry.',3,
 '1|The outer list holds two rows. / 2|Select the lower row and then its third cell.',
 'Return a list containing column col from every row. Assume the column exists in each row.','column(board, col)','return [row[col] for row in board]',[[[[[1,2],[3,4]],1],[2,4]],[[[],0],[]],[[[[9]],0],[9]]],'Loop over rows, taking the same index from each one.')
 x('Linked nodes','In a linked list each node carries a value and a reference to the next node. You can walk the chain without knowing its length first.',
 'Our nodes are dictionaries. The next field points to another node or None.|A traversal must advance on each pass. This lesson assumes no cycles.',
 'tail = {"value": @9@6@, "next": None}\nhead = {"value": 2, "next": tail}\nprint(head["next"]["value"])',['9','2','None'],'Following the link once brings you to the tail.',6,
 '1|The last node has no successor. / 2|The head keeps a link to that node. / 3|Follow the link before reading the value.',
 'Walk a chain and return all values in order. The final node in these tests has no next key. Use node.get("next") to get None at the end.','unroll(node)','result = []\nwhile node:\n    result.append(node["value"])\n    node = node.get("next")\nreturn result',[[[{value:1,next:{value:2}}],[1,2]],[[{}],[]],[[{value:4}],[4]]],'Use while node and advance after appending.')
 x('Trees and children','A tree organizes values under one root. Each node has children. A leaf is a node with no children.',
 'We store child nodes in a list. A recursive function can run the same operation on each child.|Count the current node once, then add the counts of its child trees. A leaf contributes one.',
 'def count(t):\n    return 1 + sum(count(c) for c in t)\nprint(count([[], @[]@[[]]@]))',['3','2','1'],'The outer list is the root. Its two empty children each contribute one.',4,
 '3|The root has two children. / 2|An empty child has no descendants and returns one. Add the root to get three.',
 'Each list represents one node. Return how many leaves the tree has. An empty list is a single leaf.','leaves(tree)','if not tree:\n    return 1\nreturn sum(leaves(c) for c in tree)',[[[[]],1],[[[[],[[],[]]]],3],[[[[[]]]],1]],'Count the current node only if it has no children.')
 x('Project · Route map','A graph describes connections that can branch or circle back. An adjacency list maps each place to its direct neighbors.',
 'A two-way link needs an entry in both directions. Create a list the first time you encounter each name.|Use ~setdefault(key, [])~ to obtain the existing list or create a new one. Append only when a neighbor is missing.',
 'graph = {}\ngraph.setdefault("A", []).append("@B@C@")\nprint(graph["A"][0])',['B','A','C'],'The first neighbor of A is B. This single line creates a directed link.','C',
 '1|No places exist yet. / 2|Create A’s list and add a destination. / 3|Read the first destination directly.',
 'Build a two-way adjacency dictionary from pairs of place names. Keep neighbor order, skip repeated neighbors and return {} for no links.','routes(edges)','graph = {}\nfor a,b in edges:\n    for src,dst in [(a,b),(b,a)]:\n        near = graph.setdefault(src, [])\n        if dst not in near:\n            near.append(dst)\nreturn graph',[[[[['A','B'],['A','C'],['B','A']]],{A:['B','C'],B:['A'],C:['A']}],[[[]],{}],[[[['X','Y']]],{X:['Y'],Y:['X']}]],'For each edge process (a,b) and (b,a). Use if dst not in near before appending.')
}
export function algorithms(add){
 const x=exercise(add)
 x('Linear search','An algorithm is a sequence of steps that solves a problem. A linear search checks entries one by one and works without sorted data.',
 'Use enumerate to get the position and value together. Return on the first match.|Return -1 only after the entire loop has failed. In the worst case a list of n items takes n checks, written O(n).',
 'def find(a, target):\n    for i,v in enumerate(a):\n        if v == target: return i\n    return -1\nprint(find([8,4,9], @4@7@))',['1','4','-1'],'The value four is at index one.',-1,
 '2|Try position zero first. / 3|Eight fails and four matches. Return its position. / 4|Only a missing target reaches this line.',
 'Return the first index matching target or -1 for no match. Use a loop.','locate(a, target)','for i,v in enumerate(a):\n    if v == target:\n        return i\nreturn -1',[[[[3,4,4],4],1],[[[],1],-1],[[[2],2],0],[[[1,2],3],-1]],'Place the failure return outside the loop.','for\\s|while\\s')
 x('Binary search','A sorted list lets you discard half the remaining candidates after comparing the middle item. That gives logarithmic growth, O(log n), in the number of comparisons.',
 'Track inclusive low and high indices. Integer division ~//~ finds a middle index.|For an ascending list, discard the middle and everything below it when its value is too small. Otherwise discard the upper part after checking equality.',
 'a = [2,4,6,8,10]\nmid = (0 + @4@2@) // 2\nprint(a[mid])',['6','2','4'],'The midpoint of indices zero and four is two. Its value is six.',4,
 '1|Sorted order makes elimination possible. / 2|Compute an index, not the average value. / 3|Read the middle entry before deciding which side to keep.',
 'Implement binary search on ascending, distinct numbers. Return the target index or -1. Use integer division and a shrinking interval.','binary(a, target)','lo, hi = 0, len(a)-1\nwhile lo <= hi:\n    mid = (lo+hi)//2\n    if a[mid] == target: return mid\n    if a[mid] < target: lo = mid+1\n    else: hi = mid-1\nreturn -1',[[[[1,3,5,7],7],3],[[[2,4,8],2],0],[[[1,5],2],-1],[[[],1],-1],[[[8],8],0]],'Keep the single remaining index in play with <=. Move past mid after a miss.','//')
 x('Frequency counting','Counting each value with a separate full scan can repeat a lot of work. A dictionary lets one pass update every count.',
 'Use the current value as a key and the number of sightings as its value.|Read a default of zero for a new key and add one. This uses extra space for the distinct keys.',
 'counts = {}\nfor c in "ba@a@b@":\n    counts[c] = counts.get(c,0)+1\nprint(counts["a"])',['2','1','3'],'The letter a appears twice in baa.',1,
 '1|Start without any counts. / 3|Each visit adds one to the matching key. / 4|Look up one completed count.',
 'Return the first character that occurs exactly once, or an empty string if none exists. Preserve original order.','unique(text)','counts = {}\nfor c in text:\n    counts[c] = counts.get(c,0)+1\nfor c in text:\n    if counts[c] == 1: return c\nreturn ""',[[['aabcb'],'c'],[['xyx'],'y'],[['aa'],''],[[''],'']],'Count first, then scan the original sequence a second time.')
 x('Two moving pointers','To find a pair with a given sum in a sorted list, start at opposite ends. Each comparison tells you which endpoint cannot work.',
 'When the sum is too small, move the left index right to increase it. When too large, move the right index left.|Stop when the indices meet. One entry cannot be used twice.',
 'a = [1,3,5,9]\nleft, right = @0@1@, 3\nprint(a[left]+a[right])',['10','12','9'],'The first and last values add to ten.',12,
 '2|Choose opposite ends. / 3|The current pair gives ten. For target twelve, increase the left index.',
 'Return True if two different positions in a sorted list sum to target. Otherwise return False.','pair(a, target)','i,j = 0,len(a)-1\nwhile i < j:\n    s = a[i]+a[j]\n    if s == target: return True\n    if s < target: i += 1\n    else: j -= 1\nreturn False',[[[[1,3,5,9],12],true],[[[3],6],false],[[[2,2],4],true],[[[1,3,7],6],false]],'Keep the indices separate with <.')
 x('A sliding window','To find the busiest consecutive hours, reuse the previous total. Two neighboring windows share most of their entries.',
 'Start by summing the first k entries. Each move adds the incoming entry and subtracts the outgoing one.|Remember the best total seen so far. Initializing it to the first sum also handles negative data.',
 'a = [2,5,@4@1@]\ns = a[0]+a[1]\ns += a[2]-a[0]\nprint(s)',['9','7','11'],'The new window contains five and four. Two has left the window.',6,
 '2|The first pair totals seven. / 3|Add four and remove two. / 4|Read the new total of nine.',
 'Return the largest sum of k consecutive values. Assume 1 <= k <= len(a).','best(a, k)','s = sum(a[:k])\nanswer = s\nfor i in range(k,len(a)):\n    s += a[i]-a[i-k]\n    answer = max(answer,s)\nreturn answer',[[[[2,5,4],2],9],[[[-4,-3,-8],2],-7],[[[2,1],2],3],[[[1,5,2],1],5]],'After each move, update the best result even if every sum is negative.')
 x('Insertion sort','Sort a list the way you might sort cards in your hand. Keep the left side in order and insert one new value at a time.',
 'Save the current value, then shift larger neighbors one place right. Put the saved value into the gap.|The already sorted part grows after each pass. Reverse order can require roughly n squared operations, written O(n²).',
 'a = [2,6,@4@3@]\nkey = a[2]\na[2] = a[1]\na[1] = key\nprint(a)',['[2, 4, 6]','[2, 6, 6]','[4, 2, 6]'],'Saving the key protects it from being overwritten by the shift.','[2, 3, 6]',
 '2|Hold the last item separately. / 3|Shift six right. / 4|Fill the opening with the saved value.',
 'Sort a copy of the list using insertion sort with a while loop. Return the ascending list.','insertion(a)','a = a[:]\nfor i in range(1,len(a)):\n    key,j = a[i],i\n    while j>0 and a[j-1]>key:\n        a[j] = a[j-1]\n        j -= 1\n    a[j] = key\nreturn a',[[[[4,1,2,1]],[1,1,2,4]],[[[]],[]],[[[3,2,1]],[1,2,3]],[[[-1,0]],[-1,0]]],'Guard j > 0 before reading the previous element.','while\\s')
 x('Recursion and base cases','A recursive function calls itself on a smaller problem. It must reach a case that returns without making another call.',
 'The base case gives an immediate answer. The recursive case reduces the input.|When the smallest call returns, the waiting calls finish in reverse order. Deep recursion uses stack space.',
 'def total(n):\n    if n == 0: return 0\n    return n + total(n-1)\nprint(total(@3@4@))',['6','3','0'],'The waiting additions become 3 + 2 + 1 + 0.',10,
 '4|Ask for the total through three. / 3|Reduce n by one each time. / 2|Zero ends the calls, and the sums unwind.',
 'Implement factorial for nonnegative integers. Return 1 for zero. Otherwise multiply n by factorial(n-1).','factorial(n)','if n == 0: return 1\nreturn n * factorial(n-1)',[[[0],1],[[1],1],[[5],120]],'Use multiplication when combining answers.','return[^\\n]*factorial\\(')
 x('Reuse earlier answers','When a large problem overlaps with smaller ones, storing completed answers avoids repeating work. This is the idea behind dynamic programming.',
 'If each move climbs one or two steps, the last move came from one of the previous two positions.|Keep only the previous two counts. Python evaluates both right-hand values before assigning either name.',
 'a,b = 1,1\nfor i in range(@3@4@):\n    a,b = b,a+b\nprint(b)',['5','3','8'],'The second value advances through 2, 3 and 5.',8,
 '1|There is one way to climb zero steps and one way to climb one. / 3|Keep the newer answer and compute the next one. / 4|After three updates this is the count for four steps.',
 'Count ways to climb n stairs with moves of one or two. There is one way to climb zero stairs.','ways(n)','a,b = 1,1\nfor i in range(n):\n    a,b = b,a+b\nreturn a',[[[0],1],[[2],2],[[4],5],[[10],89]],'After n updates the first variable holds the answer for n.')
 x('Explore a graph by layers','Breadth-first search visits places one connection away before visiting places two away. A queue preserves this ordering.',
 'Start with the origin in a queue. Append newly discovered neighbors behind the waiting places.|Mark each neighbor seen when adding it to the queue. Otherwise a cycle can keep adding the same place.',
 'q = ["A"]\nq.extend(["B","C"])\nprint(q.pop(@0@1@))',['A','B','C'],'The origin was first in line. Queue order gives nearer places priority.','B',
 '1|Start at A. / 2|Append both neighbors in order. / 3|A queue removes index zero.',
 'Return the visit order for a graph dictionary starting at start. Use breadth-first order, respect neighbor order and visit each node once.','visit(graph, start)','q = [start]\nseen = {start}\nfor node in q:\n    for nxt in graph.get(node,[]):\n        if nxt not in seen:\n            seen.add(nxt)\n            q.append(nxt)\nreturn q',[[[{A:['B','C'],B:['D'],C:['A'],D:[]},'A'],['A','B','C','D']],[[{},'X'],['X']],[[{A:['B','B'],B:['A']},'A'],['A','B']]],'A growing Python list can serve as a queue when you visit each entry from left to right.')
 x('Project · Shortest route','Find the smallest number of hops between stations. When every link has the same cost, the first visit by breadth-first search has the fewest hops.',
 'Queue pairs containing a node and its distance from the start. A neighbor gets the current distance plus one.|Return as soon as you reach the goal. If the queue runs out first, the goal is unreachable.',
 'q = [("A",0)]\nnode,d = q[0]\nq.append(("B",d+@1@2@))\nprint(q[1][1])',['1','0','2'],'A single edge increases the distance by one.',2,
 '1|Start with distance zero. / 2|Unpack node and distance. / 3|Add the neighbor with an updated distance.',
 'Write hops(graph,start,goal). Follow directed links. Return 0 for the same station and -1 for unreachable destinations. Handle cycles.','hops(graph, start, goal)','q = [(start,0)]\nseen = {start}\nfor node,d in q:\n    if node == goal: return d\n    for nxt in graph.get(node,[]):\n        if nxt not in seen:\n            seen.add(nxt)\n            q.append((nxt,d+1))\nreturn -1',[[[{A:['B','C'],B:['D'],C:['E'],D:['E']},'A','E'],2],[[{A:['B'],B:['A']},'A','Z'],-1],[[{},'A','A'],0],[[{A:['B']},'A','B'],1]],'Mark stations as soon as you enqueue them. Each pair must carry its own distance.')
}


// Each exercise runs learner code and a separate suite of behavior checks.
const tracks = [];
function lab(title, brief, explain, tip, lesson, p, j, checks) {
  const pair = (x, y) => ({ Python: x, JavaScript: y });
  const [p0, p1, pe] = p,
    [j0, j1, je] = j;
  tracks.push({
    title,
    brief,
    explain,
    tip,
    lesson,
    lab: true,
    n: 4,
    gems: [1, 2, 3],
    gaps: [],
    start: pair(p0, j0),
    answer: pair(p1, j1),
    example: pair(pe, je),
    checks,
  });
}
lab(
  "One Source of Truth",
  "Finish ~points(count)~. Each crystal earns 10 XP. Reuse that function to calculate the combined reward for two bags in ~total~.",
  "When the same formula appears twice, changing a rule can leave one copy outdated. Define the calculation once. The caller passes each bag to it and adds the two results.",
  "Return count multiplied by 10. In total, call points on each argument. We also test a different reward rule.",
  "You separated the reward rule from the way two bags are combined. If the points change, there is just one place to edit.",
  [
    `def points(count):
    return 0

def total(a, b):
    return a * 10 + b * 10`,
    `def points(count):
    return count * 10

def total(a, b):
    return points(a) + points(b)`,
    `def double(n):
    return n * 2

def pair(x, y):
    return double(x) + double(y)`,
  ],
  [
    `function points(count) {
    return 0;
}
function total(a, b) {
    return a * 10 + b * 10;
}`,
    `function points(count) {
    return count * 10;
}
function total(a, b) {
    return points(a) + points(b);
}`,
    `function double(n) {
    return n * 2;
}
function pair(x, y) {
    return double(x) + double(y);
}`,
  ],
  [
    ["Empty bag", "points(0)", 0],
    ["Three crystals", "points(3)", 30],
    ["Two bags", "total(2, 3)", 50],
    [
      "New reward rule",
      "total(2, 4)",
      24,
      "def points(n):\n    return n * 4",
      "points = n => n * 4;",
      "Call points for both bags instead of copying the formula.",
    ],
  ],
);
lab(
  "Meet the Class",
  "Build a ~Bot~ with a ~name~ and ~energy~. Store the supplied name on each bot. Every new bot starts with **3** energy.",
  "A class describes how to create objects. Each object is an instance. The constructor runs once for each new bot. Python calls the current instance self. JavaScript calls it this.",
  "Replace the fixed name with the name parameter. Set the second field to 3. The tests create both Byte and Echo.",
  "Constructors give each instance a valid starting state. The same class can make many robots with different names.",
  [
    `class Bot:
    def __init__(self, name):
        self.name = ""
        self.energy = 0`,
    `class Bot:
    def __init__(self, name):
        self.name = name
        self.energy = 3`,
    `class Lamp:
    def __init__(self, color):
        self.color = color

lamp = Lamp("blue")
print(lamp.color)  # blue`,
  ],
  [
    `class Bot {
    constructor(name) {
        this.name = "";
        this.energy = 0;
    }
}`,
    `class Bot {
    constructor(name) {
        this.name = name;
        this.energy = 3;
    }
}`,
    `class Lamp {
    constructor(color) {
        this.color = color;
    }
}
const lamp = new Lamp("blue");
console.log(lamp.color);`,
  ],
  [
    [
      "First bot",
      "byte.name",
      "Byte",
      'byte = Bot("Byte")\necho = Bot("Echo")',
      'const byte = new Bot("Byte"), echo = new Bot("Echo");',
    ],
    ["Second bot", "echo.name", "Echo"],
    ["Starting energy", "byte.energy", 3],
    ["Second battery", "echo.energy", 3],
  ],
);
lab(
  "Two Backpacks",
  "Complete ~Bag.add(amount)~. Add the amount to that bag’s running ~count~. Two bags must keep separate totals.",
  "A method is a function that belongs to a class. It can read and change the fields on one instance. Assigning the amount directly would forget what the bag already held.",
  "Use += to add to self.count in Python or this.count in JavaScript. Leave the constructor intact.",
  "Each bag owns its count. Adding crystals to one instance leaves the other unchanged.",
  [
    `class Bag:
    def __init__(self):
        self.count = 0

    def add(self, amount):
        self.count = amount`,
    `class Bag:
    def __init__(self):
        self.count = 0

    def add(self, amount):
        self.count += amount`,
    `# Keep a running total
score = 2
score += 3
print(score)  # 5`,
  ],
  [
    `class Bag {
    constructor() { this.count = 0; }
    add(amount) {
        this.count = amount;
    }
}`,
    `class Bag {
    constructor() { this.count = 0; }
    add(amount) {
        this.count += amount;
    }
}`,
    `let score = 2;
score += 3;
console.log(score); // 5`,
  ],
  [
    [
      "Add 2 to A",
      "a.count",
      2,
      "a = Bag()\nb = Bag()\na.add(2)",
      "const a = new Bag(), b = new Bag(); a.add(2);",
    ],
    [
      "Add 3 more to A",
      "a.count",
      5,
      "a.add(3)",
      "a.add(3);",
      "An assignment replaced the old count. Accumulate the amount.",
    ],
    ["B stays empty", "b.count", 0],
    ["B collects 7", "b.count", 7, "b.add(7)", "b.add(7);"],
    ["A stays independent", "a.count", 5],
  ],
);
lab(
  "Protect the Battery",
  "Make ~spend(cost)~ return false for costs below 1 or above the remaining charge. Otherwise deduct the cost and return true.",
  "Encapsulation means the battery controls how its charge changes. A guard clause returns early for invalid input. It must run before you change the charge.",
  "Reject both invalid cases with or in Python or || in JavaScript. An exact payment is valid. Use > instead of >= for the upper limit.",
  "Keeping validation beside the update protects every caller from overspending or accidentally adding charge.",
  [
    `class Battery:
    def __init__(self, charge):
        self.charge = charge

    def spend(self, cost):
        self.charge -= cost
        return True`,
    `class Battery:
    def __init__(self, charge):
        self.charge = charge

    def spend(self, cost):
        if cost < 1 or cost > self.charge:
            return False
        self.charge -= cost
        return True`,
    `def allowed(age):
    if age < 1 or age > 10:
        return False
    return True`,
  ],
  [
    `class Battery {
    constructor(charge) { this.charge = charge; }
    spend(cost) {
        this.charge -= cost;
        return true;
    }
}`,
    `class Battery {
    constructor(charge) { this.charge = charge; }
    spend(cost) {
        if (cost < 1 || cost > this.charge) {
            return false;
        }
        this.charge -= cost;
        return true;
    }
}`,
    `function allowed(age) {
    if (age < 1 || age > 10) return false;
    return true;
}`,
  ],
  [
    [
      "Spend 2 of 5",
      "cell.spend(2)",
      true,
      "cell = Battery(5)",
      "const cell = new Battery(5);",
    ],
    ["Over budget", "cell.spend(4)", false],
    ["Negative cost", "cell.spend(-1)", false],
    ["Zero cost", "cell.spend(0)", false],
    ["Charge preserved", "cell.charge", 3],
    ["Spend exact balance", "cell.spend(3)", true],
    ["Final charge", "cell.charge", 0],
  ],
);
lab(
  "Plug In a Power Cell",
  "Complete ~Rover.jump()~. Ask the supplied ~cell~ to ~spend(2)~ and return its answer. The rover must work with different cells.",
  "Composition means one object uses another to do part of its job. A rover has a power cell. The cell decides whether it can pay for a jump. The rover only needs to know the price.",
  "Call spend on the cell stored in the constructor. Return that result directly. Avoid checking a charge field yourself.",
  "The rover relies on a small public operation. A different power cell can replace the original without changing jump.",
  [
    `class Rover:
    def __init__(self, cell):
        self.cell = cell

    def jump(self):
        return True`,
    `class Rover:
    def __init__(self, cell):
        self.cell = cell

    def jump(self):
        return self.cell.spend(2)`,
    `# A door asks its lock for a decision.
def open_door(self):
    return self.lock.unlock()`,
  ],
  [
    `class Rover {
    constructor(cell) { this.cell = cell; }
    jump() { return true; }
}`,
    `class Rover {
    constructor(cell) { this.cell = cell; }
    jump() {
        return this.cell.spend(2);
    }
}`,
    `class Door {
    constructor(lock) { this.lock = lock; }
    open() { return this.lock.unlock(); }
}`,
  ],
  [
    [
      "Powered jump",
      "rover.jump()",
      true,
      "class Cell:\n    def __init__(self, ok):\n        self.ok = ok\n        self.paid = 0\n    def spend(self, n):\n        self.paid += n\n        return self.ok\ncell = Cell(True)\nrover = Rover(cell)",
      "class Cell {constructor(ok){this.ok=ok;this.paid=0} spend(n){this.paid+=n;return this.ok}} const cell = new Cell(true), rover = new Rover(cell);",
    ],
    ["Cost sent to cell", "cell.paid", 2],
    [
      "Empty cell",
      "empty.jump()",
      false,
      "empty = Rover(Cell(False))",
      "const empty = new Rover(new Cell(false));",
    ],
  ],
);
lab(
  "One Team, Many Skills",
  "Finish ~travel(team)~. Loop through the team and return the sum of each member’s ~stride()~. A new type of robot can join at any time.",
  "Polymorphism lets different objects respond to the same method call in different ways. Walkers return 1. Jumpers return 2. Ask each member how far it travels. No list of robot types is needed.",
  "Start at zero. Inside the loop add the result of member.stride(). Return the total after the loop so every member contributes.",
  "You built a function that accepts new behaviors without new branches. Small methods, owned state and clear interfaces keep changes local.",
  [
    `def travel(team):
    total = 0
    for member in team:
        total += 1
    return total`,
    `def travel(team):
    total = 0
    for member in team:
        total += member.stride()
    return total`,
    `class Jumper:
    def stride(self):
        return 2

print(Jumper().stride())  # 2`,
  ],
  [
    `function travel(team) {
    let total = 0;
    for (const member of team) {
        total += 1;
    }
    return total;
}`,
    `function travel(team) {
    let total = 0;
    for (const member of team) {
        total += member.stride();
    }
    return total;
}`,
    `class Jumper {
    stride() { return 2; }
}
console.log(new Jumper().stride());`,
  ],
  [
    [
      "Empty team",
      "travel([])",
      0,
      "class Walker:\n    def stride(self): return 1\nclass Jumper:\n    def stride(self): return 2\nclass Glider:\n    def stride(self): return 5\nw = Walker()\nj = Jumper()\ng = Glider()",
      "const w={stride:()=>1}, j={stride:()=>2}, g={stride:()=>5};",
    ],
    ["Walker and jumper", "travel([w, j])", 3],
    ["Glider joins", "travel([j, g, w])", 8],
    ["Two gliders", "travel([g, g])", 10],
  ],
);
export default tracks;

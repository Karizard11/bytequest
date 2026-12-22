export function luaOpening(L){
  L("Trigger a treasure drop", "Give the player immediate feedback when a chest opens.",
    "print sends a message to the game log. Put text in quotes.", "Two dots join strings. Keep the space inside the first string.",
    "print(\"Loot \" .. \"@Emerald@Crown@\")", "Loot Emerald", "Loot Crown", "Lua joins both pieces before printing one reward message.",
    "Join Loot and Pearl with two dots and a space in the result.", "«print(\"Loot \" .. \"Pearl\")»", "Loot Pearl", "\\.\\.")
  L("Name the explorer", "Each scene can keep its own player name.",
    "local declares a name for use in this block of code.", "Read the name without quotes to insert its value into the story.",
    "local hero = \"@Luna@Rin@\"\nprint(hero .. \" dives\")", "Luna dives", "Rin dives", "The verb stays in the script while the hero changes.",
    "Display the hero name followed by a space and jumps.", "local hero = \"Pip\"\n«print(hero .. \" jumps\")»", "Pip jumps", "\\.\\.", [["\"Ash\"", "Ash jumps"]])
  L("Collect scattered coins", "A pickup event changes a running balance.",
    "Store the number of coins without quotes.", "Read coins on the right, add the pickup and save the result on the left.",
    "local coins = 7\ncoins = coins + @5@1@\nprint(coins)", "12", "8", "The old seven coins stay in the purse and five more arrive.",
    "Add nine coins to the purse and keep the new balance.", "local coins = 4\n«coins = coins + 9»\nprint(coins)", "13", "\\+", [["0", "9"]])
  L("Open the inventory", "Tables can hold a sequence of treasures.",
    "Braces enclose the list. Lua sequences start at one.", "A number in brackets selects the corresponding entry.",
    "local bag = {\"shell\", \"ruby\"}\nprint(bag[@1@2@])", "shell", "ruby", "Slot one holds the shell. The ruby occupies slot two.",
    "Show the third item in bag using its position.", "local bag = {\"key\", \"orb\", \"map\"}\n«print(bag[3])»", "map", "bag\\s*\\[", [["{\"hat\", \"bow\", \"axe\"}", "axe"]])
  L("Count occupied slots", "Show how many treasures a player carries.",
    "Keep sequence entries consecutive without gaps.", "The # operator gives the length of this sequence.",
    "local bag = {\"gem\", @\"orb\"@\"orb\", \"rod\"@}\nprint(#bag)", "2", "3", "The new item extends the sequence by one slot.",
    "Use the length operator to display the number of items.", "local bag = {\"ring\"}\n«print(#bag)»", "1", "#bag", [["{}", "0"]])
  L("Store a hero record", "Named fields let the game keep health and identity together.",
    "Inside a table, name each field before its equals sign.", "Dot notation reads a field by name.",
    "local hero = {name = \"Jo\", hp = 12}\nprint(hero.@hp@name@)", "12", "Jo", "The hp field stores a number. The name field stores text.",
    "Display the hero’s hp with dot notation.", "local hero = {name = \"Lux\", hp = 18}\n«print(hero.hp)»", "18", "\\.hp", [["{hp = 7}", "7"]])
  L("Take trap damage", "Update health when the hero steps on a trap.",
    "Read the current hp before applying damage.", "Assign the subtraction result to the same field. Other fields stay intact.",
    "local hero = {hp = 20}\nhero.hp = hero.hp - @6@9@\nprint(hero.hp)", "14", "11", "The trap removes six health from twenty.",
    "Remove four health from hero.hp and keep the result.", "local hero = {hp = 15}\n«hero.hp = hero.hp - 4»\nprint(hero.hp)", "11", "-", [["{hp = 10}", "6"]])
  L("Unlock the chest", "A game rule decides which message to show.",
    "The comparison >= includes the required number of keys.", "if and then start the success branch. else handles failure and end closes the rule.",
    "local keys = @1@0@\nif keys >= 1 then\n  print(\"Unlock\")\nelse\n  print(\"Locked\")\nend", "Unlock", "Locked", "One key meets the requirement so the lock opens.",
    "Print Enter for two or more keys and Search otherwise.", "local keys = 2\n«if keys >= 2 then\n  print(\"Enter\")\nelse\n  print(\"Search\")\nend»", "Enter", "if", [["1", "Search"]])
  L("Require two abilities", "Only a living hero with a torch can explore the cave.",
    "Use true and false to store a yes or no state.", "and requires both the health test and the torch flag to succeed.",
    "local hero = {hp = 3, torch = @true@false@}\nprint(hero.hp > 0 and hero.torch)", "true", "false", "Positive health passes the first test. Losing the torch blocks entry.",
    "Report whether the hero has positive hp and a key.", "local hero = {hp = 2, key = true}\n«print(hero.hp > 0 and hero.key)»", "true", "and", [["{hp = 0, key = true}", "false"], ["{hp = 4, key = true}", "true"]])
  L("Catch missing rewards", "A chest may have no reward field at all.",
    "Reading an absent field gives nil.", "or supplies a fallback when the first value is nil or false.",
    "local chest = {loot = @\"gold\"@nil@}\nprint(chest.loot or \"dust\")", "gold", "dust", "The chest supplies gold until the field goes missing.",
    "Print chest.prize or the word sand when it is missing.", "local chest = {}\n«print(chest.prize or \"sand\")»", "sand", "or", [["{prize = \"gem\"}", "gem"], ["{prize = \"sand\"}", "sand"]])
  L("Queue a new drop", "A pickup should extend the inventory in order.",
    "table.insert accepts the destination table followed by a value.", "Without a position it adds the item at the end.",
    "local bag = {\"axe\"}\ntable.insert(bag, \"@ring@wand@\")\nprint(bag[2])", "ring", "wand", "The axe stays first and the new drop occupies slot two.",
    "Append a bell with table.insert. The log shows the last item and bag size.", "local bag = {\"rope\"}\n«table.insert(bag, \"bell\")»\nprint(bag[#bag] .. #bag)", "bell2", "\\.insert", [["{}", "bell1"], ["{\"key\"}", "bell2"]])
  L("Total the treasure", "Calculate the value of every pickup in a row.",
    "ipairs visits consecutive positions starting at one. The underscore ignores the index.", "The for loop runs its body once per value between do and end.",
    "local loot = {8, @3@7@}\nlocal sum = 0\nfor _, v in ipairs(loot) do\n  sum = sum + v\nend\nprint(sum)", "11", "15", "The running sum reaches eight and then eleven.",
    "Add every loot value to sum with ipairs.", "local loot = {1, 5, 9}\nlocal sum = 0\n«for _, v in ipairs(loot) do\n  sum = sum + v\nend»\nprint(sum)", "15", "ipairs", [["{}", "0"]])
  L("Script a potion", "A function packages a rule for reuse across scenes.",
    "A local function gives a name to an action. The parameter receives the supplied hp.", "return sends the new number back to the caller.",
    "local function heal(hp)\n  return hp + @5@8@\nend\nprint(heal(10))", "15", "18", "Calling heal with ten adds the potion strength once.",
    "Complete heal so a potion restores six hp.", "local hero = {hp = 7}\nlocal function heal(value)\n  «return value + 6»\nend\nprint(heal(hero.hp))", "13", "return", [["{hp = 2}", "8"], ["{hp = 7, key = true}", "13"]])
  L("Respond to a pickup", "Event names let one script handle different player actions.",
    "Use == to compare an event with the expected text.", "An early return finishes the function when the event matches.",
    "local function prize(event)\n  if event == \"coin\" then return 10 end\n  return 0\nend\nprint(prize(\"@coin@step@\"))", "10", "0", "A coin earns ten. A step reaches the zero fallback.",
    "Return 50 for a ruby event and zero for every other event.", "local event = \"ruby\"\nlocal function prize(kind)\n  «if kind == \"ruby\" then return 50 end\n  return 0»\nend\nprint(prize(event))", "50", "==", [["\"miss\"", "0"]])
  L("Milestone · Treasure escape", "Combine a player record with an exit event.",
    "The exit reads two fields from one hero table.", "Check both requirements before joining the name to the victory message.",
    "local hero = {name = \"Jo\", hp = 5, gems = @3@1@}\nif hero.hp > 0 and hero.gems >= 3 then\n  print(hero.name .. \" wins\")\nelse\n  print(\"Explore\")\nend", "Jo wins", "Explore", "Jo survives and carries all three gems, so the victory branch runs.",
    "If hp is positive and gems reach five, display the name followed by a space and escapes. Otherwise print Stay.", "local hero = {name = \"Zee\", hp = 2, gems = 5}\n«if hero.hp > 0 and hero.gems >= 5 then\n  print(hero.name .. \" escapes\")\nelse\n  print(\"Stay\")\nend»", "Zee escapes", "and", [["{name = \"Sam\", hp = 0, gems = 5}", "Stay"]])
}

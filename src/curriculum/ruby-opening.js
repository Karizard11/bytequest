export function rubyOpening(L){
  L("Call the home team", "The scoreboard needs a chant that follows the team name.",
    "A lowercase name stores text. puts writes one line.", "Inside double quotes, Ruby replaces #{team} with the value of team.",
    "team = \"@Otters@Owls@\"\nputs \"Go #{team}!\"", "Go Otters!", "Go Owls!", "The team name fills the gap while the exclamation mark stays in place.",
    "Use interpolation to print Team followed by a space and the team name.", "team = \"Foxes\"\n«puts \"Team #{team}\"»", "Team Foxes", "puts", [["\"Rays\"", "Team Rays"]])
  L("Shout a player name", "Make the captain stand out on the display.",
    "A dot sends a message to an object.", "upcase returns a capitalised copy of the text.",
    "captain = \"@Mia@Ali@\"\nputs captain.upcase", "MIA", "ALI", "Every letter appears in uppercase in the announcement.",
    "Display the player name in uppercase.", "player = \"Luna\"\n«puts player.upcase»", "LUNA", "\\.upcase", [["\"Joy\"", "JOY"]])
  L("Award a goal", "Each goal adds to a running score.",
    "An integer is a whole number written without quotes.", "The += update keeps the previous score and adds the new points.",
    "score = 10\nscore += @3@6@\nputs \"Home #{score}\"", "Home 13", "Home 16", "A three-point play takes the home side from ten to thirteen.",
    "Add seven to score before the announcer reads it.", "score = 4\n«score += 7»\nputs score", "11", "\\+=", [["1", "8"]])
  L("Repeat a cheer", "Use a block to repeat the same scoreboard action.",
    "Start with an empty string for the chant.", "times runs the instructions between braces. The << operator appends text.",
    "chant = \"\"\n@3@2@.times { chant << \"Go!\" }\nputs chant", "Go!Go!Go!", "Go!Go!", "Each pass adds another Go! to the end.",
    "Use times to append four stars to the banner.", "banner = \"\"\n«4.times { banner << \"*\" }»\nputs banner", "****", "\\.times", [["\"A\"", "A****"]])
  L("Label the round", "Use a symbol for a fixed match state.",
    "A colon before a name creates a Ruby symbol.", "puts displays the symbol name without its colon.",
    "phase = :@open@closed@\nputs phase", "open", "closed", "The opening state is represented by one reusable name.",
    "Store the symbol :halftime in phase.", "«phase = :halftime»\nputs phase", "halftime", ":halftime")
  L("Test the match state", "The clock should run only during play.",
    "Two equals signs test equality.", "Compare symbols directly to get true or false.",
    "phase = :@open@break@\nputs phase == :open", "true", "false", "The first state matches the expected symbol exactly.",
    "Print whether phase equals the symbol :final.", "phase = :final\n«puts phase == :final»", "true", "==", [[":open", "false"]])
  L("Choose the winning banner", "A scoreboard has a different message for each result.",
    "An if expression chooses a branch using a comparison.", "Ruby closes the choice with end. The chosen branch supplies its value.",
    "score = @12@8@\nlabel = if score >= 10\n  \"Win\"\nelse\n  \"Play\"\nend\nputs label", "Win", "Play", "Twelve clears the ten-point threshold so the board shows Win.",
    "Use if and else to print Lead above five points and Chase otherwise.", "score = 5\n«if score > 5\n  puts \"Lead\"\nelse\n  puts \"Chase\"\nend»", "Chase", "if", [["6", "Lead"]])
  L("Line up the team", "Keep player names in batting order.",
    "An array holds items inside square brackets.", "first reads the opening name and last reads the final one.",
    "players = [\"Bea\", \"Rio\"]\nputs players.@first@last@", "Bea", "Rio", "Bea appears first in the lineup. Rio closes it.",
    "Display the last player with last.", "players = [\"Bo\", \"Jo\", \"Kai\"]\n«puts players.last»", "Kai", "\\.last", [["[\"Max\"]", "Max"]])
  L("Count starters", "Check roster size before kickoff.",
    "An array may contain any number of names.", "length reports how many entries are present.",
    "team = [\"Jo\", @\"Li\"@\"Li\", \"Al\"@]\nputs team.length", "2", "3", "Adding a third player increases the length by one.",
    "Use length to show the number of substitutes.", "subs = [\"Pia\"]\n«puts subs.length»", "1", "\\.length", [["[]", "0"], ["[\"Kit\"]", "1"]])
  L("Visit every round", "A Ruby block can use a different score on each pass.",
    "each visits all entries in order.", "Vertical bars name the current value. Add it to the total outside the block.",
    "rounds = [6, @4@2@]\ntotal = 0\nrounds.each { |points| total += points }\nputs total", "10", "8", "The first pass adds six and the next adds four.",
    "Use each to accumulate every round in total.", "rounds = [2, 5, 8]\ntotal = 0\n«rounds.each { |n| total += n }»\nputs total", "15", "\\.each", [["[]", "0"], ["[15]", "15"]])
  L("File a player card", "A hash groups named details about one athlete.",
    "The label syntax name: creates a symbol key.", "Read a value by placing its symbol in brackets.",
    "card = {name: \"Milo\", goals: 4}\nputs card[:@name@goals@]", "Milo", "4", "The name key returns text. The goals key returns the count.",
    "Look up the assists count by its symbol key.", "card = {name: \"Jo\", assists: 6}\n«puts card[:assists]»", "6", ":assists", [["{assists: 3}", "3"], ["{assists: 6}", "6"]])
  L("Update the home tally", "Two sides share one scoreboard hash.",
    "Each team has its own symbol key.", "Updating one entry leaves the other side unchanged.",
    "board = {home: 2, away: 1}\nboard[:home] += @1@3@\nputs board[:home]", "3", "5", "The home team gains a goal while away stays on one.",
    "Award the away side two more goals.", "board = {home: 5, away: 1}\n«board[:away] += 2»\nputs board[:away]", "3", "\\+=", [["{away: 6}", "8"]])
  L("Fill a missing score", "A new team may have no saved result.",
    "fetch looks for the requested key in a hash.", "The second argument supplies a default if that key is absent.",
    "scores = {red: 9}\nputs scores.fetch(:@red@blue@, 0)", "9", "0", "Red already has a score. Blue uses the starting value.",
    "Fetch the gold score with a default of zero.", "scores = {gold: 7}\n«puts scores.fetch(:gold, 0)»", "7", "\\.fetch", [["{}", "0"], ["{gold: 0}", "0"]])
  L("Select finalists", "Keep only teams that reach a cutoff.",
    "select runs a block for each score.", "A true result keeps the original score. Count the survivors with length.",
    "scores = [4, 7, 9]\nfinalists = scores.select { |n| n >= @7@9@ }\nputs finalists.length", "2", "1", "Seven and nine meet the first cutoff. Only nine meets the next.",
    "Use select and length to count scores of ten or more.", "scores = [10, 12, 6]\n«puts scores.select { |n| n >= 10 }.length»", "2", "\\.select", [["[1, 3]", "0"]])
  L("Milestone · Announce the result", "Turn a collection of match records into one team report.",
    "Each block receives a hash with a points field.", "Use the symbol key to read each contribution before interpolating the total.",
    "rounds = [{points: 3}, {points: @7@9@}]\ntotal = 0\nrounds.each { |r| total += r[:points] }\nputs \"Total #{total}\"", "Total 10", "Total 12", "The two records contribute three and seven points to the final announcement.",
    "Sum the goals in every record with each. Print Goals and the total on one line.", "rounds = [{goals: 2}, {goals: 4}]\ntotal = 0\n«rounds.each { |r| total += r[:goals] }\nputs \"Goals #{total}\"»", "Goals 6", "\\.each", [["[{goals: 9}]", "Goals 9"]])
}

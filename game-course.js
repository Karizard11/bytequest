// Each exercise keeps a complete example, a one-input experiment and a distinct rule to build.
export function gameDesign(add){
 let group
 function design(title,why,read,name,args,rule,call,choices,because,changed,goal,solution,rows,hint,studio){
  const fn=body=>`function ${name}(${args}) {\n  ${body}\n}`
  const answer=expr=>fn('return '+expr+';')
  const [first,next,other]=choices.map(String)
  const source=answer(rule)+'\nconsole.log('+name+'('+call+'));'
  add(title,why,read,source,[first,next,other],because,{output:next,hint:changed},goal,fn(''),answer(solution),
    {expr:name,rows,hint},{
      group,lang:'JavaScript',studio,changed,contrast:hint,
      tour:'1|'+read.split('|')[0].replaceAll('~','')+' / 2|'+read.split('|')[1].replaceAll('~','')+' / 4|'+because
    })
 }
 const yes=[true,false,'undefined'],no=[false,true,'undefined']
 group='The player loop'
 design('One action, one consequence',
 'A core loop is what the player keeps doing. In ByteQuest you predict, run code and use the result to decide what to try next.',
 'Start with a smaller loop. Step onto a crystal, collect it, then look for the next one. The saved count is part of the game’s state.|A ~function~ names a reusable rule. Here ~count~ is the number before the pickup. ~return~ gives the new count back. The last line prints it.',
 'collect','count','count + 1','@0@2@',[1,3,2],
 'Start with zero and add one for this pickup. The result is the number to show on the counter.',
 'Two previous pickups plus this one make three. The same rule works at any point in the loop.',
 'Design a double crystal. Return the new count after adding two to the incoming count. Keep the function name and put a return statement between the braces.',
 'count + 2',[[[0],2],[[1],3],[[7],9]],'Use count in your calculation. A fixed answer would only work for one starting count.',
 'Collect a crystal and walk back over it. Why should the second visit leave the counter alone?')
 design('A goal you can see',
 'A visible goal tells players what to work toward. Each ByteQuest lesson has three stages and lights the portal after all three.',
 'An unlock rule answers a yes or no question. ~>=~ means at least. A comparison returns ~true~ or ~false~, called a Boolean.|Test the exact threshold. A strict ~>~ would leave a player with exactly three crystals staring at a locked exit.',
 'unlocked','found','found >= 3','@2@3@',no,'Two is below three, so the exit stays locked.','Three is enough. The gate should light up on this pickup.',
 'Return true when the new bonus room has at least five crystals collected. Return false otherwise.',
 'found >= 5',[[[4],false],[[5],true],[[6],true]],'Try the value exactly at the goal as well as one below it.',
 'Set the goal to one and then three. Which parts of the map become optional?')
 design('Feedback the player can use',
 'A locked door is easier to understand when it tells you what is missing. The message can change after each pickup.',
 'Subtract the number already found from the target. ~Math.max~ chooses the larger number inside its parentheses.|Use zero as a floor. Finding an extra crystal should never produce a request to find a negative number.',
 'missing','found','Math.max(0, 3 - found)','@1@4@',[2,0,-1],'Three required minus one found leaves two to find.','Four exceeds the target. The floor turns minus one into zero.',
 'Return how many more pickups a six-crystal vault needs. Extra pickups still give a result of zero.',
 'Math.max(0, 6 - found)',[[[0],6],[[4],2],[[6],0],[[9],0]],'Subtract found from the goal first, then keep the larger of that difference and zero.',
 'Walk onto the portal early. Read its message, then predict what it will say after the next pickup.')
 design('Choices with a cost',
 'A detour is a decision when it uses something scarce. A limited number of moves makes the short route valuable.',
 'Two parameters let a rule depend on the map. ~left~ counts remaining moves and ~home~ estimates the distance to the exit.|A margin of zero means a direct finish is possible. A negative margin means you need another plan. This estimate assumes you already have the pickups.',
 'margin','left, home','left - home','@7@4@, 5',[2,-1,5],'Seven moves pay for a five-step finish with two to spare.','With only four moves the same finish misses by one.',
 'Reserve two additional moves for a side trip. Return the remaining margin, including negative results.',
 'left - home - 2',[[[7,5],0],[[4,5],-3],[[12,3],7]],'First pay for the route home. Then take out the cost of the detour.',
 'Add a crystal off the shortest route. Does the player have a reason to visit it?')
 design('Choose a win state',
 'A state is a mode with its own rules. During play the arrow keys move the hero. After a win the level must wait for a restart.',
 'The expression ~test ? a : b~ selects a when the test is true and b otherwise. Quoted words name the modes.|A win can require both a location and a collection goal. Use ~&&~ when both facts must be true.',
 'mode','atExit, gems','atExit ? "win" : "play"','@false@true@, 1',['play','win','retry'],'The player is away from the exit. This prototype checks only location.','At the exit the prototype wins even with one gem. The missing condition lets players skip the hunt.',
 'Return "win" only at the exit with at least three gems. In every other case return "play".',
 'atExit && gems >= 3 ? "win" : "play"',[[[true,1],'play'],[[false,3],'play'],[[true,3],'win'],[[true,4],'win']],'Join atExit and the comparison with && before choosing the message.',
 'Try the portal before collecting enough. Should it block movement or let the player walk through?')
 group='From input to movement'
 design('Turn a key into movement',
 'A game translates physical input into actions. This lets a keyboard arrow and a touch button share one movement rule.',
 'Give each column a number. Moving right adds one and moving left subtracts one. Zero means stay still.|Multiplying the direction by a step size lets a dash cover more ground. Map boundaries are a separate rule.',
 'move','column, direction','column + direction','4, @1@-1@',[5,3,4],'Right increases column four to five.','A negative direction sends the same hero left to column three.',
 'Build a two-tile dash. Return the destination column for direction −1, 0 or 1. Assume the path is clear.',
 'column + direction * 2',[[[4,1],6],[[4,-1],2],[[3,0],3]],'Multiply direction by two before adding it to the column.',
 'Compare the arrow pad with the keyboard. Would a two-tile dash let you jump through a wall?')
 design('Keep the hero on the board',
 'A boundary rule prevents a player from walking into empty space beyond the level.',
 'With five columns numbered from zero, the last legal column is four. ~Math.min~ caps high values.|Put that result inside ~Math.max~ to catch low values too. This is called clamping.',
 'bound','x','Math.max(0, Math.min(4, x))','@6@-1@',[4,0,6],'The inner minimum reduces six to four. The outer maximum leaves it there.','Minus one falls below the floor. The hero stops at zero.',
 'Clamp x to a seven-column board numbered 0 through 6.',
 'Math.max(0, Math.min(6, x))',[[[-2],0],[[3],3],[[6],6],[[7],6]],'The maximum index is one less than the number of columns.',
 'Try leaving the left edge. Watch the move counter to see whether a blocked step costs anything.')
 design('Collision and fair rules',
 'A collision test decides whether a proposed move is legal before changing the player’s position.',
 'Give each tile a meaning. The test ~!==~ asks whether two values are different. A wall fails this test.|If you add water, decide what changes for someone carrying a boat. A simple rule for everyone is easier to teach first.',
 'canEnter','tile','tile !== "wall"','@"path"@"wall"@',yes,'A path differs from a wall, so the move is legal.','A wall matches the blocked type. The game should leave the hero in place.',
 'Return false for both "wall" and "water". Allow all other tiles.',
 'tile !== "wall" && tile !== "water"',[[['water'],false],[['wall'],false],[['path'],true],[['portal'],true]],'Both exclusions must hold at once. Joining them with OR would let the hero enter either obstacle.',
 'Paint a wall across the path and try to move onto it. Which visual detail signals the collision?')
 design('Time between frames',
 'The browser draws ByteQuest repeatedly. If each drawing moved the hero by a fixed distance, faster displays could change the game.',
 'Speed is distance per second. The elapsed seconds between two drawings are often called delta time.|Multiplying speed by elapsed seconds gives distance. The grid workshop takes turns instead, so waiting there costs no moves.',
 'distance','speed, seconds','speed * seconds','8, @0.5@0.25@',[4,2,8],'At eight units each second, half a second covers four units.','One quarter of a second covers two units.',
 'Return distance at double speed for a sprint lasting the supplied seconds.',
 'speed * seconds * 2',[[[8,0.5],8],[[3,2],12],[[10,0],0]],'Start with speed times time. Double the distance once.',
 'Wait five seconds before taking a step. How would a real-time countdown change the pressure?')
 design('Smooth pursuit without overshoot',
 'A camera that instantly snaps to every step can be distracting. Moving part of the gap makes a gentler follow effect.',
 'Subtract the camera position from the target to get a signed gap. A negative gap moves left.|This prototype closes half the gap per fixed tick. The next tick starts closer and therefore travels less.',
 'follow','camera, target','camera + (target - camera) * 0.5','4, @12@0@',[8,2,6],'The gap is eight. Add half of it to four to reach eight.','The target is to the left. Half of minus four takes the camera to two.',
 'Make the follow slower. Return the position after closing one quarter of the gap.',
 'camera + (target - camera) * 0.25',[[[4,12],6],[[8,0],6],[[5,5],5]],'Move from the current position. Returning a quarter of the gap alone loses your starting point.',
 'The map fits on one screen. What information would a close camera hide when you plan a route?')

 group='Level design and pacing'
 design('Read a grid like a designer',
 'A rough layout of walkable spaces and obstacles lets you test a level before spending time on artwork. Designers call this a blockout.',
 'On a square grid, a step changes either the column or the row. ~Math.abs~ removes a minus sign so left and right both cost moves.|Add the horizontal and vertical distances for an empty board. Walls and required pickups may make the actual trip longer.',
 'steps','dx, dy','Math.abs(dx) + Math.abs(dy)','@-3@0@, 2',[5,2,-1],'Three steps left and two down cost five in total.','With no horizontal gap the two vertical steps are the entire trip.',
 'Include a fixed two-step detour in the empty-board estimate. Return the total for the signed gaps dx and dy.',
 'Math.abs(dx) + Math.abs(dy) + 2',[[[-3,2],7],[[2,-3],7],[[0,0],2],[[1,1],4]],'Take the size of each gap before adding. Opposite directions must not cancel.',
 'Set the goal to one. Draw a wall between the start and exit. How does the shortest route change?')
 design('Offer a safe first choice',
 'A beginner needs room to discover the controls. A single obvious first step teaches movement, while a fork asks the player to make a decision.',
 'Count legal exits from a tile. A tile with one way out is easy to read. Two ways can form a corridor or a turn.|~===~ tests an exact match. A dead end at the starting point is a problem if the exit lies elsewhere.',
 'guided','exits','exits === 1','@1@3@',yes,'One way forward makes this a guided start.','Three directions ask the player to choose immediately.',
 'Identify junctions. Return true for three or more legal directions.',
 'exits >= 3',[[[0],false],[[1],false],[[2],false],[[3],true],[[4],true]],'A corner with two directions is still a corridor. Include a three-way fork.',
 'Give the start exactly one exit. Then give it two and compare what you notice first.')
 design('Check that a route exists',
 'A level can look inviting while a wall seals the only path. Test reachability before asking anybody to play.',
 'Imagine ripples expanding from the start one step at a time. On equal-cost tiles the first ripple to reach a goal gives its shortest distance. This is breadth-first search.|The workshop tracks both position and collected crystals. Reaching the same square with another pickup can unlock a new finish. Here −1 means no path.',
 'reachable','shortest, budget','shortest >= 0','@-1@8@, 6',no,'Minus one is the special value for a missing path.','Eight is a real route length. A player with six moves still cannot finish.',
 'Return true only if a path exists and it fits within budget.',
 'shortest >= 0 && shortest <= budget',[[[-1,8],false],[[8,6],false],[[8,8],true],[[5,8],true]],'Reject the missing-path value before comparing the length with the budget.',
 'Surround the portal with walls. Reopen one neighbor. Compare a missing route with a route that is too long.')
 design('Budget for mistakes',
 'An optimal path is useful to a designer. New players also need room to explore and recover from a wrong turn.',
 'A dead-end step usually costs two moves because you have to come back. Add a recovery allowance to the shortest route.|The right allowance depends on your audience. Watch where first-time players turn around before settling on a value.',
 'budget','best, mistakes','best + mistakes * 2','8, @1@3@',[10,14,11],'One out-and-back mistake adds two moves to eight.','Three recoveries add six moves. A player can finish in fourteen.',
 'Budget for mistakes that each cost four moves, including the trip back.',
 'best + mistakes * 4',[[[8,0],8],[[8,2],16],[[5,1],9]],'Multiply the number of wrong turns by the full cost per turn, then add the best route.',
 'Set moves equal to the shortest route. Play once. Add four spare moves and describe how your choices change.')
 design('Alternate tension and rest',
 'A series of hard stages can exhaust players. A quieter beat gives them space to notice what they learned.',
 'The remainder operator ~%~ tells you what is left after dividing whole numbers. Multiples of three leave zero when divided by three.|Use stage numbers starting at one. A predictable rhythm helps players anticipate breaks but can become repetitive.',
 'beat','stage','stage % 3 === 0 ? "rest" : "trial"','@2@3@',['trial','rest',0],'Two divided by three leaves two. This stage is a trial.','Three leaves no remainder. The third stage offers a rest.',
 'Create a four-stage rhythm. Return "rest" on every fourth positive stage and "trial" otherwise.',
 'stage % 4 === 0 ? "rest" : "trial"',[[[1],'trial'],[[3],'trial'],[[4],'rest'],[[8],'rest']],'Check the remainder when dividing by the new interval.',
 'Start with a tight move limit, then add six moves. Which version would you put after a hard puzzle?')
 group='Teaching and rewards'
 design('Reveal help in stages',
 'ByteQuest separates Learn, Practice and Mission. A worked example gives you a model, a small edit builds confidence and a blank function tests recall.',
 'A hint can arrive after a player tries something. Counting failed attempts lets you decide when to offer it.|Offer a choice to read more. Automatically revealing a solution might take away the best part of the puzzle.',
 'offer','misses, asked','misses >= 2','@1@2@, false',no,'After one miss the automatic offer waits.','The second miss triggers an offer. The first version ignores direct requests.',
 'Offer help if the player asked OR missed at least twice. JavaScript uses ~||~ for OR.',
 'asked || misses >= 2',[[[0,true],true],[[0,false],false],[[1,false],false],[[2,false],true]],'Either reason is enough. Compare misses with the threshold, then combine that result with asked.',
 'Play once without revealing a route. Try the hint. Does revealing one move preserve the rest of the puzzle?')
 design('Give credit once',
 'A player should feel safe replaying a lesson. ByteQuest remembers which stages you passed so the same clear cannot generate unlimited XP.',
 'Use a flag, a true or false value, for past completion. When it is true the player has already received this award.|A reward is separate from feedback. A replay can still show a success message and play a sound.',
 'award','done','done ? 0 : 5','@false@true@',[5,0,10],'The Learn stage is new, so award five XP.','The completed flag prevents a second payout.',
 'Award 25 XP for a new Mission clear and zero for an already completed Mission.',
 'done ? 0 : 25',[[[false],25],[[true],0]],'Read the question as “already done?” The true branch pays zero.',
 'Finish an edited map twice. Watch the workshop badge and the XP total on the second finish.')
 design('Balance the reward curve',
 'The three stages of a ByteQuest lesson pay 5, 10 and 25 XP. The largest reward comes from applying the idea independently.',
 'A weight tells the game how much one achievement is worth. Multiply each count by its weight before adding.|Try two players with different habits. Would the same total reward someone who only repeats examples?',
 'xp','learn, practice, missions','learn * 5 + practice * 10','1, @0@1@, 0',[5,15,10],'One Learn clear earns five. There are no Practice clears.','The Practice clear adds ten to the five already earned.',
 'Calculate total XP for any counts of unique Learn, Practice and Mission clears. Include 25 per Mission.',
 'learn * 5 + practice * 10 + missions * 25',[[[1,1,1],40],[[0,0,1],25],[[2,1,0],20],[[0,0,0],0]],'One of each should total forty. Verify each stage separately to catch swapped weights.',
 'The workshop gives a single 10 XP award. What behavior would you encourage by paying per step instead?')
 design('Save a useful checkpoint',
 'A checkpoint decides how much work disappears on failure. ByteQuest saves drafts so you can retry a mission without retyping your code.',
 'For a long trail, place checkpoints at regular intervals. Divide distance by the interval and use ~Math.floor~ to count full intervals.|Multiply the full intervals by their size to recover a position. Rounding up could skip an obstacle the player never passed.',
 'spawn','step','Math.floor(step / 5) * 5','@9@10@',[5,10,9],'Nine steps include one full group of five. The last safe point is five.','Ten lands exactly on the second checkpoint.',
 'Place checkpoints every four steps starting at zero. Return the latest checkpoint reached.',
 'Math.floor(step / 4) * 4',[[[0],0],[[3],0],[[4],4],[[11],8],[[12],12]],'Use the same interval in both parts. A player at three still starts over at zero.',
 'Restart midway. The map survives but the hero returns to the start. Would that feel fair on a much larger map?')
 design('Separate progress from a run',
 'A retry resets temporary data. Keeping durable records separate prevents a failed attempt from erasing a personal best.',
 'An earlier score of zero means there is no previous successful run. Here smaller positive move counts are better.|Set the first record directly. After that, keep the lower count with ~Math.min~.',
 'record','best, steps, won','best === 0 ? steps : Math.min(best, steps)','@0@7@, 9, true',[9,7,0],'Without a previous finish, nine becomes the first record.','A previous seven beats nine. Keep it.',
 'Ignore failed runs by returning best unchanged if won is false. For wins keep the fewest steps, treating zero as no record.',
 'won ? (best === 0 ? steps : Math.min(best, steps)) : best',[[[0,9,true],9],[[7,9,true],7],[[7,5,true],5],[[7,2,false],7],[[0,2,false],0]],'Check won first. A two-step failure should never beat a seven-step success.',
 'Set a best time in moves. Change a tile. Why should a different course have its own record?')

 group='Art, sound and accessibility'
 design('From grid to screen',
 'A tile is one cell in the logical map. A sprite is a picture drawn on top. Separating them lets one level work on a phone or a large display.',
 'Multiply a column number by tile width to get the left edge in pixels. Column zero starts at zero.|Artists often center a sprite on that tile. Its center is half a tile farther right. You can change the artwork without changing collisions.',
 'pixel','column, size','column * size','@2@3@, 32',[64,96,80],'Two whole tiles of width 32 put the left edge at pixel 64.','One more column moves the picture 32 pixels.',
 'Return the center of the tile in pixels for the supplied column and tile size.',
 'column * size + size / 2',[[[0,32],16],[[2,32],80],[[1,40],60]],'Calculate the left edge, then add half the width of one tile.',
 'Compare the crystal and wall silhouettes. Would a bigger sprite mean the hero could collide with it earlier?')
 design('Draw in the right order',
 'A player walking behind a tree needs to disappear behind its branches. In a top-down game, draw order creates that illusion.',
 'Use the vertical position of the feet as an anchor. Here the y value increases down the screen, so the larger value appears closer.|If positions tie, choose a stable order. Keeping the hero visible can make the controls easier to follow.',
 'front','heroY, treeY','heroY > treeY ? "hero" : "tree"','@4@6@, 5',['tree','hero','both'],'The tree at five is closer than the hero at four.','The hero has moved below the tree. Draw the hero last.',
 'Return "hero" when the hero is closer or tied. Otherwise return "tree".',
 'heroY >= treeY ? "hero" : "tree"',[[[3,4],'tree'],[[5,5],'hero'],[[6,4],'hero']],'Check what happens when both anchors share a row.',
 'Stand on the portal. Look for the portal behind the hero. Which layer should always be visible?')
 design('Animate a short loop',
 'A sprite sheet can hold several pictures of a walk. Showing one picture after another creates the impression of movement.',
 'A frame index tells the renderer which picture to draw. A three-picture cycle uses 0, 1 and 2 before wrapping to zero.|Use a tick counter that advances at the desired animation rate. The remainder after division repeats automatically.',
 'frame','tick','tick % 3','@2@3@',[2,0,3],'The third picture lives at index two because numbering starts at zero.','At tick three, the remainder becomes zero and the first picture returns.',
 'Return the picture index for a four-frame animation starting at index zero. Ticks are nonnegative whole numbers.',
 'tick % 4',[[[0],0],[[3],3],[[4],0],[[7],3],[[10],2]],'The divisor is the number of pictures. The largest index is one less.',
 'Imagine a moving crystal. Which part of the screen should stand out most when the exit opens?')
 design('Sound with a purpose',
 'A short tone can confirm a pickup while the player watches the path. Pair it with a visible count so the cue still works in silence.',
 'Volume here is a number from zero to one. Multiply the volume of a particular sound by the overall setting.|Muted players should hear nothing even if the clip has a loud default. Keep that preference separate from the saved volume.',
 'level','clip, master, muted','clip * master','0.5, @1@0.5@, false',[0.5,0.25,1],'Full master volume keeps this clip at half strength.','Two half-strength settings multiply to one quarter.',
 'Return zero when muted. Otherwise return clip times master.',
 'muted ? 0 : clip * master',[[[1,1,true],0],[[0.5,0.5,false],0.25],[[1,0,false],0],[[0.5,1,false],0.5]],'Let the mute flag choose between silence and the mixed level.',
 'Collect a crystal. Which two visual cues still tell you what happened if you cannot hear the tone?')
 design('Make motion optional',
 'ByteQuest offers reduced motion. A person who finds animation uncomfortable still needs to know that a reward appeared.',
 'Separate the event from the effect. A pickup always changes the counter, while an animation may take zero milliseconds.|A short animation can help the eye follow an object. Keep a steady symbol and text when movement is reduced.',
 'duration','reduced, ms','reduced ? 0 : ms','@false@true@, 300',[300,0,150],'The player allows movement, so the full duration is used.','Reduced motion removes the transition. The final position must still update.',
 'Return zero for reduced motion. Otherwise cap the nonnegative duration at 200 milliseconds.',
 'reduced ? 0 : Math.min(ms, 200)',[[[true,300],0],[[false,300],200],[[false,80],80],[[true,80],0]],'Choose the reduced-motion result first. Use a maximum allowed time for all other players.',
 'Find the exit by its shape alone. When it opens, check the label as well as the color.')
 group='Playtesting and release'
 design('Measure a playtest',
 'A playtest means watching someone try your game. Count starts and finishes, then ask where the rules stopped making sense.',
 'Divide wins by attempts for a rate. Multiply by 100 for a percentage. The example rounds to a whole number.|With no attempts you have no evidence. Show a distinct message so an untested map does not look impossible.',
 'rate','wins, tries','Math.round(100 * wins / tries)','@1@2@, 4',[25,50,75],'One finish out of four is a quarter of the attempts.','Two successes out of four make half.',
 'Return "untested" for zero tries. Otherwise return the whole-number win percentage, rounded to the nearest integer.',
 'tries === 0 ? "untested" : Math.round(100 * wins / tries)',[[[0,0],'untested'],[[0,4],0],[[1,3],33],[[2,3],67],[[4,4],100]],'Check tries before dividing. Zero wins with four attempts is meaningful.',
 'Play the same layout twice. Compare a finish and an unfinished run. What can the counts tell you about why someone stopped?')
 design('Spot a confusing detour',
 'A map can be solvable and still be confusing. Compare the moves used by a successful player with the shortest possible route.',
 'Subtract optimum from actual moves to find extra steps. A big difference is a reason to watch a replay or ask a question.|Someone may be exploring by choice. A number alone cannot tell you whether to remove the detour.',
 'extra','used, best','used - best','@12@9@, 9',[3,0,9],'Twelve moves compared with nine means three extra steps.','Nine matches the shortest route, leaving no extra moves.',
 'Return true when the player took at least four extra steps. This flags the run for observation.',
 'used - best >= 4',[[[9,9],false],[[12,9],false],[[13,9],true],[[20,10],true]],'Compare the difference with four. Do not compare total moves with four.',
 'Finish with a deliberate detour. Compare the final report with a straight run. Did you enjoy the extra steps?')
 design('Compare two prototypes',
 'Change one design choice at a time. Keep the map fixed and vary the move budget so a difference has a plausible explanation.',
 'Measure both versions the same way. Subtract the old win percentage from the new one to see the change in percentage points.|One small test is a clue. Use fresh players when possible because a second attempt benefits from practice.',
 'change','before, after','after - before','40, @60@30@',[20,-10,10],'Going from 40 to 60 adds twenty percentage points.','A fall from 40 to 30 gives a negative change.',
 'A test aims to raise completion by at least ten percentage points. Return true when it meets that target.',
 'after - before >= 10',[[[40,49],false],[[40,50],true],[[60,30],false],[[20,80],true]],'Preserve the direction of the difference. A large drop is still a failed target.',
 'Play once, change only the move budget, then replay. Compare the previous report with your new one.')
 design('Catch a broken release',
 'A final check should catch an impossible map before a player sees it. Test the content as well as the rules.',
 'A level needs enough pickups to meet its goal. ~available~ counts placed crystals, even those behind walls.|The route checker returns −1 when it cannot reach the portal with enough crystals. Check the budget too. Each test catches a different mistake.',
 'ready','available, goal, route, limit','available >= goal','@2@3@, 3, -1, 12',no,'Only two crystals exist for a three-crystal goal.','Three exist, but this first check ignores the missing path. A count alone cannot certify the level.',
 'Return true when enough crystals exist, a route exists and its length fits the limit. A missing path is −1.',
 'available >= goal && route >= 0 && route <= limit',[[[2,3,8,10],false],[[3,3,-1,12],false],[[4,3,11,10],false],[[4,3,10,10],true]],'Combine all three checks with &&. Include a route that uses exactly the budget.',
 'Remove a required crystal, surround the portal and set a tiny budget in separate tests. Compare the three messages.')
 design('Project · Crystal Crossing',
 'Bring the level together. At the end of every legal step the game needs one clear decision. A last-move win should still count.',
 'Update the position and collect any pickup first. Then check for a win. Only after that check whether the player has run out of moves.|Write a decision table on paper. Try a win on the last move, an early portal, an empty budget away from the portal and a normal step.',
 'outcome','atExit, found, goal, left','left <= 0 ? "retry" : "play"','true, 3, 3, @0@1@',['retry','play','win'],'The prototype sees zero moves and asks for a retry. It misses a legitimate win.','Adding a move avoids a retry but still misses the exit. The win check must come first.',
 'Return "win" at the exit with enough crystals, even on the last move. Otherwise return "retry" with zero or fewer moves and "play" with moves left. Open Level Studio from this mission. Finish a run, then choose Check my rule to test your code against each move.',
 'atExit && found >= goal ? "win" : left <= 0 ? "retry" : "play"',[[[true,3,3,0],'win'],[[true,4,3,2],'win'],[[true,2,3,1],'play'],[[false,3,3,0],'retry'],[[true,1,2,0],'retry'],[[false,0,1,6],'play'],[[false,0,1,-1],'retry']],'Check the winning condition first. An early return inside an if block is also a good way to express that priority.',
 'Set moves to the shortest route. Win on the last step. Restart and turn back once to see the retry. Now tune the map for a first-time player.')
}


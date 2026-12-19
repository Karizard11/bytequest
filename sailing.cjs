
const fs=require('fs')
require('esbuild').buildSync({stdin:{contents:"export * from './tides';export {courses} from './catalog';export {names} from './missions'",resolveDir:process.cwd()},bundle:true,platform:'node',outfile:'sailing20.cjs'})
const {homes,names,courses,chart,sails}=require('./sailing20.cjs')
const table=homes.flatMap((group,d)=>group.map(i=>'| '+names[d]+' | '+courses[i].name+' | '+[0,1,2].map(n=>chart(3*i+n).par).join(' | ')+' |'))
fs.writeFileSync('../outputs/ByteQuest-Sailing.md',`# ByteQuest · Captain’s chart

## First voyage

1. Choose Island → Sailing. Select Harbor, then Python. Choose **Play Reef Rally**. Your boat starts on the left.
2. Collect the three gold crystals in any order. Sail to the red flag. There is no timer on a puzzle.
3. Read the dock signal. Predict what the course example will display. Try again if needed.
4. Choose **Code this lesson**. Finish Learn, Practice and Mission, then select Island → Sailing. Your first beacon will be lit.

Every course has a permanent home. Complete one of its routes plus one full lesson or one delivered course capstone to light its beacon. Existing lesson and course project progress counts. Complete the three routes, all lessons in that course and three course capstones for mastery. The selected course offers its next unfinished lesson. Use **3D city** for the original district challenges and the ferry.

## Free sailing

Choose a port, click open water, or steer with arrows or WASD. Click a chest or sail close to it. Each of the eight caches can be claimed once. Return to port plots a course back. Leaving the chart docks the boat at your selected island.

In **Buoy sprint**, start moving to begin the clock. Sail through eleven numbered targets in order within 30 seconds. Try to beat your personal best. Leaving the chart ends an unfinished sprint. Chests and the sprint are separate from route progress.

## Reef Rally

- **Pearl cove** teaches navigation. Tap a direction, click the board, or use arrows or WASD. Tap your boat or press Space to wait.
- **Drift channel** adds currents that push you one extra square. Storms move one step each turn. The pink target shows where a storm will be next. Avoid crossing a storm head-on.
- **Storm passage** includes two storms and a pair of violet portals. Enter one ring to exit the other. Waiting in a ring leaves you in place.
- **Hint** suggests the next move on a shortest path. Undo can rewind turns. Restart returns to launch. The browser and desktop game save each route separately, including incomplete queues.
- **Program route** queues moves. The dotted preview stops before a blocked move. Step executes once, Run plays the queue, and ×2 duplicates the current queue. Pause a run to change it. Undo while programming removes the last queued command first.

## Code autopilot

Choose Python or JavaScript. Print a route of up to 64 commands. Use N, E, S, W for the four directions and a dot to wait. Whitespace is ignored. For example, this short Python program prints two eastward moves.

    for turn in range(2):
        print("E")

JavaScript can express the same instruction.

    console.log("E".repeat(2));

Test output checks every command from your current position. If a command is blocked, inspect that move and any current or approaching storm. **Load route** replaces the queue. Use **Step** or **Run** to sail. Your Python and JavaScript drafts are stored separately for each route. Other languages supply their own dock questions, lessons and client projects.

## Scoring

Your first win on a route earns one crystal, up to three game crystals per day across all routes, the sprint, treasure and Bay games. Spend them on editor colours in My progress. Collect one star for delivery, one for matching par and one for a correct first prediction. Stars accumulate across replays. Each route cycles through ten course signals, covering all lessons in that course across the three routes. Chest discoveries earn 10 XP each and a first sprint victory earns 50 XP.

The shipyard counts one point per banked star or chest and three for a completed sprint. Unlocked sails are free to switch. ${sails.map(([name,,,points])=>name+' at '+points).join(' · ')}.

## Course ports and par scores

Each number below is a shortest route in moves, including waits.

| Port | Course | Pearl cove | Drift channel | Storm passage |
| --- | --- | ---: | ---: | ---: |
${table.join('\n')}
`)


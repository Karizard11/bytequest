// Additional syntax used only in the third stage. The learner sees this
// example above the mission brief, including when resuming a saved lesson.
export const missionExamples={
 html:{
  13:['<ul>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>',"The outer ul gives each item a bullet. Changing just the wrapper to ol would number the same items."],
  41:['<details open>\n  <summary>Weather</summary>\n  <p>Sunny</p>\n</details>',"The open attribute makes Sunny visible on arrival. Remove the attribute to start closed. The summary toggles the panel either way."],
  52:['<pre><code>go()\n  wait()</code></pre>',"The pre element preserves the line break and the two spaces. The inner code element tells the reader that these lines are instructions."],
  53:['<blockquote>Keep going.</blockquote>\n<cite>Field Notes</cite>',"Close the quotation before naming the book. The cite element marks the title of the work that supplied these words."],
  73:['<label for="day">Day</label>\n<select id="day" name="day">\n  <option value="mo">Monday</option>\n  <option value="tu" selected>Tuesday</option>\n</select>',"The second option shows Tuesday on arrival because it has selected. The form sends the shorter value tu under the name day."],
  81:['<label>Bio<textarea rows="2" maxlength="20">Hello</textarea></label>',"Two rows set the visible height. The separate maxlength attribute limits how much the visitor can type. Hello already uses five characters."],
  82:['<label>Crates<input type="number" min="3" max="12" step="3" value="9"></label>',"Counting up from the minimum gives 3, 6, 9 and 12. A value of 8 is within the bounds but misses the step. A value of 15 exceeds max."]
 },
 css:{
  13:['.note { padding-top: 8px; margin-bottom: 12px; }',"The first line of text moves down inside the note by 8 pixels. The 12 pixels below the note are outside its background."],
  23:['.menu { display: flex; flex-direction: column; gap: 8px; }',"Set the direction on the parent. In this layout column stacks the items vertically, with eight pixels between neighbours."]
 },
 sql:{
  12:["SELECT name, COALESCE(callsign, 'Unassigned') AS badge\nFROM pilots;","COALESCE reads from left to right and stops at the first value that is not NULL. Jo gets Fox. Kai gets Unassigned. You can also use another column as the fallback."],
  22:["SELECT SUM(xp) AS points FROM pilots;","SUM adds the numbers in one column. The four pilots have 40, 20, 40 and 10 points, so this gives one row containing 110. COUNT(*) would give 4."]
 }
}

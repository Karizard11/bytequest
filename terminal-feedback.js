// Each row pairs a clue for a stuck learner with evidence to look for after
// success. Index by title so that moving a lesson also moves its feedback.
function pairs(text){
 return new Map(text.trim().split("\n").filter(Boolean).map(row=>{
  const [title,hint,why]=row.split("|")
  return [title,{hint,why}]
 }))
}

export const gitFeedback=pairs(`
Read the working tree|Start by listing the names. Which one sounds like a journey?|Listing a folder tells you what is available. Reading a named file tells you what a traveller sees.
Read a short status|Look at the two spaces before the filename. Is the mark on the left or right?|The left column describes the next commit. The right column describes edits still on your desk.
Inspect an edit|Read the whole file first. Then look for lines starting with a minus or a plus.|Reading gives you the new text. The pair of removed and added lines tells you exactly what changed.
Change a working file|Use a single greater-than sign to replace the line. Inspect the edit before selecting it.|The file now contains Express. Git can show the difference even though nothing has been staged yet.
Stage your first file|Give add a single filename. Check which status column changes.|The index now holds a copy of the file as it looked when you staged it. You can edit the file again independently.
Inspect the index|Which version will go into the next snapshot? Ask diff to show the staged copy against the last commit.|An ordinary diff can be empty while a change is ready to commit. The staged comparison makes that change visible.
Save a snapshot|The selection is ready. Put the whole message in quotes so the shell keeps it together.|A commit records the selected contents and the message together. Its identifier lets you find that snapshot again.
Track a new notice|A new file starts out untracked. Select it before saving the snapshot.|The notice now has a version in history. A teammate can recover it from that commit even if a later edit removes it.
Read the history|Ask for one line per commit, then read the file in your current folder.|A subject describes the intention of a change. Reading the file lets you check the actual result.
Save a departure change|Make the replacement, inspect it while it is unstaged, then select and record it.|You reviewed the exact change before saving it. A reviewer can now find the departure change under its own message.

Choose one change|Use the path of the crew file alone. Selecting the whole folder would include another edit.|The staging area can hold one part of a busy working folder. The other edit remains available for later.
Keep a draft local|Look at the paths in the staged comparison. Only the route belongs in this snapshot.|A clean selection keeps an unfinished draft out of shared history without losing it.
Unstage one path|Keep the edited file on disk. Tell restore to act on the staged selection only.|The edit is back in the working column. Removing a selection leaves the text available for another commit.
See two versions|Compare the index with the last commit first. Then compare the working file with the index.|One file can appear in both comparisons. They describe two successive edits to the same path.
Commit the earlier edit|The earlier version is already staged. What would another add replace?|Committing used the selected version. The newer text is still waiting in the working file.
Refresh the selection|Read the current file and stage that version again before saving.|Staging again replaces the earlier selection. The commit now includes the latest wording.
Discard a local experiment|Inspect the unwanted edit first. Restoring the file from the index will overwrite that edit.|The working file matches the index again. Unstaged text discarded this way may have no copy in history.
Back out a selection|First remove the staged change. Only then restore the working file from the cleaned index.|Both comparisons are clean because the index and the file now agree with the last commit.
Read an older file|Choose the parent of the current commit. Attach the file path directly to that revision using a colon.|You read a historical version without moving the current branch or replacing the file on disk.
Split two changes for review|Finish the crew snapshot before staging the route. Check the two subjects in order.|Two focused commits let a reviewer examine or reverse each decision separately.

Name a branch|Name a pointer at the current commit. Stay on the branch you started from.|The two branch names initially point to the same snapshot. Creating a name alone leaves your active branch unchanged.
Switch while creating|Look for the switch option that creates a new name and moves you onto it in one step.|The next commit will move the new branch. The starting branch will keep pointing at the old snapshot.
Follow HEAD|Change branches before reading the file. Watch which name HEAD follows.|Switching updates the checked-out files to match the chosen branch. The other branch still holds its version.
Compare branch tips|Give the baseline first and the proposed branch second. Read plus lines as proposed additions.|Reversing the order of the two tips would swap the added and removed lines.
Find the shared ancestor|Trace backwards from both tips until the histories first meet.|The common ancestor gives a starting snapshot for deciding what each side changed.
Fast-forward a branch|Stay on the branch receiving the work. Name the source branch when merging.|The old tip is already in the incoming history. Git can move the receiving name forward to include all that work.
Preserve an integration point|Choose the merge option that keeps a separate joining commit even when a direct move is possible.|The joining commit marks where the feature entered the branch and records both parents.
Join independent edits|Check which file each side edited. Bring the topic into the current branch.|Independent changes can be combined automatically. Each parent's history remains reachable from the result.
Branch from an earlier point|Supply both a new branch name and the parent revision it should point to.|The stable branch starts one commit earlier. The current branch still includes the latest work.
Build a two-feature map|Make each feature on its intended branch. Check where you are before starting the second edit.|The branch map shows which changes grew from a shared starting point and which belong to each feature.

Meet a teammate’s branch|Ask show for a path at the local record of the remote main branch.|The tracking reference reflects the last contact with the remote. Reading it alone cannot reveal a newer upload.
Refresh the tracking reference|Fetch from the named remote before reading its tracking reference.|A fetch refreshes the local view of remote history. Your current files stay in place until you integrate it.
Fetch without integrating|Stop after refreshing the tracking names. Check that your own branch has stayed put.|You can inspect incoming work before deciding whether to merge it.
Review the incoming patch|Start at your local main tip and compare it with the latest fetched tip.|The patch shows what would differ between the two snapshots while your working tree remains untouched.
Integrate the tracked change|Merge the fetched name, including the remote prefix. The destination is the branch you are on.|Your local history now includes the tracked change. A later fetch can still reveal newer work.
See two lines of work|Refresh the remote view first. Then give both full branch names to the common-ancestor command.|The shared commit predates the independent edits. Comparing just the latest files would hide that history.
Combine a teammate’s work|Refresh, then combine. Use the tracking name as the source for the second step.|Local and incoming work are both reachable from the new tip. Publishing is a separate operation.
Publish a local snapshot|Give the remote name and the local branch you want to send. Check that the intended change is committed.|A push transfers commits. Unstaged drafts stay in your own working folder.
Recover from a rejected push|Find what your teammate published, include it in your own branch, then try sending again.|The remote can advance because its earlier tip is now part of the history you sent.
Coordinate a shared release|Integrate the latest shared state before adding the readiness note. Publish only after recording it.|The release now follows both contributors’ work. The readiness note belongs to the combined version.

Find the scope|Compare the destination and proposal without switching branches.|The patch gives a reviewer the changed lines. The branch names tell them which direction to read it.
Read a proposed file|Read the notice at the proposed revision directly. Keep your current files in place.|A reviewer can inspect a single file from another branch without disturbing local edits.
Check the baseline|Read one copy from main and one from the current commit’s parent. Use the same path twice.|A branch name and a parent reference can identify the same baseline today and different snapshots after more commits.
Check the review order|Read the subjects first, then inspect the net change between branch tips.|History explains the order of decisions. A single comparison shows their combined effect.
Rewrite a private subject|Replace the subject on the latest private commit. Avoid adding another snapshot just for the message.|Amending creates a replacement commit with a new identity, even when the file contents stay the same.
Fold in a wording fix|Make the wording change and stage it before replacing the latest private commit.|The corrected notice and its original purpose are now together in one reviewable snapshot.
Attach evidence|Save the result in its own file. Stage that file before writing the verification commit.|The evidence is attached to a specific revision. In a real project you would record the result of an actual test run.
Preserve a review point|Keep a branch pointing at the original tip before you change its subject.|Both versions are now easy to find. A reviewer can compare the original commit with its replacement.
Check the submitted revision|Create and stage the evidence. Inspect the pending comparison before committing anything.|The staged patch shows exactly what the proposed verification commit would add.
Submit a change proposal|Correct the private subject first. Record the check separately so reviewers can identify the tested version.|A reviewer can distinguish the proposal itself from the evidence supplied with it.

Inspect both destinations|Read the same path at both branch tips before deciding what the combined file should say.|Looking at both versions exposes the two destinations the final route needs to preserve.
Encounter a conflict|Start the merge from the receiving branch. Stop when Git asks for a decision.|Git paused with both histories intact. A person must choose the correct route before recording the merge.
Locate the blocked file|Find the entry whose two columns indicate an unresolved path.|The short status points to the blocked file. Resolving it requires editing and then staging the chosen contents.
Read the markers|Read the working copy. Locate the separator between the two proposed lines.|The marker lines show where the versions disagree. They are editing aids and should disappear from the finished file.
Combine both intentions|Replace the entire marked section with the agreed stops in the requested order.|The working file now expresses both intentions. Git still needs a signal that this is your chosen resolution.
Confirm the resolution|Edit away the markers first, then select the clean file for the merge.|Staging tells Git which text resolves the disagreement. The merge is still waiting for its commit.
Record two parents|Resolve the text, stage it and finish the merge with a message that describes the agreement.|The merge commit records both parent histories and the route chosen during resolution.
Back out safely|Use the merge operation’s cancellation option while the merge is still in progress.|The clean starting state is back. The topic remains available if you want to try a different resolution.
Check before committing|After staging the combined route, compare that selection against the current branch’s original version.|A final staged comparison can expose leftover markers or a missing stop before the merge becomes history.
Reconcile the manifest|After finishing the merge, read the route from the saved tip rather than just the working file.|Reading the committed route confirms that both destinations made it into the saved revision.

Require a direct advance|Choose the merge option that refuses to create a joining commit.|A direct advance succeeded because the receiving tip was already an ancestor of the incoming tip.
Keep a merge boundary|Ask for a separate merge commit even if the branch pointer could simply move.|The feature boundary remains visible in history. Its two parents identify the exact tips that were joined.
Find where work split|Locate the shared starting commit, then compare the two current tips.|The ancestor answers where the branches met. The patch answers how their present contents differ.
Keep published history|Integrate both lines of work and look at the history after the merge.|Existing commit identities survive a merge. Other people can keep using their published references.
Replay private work|Stay on the private branch. Give rebase the base you want your work to follow.|Your changes now follow the newer base. The replayed commits have new identities.
Check a replayed parent|After replay, inspect the crew file in the parent of the current tip.|The parent now includes the base branch’s crew edit. This is evidence that the replay started from the updated base.
Compare old and new tips|Keep a name for the original tip before replaying. Compare that name with the updated branch afterwards.|The earlier tip is still accessible, so you can check what the new base contributed to the result.
Choose the receiving branch|Switch onto the branch whose commits may be rewritten. Supply the branch that should stay fixed as the base.|Rebase moves the active branch. Choosing the active branch first determines which work gets replayed.
Complete a linear integration|Replay on the private branch first. Switch back to the receiving branch for the direct advance.|After replay, main is an ancestor of the topic tip. The final integration needs no extra merge commit.
Deliver a linear history|Save the original topic by name, replay its work, then advance main only if it can move directly.|The delivered history is linear and the draft branch still identifies the earlier version for comparison.


Read the last good version|Read the route from the parent first, then the current tip. Use the same path for both.|You can identify the first visible change without moving your working copy back in time.
Reverse a public change|Choose the operation that adds an inverse commit to shared history.|The original change and its correction are both visible. Teammates can see why the route changed twice.
Keep a later fix|Locate the bad change one parent before the tip. Leave the newer crew edit alone.|Reversing the older change removed its effect while preserving the later work.
Prove the recovery|After reversing the faulty revision, check both files at the new tip.|Two checks give evidence of recovery. The route is restored and the independent crew update survived.
Define a search interval|Give the known failing revision first and the earlier working revision second.|The two endpoints bound the search. Git can choose a revision between them for you to test.
Test the midpoint|Start the search and read the check file from the revision Git selected.|The working files belong to the midpoint during a search. Its result decides which half to investigate next.
Narrow the search|Mark a passing midpoint accordingly. Then read the check file again at the newly selected revision.|A passing midpoint rules out the earlier part of this interval when one change introduced the failure.
Identify the first failure|Read the check after each move. Mark each revision according to the result you actually see.|The first failing revision is the boundary between passing and failing behaviour in this history.
Return to the branch|End the search using the bisect subcommand that restores your starting position. Inspect history afterwards.|Leaving search mode returns you to the original branch. The investigation itself has changed no commits.
Restore the service|Find the first failure and leave search mode before recording a correction.|The recovery now belongs to the branch people use. The newer independent work is still present.

Mark a release|Use a tag for the version name. Leave the active branch in place.|A tag gives the release a stable name even as further commits move the branch.
Read the released version|List the available tags, then read the route at the named release.|Release notes can refer to this exact version of the file even after later updates.
Label an older release|Name the target revision explicitly. The version you need precedes the current tip.|The tag marks the earlier release and the current branch keeps its newer work.
Branch from a tag|Create the maintenance branch with the release tag as its starting point.|A fix made on this branch can start from the shipped version without including later development.
Review candidate changes|Compare the older line with main and read the subjects to choose the relevant change.|A file comparison shows the full difference. The history helps isolate the one commit worth bringing across.
Pick just the fix|Switch to the maintenance line before applying the single change at the tip of main.|The selected change has a new commit on stable. Other work on main stays separate.
Reach behind the tip|Count one parent back from main. Apply that change while on the receiving branch.|Choosing a parent lets you bring across an earlier correction without the newer edit on top of it.
Check for unwanted edits|After copying the fix, compare the maintenance branch with main. Which differences should remain?|A remaining difference can be good evidence. Unrelated development work stayed out of the patch.
Protect the release label|Label the starting snapshot, apply the chosen change, then attach a new label to the result.|Both release names still resolve. You can inspect what shipped before and after the correction.
Ship a maintenance patch|Find the intended parent on main and apply only its change. Compare the two release tags afterwards.|The difference between the release labels shows exactly what maintenance users will receive.

Audit the release lines|List the branches, then ask for history starting at the proposed tip by name.|The branch list identifies the active line. A named log lets you inspect a different line without switching.
Separate release scopes|Keep stable as the baseline for both comparisons.|Using the same baseline makes it easier to distinguish what each proposal adds to the shipped version.
Protect the baseline|Give the tag command an explicit target. The checked-out branch may be newer than the release.|The tag now points at the maintenance baseline even though the current checkout is elsewhere.
Bring the work together|Integrate the proposal first. Read the crew and route from the resulting commit.|Both files are now visible together in one saved revision. This checks the combined result, beyond the merge message.
Test the integrated revision|Create the evidence after integration so that the record follows the version it describes.|The history connects the check record to the combined work. In a real release the check must actually run.
Tag a tested build|Wait until the evidence has its own commit before attaching the release label.|Following the release tag now leads to the snapshot that includes the check record.
Keep a narrow patch|Use the older of the two proposed changes on stable. Tag the result from that branch.|The maintenance release carries the selected correction without the rest of the proposal.
Compare release channels|Finish and label the full release first. Apply the narrow fix on stable and compare the tags.|The difference between channels shows which changes reached only the full release.
Withdraw a notice|Reverse the specific notice commit after integration. Avoid undoing the whole merge.|The combined history still records the original notice and its withdrawal. The other feature work remains.
Deliver two releases|Give each release line its own label. Verify the full integration separately from the maintenance patch.|Version labels make it possible to explain precisely what the two groups of users received.

Audit a partial commit|Record the version already staged. Then inspect the differences still on disk.|The partial commit preserved the earlier selection. The later work remains visible for another review.
Rescue a blocked merge|Read the agreed order carefully. Stage the resolved file and finish the merge before tagging.|The approval now refers to the resolved snapshot. Both contributors’ histories lead to that decision.
Publish without rewriting peers|Refresh the tracking branch and replay only your private commits on top of it before publishing.|The shared commits kept their identities. The updated local line includes those commits and can advance the remote.
Recover and label the fix|Name the incident tip before undoing the bad change. Compare that name with the recovery tag.|The two names preserve the before and after snapshots for an incident review, including the work that survived.
`)


export const shellFeedback=pairs(`
Your first command|Start with the word that prints text. Leave out the prompt symbol.|The two words appeared on one line. The shell used the first word of your command to decide what to do with the rest.
Identify the current user|Let the shell find the account name. Use a second line for the fixed message.|The first line can change between computers. The second always says Ready because you supplied the text yourself.
Locate the workspace|The three letters stand for print working directory. Check the last one in the starter.|The path begins at the root. You can use it to work out exactly where a relative filename will lead.
Look inside a folder|List the named folder from here. You can give the listing command a destination.|You looked inside maps while staying in the original directory. Looking and moving are separate actions.
Read a file|Give the reading command the name of the crew file. Printing its name alone will not open it.|The names came from the file. If someone updates the crew, this same command will display the updated list.
Follow a relative path|Look inside logs first. Join that folder name and the file name with a forward slash.|The path takes two steps from your current directory. You reached the service file without changing folders.
Move between folders|Move into logs and check the new location. Which shorter name now reaches the service file?|After a directory change, relative paths start from the new location. Repeating logs would look for another logs inside it.
Return to the parent|After listing the maps, move up exactly one level. Use two dots for the parent.|You returned to the folder that contains maps. Printing the path confirmed the round trip.
Keep a space inside a name|Keep both words inside a single pair of quotes. Include the folder in the path.|The shell passed one path to the reader. An unquoted space would have separated two arguments.
Map the station|Check your starting position, explore logs, read the two-word filename, then retrace one step.|Someone running your commands ends up back where they started. Later relative paths will still work.

Inspect the first rows|Use the command for the beginning of a file. The number after its line option sets the limit.|You can sample the start of a long log without printing every record.
Check recent events|Start from the end of the file and request a single line.|The last entry can be read without knowing how many lines the crew file contains.
Find warnings|Match the warning label exactly. Put the text you seek before the path.|The filter keeps each entire matching line. Its other fields tell you which service produced the warning.
Exclude routine events|Find the option that inverts a match. Which label describes the lines you want to leave out?|Excluding routine entries keeps every other severity, including one you may not have anticipated.
Send output down a pipe|Filter first. Send only the matching lines to the command that keeps the last one.|The last warning may be far from the end of the file. The order of the two operations matters.
Count matching lines|Try the search alone. Once it shows only errors, pass those lines to a line counter.|The number measures matching records. A line with the word twice still contributes only one line.
Write a report|Redirect the filtered output into a new file. Read it back in practice to check what was saved.|The report contains matching rows. The original service log is still available for a different report.
Add to a report|Write the first line once. Use the append form of the redirect for the last line.|Appending preserved the earlier entry. Replacing the file twice would have left just the final line.
Separate errors|The complaint is on stream 2. Put the stream number directly beside the redirect.|The error has its own destination. Ordinary output can still go to the screen independently.
Build a service log filter|Keep everything except routine rows in the report. Count the lines in that saved report.|The printed total now refers to the very file an operator can open to investigate the alerts.

Read a setting|Use a dollar sign inside double quotes to read the setting. Match the capital letters.|The shell substituted the configured value. The same command can display a different port at another station.
Assign a variable|Keep spaces away from the equals sign when assigning. Put the space between values inside the printed string.|One value came from your script and the other from its environment. The output joins them in a single line.
Choose the right quotes|Try the two kinds of quotes around the same expression. Which one keeps the dollar sign literal?|Single quotes preserved the characters. Double quotes allowed the variable to expand while keeping its value together.
Join text to a variable|Mark the end of the variable name with braces before writing the suffix.|The underscore belongs to the suffix. Without the braces it could become part of a different variable name.
Read script arguments|Read the second position first. Positions count from one for the arguments supplied to your script.|You changed the display order while leaving the original argument positions intact.
Preserve a supplied filename|Pass the first argument straight to the file reader. Double quotes keep a space inside one path.|The reader opens the supplied file even when its name contains several words.
Count the arguments|Use the special parameter for how many arguments arrived. Then read the file named by the first one.|The count describes the list of arguments. A quoted two-word filename still counts as one argument.
Read the exit status|Ask for the status immediately after the search. Any intervening command would supply its own status.|A matching search returns zero. A search with no match returns one, which is different from the number of lines found.
Detect an empty setting|Test the length of the quoted setting. Use the fallback only when that length is zero.|Empty text selects the local default. A supplied region survives intact, including any spaces.
Build a launch settings viewer|Write the port once. Make both region branches append to that same file.|Each run starts a fresh settings file and produces two lines whether or not a region was configured.

Inspect simulated processes|Ask for the full process listing first. Print the end marker on a separate line.|The marker tells a reader where the changing process list ends.
Look up a worker|Inspect the process list before filtering. Which word identifies the worker across different process numbers?|The search finds a worker by its name, so it can still work when the numeric identifier changes.
See the shell’s own jobs|Count lines from the shell’s own job list. A system-wide process list answers a different question.|The count covers jobs managed by this shell. Other running processes do not enter the total.
Distinguish job and process IDs|Request the long job listing before filtering. Look for a number outside the brackets.|The bracketed number is local to this shell. The process identifier is the number you can use to address the running process.
Count live processes|Inspect the heading of the process list. Exclude that line before counting.|The heading labels the columns. Leaving it in would report one extra process.
Stop one simulated job|Use only the identifier supplied by the lab. Inspect the long job list again afterwards.|The practice job disappeared while the other jobs remained. Always confirm a real process identity before stopping it.
Check a command before continuing|Put the message on the success side of a conditional command pair.|The confirmation appears only after a successful stop. A failed attempt can no longer produce a misleading success message.
Recover after a failure|Send the failure details to a file. Run the short fallback message only when the first command fails.|An operator gets a simple explanation and the error file keeps the detail needed for investigation.
Give a script execute permission|Work through owner, group and others. Add 4 for reading, 2 for writing and 1 for running in each position.|The owner can edit and run the script. The group can read and run it. Everyone else has no access through these mode bits.
Publish a job status report|Capture the jobs on both sides of the simulated stop. Count the saved result from afterwards.|The two files make the effect of the stop visible. The count describes the remaining jobs.

Test a number|Compare the argument count with zero using a numeric equality test. Leave spaces inside the brackets.|The branch depends on how many arguments arrived, even if one argument happens to contain the text zero.
Check a minimum|Check what should happen at exactly two. Choose a comparison that includes equality.|Both two and larger counts take the same branch. Testing the boundary distinguishes a minimum from a strict lower limit.
Check for a file|Use the regular-file test on the quoted first argument. Only read it on success.|The missing path gets a helpful message before a reader tries to open it.
Stop on bad input|Handle the missing argument first. Stop with the specified status before reaching the normal output.|An early exit keeps the rest of the script from using a value it never received.
Repeat over file names|Put the two filenames in the order you need. In the loop body, read one line from the current name.|One loop body produced a sample from each file. The sequence of names controls the output order.
Repeat over all arguments|Use the special expansion that preserves a separate quoted word for each argument.|A filename with a space still produces a single output line. The loop sees the same boundaries as the caller.
Consume one argument|Check the count before removing the first argument. Print the count after that change.|Shifting moves later arguments forward and reduces the count. The guard protects the empty case.
Stop a while loop|Save the current first value before shifting. Make sure each pass reduces the count used by the condition.|The saved name still identifies the item you consumed. The new count tells you how many remain.
Define a reusable function|Define the function once. Inside it, read the last line of its own first argument. Then call it twice.|Each call supplies a new filename. A change to the reading rule now needs only one edit.
Build a report command|Handle a missing argument before the function call. Use the same quoted path for both ends of the report.|The error path stops with a usage message. The normal path can report the first and last records of different files.


Extract one column|Tell the column reader which character separates fields. Start counting fields at one.|The second field keeps its position even when the text in the first field grows. This simple split assumes commas never occur inside a field.
Order records|Try sorting the file directly and inspect where repeated labels appear.|Sorting places equal labels together. The original file keeps its input order because you only printed the result.
Compare numbers|Compare 2 and 10 as text, then as quantities. Choose the option that compares their numeric values.|Numeric ordering puts 2 before 10. Looking only at the first digit would place 10 first.
Remove adjacent repeats|Bring equal names together before removing repeats.|The duplicate filter compares neighbours. Sorting first makes it possible to recognise repeats that started far apart.
Count a group|Group identical lines before asking the duplicate filter to show the size of each group.|The leading number counts occurrences of that particular line. Summing the groups would recover the original line count.
Fold case when searching|Use the search option that treats upper and lower case as equivalent. Read from the supplied path.|The search accepts different spellings of the warning label and preserves each original line in its output.
Filter before extracting|Keep the severity column until you have chosen the error rows. Then select the service field.|Filtering first preserves the information needed to decide which records qualify.
Read from standard input|Feed the file through the input redirect. Leave the counting command without a filename argument.|Reading standard input gives you a bare count that another command can reuse as a number.
Deduplicate service names|Extract just the service field before sorting unique values. Count the saved names afterwards.|Different log entries can refer to the same service. The saved list now has one line per distinct service name.
Summarize the service log|Build the grouped report from the first field. Start again with the full records to count alerts.|The file gives a breakdown by severity. The printed number answers a separate question about all nonroutine events together.

Prepare a report folder|Create the destination directory before redirecting any text into a file inside it.|A redirect can create a file when its parent exists. It cannot create the missing folder for you.
Make nested folders|Look for the directory option that creates missing parents. Use the complete nested path for the setting.|Both directories now exist and the site file sits in the daily folder. Using the parent option also allows an existing directory.
Create a marker|Use the command that can mark a filename without writing a message into it.|A new marker can exist with zero bytes. Checking for content would miss this kind of signal.
Set the job environment|Test the region before writing. Assign the default only when no region was supplied.|A job can now start with an empty setting and still respect a region supplied by its caller.
Read five time fields|Read the first two positions as minute and hour. Keep all five time fields and the command inside one quoted string.|The saved entry describes a daily time. The stars keep the calendar fields unrestricted. Saving text here does not install a real job.
Repair an invalid minute|The minute field runs from 0 to 59. What value marks the start of an hour?|A whole hour begins at minute zero. Sixty minutes past the previous hour belongs in the next hour field.
Limit a job to weekdays|Leave the day of month and month unrestricted. Put the weekday range in the last time field.|The final time field restricts the job to weekdays without changing its time of day.
Repeat at an interval|Use a step in the minute field. Leave the hour unrestricted so the pattern repeats every hour.|The schedule selects minutes 0, 20 and 40 each hour. The interval starts again on the next hour.
Preserve future redirects|Keep the error redirect inside the quoted job description. Put only the schedule destination outside it.|One redirect is saved for the later job. The other writes the schedule now.
Prepare the daily report job|Set the script permissions first. Quote the job, including its two future destinations, as one piece of text.|The job has separate destinations for ordinary results and failure details. The schedule file keeps the instructions for both.

Distinguish missing and empty|Choose the file test that requires some data. Try it with a zero-byte marker.|A present but empty marker takes the empty branch. This check asks whether bytes are available.
Invert a test|Put the negation inside the test and leave a space before the file option.|The message is produced only when the regular-file check fails. A present empty file still counts as a file.
Handle a quiet log|Let the search command itself decide the branch. Save its matches even when they amount to an empty file.|For these readable logs, a match raises the alarm. A quiet run clears old matches by replacing the output file.
Report a failing status|Stop the script after reporting the missing marker. Check what status the caller receives.|A person sees the reason for the pause. Another script can recognise it from the exit code.
Match a region exactly|Keep both words of the region together and compare the full text, including capitals.|A region containing only part of the target name no longer selects the remote branch.
Use a numeric threshold|Try the values just below the threshold and exactly at it. Use a numeric comparison that includes the boundary.|A count equal to the threshold is already busy. Larger numbers follow the same path.
Keep a health history|Replace the report when writing the port. Append the state from whichever branch runs.|The file contains the port followed by the result of this check. It has no stale lines from a previous run.
Record a successful run|Link the marker to the success of the copy. Think about what a failed read should leave behind.|A failed read can still create an empty destination through redirection. The success marker distinguishes a completed read.
Check for multiple failures|Ask whether the file exists before checking its size. Give each failure its own return code.|An absent file and a zero-byte file now send different signals. The normal exit is reached only when both checks pass.
Publish a health report|Write a reason and stop for each failed condition. Leave marker creation until the successful path.|Each run leaves a report that explains the outcome. The success marker is created only after the required checks.

Locate every backup file|Start the search in the backup folder. Select the type that includes regular files and excludes directories.|The result lists file paths under the chosen root, including files in deeper folders.
Copy a single file|Give the source path first and the new name second. Read the copy to check which data reached it.|The original and the sample are separate files. You can experiment with the sample while keeping the backup.
Copy into a directory|Make the destination folder before copying into it. Leave the original filename on the source path.|When the destination is an existing directory, the copied file keeps its original name inside it.
Rename a candidate|Create a copy under the temporary name. Rename that copy once it is ready.|The temporary name has disappeared. The verified file and the original backup are both present.
Remove a scratch file|Check the exact scratch filename in this practice workspace. Remove only that entry, then list what remains.|The listing confirms which entry disappeared. On a real machine a shell removal may bypass the trash.
Copy several named files|Loop over the two requested short names. Build the source path inside the loop and use the same destination folder.|Choosing names explicitly keeps unrelated backup files out of the staged set.
Expand a filename pattern|Leave the wildcard available for the shell to expand. Quote each resulting name when you pass it to the copy command.|Each matched path reached the loop as one item. Quoting the loop variable preserves spaces during the copy.
Protect a restored file|Join the backup directory and argument inside quotes. Change permissions on the new copy only.|The restored file grants read and write access to its owner. The source permissions stay as they were.
Verify the staged copy|Run the line count on the destination after copying. Use input redirection if the output needs only the number.|Counting the staged copy checks the file you intend to use. A matching count alone cannot prove every character is identical.
Rehearse a restore|Copy into a fresh folder. Keep the sorted inventory outside the directory you are inspecting.|The manifest describes the restored files without including itself. Sorting makes repeated inspections easier to compare.

Inspect the incoming report|Print the supplied path as one value, then test whether it names a regular file.|The operator sees which path was checked as well as whether the file was present.
Select a fallback source|Test whether the incoming path has content. Pick the backup when the test fails.|Both missing and empty inputs lead to the backup. A useful live file still takes priority.
Prepare a stable snapshot|Start with the backup path and replace that choice only for useful live data. Copy once after the decision.|Choosing one source before copying keeps the publishing step the same in both cases.
Archive the previous result|Move the existing report out of the way before writing to its old name.|The earlier result is available under yesterday’s name. The new report can be compared with it.
Compare two counts|Feed each file separately to the counter. Append the second result below the first.|The report contains two bare counts in a known order, without filenames or an extra combined total.
Write a compact incident list|Remove routine rows first. Extract service names before sorting away duplicates.|Each affected service appears only once, even when several different incidents mention it.
Publish without partial output|Write to a temporary name first. Allow the move only if the read succeeded.|A failed read leaves the previous published report in place. A successful read promotes the prepared result.
Summarize two sources|Pass each path as an argument to the counter this time. Keep crew before service in the loop.|The filename beside each count makes the result understandable even when the two counts happen to match.
Flag backup use|Write the source label and copy the file inside the same decision branch.|The source label now travels with the chosen data. A reader can tell when the report relies on an older backup.
Automate the island report|Choose the input once. Write the port first, append the filtered count and print the chosen path separately.|The report gives the station and incident count. The terminal output identifies the log behind those numbers.

Keep a filename intact|Keep the whole destination path together, including the variable part. Check the result with a two-word filename.|The port went to a single file with the intended name. Neighbouring reports were left alone.
Investigate an empty delivery|Handle absence before checking the size. Stop after each failure so that only a usable file reaches the counter.|The caller can distinguish a missing delivery from an empty delivery. A successful run returns just the record count.
Verify a recovery log|Keep the raw backup intact. Write distinct names to the report and count from that copy.|The reported number is reproducible because the exact list used to calculate it has been saved.
Sign off on log rotation|Archive the old report first. Choose a usable source, copy it, inspect the saved result and leave the marker last.|The archive preserves yesterday’s report. The preview comes from the new copy, and the marker records completion in this workspace.
`)

import {rows} from "./series-lab"

// Preserve earlier output and state. The extra task reads the result of
// that work, so a script which prints a fixed transcript cannot pass.
const linux=rows(`Save the sorted, distinct crew names to roster. Print the number of lines in roster.~sort crew | uniq > roster;cat roster | wc -l~The crew list is Jo, Lee, Jo on separate lines. What count is printed?~2~3~1~Sorting brings the two Jo entries together before adjacent duplicates are removed.
Save just the ERROR rows in alerts to urgent. Print the number of urgent lines.~grep ERROR alerts > urgent;cat urgent | wc -l~The alerts contain one WARN and two ERROR lines. How many urgent rows remain?~2~3~1~The second filter removes warnings while keeping both errors.
Copy settings to snapshot before appending a line containing Ready to settings.~cp settings snapshot;echo Ready >> settings~Which version contains the newly appended Ready line?~settings only~snapshot only~Both files~A copy records the old contents. Later appends change only the destination named by the redirect.
Save the line count of before to counts and append the line count of after on a second line. Use stdin for both counts.~cat before | wc -l > counts;cat after | wc -l >> counts~Three listed jobs lose one member. What are the two counts in order?~3 then 2~2 then 3~Only 2~The second redirect appends. It keeps the measurement taken before the change.
Only on the path with an argument, save its line count to length using stdin. Preserve the early exit.~cat "$1" | wc -l > length~Without an argument, does this run create length?~No~Yes, with zero~Yes, with the usage text~Exit ends this run before the counting step.
Save the number of distinct first-column values to groups by counting the lines in summary through stdin.~cat summary | wc -l > groups~The first column contains A, A, B, A. What number is saved?~2~4~3~Each summary line corresponds to one distinct first-column value.
Copy the finished schedule to backup.schedule and set that copy to permission mode 600.~cp schedule backup.schedule;chmod 600 backup.schedule~Which permissions does the owner of the backup get with 600?~Read and write~Read only~Read, write and execute~Six combines read and write. The two zeros grant no permissions to group or others.
Only after a successful check copy health to last-good. Preserve both error exits.~cp health last-good~The ready file exists but has zero bytes. Which exit code prevents the copy?~3~2~0~The missing-file check passes. The nonempty check then fails.
Save the line count of manifest to file-count and print the first sorted path from manifest.~cat manifest | wc -l > file-count;head -n 1 manifest~Which path sorts first between practice/note and practice/crew?~practice/crew~practice/note~Neither is listed~Both paths share a prefix and c sorts before n.
Append the chosen source path to reports/today on its own line. Copy the completed report to reports/latest.~echo "$src" >> reports/today;cp reports/today reports/latest~The argument names an empty file. Which path ends the latest report?~backup/service~reports/today~An empty string~The nonempty test fails and the fallback path stays selected.`)

const workstation=rows(`Back in the starting directory, write the value of SITE and then PROFILE on separate lines in context.~echo "$SITE" > context;echo "$PROFILE" >> context~SITE is East and PROFILE is test. Which value is on line two?~test~East~PROFILE~Double quotes expand each variable. Append keeps the previous line.
Save the hidden app version and then the lock file in one file called versions.~cat app/.version app/lock > versions~The version reads 3.11 and the lock reads tools-2. Which appears first?~3.11~tools-2~The filename app/.version~cat reads the supplied files in argument order.
Save the CSV header alone to header and the last row alone to latest.~head -n 1 data/trips > header;tail -n 1 data/trips > latest~A second data row is appended before running the script. What changes?~latest only~header only~Both outputs~The first row stays at the top while the last row changes.
Save sorted unique port names to ports, excluding the header. Print the line count of ports using stdin.~grep -v port data/trips | cut -d , -f 1 | sort | uniq > ports;cat ports | wc -l~The data rows name East, West and East. What count is printed?~2~3~4~Exclude the header before deduplicating port names.
Capture the PROFILE line from settings in declared. Append the contents of active to declared.~grep PROFILE settings > declared;cat active >> declared~Settings says PROFILE=local and the environment selects test. What is the last line?~test~PROFILE=local~local~The line appended from active reflects the environment supplied for this run.
Copy launch to retry and then append the contents of pinned to retry.~cp launch retry;cat pinned >> retry~Does appending the pin to retry change launch?~No~Yes~Only if launch exists~The copy is an independent file. Its new line stays in retry.
Save how many fault lines were captured in fault-count. Test whether faults is nonempty and print that test’s exit status.~cat faults | wc -l > fault-count;test -s faults;echo $?~With no failed events, what is the final printed status?~1~0~2~Testing for a nonempty file fails when the file contains no lines.
Append the configured port number alone to defaults. Save a sorted copy in ordered.~grep PORT settings | cut -d = -f 2 >> defaults;sort defaults > ordered~For PORT=9090 which text is appended?~9090~PORT~PORT=9090~The equals sign separates the two fields. Select the second one.
Append the number of lines in results to manifest, using stdin. Save the completed manifest as release.~cat results | wc -l >> manifest;cp manifest release~Two identical PASS lines and a single FAIL line produce how many distinct lines?~2~3~1~The sorted event list removes duplicates before the count is appended.
Write out/check by joining out/env and out/schema in that order. Print its first and last lines.~cat out/env out/schema > out/check;head -n 1 out/check;tail -n 1 out/check~Which file supplies the last line of out/check?~out/schema~out/env~app/lock~The schema is concatenated after the environment.`)

function shellRevision(id,j,t){
 const [goal,commands,...edge]=(id==="linux"?linux:workstation)[j]
 const answer=t.answer+"\n"+commands.split(";").join("\n")
 const topic=t.topic+"\nThen complete this extra step without losing earlier output. "+goal
 return {topic,answer,edge,hint:edge[4],spec:{shell:{...t.spec.shell,answer}}}
}

const histories=rows(`route.txt~The route changed after the baseline tag. Which command reads the old file?~git show baseline:route.txt~cat route.txt~git show HEAD:route.txt~A tagged snapshot keeps its original contents across later commits.
crew.txt~Two separate commits update crew and route. What does the baseline still identify?~The starting commit~The crew commit~The route commit~A tag stays on its original commit while the branch advances.
route.txt~Does creating a branch called review immediately switch to it?~No~Yes~Only after a merge~Creating a branch adds a reference. Switching requires a separate action.
note.txt~After publishing main, a local review branch is created. Where does that branch exist?~Locally only~On the remote only~In both repositories~A previous push cannot publish a branch created later.
route.txt~The review branch records a snapshot. If the current branch gets another commit, what happens to review?~It stays put~It advances too~It disappears~Only the branch receiving the new commit moves.
route.txt~Where does the resolved line Bay Hill belong after the merge?~The merged snapshot~Only the baseline tag~Only the unstaged diff~Committing a conflict resolution makes it part of the resulting tree.
route.txt~A topic is rebased and then merged. Does the original baseline tag move?~No~Yes, with topic~Yes, with main~Rebase updates the branch it rewrites. Independent tags keep their targets.
check.txt~What does a revert do to the earlier faulty commit?~Keeps it in history~Erases it~Turns it into a tag~A revert adds a new commit that reverses an earlier change.
route.txt~A fix is cherry-picked onto stable. Which branch should review follow for this handoff?~stable~main~origin/main~The backport belongs to the maintenance line, which is the final checked-out branch.
check.txt~Which release contains the new verification commit on main?~v2.0~v1.0~v1.1~The verification commit preceded the new main release. Stable received a separate backport.`)
const studioHistory=rows(`note.txt~After creating review at the intake tip, which branch is still active?~intake~review~main~Creating review does not change the active intake branch.
route.txt~Which service version should a branch created after both commits contain?~Late~Morning~The initial route~A branch at the latest tip sees the second committed version.
crew.txt~What happens to the demo tag when the learner switches back to main?~It keeps its target~It follows main~It is deleted~An independent tag can identify the pilot changes even after switching away.
route.txt~Which comparison includes both new commits?~baseline to review~Last parent to HEAD~review to review~The starting snapshot precedes both changes. Comparing only the last parent omits the first change.
crew.txt~Do two separate commits make two separate copies of the current working directory?~No~Yes~Only after tagging~History stores snapshots. Checking out a branch selects one working tree state.
crew.txt~A merge is followed by a comparison against the start. Which tag still identifies the starting snapshot?~baseline~preview~The latest branch tip~The baseline was recorded before integration.
route.txt~Which text should the resolved route show from review?~Bay then Hill~Just Bay~Just Hill~The reviewed commit includes the line chosen during conflict resolution.
route.txt~After integrating the fetched route, which snapshot can show the local state from before fetching?~baseline~review~The updated main tip~Recording a tag before the fetch and merge preserves the original local snapshot.
route.txt~A new revert commit restores the earlier contents. Does that guarantee identical history?~No~Yes~Only if the branch is renamed~Matching file contents can come from different sequences of commits.
route.txt~Which reference holds the reviewed maintenance change?~fix~next~The starting snapshot~The fix tag points at the cherry-pick on stable. The larger integration is kept on main.`)

export function terminalRevision(id,j,t){
 if(id==="linux"||id==="studio2")return shellRevision(id,j,t)
 if(id!=="gitops101"&&id!=="studio3")return null
 const studio=id==="studio3"
 const [file,...edge]=(studio?studioHistory:histories)[j]
 const ref=studio&&j===2?"demo":studio&&j===9?"fix":"HEAD"
 const topic="Before starting, mark the current commit with a lightweight tag named baseline.\n"+t.topic+
  "\nFinally create a branch named review at "+ref+" without switching. Use git show to inspect "+file+" from review, then compare baseline to review with git diff in that order. Keep both references."
 const answer="git tag baseline\n"+t.answer+"\ngit branch review "+ref+"\ngit show review:"+file+"\ngit diff baseline review"
 return {topic,answer,edge,hint:"Record the baseline before changing anything. Inspect the requested branch even if it is not checked out.",spec:{git:{...t.spec.git,answer}}}
}

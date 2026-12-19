// A scenario is built by playing these commands against a fresh local repo.
// Files vary across checks. No entry contains a real remote URL.
const add=f=>"git add "+f
const save=m=>'git commit -m "'+m+'"'
const record=(file,msg)=>add(file)+"\n"+save(msg)
const write=(file,text)=>"echo "+text+" > "+file
const change=(file,text,msg)=>write(file,text)+"\n"+record(file,msg)
const join=(...lines)=>lines.join("\n")
const route="route.txt",crew="crew.txt",note="note.txt",test="check.txt"
const status="git status --short",log="git log --oneline",diff="git diff",cached="git diff --staged"
const main="git switch main",topic="git switch topic",create="git switch -c topic",combine="git merge topic"
const fetch="git fetch origin",sync="git merge origin/main",push="git push origin main"
const edit=write(route,"Express"),newRoute=change(route,"Express","Express route")
const staff=change(crew,"Ari","Assign Ari"),newNote=change(note,"Ready","Add notice")
const conflict=join(create,change(route,"Hill","Hill stop"),main,change(route,"Bay","Bay stop"))
const diverged=join(create,newRoute,main,staff)
const paired=join(conflict,combine)
const fix=write(route,"Bay Hill")
const release=join("git branch stable",newRoute,newNote)
const faulty=change(route,"Closed","Close route")
const regression=join(change(note,"Open","Open desk"),change(crew,"Kai","New crew"),change(test,"bad","Break gate"),change(note,"Late","Shift desk"))
const search="git bisect start HEAD HEAD~4"
const hunt=join(search,"git bisect good","git bisect bad")
const setups={
  clean:"",edit,untracked:write(note,"Ready"),chosen:join(edit,add(route)),
  mixed:join(edit,write(crew,"Ari")),split:join(edit,add(route),write(route,"Night")),
  both:join(edit,write(crew,"Ari"),"git add ."),
  saved:newRoute,two:join(newRoute,staff),topic:join(create,newRoute),
  ahead:join(create,newRoute,main),diverged,conflict,paired,release,
  peer:"",local:staff,fetched:fetch,publish:join(fetch,sync,newNote),
  review:join(create,newRoute,newNote),private:join(diverged,topic),
  broken:faulty,later:join(faulty,staff),regression,
  patch:join("git branch stable",staff,newRoute),tagged:join("git tag v1.0",newRoute),
  final:join("git branch stable",create,newRoute,newNote,main,staff)
}
const remoteScenarios=new Set(["peer","local","fetched","publish"])
const variants=[["Pier","Jo"],["Jetty","Kai Lee"],["Oak","Mia"]]
export const fixturesFor=name=>{
  if(!Object.hasOwn(setups,name))throw Error("Missing Git scenario "+name)
  return variants.map(([port,person])=>({
    files:{[route]:port+"\n",[crew]:person+"\n",[test]:"good\n"},
    setup:setups[name],remote:remoteScenarios.has(name)?newRoute:null
  }))
}
const lessons=[]
function task(scene,title,idea,sample,trace,goal,answer,start=""){
  lessons.push({scene,title,idea,sample,trace,goal,answer,start})
}

// 1 · First project history
task("clean","Read the working tree","Your working tree contains the files you can edit. ls lists their names. cat followed by a name displays a file.","cat crew.txt","In the first practice repository the crew file contains Jo. Reading it leaves all three columns unchanged.","List the project files and then read route.txt.",join("ls","cat route.txt"))
task("edit","Read a short status","Git compares the latest saved snapshot, selected changes and working files. In short status, M in the second column means an edit is still outside the staging area.","git status","Look for a space before M next to route.txt. That space means nothing has been staged.","Show the short status of this edited repository.",status,"git stats --short")
task("edit","Inspect an edit","git diff shows removed text with a minus and added text with a plus. This lab compares whole text files.","git diff route.txt","The minus line contains Pier and the plus line contains Express. The route is the only changed file.","Read the working copy of route.txt, then inspect all unstaged changes.",join("cat route.txt",diff))
task("clean","Change a working file","The > operator replaces a file’s contents. The last saved version stays intact until you create a commit.","echo Open > note.txt","A new note appears in Working. Its HEAD and Staged cells are still empty.","Replace route.txt with Express, then inspect the unstaged diff.",join(edit,diff))
task("edit","Stage your first file","git add copies the current contents of one file into the index, also called the staging area. This selects it for the next commit.","git add crew.txt","crew.txt already matches its saved version. Selecting it leaves the route edit outside the index.","Stage only the edit to route.txt.",add(route),add(crew))
task("chosen","Inspect the index","git diff --staged compares the selected snapshot with HEAD, the current commit. Plain diff compares your working files with the index.","git diff","Plain diff reports no differences here because the working and staged copies match. HEAD still has the old route.","Show what the next commit would change.",cached,diff)
task("chosen","Save a snapshot","A commit records the staged snapshot. Use -m followed by a short message in quotes. In this course use the exact requested message.","git commit -m \"Explain the change\"","The subject appears beside a new dot. The latest commit now contains Express.","Commit the selected route with the message Express route.",save("Express route"))
task("untracked","Track a new notice","Two question marks mean Git sees an untracked file. A commit leaves it out until you add it.","git add note.txt\ngit commit -m \"Post update\"","Both commands refer to the same new notice. The graph gains a commit called Post update.","Stage note.txt and commit it as Add notice.",record(note,"Add notice"),save("Add notice"))
task("saved","Read the history","git log --oneline lists short commit IDs and messages with the newest first. A commit ID identifies a particular snapshot and its history.",log,"The top entry is Express route. Initial timetable is its parent.","Display the history, then read the current route.",join(log,"cat route.txt"))
task("clean","Save a departure change","Inspect changes before selecting files. The commit message should explain the purpose of this one change.","git status --short\ngit diff","On a clean start status reports a clean tree and diff finds nothing. Repeat after making an edit.","Change route.txt to Express, inspect the unstaged diff and commit the route as Express route.",join(edit,diff,record(route,"Express route")))

// 2 · Reviewable change set
task("mixed","Choose one change","Naming one file keeps unrelated work out of the staging area. A dot selects all changes in this small repository.","git add .","Both edits move to Staged. Naming a single file instead lets you split the work.","Stage the crew edit alone. Keep the route edit in your working tree.",add(crew),"git add .")
task("mixed","Keep a draft local","The commit saves only staged contents. An unstaged edit remains visible afterwards.","git add crew.txt","Only the crew edit is selected. The route remains a working change.","Commit only route.txt as Express route. Leave the crew edit unstaged.",record(route,"Express route"))
task("both","Unstage one path","git restore --staged copies the HEAD version into the index. Your edited working file stays intact.","git restore --staged route.txt","The route returns to its original value in Staged. Working still contains Express.","Unstage only crew.txt and preserve both working edits.","git restore --staged crew.txt","git restore crew.txt")
task("split","See two versions","A file can have a staged edit and a newer unstaged edit. Status then shows MM. Inspect both comparisons before deciding.","git status --short","The first M represents the staged Express change. The second M represents the newer Night edit.","Show the staged changes first and the unstaged changes second.",join(cached,diff),join(diff,cached))
task("split","Commit the earlier edit","Editing a file again leaves the selected version in the index until the next add.","git diff --staged","The plus line says Express even though the working file says Night.","Save the staged Express version as Express route. Leave Night in the working file.",save("Express route"),record(route,"Express route"))
task("split","Refresh the selection","Adding the same path again replaces the earlier selection with the working version.","git diff HEAD","Comparing with HEAD shows Night directly. It skips the intermediate Express version.","Commit the latest Night version as Night route.",record(route,"Night route"))
task("edit","Discard a local experiment","git restore path replaces the working copy with the version in the index. This drops an unstaged edit. Practise only in this disposable repository.","git diff route.txt","Read the plus line before discarding an edit. The original route is on the minus line.","Discard the route experiment and leave a clean repository.","git restore route.txt","git restore --staged route.txt")
task("chosen","Back out a selection","When the edit is staged, first restore the index from HEAD. Then restore the working file from the index.","git restore --staged route.txt","The file now has an unstaged edit. Restoring its working copy is a separate decision.","Discard the selected route edit completely, leaving the original file.",join("git restore --staged route.txt","git restore route.txt"))
task("two","Read an older file","HEAD~1 follows the first parent once. A colon reads the named file at that commit without switching branches.","git show HEAD:crew.txt","HEAD contains Ari. The earlier commit was created before the crew changed.","Read crew.txt from one commit before HEAD.","git show HEAD~1:crew.txt","git show HEAD:crew.txt")
task("mixed","Split two changes for review","Separate commits make it possible to reverse one decision later without reversing the other.","git diff crew.txt","This comparison isolates the crew edit so it can be reviewed independently of the route.","Commit the crew edit first as Assign Ari. Then commit the route as Express route. Leave a clean tree.",join(record(crew,"Assign Ari"),record(route,"Express route")))

// 3 · Two-feature map
task("clean","Name a branch","A branch is a movable label on a commit. git branch with no arguments lists the labels. Giving it a name creates a label without moving you.","git branch draft","The labels draft and main share one dot. The active branch is still main.","Create a branch called topic. Stay on main.","git branch topic",create)
task("clean","Switch while creating","git switch -c makes a branch at your current commit and makes it active.","git switch -c draft","The same dot now carries both labels, with draft active for your next commit.","Create topic and switch to it.",create,"git branch topic")
task("topic","Follow HEAD","HEAD usually follows the active branch. Switching a clean working tree loads the other branch’s files.","git show main:route.txt","This reads the route from main while the working copy stays on topic.","Switch to main and read its route file.",join(main,"cat route.txt"))
task("ahead","Compare branch tips","git diff A B shows how to get from A to B. Reversing the names swaps additions and removals.","git diff topic main","Reading from topic back to main puts Express on the minus line.","Show the change from main to topic without switching.","git diff main topic","git diff topic main")
task("diverged","Find the shared ancestor","A merge base is the common commit from which the two histories diverged. The lab displays a short ID.","git log --oneline topic","Follow the topic log down to Initial timetable. That snapshot is also in the main history.","Find the merge base of main and topic.","git merge-base main topic")
task("ahead","Fast-forward a branch","When main has no independent commits, it can move directly to the topic tip. --ff-only refuses a divergent history.","git merge --ff-only topic","Both labels land on Express route. There is no extra merge dot.","Advance main to topic without an extra commit.",combine,"git merge --no-ff topic")
task("ahead","Preserve an integration point","--no-ff asks for a merge commit even when a fast-forward is possible. Its parents record both tips.","git merge topic","The default merge moves the label directly here. Compare that graph with an explicit merge commit.","Merge topic into main with a separate merge commit.","git merge --no-ff topic",combine)
task("diverged","Join independent edits","A merge joins two lines of history. In this lab different files combine automatically. The active branch receives the result.","git diff main topic","The two differences come from separate files. The merge can retain both edits.","Merge topic into main, keeping both the new crew and the new route.",combine)
task("saved","Branch from an earlier point","A second argument to git branch chooses a starting commit. HEAD~1 points to the previous version.","git branch preview HEAD","The preview label lands on the current dot. An ancestor suffix moves the starting point back.","Create stable at the commit before the current tip. Stay on main.","git branch stable HEAD~1","git branch stable")
task("clean","Build a two-feature map","Start both changes at the same base. The first parent of a merge is the branch you were on when you integrated.","git branch\ngit log --oneline","Only main is listed. Its log starts with a single common snapshot for the two features.","Create topic and commit Express in route.txt as Express route there. On main commit Ari in crew.txt as Assign Ari. Merge topic into main.",join(diverged,combine))

// 4 · Paired repository
task("peer","Meet a teammate’s branch","origin is a simulated teammate. origin/main is your last local observation of their main. It may be out of date.","git log --oneline origin/main","The tracking reference still shows Initial timetable until the next fetch.","Read the route currently recorded at origin/main without fetching.","git show origin/main:route.txt")
task("peer","Refresh the tracking reference","git fetch origin updates origin/main. Your local branch and working files stay in place. The lab never contacts a network.",fetch,"The graph gains the teammate’s Express route. Your working file still holds the original route.","Fetch from origin and print the new origin/main route.",join(fetch,"git show origin/main:route.txt"))
task("peer","Fetch without integrating","After a fetch the graph can show a newer teammate tip while main still points to the original commit.","git diff main origin/main","Before fetching, this comparison reports no differences because the local reference is stale.","Update origin/main but leave local main exactly where it is.",fetch,join(fetch,sync))
task("fetched","Review the incoming patch","Compare the current main with the freshly fetched teammate tip before integrating.","git show origin/main:route.txt","The tracked file already says Express, even though your working copy has not advanced.","Show differences from main to origin/main.","git diff main origin/main","git diff origin/main main")
task("fetched","Integrate the tracked change","Merging a tracking reference brings its work into your active branch. Use the local name origin/main.","git log --oneline origin/main","The tracked history contains Express route above Initial timetable.","Fast-forward main to origin/main.",sync,"git merge main")
task("local","See two lines of work","A teammate changed the route while you changed the crew. Fetch first to make both histories visible.",fetch,"Fetch reveals two tips, Assign Ari locally and Express route at the simulated remote.","Fetch origin. Inspect the common ancestor of main and origin/main.",join(fetch,"git merge-base main origin/main"))
task("local","Combine a teammate’s work","A fast-forward cannot preserve two divergent tips by itself. A merge commit can retain both histories.","git merge origin/main","The tracking label is stale at first. Merging it before fetching leaves the crew change alone.","Fetch and merge the teammate’s work into main.",join(fetch,sync),join(fetch,"git merge --ff-only origin/main"))
task("publish","Publish a local snapshot","git push origin main advances the simulated teammate branch when it contains no unseen work. Inspect the outgoing history first.","git log --oneline","The outgoing tip is Add notice. Check its parent to confirm it includes the teammate’s route.","Publish main with its new notice to origin.",push)
task("local","Recover from a rejected push","A rejected push protects someone else’s newer work. Fetch their change and include it before publishing again.","git fetch origin\ngit diff main origin/main","The comparison shows both contributors’ work. They changed different files.","Publish your crew edit together with the teammate’s route. Use a merge to preserve both histories.",join(fetch,sync,push),push)
task("peer","Coordinate a shared release","Fetch, integrate, make a local change and publish in that order to keep the history linear.","git fetch origin\ngit merge --ff-only origin/main","The fast-forward brings in Express. A later notice can now sit above the shared work.","Bring the teammate’s route into main. Add note.txt containing Ready, commit it as Add notice and publish main.",join(fetch,sync,newNote,push))

// 5 · Change proposal
const amend=m=>'git commit --amend -m "'+m+'"'
const reviewDiff="git diff main topic",proof=change(test,"passed","Verify route")
const proposal=join(amend("Post timetable"),proof)
task("review","Find the scope","Compare the target branch first and the proposal second. Plus lines are additions in the proposal.","git diff main HEAD","The plus lines describe the new route and notice. HEAD is on topic.","Show what topic would change relative to main.",reviewDiff,"git diff topic main")
task("review","Read a proposed file","A colon selects one file at a named commit. You can inspect a proposal without switching branches.","git show main:route.txt","The original destination is still available from main without leaving the proposal.","Read the proposed notice from topic.","git show topic:note.txt")
task("review","Check the baseline","An ancestor can be used anywhere you would give a snapshot name. Compare it with the target before describing a change.","git show HEAD~1:route.txt","The first proposal commit already contains Express. It predates the notice.","Read the route from main, then the route from the first topic commit.",join("git show main:route.txt","git show HEAD~1:route.txt"))
task("review","Check the review order","A reviewer reads the newest entry first in a short log. The diff then shows the combined effect.","git log --oneline main","The main log ends at Initial timetable. The proposed commits live on topic.","Show the topic log, then compare main to topic.",join(log,reviewDiff))
task("review","Rewrite a private subject","Amend replaces the last commit with a new snapshot and subject. Only rewrite work that nobody else relies on.",amend("Describe intent"),"The old subject disappears from the topic log. The replacement still has Express route as its parent.","Rename the unpublished tip to Post timetable without adding another commit.",amend("Post timetable"),save("Post timetable"))
task("review","Fold in a wording fix","Amend includes any staged changes. Check that the staging area contains just the intended correction.",join(write(route,"East"),add(route),amend("Change destination")),"The new destination and subject appear together in the replacement tip.","Change note.txt to Open and fold it into the current commit with the subject Add notice.",join(write(note,"Open"),add(note),amend("Add notice")))
task("review","Attach evidence","A separate evidence commit lets a reviewer examine the test change in isolation.",change("report.txt","OK","Record test"),"The report appears as its own commit after Add notice. Earlier snapshots are untouched.","Set check.txt to passed and commit it separately as Verify route.",proof,join(write(test,"passed"),save("Verify route")))
task("review","Preserve a review point","Creating a branch before amending keeps the original tip reachable for comparison.","git branch before","The label before preserves the submitted version even if you later replace the topic tip.","Keep the old topic tip on draft. Rename the private tip to Post timetable.",join("git branch draft",amend("Post timetable")))
task("review","Check the submitted revision","Review the staged version before publishing a change so you can spot extra edits.",join(write(note,"Open"),add(note),cached),"The staged comparison shows Ready changing to Open. No commit has been created.","Set check.txt to passed, stage it and show the staged diff. Leave it staged.",join(write(test,"passed"),add(test),cached),join(write(test,"passed"),add(test),diff))
task("review","Submit a change proposal","Keep corrections with the private change and supply evidence as its own commit. Review the combined scope before handoff.","git log --oneline topic","Read down from Add notice to Express route to see how the proposed work was split.","Amend the private subject to Post timetable. Set check.txt to passed in a separate Verify route commit. Finally show the diff from main to topic.",join(proposal,reviewDiff))

// 6 · Two contributors edit the same line
const abort="git merge --abort",resolved=join(fix,record(route,"Join stops"))
task("conflict","Inspect both destinations","Compare both tips before integrating. The same route line now has two different replacements.","git show main:route.txt","Bay is the version on the receiving side of this merge.","Read the main route, then the topic route.",join("git show main:route.txt","git show topic:route.txt"))
task("conflict","Encounter a conflict","A normal merge pauses when both branches changed the same line differently. Your current branch stays in place.",join(combine,status),"The merge pauses with UU beside route.txt. No new dot appears yet.","Start merging topic into main. Leave the conflict open.",combine,"git merge --ff-only topic")
task("paired","Locate the blocked file","UU in short status means both sides changed a file and Git needs your decision.","git diff","The plus lines include the marker block that needs a decision.","Show the short status of the paused merge.",status)
task("paired","Read the markers","The block above the divider comes from HEAD. Below the divider is the incoming branch. Markers are temporary text.","cat crew.txt","The crew name is unaffected. Use the same command on the disputed route to see the markers.","Read the working copy of route.txt including its conflict markers.","cat route.txt","git show HEAD:route.txt")
task("paired","Combine both intentions","Replace the entire marker block with the agreed text. Editing alone leaves the resolution unconfirmed.",write(route,"West East"),"The working file contains one clean line. The index still needs your confirmation.","Replace the conflict with Bay Hill on one line. Leave it unstaged.",fix)
task("paired","Confirm the resolution","Adding the corrected file signals that the conflict is resolved. The merge stays open until you commit.",join(write(note,"Ready"),add(note)),"Staging a different file leaves the route conflict open. Select the resolved path itself.","Resolve route.txt to Bay Hill and stage it without committing.",join(fix,add(route)),add(route))
task("paired","Record two parents","A merge commit records the tips of both branches. You can follow either path in the graph.",join(write(route,"West East"),record(route,"Keep both")),"The new dot connects Bay stop and Hill stop. Both histories remain reachable.","Resolve the route to Bay Hill. Finish the merge as Join stops.",resolved)
task("paired","Back out safely","Merge --abort restores the pre-merge state in this clean starting repository. Use it when you need to reconsider a decision.","git merge --abort\ngit status","The working tree is clean again and main still points at Bay stop.","Abandon the pending merge. Keep both branch tips unchanged.",abort,"git restore route.txt")
task("conflict","Check before committing","The staged diff compares your proposed result with the first parent. Review it before closing a merge.",join(write(route,"West East"),add(route),cached),"The minus line shows Bay. The plus line shows the entire proposed replacement.","Merge topic, resolve to Bay Hill, stage the result and inspect the staged diff. Stop before committing.",join(combine,fix,add(route),cached))
task("conflict","Reconcile the manifest","A good handoff keeps both destinations and both parent histories. Confirm the final result from the saved snapshot.","git show HEAD:crew.txt","HEAD still names the receiving branch while the merge is open.","Merge topic into main. Resolve route.txt to Bay Hill, commit as Join stops and read route.txt from HEAD.",join(combine,resolved,"git show HEAD:route.txt"))

// 7 · Choose how to integrate
const replay="git rebase main",ff="git merge --ff-only topic",linear=join(replay,main,ff)
task("ahead","Require a direct advance","Fast-forward only accepts a change when the incoming tip already contains your history. It creates no extra commit.",join(ff,log),"The log contains only the original two snapshots. Both labels now identify the same tip.","Advance main directly to topic without a merge commit.",ff,"git merge --no-ff topic")
task("ahead","Keep a merge boundary","A no-fast-forward merge adds a two-parent commit even when the target could move directly. The graph preserves the integration event.",join("git merge --no-ff topic",log),"Merge topic appears above the feature. The graph shows two lines leaving that dot.","Integrate topic into main with an explicit merge commit.","git merge --no-ff topic",combine)
task("diverged","Find where work split","The merge base is a shared ancestor. Read its identifier before comparing branches.","git merge-base main topic","This ID identifies Initial timetable, the common starting point for both changes.","Print the merge base of main and topic, then show their diff.",join("git merge-base main topic",reviewDiff))
task("diverged","Keep published history","When both tips have been shared, merging keeps their identities intact. A fast-forward cannot join diverged lines.",join(combine,"git show HEAD"),"The new subject is Merge topic. Neither original contributor commit has been replaced.","Join both histories on main and show its short log.",join(combine,log),join(ff,log))
task("private","Replay private work","Rebase takes changes unique to your current branch and applies them after the chosen base. New parents mean new commit IDs.",join(replay,"git show HEAD"),"The replayed Express route now follows Assign Ari. Its parent and ID have changed.","Replay the private topic onto main. Stay on topic.",replay,"git merge main")
task("private","Check a replayed parent","After a one-commit rebase, HEAD~1 names the new base. Inspect it to verify that the teammate’s change survived.","git show HEAD~1:route.txt","Before replay, the parent contains the old route from Initial timetable.","Rebase onto main, then read crew.txt from the new parent.",join(replay,"git show HEAD~1:crew.txt"))
task("private","Compare old and new tips","Keep the original pointer to see which commit was replaced. The file changes between tips can include the new base.","git branch backup","The backup pointer stays on the old version when the active branch moves.","Save topic as draft, replay topic onto main, then compare draft to topic.",join("git branch draft",replay,"git diff draft topic"))
task("diverged","Choose the receiving branch","Rebase rewrites the branch you are on. Switch to the private line before replaying its commits.",join(topic,log),"Read the topic log before replay. It does not yet include Assign Ari.","Move to topic, replay it onto main and show the topic log.",join(topic,replay,log),join("git rebase topic",log))
task("private","Complete a linear integration","Once replay finishes, main is an ancestor of topic. Switch back before moving the target forward.",join(replay,"git diff main topic"),"After replay, only the route differs from main because the crew change is already included.","Rebase topic onto main and advance main to the result. Finish on main.",linear,join(replay,ff))
task("diverged","Deliver a linear history","Keep a safety pointer on the old private work. Replay it onto the shared tip and use a fast-forward as a final check.","git branch backup topic","The backup name attaches to the private feature even though main is active.","Keep the original topic on draft. Rebase topic onto main, fast-forward main to topic and show the final short log.",join("git branch draft topic",topic,linear,log))

// 8 · Recover shared history
const undo="git revert HEAD",earlier="git revert HEAD~1",reset="git bisect reset"
const probe="cat check.txt",diagnose=join(search,probe,"git bisect good",probe,"git bisect bad")
task("broken","Read the last good version","HEAD~1 follows the first parent once. Read the previous route before deciding how to recover.","git show HEAD:route.txt","The current snapshot says Closed. Compare its parent before taking action.","Read the previous route, then the current saved route.",join("git show HEAD~1:route.txt","git show HEAD:route.txt"))
task("broken","Reverse a public change","Revert adds a commit that applies the inverse of an earlier change. Teammates keep the history they have already seen.",join(undo,log),"The new top entry reverses Close route. The original entry remains one step below it.","Undo Close route with a new revert commit.",undo,"git restore route.txt")
task("later","Keep a later fix","A revert can target a commit behind the tip. Independent later edits stay intact.","git revert HEAD","Reverting the latest change would undo Assign Ari and leave the route closed.","Revert Close route while preserving Assign Ari.",earlier,undo)
task("later","Prove the recovery","Read the restored file and the independent change from the new commit. This checks both effects of the recovery.","git show HEAD:check.txt","The check file reads good. Read other files the same way to verify recovery.","Revert the closure, then read route.txt and crew.txt from HEAD.",join(earlier,"git show HEAD:route.txt","git show HEAD:crew.txt"))
task("regression","Define a search interval","Bisect searches between a known bad version and an older good version. Supply the bad reference first. It checks out a midpoint for testing.","git bisect start HEAD HEAD~3","With a three-step interval the midpoint is New crew. Changing the older boundary changes the search.","Start a bisect with HEAD bad and HEAD~4 good. Stay at the first midpoint.",search,"git bisect start HEAD~4 HEAD")
task("regression","Test the midpoint","During bisect, HEAD points to the revision being tested. In this lab check.txt contains the test verdict for that revision.","git bisect start HEAD HEAD~2\ncat check.txt","The midpoint here is Break gate. Its file says bad, so it belongs on the failing side.","Search from bad HEAD to good HEAD~4 and read check.txt at the midpoint.",join(search,probe))
task("regression","Narrow the search","A good result moves the lower boundary forward. A bad one moves the upper boundary back.",join(search,"git bisect good",log),"The log now begins at Break gate. The search has advanced beyond New crew.","Start with HEAD bad and HEAD~4 good. Mark the first midpoint good, then read check.txt at the next candidate.",join(search,"git bisect good",probe),join(search,"git bisect bad",probe))
task("regression","Identify the first failure","When the boundaries are adjacent the newer one is the first failing commit. Read the verdict before marking each midpoint.",join(search,probe,"git bisect good"),"The first verdict is good. Git now selects a later commit for the next test.","Search HEAD to HEAD~4. Read check.txt at each midpoint and mark each result until the first bad commit is identified.",diagnose)
task("regression","Return to the branch","Bisect reset returns you to the branch where you started. It does not undo the bug.",join(search,reset),"Reset returns to Shift desk even when the investigation ends early.","Find the first failure between HEAD and HEAD~4 with bisect. Reset the search and show the short log on main.",join(hunt,reset,log),join(hunt,log))
task("regression","Restore the service","Finish the search before reverting. Count back from the original branch tip to target the failing change and preserve later work.",join(search,reset,log),"After reset, count from Shift desk to the failing change before choosing an ancestor.","Bisect HEAD to HEAD~4 to identify the first bad change. Reset, revert Break gate on main and read the repaired check.txt.",join(hunt,reset,earlier,probe))

// 9 · Backport one fix
const stable="git switch stable",pick="git cherry-pick main",v1="git tag v1.0",v2="git tag v1.1"
task("saved","Mark a release","A lightweight tag gives an existing commit a lasting name without switching branches.","git tag v2.0","The new tag and main share the current commit. No files change.","Tag the current release v1.0.",v1,"git branch v1.0")
task("tagged","Read the released version","A branch can advance while a tag still points to the earlier release. Show the tag list to find release names.","git show main:route.txt","The current branch contains Express. The earlier tag preserves a different destination.","List tags, then read the route at v1.0.",join("git tag","git show v1.0:route.txt"))
task("two","Label an older release","Place the tag directly on a named ancestor when the release predates your current work.","git tag v2.0 HEAD~2","Two first-parent steps back puts the label on Initial timetable.","Tag the Express route commit v1.0 without moving main.",v1+" HEAD~1",v1)
task("tagged","Branch from a tag","A maintenance branch starts at the shipped snapshot. Future commits can move the branch without moving the tag.","git switch -c hotfix v1.0","The active hotfix branch starts at the release. The later main change stays separate.","Create stable at v1.0 and switch to it.","git switch -c stable v1.0","git switch -c stable")
task("patch","Review candidate changes","A backport takes a selected fix to an older release. Inspect the full difference first so you know what to leave behind.","git diff stable HEAD","Two files differ between the lines. Only the route belongs in the patch.","Show the diff from stable to main, then show the main log.",join("git diff stable main",log))
task("patch","Pick just the fix","Cherry-pick applies one commit’s change on your active branch. A merge would bring the other work with it.",join(stable,"git cherry-pick main~1"),"Picking the parent here brings over Assign Ari alone. Check the source tip to locate the route change instead.","Switch to stable. Bring over only Express route from the tip of main.",join(stable,pick),join(stable,"git merge main"))
task("release","Reach behind the tip","When the fix is followed by unrelated work, select the fix by its distance from the source tip.",join(stable,pick),"Picking main directly brings over only Add notice. The route change is one step earlier.","On stable, pick Express route from main without bringing Add notice.",join(stable,pick+"~1"))
task("patch","Check for unwanted edits","Compare the patched branch against main. The omitted crew edit should be the only remaining difference.","git diff main stable","The comparison runs from the development tip back to the unpatched release.","Pick only Express route onto stable. Show the diff from stable to main.",join(stable,pick,"git diff stable main"))
task("patch","Protect the release label","A patch release deserves a new tag. Preserve the original name to keep older builds reproducible.","git tag v1.0 stable","The tag marks the existing stable snapshot while you stay on main.","Label the old stable tip v1.0, pick the main tip onto stable and tag the result v1.1.",join(stable,v1,pick,v2),join(stable,pick,v1,v2))
task("release","Ship a maintenance patch","Name both snapshots and check the actual release delta. Exclude unrelated notices from the maintenance line.","git diff stable main~1","This comparison stops before the notice. Only the route belongs in the patch.","On stable, tag the original v1.0. Pick only Express route from main, tag v1.1 and show the diff from v1.0 to v1.1.",join(stable,v1,pick+"~1",v2,"git diff v1.0 v1.1"))

// 10 · Coordinate the release
const tag="git tag v2.0",hotfix=join(stable,"git cherry-pick topic~1",v2)
task("final","Audit the release lines","A local branch list identifies the lines of work. Inspect the incoming timeline before picking a change.","git log --oneline main","The main log contains Assign Ari but no proposed notice or route.","List the local branches and show the topic log.",join("git branch",log+" topic"))
task("final","Separate release scopes","Compare each line against the common maintenance point to separate the two contributors’ work.","git diff main topic","A direct comparison mixes both contributors’ edits. Compare each to the common starting point to separate them.","Show the changes from stable to main, then stable to topic.",join("git diff stable main","git diff stable topic"))
task("final","Protect the baseline","Tag the maintenance starting point by name so the active development branch stays selected.","git tag v1.0 HEAD~1","The first parent of the current main tip is also the original stable snapshot.","Tag stable as v1.0 and stay on main.",v1+" stable",v1)
task("final","Bring the work together","A merge keeps both contributors’ changes and records the meeting point. Read the new snapshot for evidence.","git show topic:note.txt","The proposed notice reads Ready before integration. Verify the saved result after merging.","Merge topic into main. Read the crew, then the route from HEAD.",join(combine,"git show HEAD:crew.txt","git show HEAD:route.txt"))
task("final","Test the integrated revision","Evidence belongs on top of the integration it verifies. Check the position of the evidence commit in the graph.",change(test,"ready","Check inputs"),"This example records evidence on the current branch. For an integration test, merge first.","Merge topic into main. Set check.txt to passed in a new Verify route commit.",join(combine,proof),join(proof,combine))
task("final","Tag a tested build","Release names should point to the tested revision, including its evidence.","git tag v2.0 main","This would label the current main tip. Run the tag command only after the required evidence is committed.","Merge topic into main. Commit check.txt containing passed as Verify route. Tag that commit v2.0.",join(combine,proof,tag))
task("final","Keep a narrow patch","The maintenance release needs one route fix. Select the topic parent so no notice or staffing change is imported.","git show topic~1:route.txt","The topic parent already contains Express. The notice was added one commit later.","Pick only Express route onto stable and label the patched tip v1.1.",hotfix,join(stable,"git cherry-pick topic",v2))
task("final","Compare release channels","Inspect the delta between published versions to spot accidental backports. Both releases should now contain the route.","git diff stable main","Before patching, the crew is the only difference between stable and main.","Merge topic into main and tag v2.0. Pick Express route alone onto stable, tag v1.1 and show the diff from v1.1 to v2.0.",join(combine,tag,hotfix,"git diff v1.1 v2.0"))
task("final","Withdraw a notice","A revert on the shared line can reverse a contributor’s individual commit even after a merge. Use the source branch name.",join(combine,"git revert topic"),"The new revert removes the notice while the route and crew survive.","Merge topic into main. Revert Add notice using the topic tip. Show the short log.",join(combine,"git revert topic",log),join(combine,undo,log))
task("final","Deliver two releases","Use tags to document the baseline, verified integration and maintenance patch. Return to the shared line for handoff.","git tag v1.0 stable\ngit branch","The tag preserves the original release. The branch list still includes all three development lines.","Tag stable v1.0. Merge topic into main. Set check.txt to passed, commit as Verify route and tag v2.0. Backport only Express route to stable, tag v1.1 and return to main.",join(v1+" stable",combine,proof,tag,hotfix,main))

task("split","Audit a partial commit","A commit takes the staged snapshot. Later edits remain available for a separate review.",cached,"The staged comparison shows Express. The newer Night edit stays outside this snapshot.","Commit the staged route as Day service. Show the remaining diff and leave the working edit alone.",join(save("Day service"),diff))
task("paired","Rescue a blocked merge","Resolve the team decision, record the merge and label the approved version.",join(abort,"git tag baseline"),"Aborting first would label the unmerged state. Completing the merge first lets you tag the agreement instead.","Resolve the route to Hill Bay, commit as Agree route and tag it approved.",join(write(route,"Hill Bay"),record(route,"Agree route"),"git tag approved"))
task("local","Publish without rewriting peers","Replay your private edit onto the fetched shared version before publishing a linear history.","git rebase main","Rebasing main on itself leaves the history unchanged. Fetch the teammate’s actual tip before choosing a base.","Fetch origin. Rebase local main onto origin/main, publish main and show its short log.",join(fetch,"git rebase origin/main",push,log))
task("later","Recover and label the fix","Preserve the original branch tip for comparison and label the recovered revision.","git branch before","The extra pointer shares the incident tip and will stay there when main receives its repair.","Keep the tip on incident. Revert Close route on main, tag the repair fixed and compare incident to fixed.",join("git branch incident",earlier,"git tag fixed","git diff incident fixed"))

const tips=[
  "The working file can change after staging. Compare the three columns before committing.",
  "Check the subject and order of each commit in the graph.",
  "Look for the active branch before editing. A new branch initially shares its parent’s tip.",
  "Fetch updates origin/main. Integration updates your local branch. Push publishes it.",
  "Look for an updated subject and a separate test commit above it.",
  "After editing, add the resolved file. The merge commit should have two parents.",
  "Replay the private branch first. A fast-forward can then move the shared branch.",
  "Read the verdict at each midpoint and return to the original tip before reverting.",
  "Look for the selected patch on stable and check which changes stayed on main.",
  "Follow each release label back to its intended commit. Check the active branch last."
]
export function installGit(c){
  c.desc="Stage edits, resolve conflicts and ship releases with an offline practice repository and a live commit graph."
  for(const [i,data] of lessons.entries()){
    const r=c.lessons[i],{scene,title,idea,sample,trace,goal,answer,start}=data
    const project=i<100 && i%10===9
    const guide={title,idea,sample,trace}
    const mode=project?"Mini-project":start?"Debug":"Git workshop"
    const git={fixtures:fixturesFor(scene),answer}
    const hint=(start?"Compare the starter with the command form. ":"")+"Try one line at a time in the practice repository.\n"+sample+"\n"+idea
    const task={l:{lang:"Git"},spec:{git},start,answer,topic:goal,caption:title,guide,hint,why:idea,application:true}
    if(i>=100 && r.kind!=="Final review")r.kind="Git assessment"
    r.title=title
    if(i>=100)r.group=c.units[r.j].title=title
    r.info=[sample,guide.trace]
    r.foundation={guide,task,mode,requires:project?[i-4,i-1,i]:i?[i]:[]}
  }
}
const builds=[
  ["mixed","Prepare a review","Commit only crew.txt as Staff rota. Leave the route edit unstaged and display its diff.",join(record(crew,"Staff rota"),diff)],
  ["diverged","Integrate two contributors","Keep the current main tip on preflight, merge topic into main and tag the integration candidate.",join("git branch preflight",combine,"git tag candidate")],
  ["conflict","Settle a disputed route","Merge topic into main. Set route.txt to Bay via Hill. Commit as Confirm stops and display the saved route from HEAD.",join(combine,write(route,"Bay via Hill"),record(route,"Confirm stops"),"git show HEAD:route.txt")],
  ["regression","Document the regression","Bisect HEAD to HEAD~4 until the first bad commit is found. Reset, revert Break gate and tag the recovered tip restored.",join(hunt,reset,earlier,"git tag restored")],
  ["final","Hand off both releases","Merge topic into main, tag v2.0 and backport only Express route onto stable. Tag the fix v1.1, compare v1.1 to v2.0 and return to main.",join(combine,tag,hotfix,"git diff v1.1 v2.0",main)]
]
export function gitCapstone(n){
  const [scene,title,caption,answer]=builds[n]
  const git={fixtures:fixturesFor(scene),answer}
  return [{type:"code",title,caption,start:"",answer,l:{lang:"Git"},spec:{git},why:tips[n*2+1],
    file:"Commands.txt",files:()=>gitFiles(git)}]
}
export function gitFiles(git){
  return {"Starting-repositories.json":JSON.stringify(git.fixtures,null,2),
    "Simulator.txt":"ByteQuest Git lab. Every script starts with a fresh in-memory repository built from the listed files and setup commands. The remote is simulated. Use the commands inside ByteQuest only."}
}

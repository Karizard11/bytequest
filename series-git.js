import {fixturesFor} from "./git-course"
import {lab,instructions} from "./series-lab"

// Each slice starts from an actual repository checkpoint. A later exercise
// removes the checkpoint and asks for the same operations from scratch.
const chapters=[
 ["clean","The lab starts after git init with an initial commit. A branch names a commit. Editing a file leaves HEAD untouched.",
 ["Inspect short status","git status --short","How many changed paths?","0"],
 ["Create branch starting at the current tip, named intake, without switching","git branch intake","Which branch is active?","main"],
 ["Switch to intake and write Open to note.txt","git switch intake\necho Open > note.txt","Which file is untracked?","note.txt"],
 ["Read the new file, stage it and commit as Open desk",'cat note.txt\ngit add note.txt\ngit commit -m "Open desk"',"What is the new commit subject?","Open desk"],
 ["What does intake point to just after git branch intake?","The current commit","An empty directory","An untracked notice"]],
 ["edit","route.txt has an unstaged change to Express. A commit records the index as it stood at the last add, even after another edit.",
 ["Stage route.txt","git add route.txt","What route is staged?","Express"],
 ["Replace route.txt with Evening","echo Evening > route.txt","What is the working route?","Evening"],
 ["Inspect the selected diff then commit as Morning service",'git diff --staged\ngit commit -m "Morning service"',"Which route was committed?","Express"],
 ["Inspect the remaining diff, stage route.txt and commit as Late service",'git diff\ngit add route.txt\ngit commit -m "Late service"',"Which route is at HEAD?","Evening"],
 ["Which version is saved by a commit after add followed by another edit?","The selected version","The latest working version","The parent version"]],
 ["clean","Switching with -c creates a new line of work. A commit made there leaves main pointing to its original tip.",
 ["Create and switch to pilot","git switch -c pilot","Which branch is active?","pilot"],
 ["Replace crew.txt with Liv and stage the file","echo Liv > crew.txt\ngit add crew.txt","What name is staged?","Liv"],
 ["Commit as Pilot crew and tag the new tip demo",'git commit -m "Pilot crew"\ngit tag demo',"Which branch advanced?","pilot"],
 ["Return to main and inspect crew.txt at demo","git switch main\ngit show demo:crew.txt","Which name does show print?","Liv"],
 ["After switching back, how can we read Liv without moving main?","git show demo:crew.txt","cat crew.txt","git status"]],
 ["split","Express is staged and Night is in the working copy. Plain diff compares the index with the working copy. Use --staged to compare HEAD with the index.",
 ["Inspect only the selected changes","git diff --staged","What is the added route?","Express"],
 ["Inspect only the unstaged changes","git diff","What route replaces Express?","Night"],
 ["Save the selection as Add express",'git commit -m "Add express"',"What route is now in HEAD?","Express"],
 ["Save the remaining route as Night timetable and compare HEAD~1 with HEAD",'git add route.txt\ngit commit -m "Night timetable"\ngit diff HEAD~1 HEAD',"What is the new route?","Night"],
 ["Which comparison includes only changes destined for the next commit?","git diff --staged","git diff","git log --oneline"]],
 ["mixed","The working route is Express and the crew is Ari. Give reviewers one purpose per commit by adding named files instead of the whole directory.",
 ["Select only route.txt","git add route.txt","Which file stays unstaged?","crew.txt"],
 ["Display the selected diff and save it as Express only",'git diff --staged\ngit commit -m "Express only"',"Which file did the commit change?","route.txt"],
 ["Select crew.txt and read its working contents","git add crew.txt\ncat crew.txt","What name is selected?","Ari"],
 ["Commit as Rota only and tag the new tip ready",'git commit -m "Rota only"\ngit tag ready',"How many commits did these steps add?","2"],
 ["What would git add . select at the starting point?","Both edits","Only the crew","Only the route"]],
 ["diverged","main changed crew to Ari while topic changed the route to Express. A merge can keep both changes because they touch different files.",
 ["Preserve the main tip on branch original","git branch original","Which branch is active?","main"],
 ["Merge topic","git merge topic","How many parents does the merge have?","2"],
 ["Inspect the route at HEAD and compare original to HEAD","git show HEAD:route.txt\ngit diff original HEAD","Which file changed from original?","route.txt"],
 ["Tag the integrated tip preview and read crew.txt at that tag","git tag preview\ngit show preview:crew.txt","What name was retained?","Ari"],
 ["What happens to original when main advances?","It keeps its previous tip","It follows main","Git deletes it"]],
 ["conflict","main chose Bay and topic chose Hill for route.txt. Merge the branches, replace the conflict text deliberately and stage the agreed file.",
 ["Merge topic into main","git merge topic","Which path conflicts?","route.txt"],
 ["Replace route.txt with Bay then Hill, on one line","echo Bay then Hill > route.txt","How many files still need staging?","1"],
 ["Stage the resolved route","git add route.txt","How many unresolved files remain?","0"],
 ["Commit as Both ports and read the route from HEAD",'git commit -m "Both ports"\ngit show HEAD:route.txt',"Which route is saved?","Bay then Hill"],
 ["What marks an edited conflict as resolved?","Stage the file","Read the file","Inspect history"]],
 ["peer","A simulated teammate pushed Express. Fetch updates a tracking reference without moving your local branch. Inspect their patch before integration.",
 ["Fetch origin","git fetch origin","Which reference tracks their main?","origin/main"],
 ["Compare main with origin/main","git diff main origin/main","Which file changed?","route.txt"],
 ["Merge origin/main","git merge origin/main","Which local branch advanced?","main"],
 ["Tag the result reviewed and read route.txt from that tag","git tag reviewed\ngit show reviewed:route.txt","Which route did you accept?","Express"],
 ["Which operation updates the tracking reference while preserving local files?","fetch","merge","revert"]],
 ["later","The route changed to Closed one commit before Ari joined the crew. Revert a specific commit to undo its effect while keeping later work.",
 ["Read the route at HEAD~1","git show HEAD~1:route.txt","Which route is shown?","Closed"],
 ["Save a branch called incident at the current tip","git branch incident","Which name is in crew.txt?","Ari"],
 ["Revert HEAD~1","git revert HEAD~1","Which file did the correction change?","route.txt"],
 ["Compare incident to HEAD then tag the corrected tip reopened","git diff incident HEAD\ngit tag reopened","Who still appears in crew.txt?","Ari"],
 ["Which operation retains history and adds a correction?","revert","restore","switch"]],
 ["final","A stable branch starts before the main crew change and two topic commits. topic added Express then a notice. Backport just Express and keep the full release on main.",
 ["Merge topic into main and tag it next","git merge topic\ngit tag next","Which branch now has the notice?","main"],
 ["Switch to stable","git switch stable","What is the active branch?","stable"],
 ["Cherry-pick topic~1 onto stable","git cherry-pick topic~1","What route is now on stable?","Express"],
 ["Tag the patch fix, compare fix to next and return to main","git tag fix\ngit diff fix next\ngit switch main","How many file differences remain between fix and next?","2"],
 ["What gets copied by cherry-pick topic~1?","One selected change","All commits on topic","The full working directory"]]
]
const ranges=[[0,1],[1,2],[2,3],[0,2],[3,4],[1,3],[2,4],[0,3],[1,4],[0,4],[0,4]]
export function gitSeries(c,j,k){
 const [scene,idea,...parts]=chapters[j],edge=parts.pop()
 const [a,b]=ranges[k],ids=Array.from({length:b-a},(_,n)=>n+a)
 const script=(i,n)=>parts.slice(i,n).map(p=>p[1]).join("\n")
 const before=script(0,a)
 const fixtures=fixturesFor(scene).map(f=>({...f,setup:[f.setup,before].filter(Boolean).join("\n")}))
 const extra=k===10?"\ngit tag handoff\ngit log --oneline":""
 const answer=script(a,b)+extra
 const sample=a?before:parts[0][1]
 const trace="Watch the active branch, HEAD, index and working tree separately. "+idea
 const goal=(before?"Already completed\n"+before+"\n":"")+"Continue in the simulated repository. Use the stated names and messages.\n"+instructions(parts,ids)+(extra?"\nTag the final HEAD handoff and display the one-line history.":"")
 const idx=b-1
 const forecast=[idea+"\nStarting from the original repository, trace\n"+script(0,b)+"\n"+parts[idx][2],parts[idx][3],trace]
 return lab(c,j,k,{lang:"Git",ext:"txt",idea,sample,trace,goal,title:parts[idx][0],answer,spec:{git:{fixtures,answer}},forecast:[0,1,2,4].includes(k)?forecast:null,edge})
}

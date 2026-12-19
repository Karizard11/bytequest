// One fresh incident per module. The last column explains the observable outcome.
export const cases=[
[
['Your prompt shows /home/lee/bay. You enter cd ../logs. Where are you?', '/home/lee/logs','/home/lee/bay/logs','/logs','.. takes you to the parent of bay before logs is added.'],
['A filter returns two normal lines and one error. You redirect only stdout. How many lines reach the file?', '2','1','3','Errors travel on a separate stream unless explicitly merged.'],
['SITE is set to an empty string. Which expansion produces bay?', '${SITE:-bay}','${SITE-bay}','$SITE','The colon opts into treating empty and unset the same way.'],
['A report runs in the background. Which event proves the report succeeded?', 'wait returns zero','The parent shell prints a prompt','A PID exists','A process can be created successfully and then fail. Read its exit status.'],
['The report requires a file path. Running it with no arguments should do what?', 'Print usage and exit nonzero','Guess a path and continue','Report success with no output','The caller needs both a useful message and a machine-readable failure.'],
['The lines are bay, hill, bay. What must happen before uniq -c can count bay twice in one group?', 'Sort the lines','Strip the commas only','Reverse the input','uniq combines adjacent equal lines.'],
['The first of two pipeline commands fails. Bash pipefail is enabled. What is the pipeline status?', 'Nonzero','Always zero','Equal to the number of output lines','pipefail preserves a failed stage even if the final command succeeds.'],
['A report runs for 80 seconds. A new run starts every minute. How long can the first two runs overlap?', '20 seconds','60 seconds','80 seconds','The first run has 20 seconds remaining when the next one starts.'],
['The restored folder has the right number of files. One checksum differs. Can the rehearsal pass?', 'No, verify the changed file','Yes, counts match','Yes, timestamps differ','Counting checks presence. A digest tests content.'],
['The night report stops halfway through saving. What should users see until the next successful run?', 'Previous verified report','The half-written file','A blank successful report','Write to a temporary location and publish only after validation.']
],[
['A ticket fix and an unrelated comment are in separate hunks. What belongs in this commit?', 'Only the ticket hunk','Both hunks','The unedited file','A focused commit is easier to review and revert.'],
['You stage a change and then edit the same line again. Which view shows what a normal commit would record?', 'git diff --cached','git diff','git log','The index preserves the staged version until you update it.'],
['Both branches have a new unique commit. Can --ff-only integrate them?', 'No, the tips diverged','Yes, fast-forward always works','Only after renaming main','Neither tip is an ancestor of the other.'],
['After fetch the tracking branch is ahead by two commits. What changed in your working files?', 'Nothing yet','Both commits were merged','Your branch was rebased','Fetching updates references without integrating changes.'],
['A reviewer says a blank passenger name still passes. What evidence should accompany the fix?', 'A test failing before and passing after','A larger screenshot','A second unrelated feature','A regression test demonstrates the behavior directly.'],
['One side added a seat limit. The other rejected empty names. Which merge preserves both promises?', 'Check the name and the seat limit','Always choose the newest line','Keep only the seat limit','Test each independent condition and their combination.'],
['A teammate already based work on your branch. Which integration preserves the shared commit identities?', 'Merge','Rebase all shared commits','Amend the oldest commit','A merge joins lines without replaying published history.'],
['One of 16 ordered commits introduced a stable regression. How many binary decisions can locate it?', '4','8','16','Halving 16 possibilities four times leaves one candidate.'],
['Version 2.3.4 needs a compatible bug fix. Which semantic version should follow?', '2.3.5','2.4.0','3.0.0','A compatible bug fix increases the patch number.'],
['A feature is half finished on main. A customer needs a patch for the last release. Where should rehearsal begin?', 'The tested release tag','The unfinished feature tip','An unrelated teammate branch','Begin from known shipping behavior and backport the smallest fix.']
],[
['A change waits 45 minutes, builds for 5 and deploys in 10. What is its lead time?', '60 minutes','15 minutes','45 minutes','Lead time includes waiting as well as active processing.'],
['Identical source produces two versions of a dependency. Which input should be compared first?', 'Lockfile and installer version','Dashboard color','Release announcement','Dependency resolution is part of the build input.'],
['The test command exits 1. Packaging requires tests. What should happen next?', 'Block packaging','Publish anyway','Change exit 1 to exit 0','A dependency gate should preserve the original failure.'],
['Linux passes and macOS fails. Both platforms are supported. Which result meets the release gate?', 'Neither release yet','Ship both because one passed','Ignore the failing platform','Reproduce the platform-specific result before approving the matrix.'],
['Staging used digest A. A rebuild with the same tag has digest B. Which candidate is tested?', 'A only','B only','Both because the tag matches','Digest equality checks bytes. A tag can be moved.'],
['A deployment requires a missing setting. What should appear in the run log?', 'The missing setting name','A copied production secret','A fabricated success','Report the configuration problem without exposing sensitive values.'],
['An old client still reads departure. The new app reads departureTime. What is the compatible first change?', 'Serve both fields during migration','Remove departure immediately','Force old clients to guess','Expand the contract before retiring the old field.'],
['The canary reports 6 failures in 200 requests. Stop above 2%. What should happen?', 'Pause at 3%','Continue at 0.3%','Continue at 2%','Six divided by 200 is 0.03. Check behavior before expanding.'],
['Impact began at 10:12. A healthy customer request was verified at 10:47. What was the recovery duration?', '35 minutes','47 minutes','59 minutes','Measure from impact to verified recovery.'],
['A promoted timetable returns HTTP 200 but shows yesterday’s departures. What does the release check require?', 'Restore the tested version and verify today’s data','Mark it healthy on status alone','Promote another untested build','Validate the journey as well as the transport response.']
],[
['A container prints hello then exits with code zero. Why is it gone from the running list?', 'Its main process completed','The image no longer exists','Exit zero means crash','Containers live as long as their foreground process.'],
['The image has app.js but no public folder. Where do you inspect the build first?', 'Build context and COPY rules','Host monitor brightness','Runtime port number','An excluded asset never enters the image.'],
['Only a README changed. Why was the dependency installation invalidated?', 'All files were copied before install','The final user is non-root','The process uses one port','An earlier changed layer can invalidate all following layers.'],
['A service writes notes to its writable layer. What survives replacing the container?', 'Only data stored outside that layer','All temporary writes','Only files with short names','Mount persistent storage for notes that must survive replacement.'],
['The database process starts but needs 20 seconds to accept work. What should the app wait for?', 'A successful readiness check','A process ID','An image tag','Started and ready are different states.'],
['Desired replicas are 4 and the current count is 2. How many more does the controller seek?', '2','4','6','The controller reconciles the observed gap.'],
['A selector requests app=bay. Every healthy pod says app=boat. How many match?', '0','1','All','Readiness does not change a pod label.'],
['Three replicas request 250m CPU each. How much is requested in total?', '750m','250m','3000m','Each replica contributes one quarter of a core.'],
['Four replicas are available. maxUnavailable is one. What is the minimum availability target during an update?', '3','1','4','Keep at least desired minus allowed unavailable.'],
['Latency rises only for requests served by image B. Which first response limits user impact?', 'Pause B and return traffic to A','Replace the stored database','Increase traffic to B','Version-level evidence points to the rollout. Verify after reverting.']
],[
['The environment has three services. Only two are in configuration. What must be investigated?', 'One unmanaged service','An automatic deletion','A missing permission on all services','Inventory and intent must agree before an automated change.'],
['Capacity must be a positive number. Which supplied value satisfies both conditions?', '2','0','"two"','Type and range are separate checks.'],
['A storage plan shows replacement where only a label change was expected. Which action comes first?', 'Stop and examine the replacement reason','Apply immediately','Treat replacement as formatting','A replaced resource can have a different identity and empty storage.'],
['Desired capacity is 2, observed capacity is 4 after a manual change. What is the drift?', '2 additional units','4 missing units','No change','Record why the increase happened before reconciling it.'],
['A needs B and B needs A before creation. What blocks the plan?', 'Dependency cycle','Missing output description','Stable map keys','No resource can be created first while the cycle remains.'],
['A new module version requires region. Existing callers omit it. Which release protects callers?', 'Add a suitable default or migrate callers first','Silently remove all region checks','Change consumers after breaking them','An input contract must account for current consumers.'],
['Two plans used state revision 9. One was applied and produced revision 10. What about the second?', 'Plan again against 10','Apply the old plan as-is','Replace 10 with 9','A valid proposal depends on the state it inspected.'],
['A storage object was renamed in code. The real identity must stay the same. What should the plan describe?', 'An address move','Delete and recreate','A second independent empty store','A move maps a new logical address to the same identity.'],
['Current cost is 70. Proposed cost is 95. Budget is 90. By how much is the proposal over budget?', '5','25','20','The increase is 25. The excess above the limit is 5.'],
['A rehearsal stopped after creating one of three resources. What comes before retrying?', 'Reconcile the observed inventory and state','Assume nothing happened','Create all three again','Partial success changes what the next safe plan contains.']
],[
['980 out of 1,000 booking responses are complete. What is the success indicator?', '98%','2%','99.8%','Divide good requests by eligible attempts.'],
['An event at 10:02 arrives before one stamped 10:01. What orders the actual journey?', 'Event time on synchronized clocks','Log arrival order','Severity order','Delivery delay can move an earlier event later in the log.'],
['A request counter rises from 100 to 160 over 30 seconds. What is the average rate?', '2 per second','60 per second','5.33 per second','Use the change of 60 divided by elapsed seconds.'],
['Two children start together and last 90 ms and 60 ms. Ignoring overhead, when have both finished?', '90 ms','150 ms','30 ms','Their work overlaps. The slower branch determines completion.'],
['At 99.9% success over 10,000 requests how many failures are allowed?', '10','100','1','The remaining 0.1 percent is one in a thousand.'],
['A threshold must be breached for 5 continuous minutes. A spike lasts 2 minutes. Does this rule page someone?', 'No','Yes immediately','Yes after the spike ends','The condition recovered before the observation window elapsed.'],
['Capacity is 120 requests per second and demand is 95. How much headroom remains?', '25 per second','95 per second','215 per second','Subtract current demand from sustainable capacity.'],
['The first mitigation finished, but confirmations still fail. What status is justified?', 'Impact continues','Resolved','All users recovered','Recovery requires evidence from the affected customer journey.'],
['A recurring manual fix takes 15 minutes four times a week. How much weekly work might automation save?', '60 minutes','15 minutes','4 minutes','Multiply frequency by time per occurrence before estimating benefit.'],
['Old version fails 10 of 1,000 requests. New version fails 6 of 100. Which has the higher failure rate?', 'New at 6%','Old at 10%','Both equal','Normalize the counts. The old rate is 1 percent and the new rate is 6 percent.']
]
]

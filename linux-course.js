import {runShell} from "./shell"

// Each lesson has an independent workspace. These variations deliberately
// change whitespace, row order, counts and missing inputs between runs.
const runs=[
  {port:"Bay",crew:"Jo\nKai\nJo\nAna\n",log:"OK,boat\nWARN,pier\nOK,boat\nWARN,gate\nERROR,pump\n",target:"daily log",region:"East",qty:"3",healthy:true},
  {port:"Hill",crew:"Zed\nMia Lee\nZed\n",log:"ERROR,gate\nOK,pier\nERROR,gate\n",target:"night",region:"",qty:"0",healthy:false},
  {port:"West",crew:"Ivy\n",log:"OK,bell\nWARN,boat\nWARN,boat\nWARN,pump\n",target:"early shift",region:"North Dock",qty:"7",healthy:true}
]
function fixture(j,x,i){
  const {port,crew,log,target,region,qty,healthy}=x
  const files={crew,"logs/service":log,"logs/last run":port+"\n",note:"Welcome to "+port+"\n"}
  const base={files}
  if(j===0)return {...base,files:{...files,".channel":port+"\n",["maps/"+port]:crew}}
  if(j===1)return base
  const env={PORT:port,REGION:region,COUNT:qty}
  if(j===2)return {...base,env,args:[target,port],files:{...files,[target]:log}}
  const processes={12:"sync",24:"report",38:"watch",...(i===1?{51:"sort"}:{})}
  if(j===3)return {...base,processes,jobs:i===1?[24,38]:[24],env:{...env,PID:i===1?"38":"24"},files:{...files,"run.sh":"echo "+port+"\n"}}
  if(j===4)return {...base,env,args:i===1?[]:i===2?[target,port,"extra"]:[target],files:{...files,[target]:crew}}
  if(j===5)return {...base,args:[target],files:{...files,[target]:log,"sizes":"7\n25\n3\n","labels":"oak\noak\npine\noak\n"}}
  if(j===6)return {...base,env,args:[target],files:{...files,[target]:log,"daily.sh":"echo Ready\n"}}
  if(j===7)return {...base,env,args:[target],files:{...files,[target]:log,...(healthy?{ready:i?"":"yes\n"}:{})}}
  if(j===8)return {files:{"backup/crew":crew,"backup/note":files.note,"live/crew":"Old\n","live/note":"Old notice\n","temp":"scratch\n",["backup/"+target]:log},args:[target],env}
  return {env,args:[target],files:{"backup/crew":crew,"backup/service":log,"reports/old":"Old\n",...(healthy?{[target]:i?"":log}:{})}}
}
const tasks=[]
// Title, explanation, worked command, assignment, reference script and optional broken starter.
function lesson(title,idea,sample,topic,answer,start="",hint=""){
  tasks.push({title,idea,sample,topic,answer,start,hint})
}

// 1 · Station file map
lesson("Your first command","A prompt shows where the shell is waiting. Type only the command after the $ sign. echo prints the words that follow it.","echo Hello","Print the words Dock open on one line.","echo Dock open")
lesson("Identify the current user","whoami prints the name of the account running the shell. Use one command per line.","whoami","Print the current user, then print Ready on a separate line.","whoami\necho Ready")
lesson("Locate the workspace","pwd means print working directory. An absolute path begins with /, the root of this simulated filesystem.","echo Location\npwd","Fix the typo so the script prints the current directory.","pwd","pws")
lesson("Look inside a folder","ls lists names in order. With no argument it reads the current folder. A folder argument lets you look inside without moving.","ls logs","List the contents of maps. Stay in the starting folder.","ls maps")
lesson("Read a file","cat prints the contents of a text file. Letter case matters in a path.","cat note","Read the file named crew. Fix its case.","cat crew","cat Crew")
lesson("Follow a relative path","A slash joins a folder to a name inside it. Starting without a slash makes the path relative to your current folder.","cat logs/service","List the logs folder and then print its service file without changing folders.","ls logs\ncat logs/service")
lesson("Move between folders","cd changes the working directory. A single dot means here and two dots mean the parent folder.","cd maps\npwd","Move into logs. Print the new path and read service from there. Stay inside logs.","cd logs\npwd\ncat service","cd logs\npwd\ncat logs/service")
lesson("Return to the parent","A relative path starts at your current location. Use cd .. to go up one folder.","cd logs\ncd ..\npwd","Visit maps, list its contents, return to its parent and print that path.","cd maps\nls\ncd ..\npwd")
lesson("Keep a space inside a name","Quotes keep spaces inside one argument. Without quotes, cat tries to read two files.","cat 'logs/last run'","Fix the broken path and read the last run file in logs.","cat \"logs/last run\"","cat logs/last run")
lesson("Map the station","Check your starting location before navigating. After cd, shorten paths to names in the new folder.","pwd\nls maps","Print your starting path, move into logs, list its files, print the file called last run and finish back in the starting folder.","pwd\ncd logs\nls\ncat 'last run'\ncd ..")

// 2 · Service log filter
lesson("Inspect the first rows","head -n N shows the first N lines. Read a small sample before filtering a log.","head -n 1 crew","Show the first two rows of logs/service.","head -n 2 logs/service")
lesson("Check recent events","tail starts at the end. A short file returns only the rows that exist.","tail -n 2 logs/service","Repair the report so it shows the last crew entry only.","tail -n 1 crew","head -n 1 crew")
lesson("Find warnings","grep keeps lines containing the search text. A search with no matches prints nothing and finishes with status 1.","grep OK logs/service","Show the WARN records from logs/service in their original order.","grep WARN logs/service")
lesson("Exclude routine events","grep -v reverses the selection. Keep lines that do not contain the text.","grep -v ERROR logs/service","Remove all OK records from the displayed log. Leave the file intact.","grep -v OK logs/service","grep OK logs/service")
lesson("Send output down a pipe","A pipe sends printed data to the next command as input. Read the pipeline from left to right.","cat crew | head -n 2","Show only the most recent WARN record. Print nothing if there are no warnings. End with the tail command.","grep WARN logs/service | tail -n 1")
lesson("Count matching lines","wc -l counts newline characters. With a pipe it prints just a count, even when the previous command produced nothing.","cat crew | wc -l","Print the number of ERROR records, including zero. The last command must succeed.","grep ERROR logs/service | wc -l","cat logs/service | wc -l")
lesson("Write a report","The > operator writes output to a file. It creates a missing file or replaces existing contents. The redirected output disappears from the screen.","head -n 1 crew > first","Write all OK rows to a new file called passed. Print nothing.","grep OK logs/service > passed")
lesson("Add to a report",">> appends new text after existing text. A second > would erase the first result.","echo Start > record\necho End >> record","Create a file named preview containing the first and last log rows in that order.","head -n 1 logs/service > preview\ntail -n 1 logs/service >> preview","head -n 1 logs/service > preview\ntail -n 1 logs/service > preview")
lesson("Separate errors","Normal output and errors use different streams. Redirect errors with 2> and leave the command’s status unchanged.","cat absent 2> errors","Attempt to read missing. Save the error in problems. Leave normal output empty and keep the failing status.","cat missing 2> problems")
lesson("Build a service log filter","Combine a filter, a saved report and a count. Read back the file you just created so the count describes the saved result.","head -n 2 crew > sample\ncat sample | wc -l","Save all non-OK records to alerts. Print only the number of lines in alerts.","grep -v OK logs/service > alerts\ncat alerts | wc -l")

// 3 · Launch settings
lesson("Read a setting","A dollar sign asks the shell for the value of a variable. The lab supplies PORT before your script starts.","echo \"$COUNT\"","Print the current value of PORT.","echo \"$PORT\"")
lesson("Assign a variable","Use name=value without spaces. The variable name has no dollar sign when assigning.","label=Station\necho \"$label\"","Repair the assignment to print Station followed by a space and the port.","name=Station\necho \"$name $PORT\"","name = Station\necho \"$name $PORT\"")
lesson("Choose the right quotes","Double quotes expand variables. Single quotes keep the exact text, including a dollar sign.","echo '$COUNT'\necho \"$COUNT\"","Print the literal text $PORT on one line, then its value on the next.","echo '$PORT'\necho \"$PORT\"")
lesson("Join text to a variable","Braces tell the shell where the name ends. This matters before another letter or underscore.","echo \"\${PORT}_crew\"","Print the port followed immediately by _report. Fix the variable boundary.","echo \"\${PORT}_report\"","echo \"$PORT_report\"")
lesson("Read script arguments","$1 is the first argument supplied when the script starts. $2 is the next one.","echo \"$1\"","Print argument 2, then argument 1 on a new line.","echo \"$2\"\necho \"$1\"")
lesson("Preserve a supplied filename","An unquoted expansion may turn a name containing spaces into several filenames. Quote the whole argument.","echo \"File $1\"","Read the file given by the first argument, including when the filename contains a space.","cat \"$1\"","cat $1")
lesson("Count the arguments","$# is the number of arguments. A filename with spaces still counts once when supplied as one argument.","echo \"Inputs $#\"","Print the number of arguments, then read the file named by the first argument.","echo \"$#\"\ncat \"$1\"")
lesson("Read the exit status","$? holds the status of the most recent command. Zero means success. Read the value before running another command.","cat note\necho \"$?\"","Search logs/service for ERROR. Print matching rows, then the search status on its own line.","grep ERROR logs/service\necho \"$?\"")
lesson("Detect an empty setting","A test uses separate words, including [ and ]. The -z test succeeds for empty text. In an if block the command after then runs on success.","if [ -z \"$REGION\" ]; then echo Missing; fi","If REGION is empty print Local. Otherwise print REGION. Put the second branch after else and close with fi.","if [ -z \"$REGION\" ]; then echo Local; else echo \"$REGION\"; fi","if [ -z \"$REGION\" ]; then echo \"$REGION\"; else echo Local; fi")
lesson("Build a launch settings viewer","Use a fallback when a setting is empty. Double quotes keep a multiword region and a supplied filename together.","if [ -z \"$PORT\" ]; then echo Unknown; else echo \"$PORT\"; fi","Write PORT to settings, then append REGION or Local if empty. Print the first line of the file supplied as argument 1.","echo \"$PORT\" > settings\nif [ -z \"$REGION\" ]; then echo Local >> settings; else echo \"$REGION\" >> settings; fi\nhead -n 1 \"$1\"")

// 4 · Job status
lesson("Inspect simulated processes","ps lists simulated process IDs and command names. A PID identifies one running process. The lab uses a simplified two-column display.","ps","Show the process table, then print End on its own line.","ps -ef\necho End")
lesson("Look up a worker","Use grep after ps to find a command by name. The heading is a line of text too.","ps | grep sync","Find the process line containing report.","ps | grep report")
lesson("See the shell’s own jobs","jobs shows the background jobs attached to this shell. Other system processes are left out.","jobs","Print the number of jobs in this session.","jobs | wc -l")
lesson("Distinguish job and process IDs","jobs -l includes the PID after the bracketed job number. The two numbers serve different purposes.","jobs -l","Show the long job line for report, including its PID.","jobs -l | grep report","jobs | grep report")
lesson("Count live processes","The ps table includes a heading. Exclude that row before counting processes.","ps | head -n 1","Print the number of processes without counting the PID heading.","ps | grep -v PID | wc -l","ps | wc -l")
lesson("Stop one simulated job","kill removes a simulated process by PID. The PID setting names the job to stop in this exercise.","echo \"Selected $PID\"","Stop only the process named by PID. Display the remaining jobs with their PIDs.","kill \"$PID\"\njobs -l")
lesson("Check a command before continuing","With && the right command runs only when the left command succeeds. A missing simulated process makes kill fail.","cat note && echo Found","Stop PID 38 and print Stopped only if it succeeds.","kill 38 && echo Stopped","kill 83 && echo Stopped")
lesson("Recover after a failure","With || the right command runs on failure. Redirect the error if the reader needs a short fallback instead.","grep missing crew || echo Empty","Try to stop simulated PID 99. Save its error in issue and print Absent on failure.","kill 99 2> issue || echo Absent")
lesson("Give a script execute permission","chmod +x adds execute bits. The three digits in the file view represent permissions for the owner, group and others.","chmod +x run.sh","Set run.sh to mode 750 so the owner has full access, the group can read and run it and others have no access.","chmod 750 run.sh","chmod 755 run.sh")
lesson("Publish a job status report","Take a snapshot before modifying the job list. Capture a second one so a teammate can see exactly what changed.","ps -ef | grep sync\njobs -l","Save the long job list in before, stop the simulated PID from the environment, then save the new long list in after. Print the number of remaining jobs.","jobs -l > before\nkill \"$PID\"\njobs -l > after\ncat after | wc -l")

// 5 · Reusable commands
lesson("Test a number","Inside a test, -eq compares whole numbers. Close the conditional with fi.","if [ \"$COUNT\" -eq 0 ]; then echo Zero; fi","Print None when there are no arguments. Otherwise print Some.","if [ \"$#\" -eq 0 ]; then echo None; else echo Some; fi")
lesson("Check a minimum","Use -ge for greater than or equal to and -gt for strictly greater than.","if [ \"$COUNT\" -ge 3 ]; then echo Open; fi","Print Many for two or more arguments. Otherwise print Few.","if [ \"$#\" -ge 2 ]; then echo Many; else echo Few; fi","if [ \"$#\" -ge 1 ]; then echo Many; else echo Few; fi")
lesson("Check for a file","The -f test asks whether the path names an existing file. It does not print the contents.","if [ -f note ]; then echo Found; fi","If the first argument names a file print it. Otherwise print Missing.","if [ -f \"$1\" ]; then cat \"$1\"; else echo Missing; fi")
lesson("Stop on bad input","exit ends the script with a status. Exit before the normal work when required input is absent.","if [ \"$#\" -eq 0 ]; then exit 1; fi\necho Ready","Exit with status 2 and no output when there are no arguments. Otherwise print the first argument.","if [ \"$#\" -eq 0 ]; then exit 2; fi\necho \"$1\"","if [ \"$#\" -eq 0 ]; then exit 0; fi\necho \"$1\"")
lesson("Repeat over file names","A for loop takes each listed word in order. Between do and done the loop variable holds one word at a time.","for item in crew note; do echo \"$item\"; done","For note and then crew, print the first line of each file.","for item in note crew; do head -n 1 \"$item\"; done")
lesson("Repeat over all arguments","Quoted \"$@\" provides each argument as a separate word, keeping spaces inside an argument.","for x in \"$@\"; do echo \"$x\"; done","Print one line per argument, each beginning with Input and a space. No arguments means no output.","for x in \"$@\"; do echo \"Input $x\"; done","for x in $@; do echo \"Input $x\"; done")
lesson("Consume one argument","shift removes the first argument. The next argument moves to position 1 and the count drops by one.","echo \"$#\"\nshift\necho \"$#\"","When there is at least one argument, remove the first. Print the remaining count in all cases.","if [ \"$#\" -gt 0 ]; then shift; fi\necho \"$#\"")
lesson("Stop a while loop","while repeats while its test succeeds. shift shortens the remaining argument list so the loop can stop.","while [ \"$#\" -gt 0 ]; do echo \"$#\"; shift; done","Print each argument followed by the number still waiting, separated by a space. Include zero on the final line.","while [ \"$#\" -gt 0 ]; do item=\"$1\"; shift; echo \"$item $#\"; done","while [ \"$#\" -gt 0 ]; do echo \"$1 $#\"; shift; done")
lesson("Define a reusable function","A function groups commands behind a name. Inside the braces $1 refers to the function’s first argument. Call it with a filename.","first() { head -n 1 \"$1\"; }\nfirst crew","Print the last line of crew and then note. Repair the function so it reads its own argument.","last() { tail -n 1 \"$1\"; }\nlast crew\nlast note","last() { tail -n 1 crew; }\nlast crew\nlast note")
lesson("Build a report command","Check your inputs before doing any work. A named function lets you reuse a report on another file.","show() { cat \"$1\"; }\nshow note","When called without arguments, print Usage and exit with status 2. Otherwise print the first and last lines of the first file, even if they are identical. Ignore extra arguments.","if [ \"$#\" -eq 0 ]; then echo Usage; exit 2; fi\nreport() { head -n 1 \"$1\"; tail -n 1 \"$1\"; }\nreport \"$1\"")

// 6 · Log summarizer
lesson("Extract one column","cut -d , chooses a comma separator. -f 1 asks for the first field in each row.","cut -d , -f 1 logs/service","Print the second field of each line in the file given by argument 1.","cut -d , -f 2 \"$1\"")
lesson("Order records","sort arranges records by their text. Identical names end up next to one another.","sort crew","Print all labels in ascending order, including repeats.","sort labels","sort -r labels")
lesson("Compare numbers","Plain sort compares the first characters first. The -n option compares numeric values instead.","sort sizes","Order sizes from smallest to largest number.","sort -n sizes","sort sizes")
lesson("Remove adjacent repeats","uniq collapses neighbouring copies. A repeat later in the file stays unless you sort first.","uniq labels","Print every distinct crew name once in sorted order.","sort crew | uniq")
lesson("Count a group","After sorting, uniq -c adds the size of each group before its text.","sort labels | uniq -c","Print a frequency table of crew names in ascending name order.","sort crew | uniq -c","uniq -c crew")
lesson("Fold case when searching","grep -i ignores letter case. Here grep searches for plain text, without regular expressions.","grep -i ok logs/service","Use a case-insensitive search to display lines containing warn in the supplied log.","grep -i warn \"$1\"","grep warn \"$1\"")
lesson("Filter before extracting","Keep the fields needed by a filter until the filter has run. Extract the requested output column afterwards.","grep OK logs/service | cut -d , -f 2","Print only the service names on ERROR rows from argument 1, in file order. Finish with a successful status.","grep ERROR \"$1\" | cut -d , -f 2")
lesson("Read from standard input","A < redirect supplies the contents as input. wc then prints just the number, without a filename.","wc -l < crew","Display only the number of lines in the supplied log file.","wc -l < \"$1\"","wc -l \"$1\"")
lesson("Deduplicate service names","sort -u sorts and removes duplicate lines in one step. Put the result in a file before counting it.","sort -u crew","Write the sorted distinct service names from logs/service into services and print only their count.","cut -d , -f 2 logs/service | sort -u > services\nwc -l < services")
lesson("Summarize the service log","A summary can keep detail in a file and show a short count to the operator. Decide whether you need a count of events or distinct names.","cut -d , -f 1 logs/service | sort | uniq -c","Read the log named by argument 1. Save a sorted frequency table of severity labels to summary using the format of uniq -c. Print just the number of non-OK records, including zero.","cut -d , -f 1 \"$1\" | sort | uniq -c > summary\ngrep -v OK \"$1\" | wc -l")

// 7 · Daily report job
lesson("Prepare a report folder","mkdir creates a directory. Redirects can create a file only after its parent exists.","mkdir archive\nls archive","Create a folder named reports and copy the text of note to reports/today using a redirect.","mkdir reports\ncat note > reports/today")
lesson("Make nested folders","mkdir -p creates any missing parents and accepts folders that already exist.","mkdir -p logs/old","Create reports/daily and write the current port into reports/daily/site.","mkdir -p reports/daily\necho \"$PORT\" > reports/daily/site","mkdir reports/daily\necho \"$PORT\" > reports/daily/site")
lesson("Create a marker","touch creates an empty file when the name is missing. Touching an existing file leaves its contents unchanged.","touch seen","Make an empty file called ready. Preserve note and all other files.","touch ready","echo ready > ready")
lesson("Set the job environment","A scheduled script may start without interactive settings. Assign any required value before using it.","label=Daily\necho \"$label $PORT\"","If REGION is empty use Local. Write the resulting region to region.txt.","if [ -z \"$REGION\" ]; then REGION=Local; fi\necho \"$REGION\" > region.txt")
lesson("Read five time fields","A cron entry has minute, hour, day of month, month and day of week, then a command. A star means every allowed value. Save one quoted entry in schedule. Nothing runs on a clock here.","echo '0 9 * * * /work/daily.sh' > schedule","Write one cron entry to schedule for /work/daily.sh at 06:30 every day.","echo '30 6 * * * /work/daily.sh' > schedule")
lesson("Repair an invalid minute","Minutes count from 0 to 59. The top of the hour is minute zero.","echo '0 7 * * * /work/daily.sh' > schedule","Correct the entry so /work/daily.sh runs at 08:00 every day.","echo '0 8 * * * /work/daily.sh' > schedule","echo '60 7 * * * /work/daily.sh' > schedule")
lesson("Limit a job to weekdays","In the last time field, 1 is Monday and 5 is Friday. A hyphen joins an inclusive range.","echo '0 12 * * 1-5 /work/daily.sh' > schedule","Save a weekday schedule for /work/daily.sh at 17:15.","echo '15 17 * * 1-5 /work/daily.sh' > schedule")
lesson("Repeat at an interval","A step after a star selects every nth value in that field. In the minute field */15 means minutes 0, 15, 30 and 45.","echo '*/15 * * * * /work/daily.sh' > schedule","Save a schedule for /work/daily.sh every 20 minutes, all day.","echo '*/20 * * * * /work/daily.sh' > schedule","echo '* */20 * * * /work/daily.sh' > schedule")
lesson("Preserve future redirects","Quotes keep the > sign inside the entry for the future job. Place the current redirect outside the quotes.","echo '0 9 * * * /work/daily.sh > /work/out' > schedule","Write a daily 05:00 entry for /work/daily.sh that sends its future errors to /work/issues using 2>.","echo '0 5 * * * /work/daily.sh 2> /work/issues' > schedule")
lesson("Prepare the daily report job","The scheduled command needs a stable absolute path, permission to run and a destination for each output stream.","chmod 750 daily.sh\nls","Set daily.sh to mode 750. Write a daily 04:10 entry invoking /work/daily.sh with normal output sent to /work/latest and errors to /work/issues. Use one space between parts.","chmod 750 daily.sh\necho '10 4 * * * /work/daily.sh > /work/latest 2> /work/issues' > schedule")

// 8 · Health report
lesson("Distinguish missing and empty","-f checks for a file even if it is empty. -s requires at least one byte.","if [ -f ready ]; then echo Found; fi","Print Data only for a nonempty ready file. Otherwise print Empty.","if [ -s ready ]; then echo Data; else echo Empty; fi","if [ -f ready ]; then echo Data; else echo Empty; fi")
lesson("Invert a test","The ! word reverses a test. Place a space on both sides of it.","if [ ! -f missing ]; then echo Gone; fi","Print Absent only if ready is missing. An empty file still exists.","if [ ! -f ready ]; then echo Absent; fi")
lesson("Handle a quiet log","An if condition can run a command directly. Redirect the condition’s output if you want only a status message on screen.","if grep OK logs/service > matches; then echo Found; fi","Write ERROR rows to faults. Print Alarm if any were found or Clear otherwise. Leave an empty file if none match.","if grep ERROR logs/service > faults; then echo Alarm; else echo Clear; fi")
lesson("Report a failing status","The last command normally determines success. An echo after a failed check can hide the failure. Choose a status explicitly.","echo Paused\nexit 3","Print Paused and exit 3 if ready is missing. Otherwise print Running and finish successfully.","if [ ! -f ready ]; then echo Paused; exit 3; fi\necho Running","if [ ! -f ready ]; then echo Paused; fi\necho Running")
lesson("Match a region exactly","Use = to compare two text values inside a test. Quoting both sides preserves a multiword setting.","if [ \"$PORT\" = Bay ]; then echo Home; fi","Print Remote if REGION equals North Dock, otherwise print Local.","if [ \"$REGION\" = 'North Dock' ]; then echo Remote; else echo Local; fi")
lesson("Use a numeric threshold","A text comparison cannot tell you whether a count exceeds a threshold. Use -gt or -ge for whole numbers.","if [ \"$COUNT\" -gt 3 ]; then echo Busy; fi","Print Busy if COUNT is three or more and Quiet otherwise.","if [ \"$COUNT\" -ge 3 ]; then echo Busy; else echo Quiet; fi","if [ \"$COUNT\" -gt 3 ]; then echo Busy; else echo Quiet; fi")
lesson("Keep a health history","Append the result of a check after its header so a reader can tell which port generated it.","echo \"$REGION\" > history\necho Checked >> history","Create health with the port on line one. On line two write Ready for a nonempty ready file or Wait otherwise.","echo \"$PORT\" > health\nif [ -s ready ]; then echo Ready >> health; else echo Wait >> health; fi")
lesson("Record a successful run","An empty file can mark that a command succeeded. Use && so failure skips the marker.","cat note > copy && touch copied","Read ready into snapshot and create ok only if the read succeeds. Leave any error visible and preserve the status. The redirect still creates snapshot when the read fails.","cat ready > snapshot && touch ok","cat ready > snapshot\ntouch ok")
lesson("Check for multiple failures","Exit at the first unmet condition so a later check cannot hide the reason for failure.","if [ ! -f note ]; then exit 2; fi\ncat note","Return 2 when ready is missing, 3 when it is empty and 0 otherwise. Print nothing.","if [ ! -f ready ]; then exit 2; fi\nif [ ! -s ready ]; then exit 3; fi\nexit 0")
lesson("Publish a health report","A status can serve both a human operator and another script. Save the human-readable result and exit with a numeric code.","if [ -s crew ]; then echo Online; else echo Offline; exit 1; fi","Write Missing to health and exit 2 if ready is absent. Write Empty and exit 3 for an empty file. Otherwise write the port and create an empty success marker named ok. Print nothing.","if [ ! -f ready ]; then echo Missing > health; exit 2; fi\nif [ ! -s ready ]; then echo Empty > health; exit 3; fi\necho \"$PORT\" > health\ntouch ok")

// 9 · Practice restore
lesson("Locate every backup file","find starts at a folder and visits descendants. The -type f filter keeps files. This lab lists paths in sorted order.","find live -type f","List just the files under backup, including paths. Stay in the starting directory.","find backup -type f")
lesson("Copy a single file","cp reads a source and creates a separate destination. The source remains available.","cp backup/note preview","Copy backup/crew to a file named sample in the current folder. Leave live untouched.","cp backup/crew sample","cp live/crew sample")
lesson("Copy into a directory","When the destination is an existing directory, cp keeps the source filename.","mkdir check\ncp backup/crew check","Create a practice directory and copy backup/note into it with the original name.","mkdir practice\ncp backup/note practice")
lesson("Rename a candidate","mv changes a path. Copy a backup before renaming it if the original must survive.","cp backup/note demo\nmv demo demo.txt","Create candidate from backup/crew and rename candidate to verified. Keep the original backup intact.","cp backup/crew candidate\nmv candidate verified","mv backup/crew candidate\nmv candidate verified")
lesson("Remove a scratch file","rm deletes a simulated file. Check your path first. Reset lets you repeat a lab from the original snapshot.","ls","Delete temp only and display the top-level listing afterwards.","rm temp\nls")
lesson("Copy several named files","The loop variable can form part of a longer quoted path. Reuse the original name at the destination.","for f in note crew; do cat \"backup/$f\"; done","Create stage and copy crew and note from backup into it. Ignore the log.","mkdir stage\nfor f in crew note; do cp \"backup/$f\" stage; done")
lesson("Expand a filename pattern","An unquoted * matches visible names in one folder. Quoted variables keep each matched path intact inside the loop.","echo backup/*","Create rehearsal and copy every file directly under backup into it. Some names have spaces.","mkdir rehearsal\nfor f in backup/*; do cp \"$f\" rehearsal; done","mkdir rehearsal\nfor f in backup/*; do cp $f rehearsal; done")
lesson("Protect a restored file","Permission mode 600 permits the owner to read and write. No access is granted to the group or others.","cp backup/note copy\nchmod 600 copy","Copy the backup file named by argument 1 to logcopy. Restrict the copy to mode 600. Keep backup permissions unchanged.","cp \"backup/$1\" logcopy\nchmod 600 logcopy")
lesson("Verify the staged copy","Read from the restored location to check what a consumer would see. A count of lines provides a quick check, though it cannot prove identical contents.","wc -l < backup/crew","Copy backup/crew to staged and print its line count without a filename. Leave the live files alone.","cp backup/crew staged\nwc -l < staged","cp backup/crew live/crew\nwc -l < live/crew")
lesson("Rehearse a restore","Work in a separate folder and write a list of what was restored outside it. A misplaced report would list itself.","mkdir test\ncp backup/note test\nfind test -type f","Restore every file in backup to a new folder named practice. Save the sorted file paths starting with practice/ to manifest. Do not modify live or backup.","mkdir practice\nfor f in backup/*; do cp \"$f\" practice; done\nfind practice -type f | sort > manifest")

// 10 · Automated island operations report
lesson("Inspect the incoming report","The first argument is a filename. Check it before reading because a scheduled input may be missing.","ls backup","Print the incoming filename on one line and Present or Absent on the next. An empty file is present.","echo \"$1\"\nif [ -f \"$1\" ]; then echo Present; else echo Absent; fi")
lesson("Select a fallback source","Use a verified backup when an incoming file has no usable contents. A nonempty test covers both missing and empty files.","if [ -s \"$1\" ]; then echo Current; fi","Print the incoming log when nonempty. Otherwise print backup/service.","if [ -s \"$1\" ]; then cat \"$1\"; else cat backup/service; fi","if [ -f \"$1\" ]; then cat \"$1\"; else cat backup/service; fi")
lesson("Prepare a stable snapshot","Choose a source once and copy its contents to a stable name for later processing.","src=backup/service\nhead -n 1 \"$src\"","Copy the first argument’s file if nonempty or backup/service otherwise to reports/current. Leave all originals alone.","src=backup/service\nif [ -s \"$1\" ]; then src=\"$1\"; fi\ncp \"$src\" reports/current")
lesson("Archive the previous result","Move the old result before creating its replacement. Only the destination of mv should change.","cp reports/old previous","Rename reports/old to reports/yesterday. Write the current port into a new reports/old.","mv reports/old reports/yesterday\necho \"$PORT\" > reports/old","cp reports/old reports/yesterday\necho \"$PORT\" >> reports/old")
lesson("Compare two counts","A report can contain values from different inputs. Use input redirects to keep the lines numeric.","wc -l < backup/service","Save the count of crew lines followed by the count of service lines from backup in reports/counts. Print nothing.","wc -l < backup/crew > reports/counts\nwc -l < backup/service >> reports/counts")
lesson("Write a compact incident list","Restrict the log to incidents before extracting names. Deduplicate after extracting to merge repeats.","cut -d , -f 2 backup/service | sort","Write the sorted distinct service names from non-OK backup/service rows to reports/affected.","grep -v OK backup/service | cut -d , -f 2 | sort -u > reports/affected","cut -d , -f 2 backup/service | sort -u > reports/affected")
lesson("Publish without partial output","Build a temporary result before replacing the previous file. && keeps the second step conditional.","cp backup/crew pending && mv pending reports/names","Replace reports/old with the first line of backup/service using a temporary file named pending. Leave no scratch file.","head -n 1 backup/service > pending && mv pending reports/old")
lesson("Summarize two sources","A function can process each file separately while a loop picks the input order.","count() { wc -l < \"$1\"; }\ncount backup/crew","Print one line per backup file, in crew then service order. Each line must contain the line count, a space and the full relative path starting with backup/.","for f in backup/crew backup/service; do wc -l \"$f\"; done")
lesson("Flag backup use","A report should say when it used older information. Branch on useful content before recording its origin.","if [ -s \"$1\" ]; then echo Live; else echo Backup; fi","Write Live or Backup to reports/source according to whether the input is nonempty. Save the chosen log to reports/current. Use backup/service as the fallback.","if [ -s \"$1\" ]; then echo Live > reports/source; cp \"$1\" reports/current; else echo Backup > reports/source; cp backup/service reports/current; fi","echo Live > reports/source\ncp \"$1\" reports/current")
lesson("Automate the island report","Combine input validation, a reliable fallback and an operator-facing summary. Preserve previous reports for comparison.","grep -v OK backup/service | wc -l","Use the incoming file named by argument 1 if nonempty or backup/service otherwise. Write the port then the number of non-OK records to reports/today. Print the chosen file path exactly as supplied or backup/service.","src=backup/service\nif [ -s \"$1\" ]; then src=\"$1\"; fi\necho \"$PORT\" > reports/today\ngrep -v OK \"$src\" | wc -l >> reports/today\necho \"$src\"")

// Four final assessments retain their old positions for navigation.
lesson("Keep a filename intact","Redirects need one destination. A quoted variable keeps a space in the filename.","echo \"Input $1\"","Write the port to a file in reports whose name is argument 1, including spaces. Preserve all existing reports.","echo \"$PORT\" > \"reports/$1\"","echo \"$PORT\" > reports/$1")
lesson("Investigate an empty delivery","An empty file and an absent one indicate different handover failures. Test for existence before checking contents.","if [ -f \"$1\" ]; then echo Delivered; fi","Print Missing and exit 2 for a missing incoming file. Print Empty and exit 3 for an empty one. Otherwise print just the line count.","if [ ! -f \"$1\" ]; then echo Missing; exit 2; fi\nif [ ! -s \"$1\" ]; then echo Empty; exit 3; fi\nwc -l < \"$1\"")
lesson("Verify a recovery log","Record the evidence behind a recovery decision so a teammate can reproduce it.","sort -u backup/crew","Write a sorted unique backup crew list to reports/crew and print the number of distinct names. Keep the raw file.","sort -u backup/crew > reports/crew\nwc -l < reports/crew")
lesson("Sign off on log rotation","Keep an archive and report which source was actually used. Empty inputs need the same fallback as missing ones.","mv reports/old reports/archive\nls reports","Move reports/old to reports/archive. Save the nonempty incoming log or fallback backup/service to reports/latest. Print its first line and write an empty marker reports/done. Keep all sources intact.","mv reports/old reports/archive\nsrc=backup/service\nif [ -s \"$1\" ]; then src=\"$1\"; fi\ncp \"$src\" reports/latest\nhead -n 1 reports/latest\ntouch reports/done")

const samples=Array.from({length:10},(_,j)=>runs.map((x,i)=>fixture(j,x,i)))
function describe(code,fixture){
  const result=runShell(code,fixture)
  const before=runShell("",fixture)
  const changed=Object.keys(result.files).filter(k=>result.files[k]!==before.files[k]||result.modes[k]!==before.modes[k])
  return [
    result.out?"Output · "+result.out.trimEnd():"No standard output.",
    result.err.trimEnd(),
    result.cwd!==before.cwd?"Now in "+result.cwd:"",
    changed.length?"Files written · "+changed.join(", "):"",
    "Exit status "+result.code
  ].filter(Boolean).join("\n")
}
export function installLinux(c){
  c.desc="Explore files, repair scripts and automate reports in a simulated Linux terminal."
  for(const [i,data] of tasks.entries()){
    const r=c.lessons[i],j=Math.min(9,Math.floor(i/10)),fixtures=samples[j]
    const {title,idea,sample,topic,answer,start}=data
    const project=i<100 && i%10===9
    const guide={title,idea,sample,trace:describe(sample,fixtures[0])}
    const mode=project?"Mini-project":start?"Debug":"Shell workshop"
    const hint=data.hint || (start?"Compare the starter with the example. ":"")+
      (project?projectHints[j]:"Try this in the practice terminal first.\n"+sample+"\n"+guide.trace+"\n"+idea)
    const shell={fixtures,answer,cron:i>=64 && i<=69}
    const task={l:{lang:"Shell"},spec:{shell},start,answer,topic,caption:title,guide,hint,why:idea,application:true}
    if(i>=100 && r.kind!=="Final review")r.kind="Shell assessment"
    r.title=title
    if(i>=100)r.group=c.units[r.j].title=title
    r.info=[sample,guide.trace]
    r.foundation={guide,task,mode,requires:project?[i-4,i-1,i]:i?[i]:[]}
  }
}
const projectHints=[
  "After changing folders, pwd tells you where relative paths start. Quote the whole filename with a space.",
  "Use grep -v to keep non-OK rows. Redirect them before counting the saved lines.",
  "Write the first line once. Append the second in both branches of the test.",
  "Use jobs -l before and after kill. Count the remaining jobs with wc -l.",
  "Check $# before using $1. Pass a quoted filename into the function.",
  "Extract the first field and sort it before counting equal neighbours. Count non-OK rows separately.",
  "The minute comes first. Quote the full entry so the shell saves both redirects as text.",
  "Check for a missing file first. Only create the marker after both checks succeed.",
  "Use a loop over backup/*. Write the manifest outside the folder you are listing.",
  "Choose one source variable before filtering. Append the count below the port name."
]
const builds=[
  ["Separate the streams","Save WARN rows from logs/service to warnings. Attempt to read absent, saving its error in errors. Finally print the number of lines in warnings.","grep WARN logs/service > warnings\ncat absent 2> errors\nwc -l < warnings",1],
  ["Validate the region","If REGION is empty print Unset and exit 2. Otherwise print REGION and the long job list on the following lines.","if [ -z \"$REGION\" ]; then echo Unset; exit 2; fi\necho \"$REGION\"\njobs -l",3],
  ["Build a service directory","Using the log in argument 1, save sorted unique service names to directory. Print the count of distinct names and then the last name on a second line.","cut -d , -f 2 \"$1\" | sort -u > directory\nwc -l < directory\ntail -n 1 directory",5],
  ["Schedule a guarded report","Set daily.sh to 750. Save a weekday 07:20 cron entry in schedule for /work/daily.sh with errors redirected to /work/issues. Use single spaces. Save REGION or Local when empty to region.","chmod 750 daily.sh\necho '20 7 * * 1-5 /work/daily.sh 2> /work/issues' > schedule\nif [ -z \"$REGION\" ]; then echo Local > region; else echo \"$REGION\" > region; fi",6],
  ["Verify the rebuilt report","Save the nonempty incoming log named by argument 1 or backup/service otherwise to reports/copy. Save sorted unique service names from the copy to reports/services. Print the number of lines in the copy and then the number in reports/services.","src=backup/service\nif [ -s \"$1\" ]; then src=\"$1\"; fi\ncp \"$src\" reports/copy\ncut -d , -f 2 reports/copy | sort -u > reports/services\nwc -l < reports/copy\nwc -l < reports/services",9]
]
export function linuxCapstone(n){
  const [title,caption,answer,j]=builds[n]
  const fixtures=samples[j]
  const shell={fixtures,answer,cron:n===3}
  return [{type:"code",title,caption,start:"",answer,l:{lang:"Shell"},spec:{shell},why:projectHints[j],
    file:"Report.sh",files:()=>shellFiles(shell)}]
}
export function shellFiles(shell){
  return {"Lab-inputs.json":JSON.stringify(shell.fixtures,null,2),
    "Simulator.txt":"ByteQuest shell simulation. Each check starts in /work with the listed files, arguments and settings. Processes and cron entries are fictional. Review the source inside ByteQuest. Do not run these exercises against a real workstation."}
}

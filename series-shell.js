import {lab,groups,rows,instructions} from "./series-lab"
import {runShell} from "./shell"

const fixtures=["East","North Bay","Hill"].map((site,i)=>({
 files:{"app/.version":"3."+[10,11,12][i]+"\n","app/run":"echo launch\n","data/trips":"port,seats\n"+site+",2\nWest,0\n"+site+",1\n"+(i?"Bay,0\n":""),
 "app/lock":"tools-"+i+"\n","settings":"PROFILE=local\nPORT="+(8010+i)+"\n","events":["PASS boot\nFAIL sync\nPASS close\n","FAIL sync\nFAIL test\n","PASS test\nPASS sync\n"][i]},
 env:{SITE:site,PROFILE:["test","dev","live"][i],PYTHON:"python3."+[10,11,12][i]}
}))
const chapters=[
 ["Paths start at / or at your current folder. Each command shares the same working directory. Start in /work, also your HOME. pwd prints the current folder. whoami prints the signed-in account. This simulator signs you in as byte.",
 `Print the current directory.~pwd
Print the current user.~whoami
Print the home directory from HOME.~echo "$HOME"
Switch to app, print its absolute path and return to the original directory.~cd app\\npwd\\ncd ..`,
 "From /work/app what does cd .. select?","/work","/","/app"],
 ["ls lists a folder. Add -a to include hidden entries. cat reads a file. Quotes preserve spaces inside a name or a value.",
 `List the contents of data.~ls data
List app including hidden entries.~ls -a app
Print the hidden version in app.~cat app/.version
Print the contents of the launch script in app.~cat app/run`,
 "Which entry is missing from plain ls app?",".version","run","lock"],
 ["A header is a row too. head selects from the beginning and tail selects from the end. The -n flag chooses how many lines. A pipe sends output into another command. wc -l counts line endings.",
 `Print only the header in data/trips.~head -n 1 data/trips
Print the last two rows of data/trips.~tail -n 2 data/trips
Print the number of lines including the header, without a filename.~cat data/trips | wc -l
Print the header and first data row together.~head -n 2 data/trips`,
 "How many data rows are in head -n 4 when a file starts with a header and contains six records?","3","4","6"],
 ["grep keeps matching lines and -v excludes them. cut -d , -f 1 reads the first comma-separated field. sort puts equal lines together so uniq can collapse adjacent repeats.",
 `Print rows containing ,0 in data/trips.~grep ,0 data/trips
Print column one of trips including its header.~cut -d , -f 1 data/trips
Print a sorted list of unique ports without the header.~grep -v port data/trips | cut -d , -f 1 | sort | uniq
Print the number of failures in events, even if zero.~grep FAIL events | wc -l`,
 "Which order removes non-adjacent duplicates?","sort | uniq","uniq | sort","sort | wc -l"],
 ["The current environment can override local defaults. Use echo to print quoted $ variables. A single > writes a fresh file instead of displaying the line.",
 `Print the active PROFILE variable.~echo "$PROFILE"
Read the PROFILE line from settings.~grep PROFILE settings
Print SITE followed by PROFILE on one line separated by one space.~echo "$SITE" "$PROFILE"
Write the active profile to a file called active.~echo "$PROFILE" > active`,
 "PROFILE is dev but settings says local. What will echo \"$PROFILE\" print?","dev","local","PROFILE"],
 ["An interpreter pin and the selected executable can disagree. echo prints the launch command as text. cp copies a file from the first path to the second.",
 `Print PYTHON from the environment.~echo "$PYTHON"
Print the version pin from app/.version preceded by Pin on its own line.~echo Pin\\ncat app/.version
Write the text of the launch command to launch, interpreter from PYTHON then a space and app/run.~echo "$PYTHON" app/run > launch
Copy the lockfile in app to a file named pinned.~cp app/lock pinned`,
 "What does echo python3 app/run do?","Prints a command","Starts Python","Changes the pin"],
 ["Status zero represents success. A failed test returns one. $? expands to the previous command’s status, so read it before doing anything else.",
 `Test if app/run exists as a file and print its status.~test -f app/run\\necho $?
Test if missing exists as a file and print its status.~test -f missing\\necho $?
Search events for FAIL without printing the rows. Save matches to faults and print the search status.~grep FAIL events > faults\\necho $?
Test whether data is a directory and print the status.~test -d data\\necho $?`,
 "What status follows test -f data if data is a directory?","1","0","2"],
 ["The configuration file uses key=value on each line. Filter by key before extracting field two. Redirection writes only normal output.",
 `Print all the settings.~cat settings
Print the configured port number alone.~grep PORT settings | cut -d = -f 2
Write just the configured profile value to defaults.~grep PROFILE settings | cut -d = -f 2 > defaults
Print settings sorted by line.~sort settings`,
 "Which field contains 8030 in PORT=8030 when splitting on =?","2","1","0"],
 ["Keep source files intact. > replaces a file while >> appends. Build a fresh report for every run.",
 `Write a copy of data/trips named input.~cp data/trips input
Write the first and last lines of events in that order to summary.~head -n 1 events > summary\\ntail -n 1 events >> summary
Write the sorted unique lines of events to results.~sort events | uniq > results
Write the active SITE then the app lock contents on separate lines to manifest.~echo "$SITE" > manifest\\ncat app/lock >> manifest`,
 "What survives after echo A > report followed by echo B > report?","Only B","A then B","Only A"],
 ["A reproducible handoff includes the correct version, dependencies and evidence. mkdir -p also works if the folder exists.",
 `Create a folder out and copy app/lock to out/lock.~mkdir -p out\\ncp app/lock out/lock
Create out if needed and write PYTHON then PROFILE on separate lines to out/env.~mkdir -p out\\necho "$PYTHON" > out/env\\necho "$PROFILE" >> out/env
Print the count of PASS records in events.~grep PASS events | wc -l
Create out if needed and save the header of data/trips to out/schema.~mkdir -p out\\nhead -n 1 data/trips > out/schema`,
 "Which option allows mkdir to succeed when out is already a folder?","-p","-n","-a"]
]
export function shellSeries(c,j,k){
 const [idea,text,...edge]=chapters[j],parts=rows(text),ids=groups[k]
 const script=i=>parts[i][1].replaceAll("\\n","\n")
 const answer=ids.map(script).join("\n")
 const a=(k+1)%4,n=Math.floor(k/4)
 // Compare adjacent exit codes before another command overwrites $?.
 const statusPairs=[[0,1],[1,0],[2,3],[3,0],[1,3],[2,1]]
 const sample=j===6&&k>=3&&k<9?statusPairs[k-3].map(script).join("\n"):script(a)
 const res=runShell(sample,fixtures[n])
 const file=Object.keys(res.files).find(p=>res.files[p]!==runShell("",fixtures[n]).files[p])
 const data=(res.out||(file?res.files[file]:"")||"").trim()
 const labels=j===6&&k>=3&&k<9?statusPairs[k-3]:[a]
 const trace=labels.map(i=>parts[i][0]).join(" ")+" Compare the output, working directory and saved files separately."
 const question="Start in /work as user byte. HOME is /work. In run "+(n+1)+" with these inputs\n"+JSON.stringify(fixtures[n])+"\n"+sample+"\nPredict "+(res.out?"the printed lines":"the contents of "+file)+"."
 return lab(c,j,k,{lang:"Shell",ext:"sh",spec:{shell:{answer,fixtures}},idea,sample,trace,goal:"Start in /work. Follow these steps in order.\n"+instructions(parts,ids),
  title:parts[ids.at(-1)][0],answer,start:k<3?sample:k<9&&ids.length>1?script(ids[0]):"",forecast:[question,data,trace],edge})
}

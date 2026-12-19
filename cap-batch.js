
// Customer-facing labels shared between the field trial and the CSV adapter.
const reports={
 harvest:['Temperature status',{invalid:'Inspect probe',stale:'Check timestamp',normal:'Continue monitoring',watch:'Check next sample',alarm:'Notify depot team'}],
 lights:['PWM duty (0–255)',{}],
 line:['Cartons per minute',{'-3':'Invalid capture','-2':'Missing update','-1':'Inspect rate','0':'Line stopped'}],
 probe:['Corrected temperature (0.01 °C)',{'-9001':'Repeat transfer','-9002':'Outside calibrated range'}],
 bus:['Scan slack (ms)',{INVALID:'Check meter count and rate'}],
 meter:['Charge estimate (cents)',{BAD:'Invalid register or tariff',REVIEW:'Verify meter continuity'}],
 branch:['Readiness',{PLAN:'Check subnet boundary',SPACE:'Allow more addresses',DHCP:'Check lease service',ROUTE:'Check gateway path',DNS:'Check resolver',READY:'Ready for handover'}],
 gateway:['Queue action',{HOLD:'Preserve backlog and alert operator',SEND:'Publish and wait for acknowledgement',QUEUE:'Append to durable queue',REJECT:'Check source or frame',SKIP:'Check event order',STALE:'Check event age'}],
 orders:['Order quote (cents)',{INVALID:'Review order fields',SOLD:'Check reservations'}],
 solar:['Yield review',{GAP:'Check coverage and daylight',WATCH:'Compare next hour',CHECK:'Investigate repeated shortfall',OK:'Within target'}]
}
export function explain(p,y){
 const [label,notes]=reports[p.id]
 return notes[y]||(p.id==='bus'&&y<0?'Scan overrun (negative ms)':label)
}
export function adapter(p){
 const [label,notes]=reports[p.id],s=p.steps[4]
 const command=p.ext==='js'?'["node", str(folder / "project.js")]':p.ext==='py'?'[sys.executable, str(folder / "project.py")]':'[str(folder / ("project.exe" if sys.platform == "win32" else "project"))]'
 return `"""Run one independent record per invocation. Use with reviewed local programs only."""
import csv
import re
import subprocess
import sys
from pathlib import Path

folder = Path(__file__).resolve().parent
command = ${command}
fields = ${JSON.stringify(s.args)}
notes = ${JSON.stringify(notes)}
unit = ${JSON.stringify(label)}

def calculate(values):
    run = subprocess.run(command + values, capture_output=True, text=True, timeout=5, check=True)
    answer = run.stdout.strip()
    if not re.fullmatch(r"-?[0-9]{1,16}|[A-Za-z]{1,24}", answer):
        raise ValueError("Unexpected program output")
    return answer

def process(source, destination):
    rows = csv.reader(source)
    header = next(rows, [])
    if header not in (fields, fields + ["expected"]):
        raise SystemExit("Expected these columns in order, optionally followed by expected: " + ", ".join(fields))
    report = csv.writer(destination)
    report.writerow(["row"] + fields + ["expected", "actual", "interpretation", "status"])
    problems = 0
    for number, row in enumerate(rows, 2):
        raw = [x.strip() for x in row[:len(fields)]]
        expected = row[-1].strip() if len(row) == len(fields) + 1 else ""
        if (len(row) != len(header) or not all(re.fullmatch(r"-?[0-9]{1,6}", x) for x in raw)
                or (expected and not re.fullmatch(r"-?[0-9]{1,16}|[A-Za-z]{1,24}", expected))):
            report.writerow([number] + [""] * (len(fields) + 2) + ["Check input fields", "INVALID_ROW"])
            problems += 1
            continue
        values = [str(int(x)) for x in raw]
        try:
            answer = calculate(values)
            label = notes.get(answer, unit)
${p.id==='bus'?'            if answer.startswith("-"):\n                label = "Scan overrun (negative ms)"\n':''}            status = ("PASS" if expected == answer else "MISMATCH") if expected else "PROCESSED"
            report.writerow([number] + values + [expected, answer, label, status])
            problems += int(status == "MISMATCH")
        except (subprocess.SubprocessError, OSError, ValueError):
            report.writerow([number] + values + [expected, "", "Check program and runtime", "RUN_ERROR"])
            problems += 1
    return problems

if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: python3 batch.py events.csv report.csv")
    with open(sys.argv[1], encoding="utf-8-sig", newline="") as source:
        with open(sys.argv[2], "x", encoding="utf-8-sig", newline="") as destination:
            issues = process(source, destination)
    print(f"Records to review: {issues}")
    sys.exit(int(issues > 0))
`
}


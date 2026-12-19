
import {adapter} from './cap-batch'
import {contracts} from './contracts'
export {contracts}
const call=(s,a)=>s.name+'('+a.join(', ')+')'
function program(p,code,extra){
 const final=p.steps[4],n=final.args.length
 const tests=p.steps.flatMap((s,j)=>[...s.rows,...(extra&&j===4?[extra]:[])].map(([a,y])=>[call(s,a),JSON.stringify(y)]))
 const invoke=i=>call(final,final.args.map((_,j)=>i(j)))
 const source=code.join('\n\n')+'\n\n'
 if(p.ext==='py')return source+`if __name__ == "__main__":
    import sys
    if len(sys.argv) == ${n+1}:
        print(${final.name}(*map(int, sys.argv[1:])))
    elif len(sys.argv) == 1:
        def check(name, result, expected):
            if result != expected:
                raise ValueError(f"{name} returned {result!r}, expected {expected!r}")
${tests.map(([c,y])=>'        check("'+c+'", '+c+', '+y+')').join('\n')}
        print("Passed ${tests.length} checks")
    else:
        sys.exit("Supply ${n} integer arguments or none for tests.")
`
 if(p.ext==='js')return source+`const input = process.argv.slice(2).map(Number);
if (!input.length) {
  const assert = require("node:assert/strict");
${tests.map(([c,y])=>'  assert.equal('+c+', '+y+', "'+c+'");').join('\n')}
  console.log("Passed ${tests.length} checks");
} else if (input.length === ${n} && input.every(Number.isSafeInteger)) {
  console.log(${final.name}(...input));
} else {
  throw Error("Supply ${n} integer arguments or none for tests.");
}
`
 return '#include <iostream>\n#include <string>\n\n'+source+`int main(int argc, char** argv) {
  if (argc == ${n+1}) {
    std::cout << ${invoke(j=>'std::stoi(argv['+(j+1)+'])')} << "\\n";
    return 0;
  }
  if (argc != 1) {
    std::cerr << "Supply ${n} integer arguments or none for tests.\\n";
    return 2;
  }
${tests.map(([c,y])=>'  if ('+c+' != '+y+') { std::cerr << "'+c+' expected '+y+'\\n"; return 1; }').join('\n')}
  std::cout << "Passed ${tests.length} checks\\n";
}
`
}
export const runName=p=>p.ext==='js'?'node project.js':p.ext==='py'?'python3 project.py':'./project'
export function brief(p){
 const s=p.steps[4],[a,y]=s.rows[0]
 return `# ${p.title}

${p.client} · ${p.lang} · Simulated client brief

${p.brief}

${p.limit}

## Acceptance criteria

${p.steps.map((u,i)=>`### ${i+1}. ${u.label}

    ${call(u,u.args)}

${u.task}

${u.checks.map(([x,r])=>'    '+call(u,x)+' -> '+JSON.stringify(r)).join('\n')}`).join('\n\n')}

## Run locally

Review the code before running it. Use ${p.ext==='py'?'Python 3 (on Windows, py -3 also works)':p.ext==='cpp'?'a C++17 compiler (use project.exe on Windows)':'Node.js in a CommonJS folder'}. Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    ${s.args.join(' ')}
    
${p.ext==='cpp'?'    g++ -std=c++17 project.cpp -o project\n':''}    ${runName(p)}
    ${runName(p)} ${a.join(' ')}

The second run should print ${y}. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

${p.incident}

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.
`
}
export function projectFiles(p,code,extra,report){
 const s=p.steps[4]
 return {'batch.py':adapter(p),'README.md':brief(p),['project.'+p.ext]:program(p,code,extra),
 'events.csv':[[...s.args,'expected'],...[...s.rows,...(extra?[extra]:[])].map(([a,y])=>[...a,y])].map(x=>x.join(',')).join('\n')+'\n',
 ...(report?{'handover.txt':report}:{})}
}


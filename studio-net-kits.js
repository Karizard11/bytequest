
const build=`from pathlib import Path
import subprocess

subprocess.run(["dotnet", "build", "Harbor.csproj", "--verbosity", "quiet"], check=True)
command = ["dotnet", str(Path("bin/Debug/net8.0/Harbor.dll").resolve())]
`
const trip=`import json
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    for port, aboard in [("Bay", 5), ("Port", 8), ("Dock", 0)]:
        data = {"Port": port, "Aboard": aboard}
        Path(folder, "trip.json").write_text(json.dumps(data), encoding="utf8")
        text = subprocess.check_output(command, cwd=folder, text=True, timeout=10)
        assert text.strip() == f"{port} has {8-aboard} seats free", text
`
const api=`import json
import re
import time
import urllib.request
import urllib.error
from tempfile import TemporaryFile

with TemporaryFile() as log:
    server = subprocess.Popen(command + ["--urls", "http://127.0.0.1:0"], stdout=log)
    try:
        for _ in range(100):
            time.sleep(0.1)
            log.seek(0)
            address = re.search(rb"Now listening on: (http://127\\.0\\.0\\.1:\\d+)", log.read())
            if address:
                break
            if server.poll() is not None:
                raise RuntimeError("The API exited before accepting requests")
        else:
            raise TimeoutError("No local API address announced within ten seconds")
        for n, status in [(0,200), (3,200), (8,200), (-1,400), (9,400), ("abc",404)]:
            try:
                with urllib.request.urlopen(address[1].decode()+"/free/"+str(n), timeout=5) as response:
                    assert response.status == status, (n, response.status)
                    assert json.load(response) == {"free": 8-n}
            except urllib.error.HTTPError as error:
                assert error.code == status, (n, error.code)
    finally:
        if server.poll() is None:
            server.terminate()
            try:
                server.wait(timeout=5)
            except subprocess.TimeoutExpired:
                server.kill()
                server.wait()
`
const linq=`lines = subprocess.check_output(command, text=True, timeout=10).splitlines()
assert lines == ["{ Port = Bay, People = 5 }", "{ Port = Port, People = 1 }"], lines
`
export function netKits(kits){
 for(const [i,code] of [trip,api,linq].entries()){
  const files=kits[27+i].files
  // Reference/Program.cs is for comparison. Only compile the learner's program.
  files["Harbor.csproj"]=files["Harbor.csproj"].replace("</Project>",'<ItemGroup><Compile Remove="Reference/**/*.cs" /></ItemGroup></Project>')
  files["check_project.py"]=build+code+'print("Project checks passed")\n'
  files["README.md"]+="\nInstall the .NET 8 SDK and Python 3. Run python check_project.py here. The reference folder is excluded from compilation. Change one boundary, predict the failure and rerun the checks.\n"
 }
}

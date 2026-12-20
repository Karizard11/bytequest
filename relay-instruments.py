"""Run only the built-in Raspberry Pi and Matplotlib relay examples with the offline checker."""
import json
import operator
import os
import subprocess
from pathlib import Path

os.environ["MPLBACKEND"] = "Agg"
worker = {}
exec(Path("science/field.js").read_text().split("String.raw`", 1)[1].rsplit("`", 1)[0], worker)
cases = json.loads(subprocess.check_output(["node", "relay.test.cjs", "--cases"]))
totals = {"pi": 0, "studio20": 0}
for task in cases:
    course = task["id"]
    if course not in totals:
        continue
    lab = task["spec"]["fieldLab"]
    assert len(lab["cases"]) == 4
    for version in ("answer", "old", "near"):
        result = json.loads(worker["_field_run"](lab, task[version], lambda x: x, operator.eq))
        error = result["error"]
        if version == "answer":
            assert not error and result["output"].count("✓ Run") == 4, (task["key"], error)
        elif course == "pi":
            assert "Tick " in error and "serial" in error, (task["key"], version, error)
        else:
            assert "annotation" in error, (task["key"], version, error)
    if course == "pi":
        frames, _, _ = worker["_field_call"](lab, task["answer"], lab["cases"][-1])
        tick = next(row for row in frames if row["ms"] == 875)
        assert len(tick["serial"]) == 2
        assert str(tick["serial"][0]) == task["edge"][1], (task["key"], tick)
    totals[course] += 1
assert totals == {"pi": 10, "studio20": 10}
print("20 solutions passed four runs each. 40 earlier answers and near misses rejected.")

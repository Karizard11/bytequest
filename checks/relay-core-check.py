"""Execute trusted repository examples and their closing predictions with CPython."""
import contextlib
import io
import json
from pathlib import Path
import subprocess
import tempfile


# Recreate the input in each closing question. Extract only what the question
# asks for, e.g. the first printed line or one key in a calculated dictionary.
def entire(value):
    return str(value)


def as_list(value):
    return json.dumps(value)


predictions = {
    "py": [
        (["Lee May", "North Bay"], lambda text: text.splitlines()[0]),
        (["ticket", "2", "0"], lambda text: text.split()[-1]),
        (["monthly", "0", "4"], entire),
        (["0 11 -2"], lambda text: text.split()[-1]),
        ([[{"tag": "T"}, {"tag": "T", "weight": 0}], 5], as_list),
        ([["j 3", "J 5", "j 6"], 5], lambda counts: str(counts["J"])),
        ([4, [-3, -2, 0, "undo"]], as_list),
        ([["a", "B", "b", "A", "B"]], as_list),
        (['"Bay, East",2\n'], lambda names: str(len(names))),
        ([["X,3", "x,8", "X,-1"]], lambda data: as_list(data["X"])),
    ],
    "engai": [
        ([6, 6], entire),
        ([7, 4, 2], lambda value: "Yes" if value else "No"),
        ([0, 4], entire),
        ([5, 0, 4], entire),
        ([5, 2], entire),
        ([3, 5, 9], entire),
        ([3, 5, True], entire),
        ([3, 4, 6], entire),
        ([6, 0, 1], lambda value: "Yes" if value else "No"),
        ([2, 5, True, True], as_list),
    ],
}


def run(code, spec, args, path):
    scope = {}
    if "stdin" in spec:
        scope["input"] = iter(args).__next__
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            exec(code, scope)
        return output.getvalue().rstrip("\n")
    if spec.get("fileInput"):
        path.write_text(args[0], encoding="utf-8")
        args = [str(path)]
    exec(code, scope)
    return scope[spec["expr"]](*args)


def main():
    cases = json.loads(subprocess.check_output(
        ["node", "tests/relay.test.cjs", "--cases"], cwd=Path(__file__).resolve().parents[1]
    ))
    seen = set()
    checked = 0
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "arrivals.csv"
        for t in cases:
            if t["id"] not in predictions:
                continue
            spec = t["spec"]
            chapter = t["p"] // 10
            seen.add((t["id"], chapter))
            failed = set()
            for args, expected in spec.get("stdin", spec.get("rows")):
                for version in ("answer", "old", "near"):
                    result = run(t[version], spec, args, path)
                    if result != expected or type(result) is not type(expected):
                        failed.add(version)
                checked += 1
            assert failed == {"old", "near"}, (t["key"], failed)
            args, display = predictions[t["id"]][chapter]
            result = display(run(t["answer"], spec, args, path))
            assert result == t["edge"][1], (t["key"], result, t["edge"])
    assert len(seen) == 20
    print(f"CPython verified {checked} inputs, 20 predictions and 40 rejected solutions")


if __name__ == "__main__":
    main()

"""Package the tracked source tree, or reproduce a source release after extraction."""
import json
import os
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
MANIFEST = "source-manifest.json"


def source_files():
    if (ROOT / ".git").exists():
        tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT)
        names = tracked.decode("utf-8").rstrip("\0").split("\0")
    else:
        names = json.loads((ROOT / MANIFEST).read_text(encoding="utf-8"))
    if not names or len(names) != len(set(names)) or MANIFEST in names:
        raise ValueError("Invalid source manifest")
    for name in names:
        path = ROOT / name
        if (Path(name).is_absolute() or ".." in Path(name).parts or "\\" in name
                or path.resolve() != path or not path.is_file()):
            raise ValueError(f"Missing or unsafe source path {name!r}")
    return sorted(names)


def write_entry(archive, name, data):
    # A fixed timestamp and permissions keep repeated builds byte-identical.
    info = ZipInfo("ByteQuest/" + name, date_time=(1980, 1, 1, 0, 0, 0))
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=6)


def package():
    names = source_files()
    target = Path(os.environ.get("BYTEQUEST_OUTPUT", "../outputs")) / "ByteQuest-source.zip"
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = target.with_suffix(".zip.tmp")
    with ZipFile(tmp, "w") as archive:
        for name in names:
            write_entry(archive, name, (ROOT / name).read_bytes())
        write_entry(archive, MANIFEST, json.dumps(names, indent=2) + "\n")
    with ZipFile(tmp) as archive:
        broken = archive.testzip()
        if broken is not None:
            raise ValueError(f"CRC failed for {broken}")
    tmp.replace(target)
    print(len(names), "source files plus manifest,", target.stat().st_size, "bytes")


if __name__ == "__main__":
    package()

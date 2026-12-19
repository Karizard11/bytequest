"""Build in a fresh temporary folder. Only the release archive needs to persist."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import sys
target=sys.argv[1]
assert target in ('linux-x64','darwin-arm64')
with TemporaryDirectory(prefix='bytequest-ten.',dir='/dev/shm' if target=='darwin-arm64' else '/var/tmp') as temp:
 run([sys.executable,'pack.py',target,temp],check=True)
 if target=='linux-x64':
  run(['xvfb-run','-a','-s','-screen 0 1500x960x24','node','linux-check.cjs',str(Path(temp)/target)],check=True)

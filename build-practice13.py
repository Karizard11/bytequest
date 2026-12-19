import subprocess,json
from practice13 import books
subprocess.run(['node','generate13.cjs'],input=json.dumps(dict(books=books)).encode(),check=True)


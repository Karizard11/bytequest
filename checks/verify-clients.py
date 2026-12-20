
import sys,subprocess
from playwright.sync_api import sync_playwright
from pathlib import Path
subprocess.run(['node','-e',"""require('esbuild').buildSync({entryPoints:['verify-clients.js'],bundle:true,minify:true,outfile:'verify19.js'})"""],check=True)
with sync_playwright() as pw:
 b=pw.webkit.launch() if 'webkit' in sys.argv else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport={'width':1330,'height':900},offline='webkit' not in sys.argv)
 t.on('console',lambda msg:print(msg.text,flush=True) if msg.text.startswith('CLIENT') else None)
 t.on('pageerror',lambda e:print(e,flush=True))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 t.add_script_tag(content=Path('verify19.js').read_text('utf8'))
 errors=t.evaluate('v=>window.verifyClients(v)','reference' not in sys.argv)
 print('Client failures',len(errors),flush=True)
 assert not errors
 b.close()


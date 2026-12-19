from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=768),reduced_motion='reduce')
 t.on('pageerror',lambda e:print('PAGE ERROR',str(e),flush=True))
 t.on('console',lambda e:print(e.text[:360],flush=True) if e.text.startswith(('FAIL','COMPARE','Verified','Suite','CHOICES')) else None)
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 print('loaded',flush=True)
 assert t.evaluate("window.verifyAll(undefined,39)")==0
 b.close()

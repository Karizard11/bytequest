from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel="chrome",headless=True)
 t=b.new_page(viewport={"width":1366,"height":768})
 t.on("console",lambda msg:print(msg.text[:380],flush=True) if msg.type=='log' or 'Content Security' in msg.text else None)
 t.on('pageerror',lambda e:print('ERROR',str(e)[:220],flush=True))
 t.goto(Path("../outputs/ByteQuest.html").resolve().as_uri())
 t.click("#skip");t.wait_for_selector("#library")
 assert t.evaluate("()=>window.verifyAll()")==0
 b.close()

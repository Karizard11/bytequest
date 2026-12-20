"""Run all sandbox starters from the built, offline game. Use a fresh profile."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
page=Path(sys.argv[1] if len(sys.argv)>1 else "ports/ByteQuest.html").resolve()
webkit="webkit" in sys.argv
with sync_playwright() as pw:
 browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel="chrome",args=['--disable-gpu'])
 p=browser.new_page(viewport=dict(width=1366,height=768),reduced_motion='reduce',offline=not webkit)
 p.set_default_timeout(90000)
 failures=[]
 p.on('pageerror',lambda error:failures.append(str(error)))
 p.on('console',lambda m:print('error',m.text[:260],flush=True) if m.type=='error' else None)
 p.on('request',lambda r:failures.append('remote '+r.url[:100]) if r.url.startswith(('http:','https:')) else None)
 p.goto(page.as_uri(),wait_until='domcontentloaded')
 p.click('#skip');p.wait_for_selector('#library')
 p.click('#findAll')
 p.fill('#query11','Sandbox')
 p.click('[data-go11="sandbox"]')
 for i in range(14):
  key=f'[data-act="laboratory:{i}"]'
  p.click(key)
  p.click('#exec8')
  p.wait_for_selector('#exec8:enabled')
  status=p.inner_text('#feedback8')
  print(p.inner_text(key),status[:125],flush=True)
  if not p.locator('#feedback8.ok8').count():failures.append([i,status[:150]])
 assert not failures,failures
 print('14 offline starters passed')
 browser.close()

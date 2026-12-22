from game_controls import editor_text
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=p.webkit.launch(headless=True) if engine=='webkit' else p.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(24000);errors=[]
 t.on('pageerror',lambda x:(print('FAIL',x,flush=True),errors.append(str(x))))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=90000)
 mod='Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control'
 def shot(s):
  t.wait_for_timeout(250)
  t.screenshot(path=engine+'10'+s+'.png',animations='disabled',timeout=60000)
 def click(s):t.locator(s).first.click()
 def fill(src):
  click('.cm-content:visible');t.keyboard.press(mod+'+a');t.keyboard.insert_text(src);t.wait_for_timeout(80)
 def run():
  click('#exec8');t.wait_for_selector('#exec8:enabled')
  return t.inner_text('#feedback8')
 def trace():
  click('#trace10');t.wait_for_selector('#tRange')
 def seek(n):
  t.locator('#tRange').evaluate("(e,v)=>{e.value=v; e.dispatchEvent(new Event('input'))}",n)
 click('[data-act="cargo"]')
 click('#yIndex');click('[data-station="13"]')
 for l in range(2):
  click('[data-track="'+str(l)+'"]')
  click('.yHint > summary');click('.yHint details > summary')
  solution=t.inner_text('.yHint pre')
  click('.yHint > summary');fill(solution)
  trace()
  print('Steps',l,t.inner_text('#tCounter'),t.inner_text('#tNote'),flush=True)
  seek(5 if not l else 3)
  shot('steps'+str(l))
  assert 'total' in t.inner_text('#tVars')
  click('#tPrev');click('#tNext');click('[data-at="4"]')
  click('#tPlay');click('#tPlay')
  seek(999);assert 'Target reached' in t.inner_text('#tNote')
  click('#tNext')
  assert 'accepted' in run()
  click('#bonus10')
  assert t.is_disabled('#exec8')
  assert t.locator('[data-crate]').count()==5
  first=t.inner_text('#yProbe')
  shot('bonus')
  if l==0:
   t.reload(timeout=120000)
   assert t.inner_text('#yProbe')==first
  click('[data-guess]')
  assert '+10 XP' in run()
  click('#roll10')
  assert t.inner_text('#yProbe')!=first
  click('[data-guess]')
  assert 'Star retained' in run()
  fill('bad ???')
  trace()
  assert 'Stopped' in t.inner_text('#tNote')
  click('#close')
  click('#standard10')
  assert 'total' in editor_text(t, '.cm-content')
  print('Language',l,'finished',t.inner_text('#xp'),flush=True)
 assert '70 XP' in t.inner_text('#xp')
 t.set_viewport_size(dict(width=390,height=844))
 trace();seek(3);shot('mobile')
 assert t.evaluate('document.documentElement.scrollWidth')<=390
 assert t.locator('#modal').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
 click('#close');click('#yIndex')
 assert '1 / 20' in t.inner_text('#content')
 assert not errors
 print('All debugger and bonus tests passed',flush=True)
 b.close()

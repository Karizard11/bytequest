from game_controls import editor_text
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, json,zipfile
with sync_playwright() as p:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=p.webkit.launch(headless=True) if engine=='webkit' else p.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='no-preference',offline=engine=='chrome')
 t.set_default_timeout(50000);errors=[]
 t.on('pageerror',lambda x:(print('FAIL',x,flush=True),errors.append(str(x))))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=90000)
 mod='Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control'
 def shot(s):
  t.wait_for_timeout(300)
  t.screenshot(path=engine+'9'+s+'.png',animations='disabled',timeout=70000)
 def act(s):click('[data-act="'+s+'"]')
 def click(s):t.locator(s).first.click()
 def fill(src):
  click('.cm-content:visible')
  t.keyboard.press(mod+'+a')
  t.keyboard.insert_text(src)
  t.wait_for_timeout(60)
 def run():
  click('#exec8')
  t.wait_for_selector('#exec8:enabled')
  return t.inner_text('#feedback8')
 shot('island')
 act('cargo');shot('cargo')
 assert 'crates passed' in run()
 click('#yReplay');click('#yReplay');click('#yStep')
 click('#yardExit');act('practice:cargo0_0')
 fill('def sortCargo(weight):\n    print(weight)')
 print(run(),flush=True)
 assert 'return value' in t.inner_text('#feedback8')
 fill('def sortCargo(weight):\n    return weight + 0')
 assert 'accepted' in run()
 click('#yReview');click('#close')
 click('[data-track="1"]')
 assert 'return 0' in editor_text(t, '.cm-content')
 click('[data-track="0"]')
 assert 'weight + 0' in editor_text(t, '.cm-content')
 assert 'Already cleared' in run()
 click('#yIndex')
 assert t.locator('[data-station]').count()==20
 click('[data-station="0"]')
 for language in range(2):
  click('[data-track="'+str(language)+'"]')
  if language:
   click('#yIndex');click('[data-station="0"]')
  for i in range(20):
   if i or language:
    assert 'accepted ·' not in run(), (language,i,'starter passed')
   click('.yHint > summary');click('.yHint details > summary')
   solution=t.inner_text('.yHint pre')
   click('.yHint > summary')
   fill(solution)
   res=run()
   print(language,i,res[:60],flush=True)
   assert 'accepted ·' in res,(i,res)
   if i==19 and language:shot('win')
   if i<19:click('#yContinue')
 assert '1,000' in t.inner_text('#xp') or '1000' in t.inner_text('#xp')
 t.reload(timeout=90000);t.wait_for_selector('.yGrid')
 assert '20 / 20' in t.inner_text('#yIndex')
 assert 'capacity' in editor_text(t, '.cm-content')
 click('#yardExit');act('bag')
 with t.expect_download() as dl:click('#export8')
 assert len([f for f in zipfile.ZipFile(dl.value.path()).namelist() if f.startswith('Cargo/')])==80
 click('#studio');act('course:0')
 src=json.loads(Path('kits.json').read_text('utf8'))[0]['script']
 for i in range(7):
  act('unit:'+str(i))
  assert 'live gate checks passed' not in run()
  fill(src.replace('party <= 0','0 >= party'))
  res=run()
  assert 'live gate checks passed' in res,res
 print('7 live projects passed',flush=True)
 click('#town');act('cargo')
 t.set_viewport_size(dict(width=390,height=844))
 shot('phone')
 assert t.evaluate('document.documentElement.scrollWidth')<=390
 assert not errors,errors
 b.close()
 print('Cargo passed',flush=True)

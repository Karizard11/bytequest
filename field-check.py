"""Exercise all ten teaching paths without relying on a challenge medal."""
from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
pairs=[(6,3),(8,0),(2,1),(4,5),(3,0),(2,0),(3,3),(2,0),(4,6),(1,0)]
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport=dict(width=1280,height=760),offline=engine=='chrome')
 p.set_default_timeout(11000)
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 p.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 p.click('#town')
 data=json.loads(Path('bay-fixtures.json').read_text())
 def click(s):p.locator(s).first.click()
 def act(k):click('[data-bay="'+k+'"]')
 def read(s):return p.locator(s).first.inner_text()
 def program(text):
  click('#workCode .cm-content')
  p.keyboard.press('Meta+a' if engine=='webkit' else 'Control+a')
  p.keyboard.insert_text(text)
  click('#exec8')
  p.wait_for_function("!document.getElementById('exec8').disabled")
 def mobile(name):
  p.set_viewport_size(dict(width=360,height=800))
  p.wait_for_timeout(200)
  p.screenshot(path=engine+'24'+name+'.png',animations='disabled')
  assert p.evaluate('document.documentElement.scrollWidth')<=360
  p.set_viewport_size(dict(width=1280,height=760))
 p.wait_for_selector('#bay10')
 click('.atlas24 summary')
 assert p.locator('.atlas24 button').count()==10
 click('.atlas24 button')
 for i,(one,two) in enumerate(pairs):
  sid=str(i)
  act('build');act('learn:'+sid)
  click('[data-dial="2"]:enabled,[data-dial="0"]:enabled')
  if i==0:mobile('ExploreSmall')
  act('advance');act('choose:'+str(one));act('advance')
  if i==0:
   p.wait_for_timeout(700);p.reload(timeout=120000)
   assert 'Challenge' in read('.stages24 .lit24:last-child')
  act('choose:'+str(two));click('#guide24 .primary')
  act('lang:'+str(i%2))
  if i==0:
   mobile('EditSmall')
   program('def unload(bow, stern):\n    return 5')
   assert 'same number' in read('#feedback8')
   program('def unload(bow, stern):\n    print(bow + stern)')
   assert 'return' in read('#feedback8')
   assert not p.locator('[data-bay="deploy"]').count()
  program(data['code'][i][i%2])
  assert '8 / 8' in read('#feedback8'),read('#feedback8')
  act('deploy');click('#send23 .primary')
  assert 'Next shift' in read('.guide23 .primary')
  act('turn')
  receipt=read('.mentor23')
  assert 'Your rule added' in receipt
  if i==0:
   p.wait_for_timeout(700);p.reload(timeout=120000)
   assert read('.mentor23')==receipt
  print(i,receipt,flush=True)
  act('bug:'+sid)
  act('catch');assert 'Try another pair' in read('.teach24')
  for j in [[2],[0],[1,1],[0,0,0],[3,3],[3],[2],[0,1,1],[3],[3]][i]:click('[data-dial="'+str(j)+'"]')
  act('catch');assert 'Bug caught' in read('.teach24')
  act('bring')
  assert p.locator('#custom10_0').input_value()!=''
  act('site:'+sid)
  act('next')
 assert 'story complete' in read('#bay10').lower()
 assert not errors,errors
 print(engine,'visual campaign passed',flush=True)
 b.close()


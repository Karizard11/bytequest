from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
with sync_playwright() as pw:
 engine=sys.argv[1]
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport=dict(width=1366,height=800),offline=engine=='chrome',reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 p.set_default_timeout(15000)
 p.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):p.locator(s).first.click()
 def act(k):click('[data-bay="'+k+'"]')
 def read(s):return p.locator(s).first.inner_text()
 def shot(name):
  if '--shots' not in sys.argv:return
  p.wait_for_timeout(450)
  p.screenshot(path=engine+'24'+name+'.png',animations='disabled',timeout=60000)
 def saved():return p.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1'))")
 def checkstart():
  p.wait_for_selector('#ignite:visible,#bay10:visible')
  if p.is_visible('#ignite'):click('#town')
  p.wait_for_selector('#bay10')
  assert read('#xp')=='0 XP'
  assert 'unload(3, 2)' in read('.chain23')
  assert '+5 cargo' in read('.pay23')
  assert 'Build Harbor' in read('.guide23 .primary')
 checkstart()
 shot('Start')
 act('build')
 assert 'Try it with Pip' in read('.guide23 .primary')
 act('learn:0');click('[data-dial="2"]');shot('Demo')
 act('advance');act('choose:4');assert 'Try once more' in read('.teach24')
 act('choose:6');act('advance');act('choose:3');act('lab:0');shot('Editor')
 click('#workCode .cm-content')
 p.keyboard.press('ControlOrMeta+a')
 p.keyboard.insert_text('def unload(bow, stern):\n    return bow + stern')
 click('#exec8');p.wait_for_selector('#send23 .primary')
 assert 'would add 5 cargo' in read('#send23')
 shot('Preview')
 act('deploy');click('#send23 .primary')
 assert 'Next shift' in read('.guide23 .primary')
 act('turn')
 assert 'Your rule added 5 cargo' in read('.mentor23') and '80 → 99' in read('.mentor23')
 assert 'Next chapter' in read('.guide23 .primary')
 shot('Payout')
 act('next')
 assert 'Foundry' in read('aside') or 'FOUNDRY' in read('aside')
 prior=read('#xp')
 assert prior!='0 XP' and saved()['voyage']['drafts']
 click('#settings')
 choose_picker(p, '#size','18px')
 click('#newGame23')
 assert 'clears' in read('#content')
 click('#keep23');click('#close')
 assert read('#xp')==prior
 click('#settings');click('#newGame23')
 with p.expect_navigation(timeout=120000):
  click('#confirm23')
 checkstart()
 v=saved()['voyage']
 assert not v['wins'] and not v['drafts'] and saved()['size']=='18px'
 assert saved()['done']==[] and not saved()['drafts'] and not saved()['academy']['marks']
 p.reload(timeout=120000);checkstart()
 p.set_viewport_size(dict(width=390,height=844));shot('Mobile')
 assert p.evaluate('document.documentElement.scrollWidth')<=390
 assert not errors,errors
 print(engine,'first shift, cancel, clear, reload, retained settings and mobile passed',flush=True)
 b.close()

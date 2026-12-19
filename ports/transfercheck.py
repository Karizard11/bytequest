from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
source=Path(sys.argv[1]).resolve()
sample=Path(sys.argv[2]).resolve()
with sync_playwright() as api:
 for engine in sys.argv[3:]:
  b=getattr(api,engine).launch(headless=True,**({'channel':'chrome'} if engine=='chromium' else {}))
  p=b.new_page(viewport={'width':1470,'height':870},reduced_motion='reduce',offline=(engine=='chromium'))
  p.set_default_timeout(120000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route("http**://**",lambda route:route.abort())
  p.goto(source.as_uri())
  p.click('#courses')
  print(engine,'offline home',p.locator('.course').count(),flush=True)
  assert p.locator('.course').count()==65
  p.click('#settings')
  p.set_input_files('#pickQuest',dict(name='invalid.json',mimeType='application/json',buffer=b'{"format":"ByteQuest-1","progress":{"done":[]}}'))
  p.wait_for_selector('#importNote:has-text("Could not read")')
  assert not p.is_visible('#applyQuest')
  p.set_input_files('#pickQuest',sample)
  p.wait_for_selector('#applyQuest')
  print('Windows save',p.inner_text('#importNote'),flush=True)
  with p.expect_navigation():
   p.click('#applyQuest')
  p.wait_for_selector('#outline')
  savedxp=p.inner_text('#xp')
  print('Imported',savedxp,p.inner_text('.reader h1'),flush=True)
  assert savedxp!='0 XP'
  p.click('#courses')
  p.click('[data-course="0"]')
  p.click('[data-index="0"]')
  p.click('[data-step="2"]')
  assert 'Welcome Byte' in p.inner_text('.cm-content')
  p.click('#execute')
  p.wait_for_selector('#execute:enabled')
  assert 'Portal open' in p.inner_text('#feedback')
  p.click('#settings')
  with p.expect_download() as dl:p.click('#backupQuest')
  data=dl.value.path().read_bytes()
  assert json.loads(data)['progress']['academy']['marks']['py0']==7
  p.set_input_files('#pickQuest',dict(name='from-device.json',mimeType='application/json',buffer=data))
  p.wait_for_selector('#applyQuest')
  with p.expect_navigation():p.click('#applyQuest')
  p.wait_for_selector('.cm-content')
  assert 'Welcome Byte' in p.inner_text('.cm-content')
  assert p.inner_text('#xp')==savedxp
  assert not errors,errors
  print(engine,'offline game, Windows import, JSON round trip and draft verified',flush=True)
  b.close()


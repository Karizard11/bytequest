
from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,zipfile
clients=json.loads(Path('clients19.json').read_text())
with sync_playwright() as pw:
 engine=sys.argv[1]
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1400,height=830),reduced_motion='reduce',offline=engine=='chrome')
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 t.set_default_timeout(16000)
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):t.locator(s).first.click()
 def read(s):return t.locator(s).first.inner_text()
 def shot(s):
  t.wait_for_timeout(130)
  t.screenshot(path=engine+'19'+s+'.png',animations='disabled',timeout=60000)
 def check(s):
  try:t.locator(s).first.wait_for(timeout=75000 if s=='#next19' else 16000)
  except:
   shot('Error')
   print(read('body')[-950:],flush=True)
   raise
 click('#studio');click('[data-act="clients"]');check('#tiles19')
 assert t.locator('[data-client19]').count()==147
 shot('All')
 for i in range(49):
  choose_picker(t, '#filter19',str(i))
  assert t.locator('[data-client19]').count()==3
 choose_picker(t, '#filter19','32')
 shot('Course')
 sequence=[96,0,10,17,26,74,86,89,108,132] if engine=='chrome' else [0,10,14,96,109]
 for n,i in enumerate(sequence):
  p=clients[i]
  print(i,p['title'],flush=True)
  choose_picker(t, '#filter19',str(i//3));click('[data-client19="'+str(i)+'"]');check('#work19')
  if n==0:shot('Brief')
  click('#workCode .cm-content')
  t.keyboard.press('Meta+a' if engine=='webkit' else 'Control+a')
  t.keyboard.insert_text(p['answer'])
  if n==0:
   click('#exec8');check('#next19');click('#next19')
  else:click('#trial19')
  check('#next19')
  assert 'Client trial passed' in read('#feedback8'),read('#feedback8')
  if n==0:shot('Trial')
  click('#next19')
  t.fill('#scenario19','Try an extra empty record and expect it to be rejected.')
  t.fill('#decision19','Keep processing local and validate at the input boundary.')
  click('#ship19');check('#done19')
  if n==0:
   with t.expect_download() as d:click('#file19')
   with zipfile.ZipFile(d.value.path()) as z:assert any(x.endswith('handover.txt') for x in z.namelist())
   t.wait_for_timeout(1000)
   t.reload(timeout=120000);check('#file19')
   assert 'Delivered' in read('#feedback8')
   click('#again8')
   click('[data-act="clients"]')
  else:click('#done19')
 click('#sent19');choose_picker(t, '#filter19','49')
 assert t.locator('[data-client19]').count()==len(sequence)
 click('[data-act="bag"]')
 with t.expect_download() as d:click('#export8')
 with zipfile.ZipFile(d.value.path()) as z:
  assert sum(x.endswith('handover.txt') for x in z.namelist())==len(sequence)
  assert any(clients[sequence[0]]['answer'].splitlines()[0] in z.read(x).decode() for x in z.namelist() if x.startswith("Client-work/"))
 click('#courses');click('[data-filter="6"]');click('[data-course="48"]');click('#cap19')
 assert t.locator('[data-client19]').count()==3
 click('[data-client19="146"]')
 t.set_viewport_size(dict(width=395,height=840));shot('Mobile')
 assert t.evaluate('document.documentElement.scrollWidth<=396')
 assert not errors,errors
 print('PASS UI',engine,flush=True)
 b.close()


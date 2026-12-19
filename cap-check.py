
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, json,zipfile
projects=json.loads(Path('cap18.json').read_text())
custom=['85,5,45,1 alarm','0,0,0,0,1 12','251,5,0,1 600','145,2,1,0,3,0 3','1,9600,50,0 24','0,10,0,1010,100 100','0,26,12,1,1,1 READY','7,1,2,3,1,1,0 SEND','12,1,10,500,0 4500','300,300,150,12,1 CHECK']
with sync_playwright() as pw:
 engine=sys.argv[1]
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=800),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(9000)
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):t.locator(s).first.click()
 def read(s):return t.locator(s).first.inner_text()
 def shot(s):
  t.wait_for_timeout(130)
  t.screenshot(path=engine+'18'+s+'.png',animations='disabled',timeout=60000)
 def check(s):
  try:t.locator(s).first.wait_for()
  except:
   shot('Error')
   print(read('body')[-1050:],flush=True)
   raise
 def fill(s): 
  click('#workCode .cm-content')
  t.keyboard.press('Meta+a' if engine=='webkit' else 'Control+a')
  t.keyboard.insert_text(s)
 def home():
  click('#studio');click('[data-act="caps"]')
 home()
 check('.capTile')
 assert t.locator('.capTile').count()==10
 shot('Hub')
 for i,p in enumerate(projects):
  if len(sys.argv)>2 and i<int(sys.argv[2]):continue
  print(i,p['title'],flush=True)
  click('[data-project18="'+str(i)+'"]')
  if i==0:
   shot('Project')
   click('[data-phase18="5"]');click('#fix18')
   click('#exec8')
   t.wait_for_function('document.querySelector("#feedback8").innerText.includes("Expected")')
  for j,s in enumerate(p['steps']):
   check('[data-phase18="'+str(j)+'"][aria-current]')
   fill('def adjust(raw, bias):\n    result = raw + (-bias)\n    return result' if (i,j)==(0,0) else s['answer'])
   click('#exec8')
   check('#next18')
   if i==0 and j==0:shot('Passed')
   click('#next18')
  a,y=custom[i].split()
  t.fill('#args18',a)
  t.fill('#expect18',y)
  t.fill('#note18','I handle invalid data before calculation because the result needs to be reliable. Confirm signal limits.')
  click('[name="incident18"][value="0"]')
  if i==0:
   t.fill('#expect18','bad')
   click('#run18');check('#trial18.bad8')
   assert 'Prediction' in read('#trial18')
   t.fill('#expect18',y)
  click('#run18')
  check('#export18')
  if i==0:
   shot('Accepted')
   with t.expect_download() as d:click('#export18')
   with zipfile.ZipFile(d.value.path()) as z:
    assert b'raw + (-bias)' in z.read('Capstones/harvest/project.py')
    assert b'85,5,45,1,alarm' in z.read('Capstones/harvest/events.csv')
   click('[data-phase18="0"]');fill('def adjust(raw,bias):\n    return 99')
   click('[data-phase18="5"]');check('#fix18');check('#download18')
   t.wait_for_timeout(950)
   t.reload(timeout=120000)
   check('#download18')
   check('#fix18')
  click('[data-act="caps"]')
 click('[data-category18="4"]')
 assert t.locator('.capTile').count()==10-int(sys.argv[2] if len(sys.argv)>2 else 0)
 click('[data-act="bag"]')
 with t.expect_download() as d:click('#export8')
 with zipfile.ZipFile(d.value.path()) as z:
  assert sum('handover.txt' in f for f in z.namelist())>=10-int(sys.argv[2] if len(sys.argv)>2 else 0)
  if len(sys.argv)<3:assert b'raw + (-bias)' in z.read('Capstones/harvest/project.py')
 click('#courses');click('[data-filter="6"]');click('[data-course="48"]');click('#cap18')
 assert 'Branch office' in read('.cityHead')
 t.set_viewport_size(dict(width=400,height=840))
 shot('Mobile')
 assert t.evaluate('document.documentElement.scrollWidth <= 402')
 assert not errors,errors
 print(engine,'capstones OK',flush=True)
 b.close()


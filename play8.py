from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, json,zipfile
with sync_playwright() as p:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=p.webkit.launch(headless=True) if engine=='webkit' else p.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(12000);errors=[]
 t.on('pageerror',lambda x:(print('FAIL',x,flush=True),errors.append(str(x))))
 t.on('console',lambda m:print(m.text[:180],flush=True) if m.type=='error' else None)
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=90000)
 mod='Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control'
 def shot(s):
  t.wait_for_timeout(400)
  t.screenshot(path=engine+'8'+s+'.png')
 def act(s):t.locator('[data-act="'+s+'"]').first.click()
 def click(s):t.locator(s).first.click()
 def fill(src,frame=t):
  frame.locator('.cm-content:visible').first.click()
  t.keyboard.press(mod+'+a')
  t.wait_for_timeout(85)
  t.keyboard.insert_text(src)
  t.wait_for_timeout(160)
 def run():
  click('#exec8');t.wait_for_selector('#exec8:enabled',timeout=200000)
  return t.inner_text('#feedback8')
 shot('town')
 t.wait_for_selector('#city8')
 assert t.locator('.pin8').count()==8
 act('challenge:0')
 fr=t.frame_locator('#boat8')
 fr.locator('.cm-content').wait_for()
 shot('boat')
 for i,src in enumerate(['print(seats-aboard)','print(party+aboard)','print(aboard+party<=seats)','def can_board(aboard, party, seats):\n    return aboard+party<=seats','def can_board(aboard, party, seats):\n    return party>0 and aboard+party<=seats']):
  fill(src,fr)
  fr.locator('#run').click()
  fr.locator('#advance').wait_for()
  if i<4:fr.locator('#advance').click()
 print('Ferry passed',flush=True)
 click('#town')
 assert '1 / 8' in t.inner_text('#v8')
 click('#studio');shot('studio')
 assert t.locator('.studioCard').count()==45
 act('course:0');shot('kit')
 print(run(),flush=True)
 data=json.loads(Path('kits.json').read_text('utf8'))
 fill(data[0]['script'])
 assert 'Repair complete' in run()
 act('unit:6');fill(data[0]['script']);assert 'matches' in run()
 with t.expect_download() as dl:act('showCode:0')
 assert 'gate.py' in zipfile.ZipFile(dl.value.path()).namelist()
 click('#courses')
 print('Courses',t.locator('.course').count(),flush=True)
 click('[data-course="0"]');click('[data-index="0"]');click('#investigate8');click('#debug8')
 fill('print("Welcome Byte")');click('#execute');click('#quality8');click('#remind8');click('#close')
 for i in [1,2,5,6,7,3,4]:
  click('#town');act('pick:'+str(i));act('challenge:'+str(i))
  t.locator('#bossHint > summary').click()
  t.locator('#bossHint details summary').click()
  src=t.inner_text('#bossHint pre')
  fill(src);res=run()
  print('boss',i,res[:140],flush=True)
  if 'restored!' not in res:shot('error'+str(i));errors.append(f'boss{i}')
  if i==6:shot('model')
 click('#town');shot('complete')
 act('shift');click('#simulate8');t.wait_for_selector('#simulate8:enabled',timeout=180000)
 print('Dispatch',t.inner_text('#outcome8'),t.inner_text('#events8'),flush=True);shot('shift')
 act('bag')
 with t.expect_download() as dl:click('#export8')
 print('export',zipfile.ZipFile(dl.value.path()).namelist(),flush=True)
 act('sandbox')
 for i in range(9):
  act(f'laboratory:{i}');res=run()
  print('sandbox',i,res[:55],flush=True)
  assert t.locator('#feedback8.ok8').count()
 t.reload(timeout=90000)
 t.wait_for_selector('#workCode');click('#town')
 print(t.inner_text('.cityHead'),flush=True)
 t.set_viewport_size(dict(width=390,height=844))
 for i in ['#town','#studio','#courses','#town']:
  click(i);t.wait_for_timeout(200)
  print(i,t.evaluate('document.body.scrollWidth'),flush=True)
 shot('phone')
 assert not errors,errors
 print('Island checks passed')
 b.close()



from pathlib import Path
import sys,json,math,time
from playwright.sync_api import sync_playwright
data=json.loads(Path('tides20.json').read_text())
with sync_playwright() as pw:
 engine=sys.argv[1]
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport=dict(width=1366,height=800),reduced_motion='reduce',offline=engine=='chrome')
 p.set_default_timeout(14000)
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 p.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):p.locator(s).first.click()
 def read(s):return p.locator(s).first.inner_text()
 def shot(s):
  p.wait_for_timeout(170)
  p.screenshot(path=engine+'20'+s+'.png',animations='disabled',timeout=60000)
 def on(s):p.locator(s).first.wait_for()
 def press(d):p.keyboard.press(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Space'][int(d)])
 def program(text):
  click('#pilotCode20 .cm-content');p.keyboard.press('Meta+a' if engine=='webkit' else 'Control+a');p.keyboard.insert_text(text)
  click('#compile20')
  p.wait_for_function("!document.getElementById('compile20').disabled")
 def seaClick(x,y):
  box=p.locator('#atlas20').bounding_box()
  p.mouse.click(box['x']+box['width']*x/1070,box['y']+box['height']*y/665)
 click('[data-bay="visit:town"]');on('#sea20');shot('Map')
 assert p.locator('[data-port20]').count()==8
 for i,group in enumerate(data['homes']):
  click('[data-port20="'+str(i)+'"]')
  assert p.locator('[data-select20]').count()==len(group)
  assert [int(x) for x in p.locator('[data-select20]').evaluate_all('els=>els.map(e=>e.dataset.select20)')]==group
 click('[data-port20="0"]')
 click('#light20');shot('Night');click('#light20')
 click('#play20')
 shot('Rally')
 assert p.locator('#board20').bounding_box()['y']+p.locator('#board20').bounding_box()['height']<799
 click('#hint20')
 assert 'East' in read('#log20')
 p.keyboard.press('ArrowRight');assert '1 /' in read('#moves20')
 click('#undo20');assert read('#moves20').startswith('0 /')
 click('#pilotOpen20')
 program('print("INVALID")')
 assert 'directions' in read('#pilotResult20')
 program('print("N")')
 assert 'Blocked' in read('#pilotResult20')
 click('#js20')
 program('console.log("E");')
 assert 'Clear' in read('#pilotResult20'),read('#pilotResult20')
 click('#apply20');click('#step20')
 assert read('#moves20').startswith('1 /')
 click('#restart20');click('#pilotOpen20');click('#py20')
 route=''.join('NESW.'[int(x)] for x in data['plans'][0])
 program('print("'+route+'")')
 assert 'dock' in read('#pilotResult20'),read('#pilotResult20')
 shot('Code')
 click('#apply20');shot('Queue');click('#run20')
 on('[data-answer20]');shot('Signal')
 click('[data-answer20="1"]');assert 'Try again' in read('#reply20')
 click('[data-answer20="0"]');on('.win20')
 assert '2 of 3' in read('.win20')
 xp=read('#xp')
 click('#home20');click('[data-stage20="0"]')
 for d in data['plans'][0]:press(d)
 click('[data-answer20="0"]');on('.win20')
 assert read('#xp')==xp
 assert '3 of 3' in read('.win20')
 shot('Win')
 click('#more20')
 click('[data-run20="2"]')
 shot('Storm')
 for d in data['plans'][2][:4]:press(d)
 p.wait_for_timeout(1050);p.reload(timeout=120000);on('#moves20')
 assert read('#moves20').startswith('4 /'),read('#moves20')
 for d in data['plans'][2][4:]:press(d)
 click('[data-answer20="0"]');on('.win20')
 click('#home20')
 click('#sails20');click('[data-sail20="1"]')
 click('#projects20');assert p.locator('[data-client19]').count()==3
 click('#town');click('[data-bay="visit:town"]');click('#outline20');click('#rally20')
 assert 'Drift' in read('.rallyHead')
 click('#town');click('[data-bay="visit:town"]');click('[data-act="city"]');on('#city8')
 assert p.locator('.pin8').count()==8
 click('[data-act="pick:4"]');on('#city8');click('[data-act="town"]')
 click('[data-port20="0"]')
 print(engine,'charts, predictions, program, score, stars, save and city passed',flush=True)
 p.set_viewport_size(dict(width=390,height=840));shot('Phone')
 assert p.evaluate('document.documentElement.scrollWidth<=392')
 click('#play20');shot('PhoneGame')
 assert p.evaluate('document.documentElement.scrollWidth<=392')
 click('#town');click('[data-bay="visit:town"]')
 p.set_viewport_size(dict(width=1366,height=800))
 p.wait_for_timeout(400)
 for j,point in enumerate(data['treasure']):
  seaClick(*point)
  p.wait_for_function('n=>parseInt(document.querySelector("#chests20").innerText)>=n',arg=j+1,timeout=12000)
 print(engine,'treasure passed',flush=True)
 click('#sprint20')
 for j,point in enumerate(data['circuit']):
  seaClick(*point)
  if j==4:shot('Race')
  if j<10:p.wait_for_function('n=>document.querySelector("#race20").innerText.endsWith("· "+n+" / 11")',arg=j+1,timeout=6000)
  else:p.wait_for_function('document.querySelector("#best20").innerText.includes("Fastest")')
 print(engine,read('#best20'),flush=True)
 assert not errors,errors
 b.close()


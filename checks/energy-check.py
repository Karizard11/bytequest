from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
def crc(data):
 reg=65535
 for byte in data:
  for i in range(8):
   feedback=(reg&1)^((byte>>i)&1)
   reg=(reg>>1)^(0xa001 if feedback else 0)
 return [reg&255,reg>>8]
lessons=json.loads(Path('devices.json').read_text('utf8'))['modbus']
with sync_playwright() as pw:
 engine=sys.argv[1]
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport=dict(width=1440,height=940),reduced_motion='reduce',offline=engine=='chrome')
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 p.set_default_timeout(12000)
 p.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):p.locator(s).first.click()
 def read(s):return p.locator(s).first.inner_text()
 def shot(s):
  p.wait_for_timeout(180)
  p.screenshot(path=engine+'22'+s+'.png',animations='disabled',timeout=60000)
 def fit():assert p.evaluate('document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+2')
 def select(k,x):choose_picker(p, '#'+k+'22',str(x))
 click('#courses');click('[data-course="47"]')
 assert p.locator('[data-index]').count()==50
 click('#microgrid22');shot('Start');fit()
 assert 'EXCEPTION 01' in read('#readout17')
 select('fc',4)
 p.fill('#start22','109')
 assert 'EXCEPTION 02' in read('#readout17')
 p.fill('#start22','')
 assert 'Check offset' in read('#readout17')
 for n,(t,d,off,w,fc,want) in enumerate([(0,0,100,1,4,'4820 W'),(0,1,200,1,3,'-1200 W'),(0,1,201,2,3,'100000 Wh'),(1,2,300,1,4,'68% SOC'),(0,2,302,2,4,'25 mV'),(1,3,400,1,3,'450 W'),(1,4,500,2,4,'0 W/m² · good'),(0,3,401,1,3,'2800 W')],2):
  click(f'[data-job17="{n}"]')
  click('#check17');assert 'Try again' in read('#status17')
  click('#reset17');click(f'[data-time22="{t}"]')
  select('unit',d);select('fc',fc);p.fill('#start22',str(off));select('words',w)
  for k,label in [(1,'CRC ERROR'),(2,'TIMEOUT'),(3,'STALE'),(0,want)]:
   select('link',k)
   assert label in read('#readout17'),(n,label,read('#readout17'))
  if n==9:
   p.fill('#load22','100');click('#check17');assert 'Try again' in read('#status17')
   p.fill('#load22','2800')
  click('#check17');assert '+10 XP' in read('#status17'),(n,read('#status17'))
  rows=p.eval_on_selector_all('#signal17 text','els=>els.map(e=>e.textContent)')
  for a in [rows[1:9],rows[10:10+5+2*w]]:
   packet=bytes.fromhex(''.join(a))
   assert list(packet[-2:])==crc(packet[:-2]),rows
  assert list(bytes.fromhex(''.join(rows[1:7])))==[d+11,fc,off>>8,off&255,0,w]
  if n in (2,3,6,9):shot(str(n))
  click('#check17');assert 'Already earned' in read('#status17')
  print(n,want,flush=True)
 assert read('#xp')=='80 XP'
 p.set_viewport_size(dict(width=390,height=844));click('[data-job17="6"]');fit();shot('Small')
 p.set_viewport_size(dict(width=1440,height=940))
 click('[data-job17="9"]');click('#code17')
 assert 'Microgrid snapshot' in read('.reader')
 click('#lab17');assert p.locator('[data-job17="9"]').get_attribute('aria-pressed')=='true'
 click('#close')
 for j in range(30,50):
  click('#courses');click('[data-course="47"]');click(f'[data-index="{j}"]')
  click('[data-step="2"]');click('.cm-content:visible')
  p.keyboard.press('Meta+a' if engine=='webkit' else 'Control+a')
  p.keyboard.insert_text(lessons[j][9])
  click('#execute');p.wait_for_selector('#execute:enabled')
  assert 'passed' in read('#feedback') or 'Portal open' in read('#feedback'),(j,read('#feedback'))
  print(j+1,lessons[j][0],flush=True)
 shot('Mission')
 p.reload(timeout=120000);p.wait_for_selector('.cm-content')
 assert 'signed_power' in read('.cm-content')
 click('#findAll');p.fill('#query11','BESS');click('[data-go11="signal17/energy"]')
 assert '8 / 22' in read('#total17')
 assert not errors
 print(engine,'energy lab passed',flush=True)
 b.close()

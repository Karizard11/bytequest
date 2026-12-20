from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
def crc(data):
 # Bit-by-bit, starting from each incoming bit rather than XORing whole bytes.
 reg=65535
 for byte in data:
  for i in range(8):
   feedback=(reg&1)^((byte>>i)&1)
   reg=(reg>>1)^(0xa001 if feedback else 0)
 return [reg&255,reg>>8]
assert crc(b'123456789')==[0x37,0x4b]
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=768),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(18000)
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):t.locator(s).first.click()
 def read(s):return t.locator(s).first.inner_text()
 def shot(s):
  t.wait_for_timeout(120)
  t.screenshot(path=engine+'17'+s+'.png',animations='disabled',timeout=60000)
 def fit():
  assert t.evaluate('document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+2')
 click('#courses');click('[data-filter="6"]');shot('Courses')
 assert t.locator('.course').count()==7
 click('[data-course="42"]');assert t.locator('[data-index]').count()==30
 click('#lab17');shot('Pi')
 setups={'pi':[[1,1],[0,1]],'arduino':[[2,1],[3,1]],'stm32':[[2,1],[2,2]],'i2c':[[1,1,1],[1,0,1]],'rs485':[[1,0,1],[0,1,1]],'modbus':[[1,0,1],[1,1,1]],'netplus':[[1,1,0],[1,1,1]]}
 for index,(id,pair) in enumerate(setups.items()):
  click('[data-tab17="'+id+'"]')
  for j,values in enumerate(pair):
   click('[data-job17="'+str(j)+'"]')
   click('#check17');assert 'Try again' in read('#status17'),(id,j)
   click('#hint17');click('#reset17')
   for k,v in enumerate(values):click(f'[data-part17="{k}"][data-val17="{v}"]')
   click('#check17')
   assert '+10 XP' in read('#status17'),(id,j,read('#readout17'))
   assert read('#xp')==str(10*(index*2+j+1))+' XP'
   if j==0:shot(id);fit()
   if id=='modbus':
    data=t.eval_on_selector_all('#signal17 text','els=>els.map(e=>e.textContent)')
    for a in [data[1:9],data[10:17]]:
     packet=bytes.fromhex(''.join(a))
     assert list(packet[-2:])==crc(packet[:-2]),data
   click('#check17');assert 'Already earned' in read('#status17')
  print(id,'both tasks passed',flush=True)
 assert '14 / 22' in read('#total17')
 click('#code17');assert 'Separate DNS' in read('.reader')
 click('#lab17');click('#outline17')
 click('[data-index="29"]');click('[data-step="2"]');click('.cm-content:visible')
 t.keyboard.press(('Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control')+'+a')
 t.keyboard.insert_text('def diagnosis(link, lease, gateway, dns):\n    if not link: return "link"\n    if not lease: return "dhcp"\n    if not gateway: return "gateway"\n    return "ok" if dns else "dns"')
 click('#execute');t.wait_for_selector('#execute:enabled')
 assert 'passed' in read('#feedback'),read('#feedback')
 click('#courses');click('[data-course="43"]');click('[data-index="29"]');click('#program')
 assert 'undefined' not in read('#content')
 click('#close');click('#lab17');click('#next17')
 t.set_viewport_size(dict(width=390,height=840))
 for id in setups:
  click('[data-tab17="'+id+'"]');fit()
  if id=='i2c':shot('Mobile')
 click('#close')
 t.set_viewport_size(dict(width=1366,height=768))
 t.wait_for_timeout(500);t.reload(timeout=120000)
 click('#findAll');t.fill('#query11','i2c');click('[data-go11="signal17/i2c"]')
 assert '14 / 22' in read('#total17') and read('#xp')=='165 XP'
 click('#close');click('#findAll');t.fill('#query11','N+');click('[data-go11="outline/48"]')
 assert 'Network+' in read('#content')
 assert not errors,errors
 print(engine,'mobile, saved XP, CRC, search and networking project passed',flush=True)
 b.close()

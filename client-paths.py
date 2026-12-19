from pathlib import Path
from playwright.sync_api import sync_playwright
import json
clients=json.loads(Path('clients19.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1280,height=820),offline=True,reduced_motion='reduce')
 t.set_default_timeout(18000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 t.click('#courses')
 for i in range(49):
  t.evaluate("""i=>{
   document.querySelector('#courses').click()
   document.querySelector('[data-filter="0"]').click()
   document.querySelector('[data-course="'+i+'"]').click()
   document.querySelector('#cap19').click()
  }""",i)
  assert t.locator('[data-client19] h3').all_text_contents()==[p['title'] for p in clients[3*i:3*i+3]],i
 print('49 course outline routes passed',flush=True)
 t.click('#findAll')
 t.fill('#query11','Encapsulated cash account')
 t.keyboard.press('Enter')
 t.wait_for_selector('#work19')
 assert 'Encapsulated cash account' in t.inner_text('h1:visible')
 t.click('#navBack')
 t.wait_for_selector('#filter19')
 t.click('#findAll')
 t.fill('#query11','warehouse aisle')
 t.keyboard.press('Enter')
 t.wait_for_selector('#work19')
 assert 'Warehouse aisle' in t.inner_text('h1:visible')
 assert not errors,errors
 print('Find and Back passed',flush=True)
 b.close()


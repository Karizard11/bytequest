from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch(headless=True) if engine=='webkit' else pw.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='reduce',offline=engine=='chrome')
 errors=[]
 t.on('pageerror', lambda e:(errors.append(str(e)),print('FAIL',str(e),flush=True)))
 t.set_default_timeout(8000)
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 mod='Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control'
 def shot(s):
  t.wait_for_timeout(230)
  if '--shots' in sys.argv:t.screenshot(path=engine+'11'+s+'.png',animations='disabled')
 def click(s):t.locator(s).first.click()
 def read(s):return t.inner_text(s)
 def find(q):
  t.keyboard.press(mod+'+k')
  t.fill('#query11',q)
 def go(key):click('[data-go11="'+key+'"]')
 def fit():
  size=t.evaluate("document.documentElement.scrollWidth")
  assert size<=t.viewport_size['width'],(size,t.viewport_size)
  assert t.locator('header [aria-current=page]').count()==1
 from journey import start_python
 start_python(t);click('[data-step="2"]')
 click('.cm-content:visible');t.keyboard.press(mod+'+a');t.keyboard.insert_text('print("Keep my draft")')
 find('weigh a batch')
 shot('search')
 t.keyboard.press('ArrowDown');t.keyboard.press('Enter')
 assert 'Weigh a batch' in read('.yLeft h2')
 assert t.get_attribute('[data-track="1"]','aria-pressed')=='true'
 click('#navBack')
 assert 'Keep my draft' in read('.cm-content')
 click('#next11');assert '2 / 201' in read('.pager11')
 click('#prev11');assert 'Keep my draft' in read('.cm-content')
 click('#brand11');shot('home')
 click('#progress11');click('#content .navRow')
 assert 'Keep my draft' in read('.cm-content')
 click('#progress11');shot('progress');click('#close')
 print('Recent work, stages, keyboard, draft and progress OK',flush=True)
 click('#courses')
 t.fill('#searchLessons','python')
 click('[data-filter="1"]');click('[data-course="0"]');click('[data-index="3"]')
 click('#navBack')
 assert t.input_value('#searchLessons')=='python'
 assert t.get_attribute('[data-filter="1"]','aria-pressed')=='true'
 click('#clearCourse11')
 assert t.locator('#library [data-course]').count()==73
 click('#studio')
 t.fill('#filter8','git')
 click('.studioCard')
 click('[data-pos26="0"]')
 click('#next11')
 click('#navBack')
 assert '1 /' in read('.pager11')
 click('#navBack')
 assert t.input_value('#filter8')=='git'
 click('#clearProject11')
 assert t.locator('.studioCard').count()==45
 t.locator('[data-act="track26:41"]').scroll_into_view_if_needed()
 before=t.evaluate('window.scrollY')
 click('[data-act="track26:41"]');click('[data-pos26="0"]');click('#navBack')
 t.wait_for_timeout(300)
 print('Scroll',before,t.evaluate('window.scrollY'),flush=True)
 assert abs(t.evaluate('window.scrollY')-before)<60
 find('nonsense099xyz')
 click('#clear11');click('[data-type11="Lessons"]')
 assert int(read('#status11').split()[0])>10000
 click('#more11')
 assert t.locator('#results11 .navRow').count()==60
 t.keyboard.press('Escape')
 click('#map');assert t.get_attribute('#map','aria-current')=='page'
 click('#level');click('[data-level="1"]')
 click('#courses');click('#navBack');assert '02' in read('#level')
 find('solar');click('[data-type11="Places"]');go('sandbox/8')
 click('#brand11');t.reload(timeout=120000)
 t.wait_for_selector('#begin');click('#progress11');click('#content .navRow')
 assert 'pvlib' in read('#v8')
 print('Filters, Arcade and saved resume OK',flush=True)
 click('#town')
 for w in [1280,1120,1024,981,960,820,768,430,390,360,320]:
  t.set_viewport_size(dict(width=w,height=844))
  t.wait_for_timeout(120);fit()
  if w==390:
   shot('phone');click('#findAll');t.fill('#query11','SQL');shot('mobileSearch')
   assert t.locator('#modal').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   click('#close')
  print(w,t.locator('header').bounding_box()['height'],flush=True)
 t.set_viewport_size(dict(width=390,height=844))
 click('#map');click('#arcadeFerry')
 t.frame_locator('#boat8').locator('#run').wait_for()
 click('[data-jump11="1"]')
 t.wait_for_function('scrollY>280')
 shot('jump')
 click('[data-jump11="2"]')
 t.wait_for_timeout(200)
 assert t.evaluate('scrollY>450')
 click('#courses');click('[data-course="0"]');click('[data-index="0"]')
 click('[data-jump11="1"]')
 assert t.locator('.workbench').bounding_box()['y']<310
 click('[data-jump11="0"]')
 assert 0<t.locator('.reader').bounding_box()['y']<180
 print('Task, editor and output jumps passed',flush=True)
 assert not errors,errors
 print('Navigation OK',flush=True)
 b.close()

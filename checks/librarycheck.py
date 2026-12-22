"""Verify the new library, traces and language lab interactions with a clean browser profile."""
from game_controls import editor_text
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport={"width":1366,"height":768},reduced_motion='reduce')
 t.set_default_timeout(120000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri())
 def click(s):t.locator(s).click()
 def jump(i,j):
  click('#courses')
  click('[data-course="%s"]'%i)
  click('[data-index="%s"]'%j)
 def run():
  click('#execute')
  t.wait_for_selector('#execute:enabled')
  return t.inner_text('#feedback')
 def replace(s):
  click('.cm-content')
  t.keyboard.press('Control+a')
  t.keyboard.insert_text(s)
 click('#courses')
 assert t.locator('.course').count()==49
 click('#paths')
 for n in range(11):
  click('[data-path="%s"]'%n)
  assert t.locator('[data-visit]').count()>=3
 click('[data-path="5"]')
 click('[data-visit="12"]')
 click('#close')
 for i,expected in [(1,14),(2,23),(3,8),(4,0),(5,11),(0,41)]:
  click('[data-filter="%s"]'%i)
  assert t.locator('.course').count()==expected
 t.fill('#searchLessons','binary search')
 click('[data-jump="18-1"]')
 click('#navBack');click('#clearCourse11');jump(18,1)
 assert 'Binary search' in t.inner_text('.reader')
 for i in range(10):
  jump(18,i)
  click('#algoLab')
  for v in ('A','B'):
   click('#lab'+v)
   for n in range(22):
    if t.inner_text('#labNext')=='Replay':break
    click('#labNext')
   assert t.inner_text('#labNext')=='Replay'
   click('#labNext')
   assert t.locator('#labBack').is_disabled()
  click('#close')
 print('All 20 algorithm traces, filters and paths passed',flush=True)
 for i in [12,13,14]:
  jump(i,8)
  click('#program')
  assert 'main(' in t.inner_text('.standalone').lower()
  click('#close')
  run()
  click('#traceLab')
  assert t.locator('#content tbody tr').count()>=4
  click('#close')
  click('[data-step="1"]')
  t.keyboard.insert_text('4')
  assert 'worked' in run()
  click('[data-step="2"]')
  replace('int n = "hello";')
  assert 'Expected int' in run()
 print('Three typed labs passed',flush=True)
 jump(15,0)
 replace('const total: number = "4";')
 assert 'not assignable' in run()
 jump(12,11)
 click('[data-step="2"]')
 replace('static int Brightness(int level) { return level; }')
 assert 'should return' in run()
 t.reload()
 assert 'Brightness' in editor_text(t, '.cm-content')
 click('#courses')
 click('[data-filter="4"]')
 assert t.locator('[data-course="12"]').count()==1
 t.set_viewport_size({'width':390,'height':844})
 for i in [16,12,20]:
  jump(i,0)
  assert t.evaluate('document.body.scrollWidth')<=390
 assert not errors,errors
 print('Negative answers, TS diagnostics, draft reload and mobile width passed',flush=True)
 b.close()


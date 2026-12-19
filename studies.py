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
  u=t.locator('[data-unit]')
  assert u.count()>=2
  u.last.click()
  assert t.evaluate('document.activeElement.dataset.index')==u.last.get_attribute('data-unit')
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
 assert '1490' in t.inner_text('.coursesHead')
 for i in range(49):
  jump(i,29)
  click('#termStudy')
  assert 'How the lab works' in t.inner_text('#content')
  click('#close')
  click('#walkthrough')
  click('#later')
  assert t.locator('.trace mark').inner_text()
  click('#close')
  click('[data-step="2"]')
  if t.locator('#caseStudy').count():
   click('#caseStudy')
   assert t.locator('#content tbody tr').count()>=2
   click('#backCode')
  click('#hintStudy')
  click('#content summary')
  answer=t.locator('#content details pre').inner_text()
  click('#close')
  replace(answer)
  assert 'passed' in run(),(i,t.inner_text('#feedback'))
  print('New project',i,'ok',flush=True)
 jump(22,0)
 click('[data-guess="0"]')
 click('#proceed')
 t.keyboard.insert_text('[0,0,0]')
 assert 'same code' in run() and 'Passed' in t.inner_text('#statusText')
 click('#proceed')
 replace('def size(xs):\n    return 4')
 assert 'Expected' in run()
 replace('def size(xs):\n    return len(xs)')
 assert 'Portal open' in run()
 xp=t.inner_text('#xp')
 t.reload()
 assert 'len(xs)' in t.inner_text('.cm-content')
 assert t.inner_text('#xp')==xp
 jump(24,18)
 click('[data-step="2"]')
 replace('function order(xs){return xs.sort((a,b)=>b-a)}')
 assert 'changed its input' in run()
 for i in (0,5,8,12,16,19,22,23,24):
  t.set_viewport_size({'width':390,'height':844})
  jump(i,28)
  assert t.evaluate('document.body.scrollWidth')<=390
 assert not errors,errors
 print('Chapter navigation, new projects, data journey, save and mobile layout passed.')
 b.close()

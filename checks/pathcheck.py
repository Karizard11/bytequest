from game_controls import editor_text
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport={"width":1366,"height":768},reduced_motion='reduce')
 t.set_default_timeout(8000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri())
 def click(s):t.locator(s).click()
 def jump(i,j,stage=0):
  click('#courses')
  click('[data-course="%s"]'%i)
  click('[data-index="%s"]'%j)
  click('[data-step="%s"]'%stage)
 def replace(s):
  click('.cm-content')
  t.keyboard.press('Control+a')
  t.keyboard.insert_text(s)
 def run():
  click('#execute')
  t.wait_for_selector('#execute:enabled')
  return t.inner_text('#feedback')
 for i,j in enumerate([19,15,11,11,9,9,9,9,15,13,11,9,11,11,11,11,9,9,9,4,7,8]):
  jump(i,j,2)
  click('#walkthrough')
  assert t.locator('.trace mark').inner_text()
  click('#later')
  click('#close')
  click('#hintStudy')
  click('#content summary')
  code=t.locator('#content details pre').inner_text()
  click('#close')
  replace(code)
  result=run()
  print(i,result,flush=True)
  assert 'Mission passed' in result, result
  if i==5:
   frame=t.frame_locator('#previewPane iframe')
   frame.locator('button').nth(1).click()
   assert frame.locator('p').inner_text()=='Kai'
 for course in range(8,12):
  click('#courses')
  click('[data-course="%s"]'%course)
  click('#reviewDesign')
  for j in range(3):
   click('[data-decision="0"]')
   if not t.locator('#nextCase').is_visible():click('[data-decision="1"]')
   assert t.locator('.goodReview').is_visible()
   click('#nextCase')
  assert '3/3' in t.inner_text('#reviewDesign')
  click('#close')
 print('Design reviews passed',flush=True)
 jump(8,0,0)
 click('#dataset')
 assert t.locator('#dataSample tbody tr').count()==4
 click('[data-table="2"]')
 assert 'flights' in t.inner_text('#dataSample')
 click('#close')
 click('[data-guess="1"]')
 click('#proceed')
 t.keyboard.insert_text('xp')
 assert 'worked' in run()
 click('#proceed')
 replace("SELECT name, xp FROM pilots WHERE id<=4;")
 assert 'larger roster' in run()
 replace("SELECT name FROM pilots;")
 run()
 assert t.locator('#sqlOutput summary').count()==1
 replace("SELECT name, xp FROM pilots;")
 assert 'Portal open' in run()
 jump(9,13,2)
 replace('CREATE TABLE bookings(flight_id INTEGER NOT NULL REFERENCES flights(id),pilot_id INTEGER NOT NULL REFERENCES pilots(id),seat INTEGER NOT NULL CHECK(seat>0),PRIMARY KEY(flight_id,pilot_id));')
 assert 'taken seat' in run()
 jump(11,9,2)
 replace("function check(candidate){ return true; }")
 assert 'should fail' in run()
 print('Negative cases passed',flush=True)


 jump(0,0,2)
 replace("print(Welcome)")
 assert "name" in run().lower()
 replace('print("Welcome Byte")')
 run()
 xp=t.inner_text('#xp')
 run()
 assert xp==t.inner_text('#xp')
 t.reload()
 assert 'Welcome Byte' in editor_text(t, '.cm-content')
 assert t.inner_text('#xp')==xp
 jump(5,8)
 run()
 t.frame_locator('#previewPane iframe').locator('button').click()
 t.wait_for_function("()=>document.querySelector('#printed').textContent.includes('XP 3')")
 t.set_viewport_size({'width':390,'height':844})
 for s in ['#courses','#begin']:
  click(s)
  t.wait_for_timeout(150)
  print('mobile width',t.evaluate('document.body.scrollWidth'),flush=True)
 assert not errors,errors
 print('Journey passed',flush=True)
 b.close()


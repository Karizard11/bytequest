from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=810),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(15000)
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):t.locator(s).first.click()
 def text(s):return t.locator(s).first.inner_text()
 def shot(tag):
  t.wait_for_timeout(130)
  t.screenshot(path=engine+'14'+tag+'.png',animations='disabled')
 def fit():
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth && document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+2')
 def find(q,key):
  click('#findAll');t.fill('#query11',q);click('[data-go11="'+key+'"]')
 click('#courses');shot('Home');click('#fit14')
 ids=t.locator('[data-fit]').evaluate_all('nodes=>nodes.map(n=>n.dataset.fit)')
 assert len(ids)==19
 shot('Directory')
 click('[data-group14="Languages"]');assert t.locator('[data-fit]').count()==14
 click('[data-fit="rust"]')
 assert 'Ownership' in text('.fitProfile')
 shot('Rust')
 click('#compare14')
 assert t.locator('.fitProfile').count()==2
 choose_picker(t, '#pick141','cpp')
 shot('Compare');fit()
 click('#compare14');click('.fitTask summary');click('[data-code14="rust"]')
 assert 'Borrow without taking' in text('.reader h1')
 click('#use14');click('#play14');shot('Start')
 click('[data-answer14="2"]');assert 'Try another' in text('#result14')
 assert '0 XP' in text('#xp')
 click('[data-answer14="0"]');shot('Correct')
 assert '10 XP' in text('#xp')
 t.reload(timeout=120000)
 click('#use14');click('#play14')
 assert '2 of 2' in text('.fitTitle')
 click('[data-answer14="0"]');assert '20 XP' in text('#xp')
 click('#close')
 find('which language','choices')
 click('#briefs14')
 print('Directory, lessons, comparison, XP and saved progress passed',flush=True)
 t.set_viewport_size(dict(width=360,height=780))
 click('[data-fit="three"]');fit();shot('Mobile')
 click('#hint14');fit()
 click('[data-answer14="1"]');fit()
 click('#close')
 t.set_viewport_size(dict(width=1366,height=810))
 click('#progress11');click('[data-go11="decide"]')
 for i,id in enumerate(ids):
  click('[data-fit="'+id+'"]')
  for j in range(2):
   assert len(text('.fitBrief'))>35
   assert t.locator('[data-answer14]').count()==3
   for x in [1,2,0]:
    click('[data-answer14="'+str(x)+'"]')
    assert len(text('#result14 > p'))>15
   assert t.locator('#result14 [data-code14]').count()==1
   assert t.locator('#next14').is_visible()
   assert t.locator('#result14 details p').count()==2
   if j==0 or i==len(ids)-1:click('#next14')
  if i<len(ids)-1:click('#all14')
 assert '380 XP' in text('#xp'),text('#xp')
 assert '38 / 38' in text('.fitTop')
 click('#close')
 click('#courses');click('[data-course="40"]');click('#outline14')
 assert 'PHP' in text('.fitProfile')
 click('#close')
 assert not errors,errors
 print('All 114 option explanations, 38 decisions, replay limit and completion passed',flush=True)
 b.close()

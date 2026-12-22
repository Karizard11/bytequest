from game_controls import editor_text
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=768),reduced_motion='reduce',offline=engine=='chrome')
 errors=[]
 t.set_default_timeout(18000)
 t.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,flush=True)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s): t.locator(s).first.click()
 def goto(i,j):
  click('#courses');click('[data-course="'+str(i)+'"]');click('[data-index="'+str(j)+'"]')
 def shot(tag):
  t.wait_for_timeout(220)
  t.screenshot(path=engine+'13'+tag+'.png',animations='disabled',timeout=60000)
 def replace(src):
  click('.cm-content:visible')
  t.keyboard.press(('Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control')+'+a')
  t.keyboard.insert_text(src)
 def run():
  click('#execute')
  t.wait_for_selector('#execute:enabled')
 def demo():
  click('#jump13');t.wait_for_selector('#demoOut13 p')
 def changed():
  click('[data-try13="1"]');t.wait_for_selector('#demoOut13 p')
 goto(0,0)
 shot('First')
 click('#next13')
 t.wait_for_selector('.focus13')
 assert t.inner_text('.focus13')=='print'
 shot('Focus')
 click('#next13')
 assert t.inner_text('.focus13')=='"Hello"'
 demo();changed()
 assert 'Ready' in t.inner_text('#demoOut13')
 t.fill('#custom13','Comet');click('#input13 button')
 t.wait_for_selector('#demoOut13 .letters13')
 assert 'Comet' in t.inner_text('#demoOut13')
 assert 'Hello' in editor_text(t, '.cm-content:visible')
 assert '0 XP' in t.inner_text('#xp')
 click('[data-guess="1"]')
 t.wait_for_selector('#execute:enabled')
 click('#why13')
 assert t.inner_text('.focus13')=='print'
 click('[data-step="0"]')
 click('#next13')
 replace('print("Change")')
 assert t.locator('.focus13').count()==0
 click('#restore')
 click('[data-guess="0"]')
 t.wait_for_selector('#proceed')
 click('#proceed')
 assert 'Practice' in t.inner_text('#steps .current')
 run()
 assert 'unchanged' in t.inner_text('#feedback')
 click('#fix13')
 replace('print("ready")')
 run();shot('Diff')
 assert t.locator('.diff13').count()==1
 replace('print("Ready")');run()
 assert 'Passed' in t.inner_text('#statusText')
 click('#proceed')
 replace('print(Hello)');run()
 assert 'Hello' in t.inner_text('#feedback')
 click('#fix13')
 print('Guide, highlighted fragments, experiments, feedback and scoring passed',flush=True)
 goto(36,2);demo()
 t.fill('#custom13','8');click('#input13 button')
 t.wait_for_selector('#demoOut13 .filled')
 assert t.locator('#demoOut13 .filled').count()==10
 t.locator('#coach13').evaluate("e=>e.scrollIntoView({block:'start'})")
 shot('Number')
 replace('let cells = 21;')
 changed()
 assert '21' in editor_text(t, '.cm-content:visible')
 click('#navBack')
 goto(2,0);demo();changed()
 assert t.locator('#demoView13 iframe').count()==1
 goto(8,0);demo();changed()
 assert t.locator('#demoOut13 table').count()
 goto(28,0);demo();changed()
 assert t.locator('#demoView13 canvas').count()
 print('Web, SQL, 3D and draft isolation passed',flush=True)
 for i,lang in [(39,'Ruby'),(40,'PHP')]:
  goto(i,0);demo();changed()
  assert 'Ready' in t.inner_text('#demoOut13')
  click('#across12')
  assert t.locator('[data-peer]').count()==5
  click('#close')
  t.set_viewport_size(dict(width=390,height=844))
  click('[data-jump11="0"]')
  t.wait_for_timeout(200)
  shot(lang)
  assert t.evaluate('document.documentElement.scrollWidth')<=390
  t.set_viewport_size(dict(width=1366,height=768))
  goto(i,29)
  click('#next13')
  assert t.locator('.focus13').count()>0
  click('[data-step="2"]')
  click('#hintStudy')
  solution=t.locator('#content .review pre').last.text_content()
  click('#close')
  replace(solution);run()
  assert 'Passed' in t.inner_text('#statusText'),t.inner_text('#feedback')
  print(lang,'final project passed',flush=True)
 assert not errors,errors
 b.close()

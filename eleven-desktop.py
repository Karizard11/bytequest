"""Run the new exercises in the built desktop page under an isolated profile."""
from pathlib import Path
import json,sys
from playwright.sync_api import sync_playwright
path=Path(sys.argv[1] if len(sys.argv)>1 else 'ports/ByteQuest.html').resolve()
cases=json.loads(Path('eleven-cases.json').read_text(encoding='utf8'))
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--allow-file-access-from-files','--disable-gpu'])
 p=b.new_page(viewport={'width':1366,'height':820},reduced_motion='reduce')
 p.set_default_timeout(11000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(path.as_uri(),timeout=90000)
 def click(selector):p.locator(selector).first.click()
 failures=[]
 try:
  for case in cases:
   if p.is_visible('#outline') and case['ci']==last:click('#outline')
   else:
    click('#courses')
    click('[data-course="%d"]'%case['ci'])
   last=case['ci']
   click('[data-pos26="%d"]'%case['p'])
   p.wait_for_selector('#teach26')
   if case['ci']==12 and case['p']==23:
    click('.stepper button:last-child')
    p.screenshot(path='desktop-eleven.png')
   click('#try26')
   click('[data-choice26="%d"]'%case['choice'])
   click('#continue26')
   if p.is_visible('#try26'):click('#try26')
   click('#editor26 .cm-content')
   p.keyboard.press('Control+a')
   p.keyboard.insert_text(case['answer'])
   click('#check26')
   p.wait_for_function("document.querySelector('#feedback26').textContent.length && !document.querySelector('#feedback26').textContent.startsWith('Running')",timeout=95000)
   ok=p.is_visible('#continue26')
   print(case['id'],case['p']+1,'OK' if ok else p.inner_text('#feedback26')[:180],flush=True)
   if not ok:failures.append(case)
   assert not errors,errors
  assert not failures,failures
 finally:
  if errors:print(errors)
  p.screenshot(path='desktop-end.png')
  b.close()


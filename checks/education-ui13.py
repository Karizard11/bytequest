"""Exercise the packaged content in a separate, disposable Chrome profile."""
from game_controls import choose_picker
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
import json,sys,os
out=Path(os.environ.get('BYTEQUEST_OUTPUT','../outputs/ByteQuest-13')).resolve()
mobile='phone' in sys.argv
site='https://appassets.androidplatform.net/'
data=json.loads(Path('education-cases.json').read_text(encoding='utf8'))
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--allow-file-access-from-files','--disable-gpu'])
 p=b.new_page(viewport={'width':390,'height':810} if mobile else {'width':1366,'height':860},has_touch=mobile,is_mobile=mobile,reduced_motion='reduce')
 p.set_default_timeout(9000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 if mobile:
  apk=ZipFile(out/'ByteQuest-Android.apk')
  def route(r):
   name=r.request.url[len(site):]
   if name not in apk.namelist():return r.abort()
   r.fulfill(body=apk.read(name),content_type='text/html' if name.endswith('html') else 'text/javascript')
  p.route('**/*',route)
 url=site+'assets/index.html' if mobile else (out/'ByteQuest.html' if 'web' in sys.argv else Path('ports/ByteQuest.html').resolve()).as_uri()
 p.goto(url,timeout=90000)
 p.wait_for_selector('#courses')
 def sweep():
  p.evaluate(Path('project-harness.tmp').read_text(encoding='utf8')+';window.ProjectQA=ProjectQA;true')
  failures=[]
  for ci in list(range(49))+list(range(100,110)):
   result=p.evaluate("""async ci=>{
    const {library,executeLesson,projectChecks}=window.ProjectQA,c=library[ci],seen=new Set(),failures=[]
    const host=document.createElement('div');document.body.append(host)
    try{
     for(let n=0;n<5;n++)for(let t of projectChecks(c,n)){
      if(!t.l||seen.has(t.answer+'#'+t.caption))continue
      seen.add(t.answer+'#'+t.caption)
      const job=executeLesson(host,t.l,t.answer,t.spec)
      const result=await job.result
      job.cancel()
      if(result.error)failures.push([ci,n,t.title,result.error])
     }
    }finally{host.remove()}
    return [seen.size,failures]
   }""",ci)
   print('course',ci,*result,flush=True)
   failures+=result[1]
  assert not failures,failures
 if 'sweep' in sys.argv:
  sweep()
  b.close()
  sys.exit(0)
 def click(q):
  if q in ('#swap13','#tree13') and p.is_visible('#content .extras:not([open]) > summary'):
   p.click('#content .extras > summary')
  item=p.locator(q).first
  if mobile:item.tap()
  else:item.click()
  p.wait_for_timeout(100)
  assert not errors,errors
 def shot(label):
  p.wait_for_timeout(160)
  p.screenshot(path=out/'Previews'/(('phone-' if mobile else 'desktop-')+label+'.png'))
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 def enter(code,ok=True):
  click('#editor26 .cm-content')
  p.keyboard.press("Control+a")
  p.keyboard.insert_text(code)
  p.wait_for_timeout(120)
  click('#check26')
  p.wait_for_function("document.querySelector('#feedback26').textContent.length && !document.querySelector('#feedback26').textContent.startsWith('Running')",timeout=45000)
  assert p.is_visible('#continue26')==ok,p.inner_text('#feedback26')
 def course(ci):
  if p.is_visible('.pNavMenu'):
   click('.pNavMenu')
   click('.pMenuItem:nth-child(2)')
  else:click('#courses')
  if mobile and not p.is_visible('[data-course="%s"]'%ci) and p.is_visible('#library.pSubject'):click('.pShelf[aria-expanded=true]')
  if mobile and not p.is_visible('[data-course="%s"]'%ci):
   click('.courseGroup:has([data-course="%s"]) .pShelf'%ci)
  click('[data-course="%s"]'%ci)
 def visit(item):
  if mobile:choose_picker(p, '#phoneChapter',str(item['j']))
  click('[data-pos26="%d"]'%item['p'])
 def run(item,via=False,replay=False):
  print('run',item['id'],item['p']+1,flush=True)
  if not via:visit(item)
  p.wait_for_selector('#teach26')
  if item['p']==132:
   click('.sandbox13 summary')
   before=p.inner_text('.sandbox13 button:first-of-type')
   click('.sandbox13 button')
   assert before!=p.inner_text('.sandbox13 button:first-of-type')
   shot('decision')
  for i,t in enumerate(item['steps']):
   if i:click('#continue26')
   if p.is_visible('#try26'):click('#try26')
   elif p.is_visible('.pContinue') and p.is_visible('.grid26[data-teaching]'):click('.pContinue')
   if 'choice' in t:click('[data-choice26="%d"]'%t['choice'])
   else:
    if item['p']==132:enter("0 0 0 0\n0 0 0 0",False)
    if item['p']==142:enter("def solve(x):\n    return []",False)
    enter(t['answer'])
    if replay:
     click('#replay26')
     p.wait_for_selector('#next13r')
     assert int(p.get_attribute('#frames13 input','max'))>0,p.inner_text('#frames13')
     click('#next13r')
     shot('trace-'+item['id'])
     if p.is_visible('#inputs13 bq-picker'):
      choose_picker(p, '#inputs13 bq-picker','1')
      p.wait_for_selector('#next13r')
     click('#close')
   assert p.is_visible('#continue26')
  assert p.is_visible('#export26')
 try:
  course(0)
  count=data[0]['count']
  assert p.locator('[data-pos26]').count()==count
  shot('path')
  click('#swap13')
  assert p.locator('[data-pos26="0"]').count()==0
  assert p.locator('[data-pos26="%s"]'%count).count()
  click('[data-pos26="%s"]'%count)
  assert 'Practice' in p.inner_text('.pager11')
  click('#outline')
  click('#swap13')
  click('#tree13')
  shot('branches')
  click('[data-track13="0"]')
  click('[data-stage13="0"]')
  p.fill('#own13','Accept readings in site:value form and flag broken lines.')
  p.fill('#notes13','One line of bay:2 gives one reading.')
  assert not p.is_visible('#submit13')
  for n in (0,2,4):
   click('[data-proof13="%d"]'%data[n]['p'])
   run(data[n],via=True)
   click('#outline')
   click('#tree13')
   assert 'site:value' in p.input_value('#own13')
  click('#submit13')
  assert p.is_visible('#portfolio13')
  shot('portfolio')
  click('#close')
  click('#outline')
  run(data[1])
  click('#outline')
  run(data[3],replay=True)
  click('#outline')
  run(data[5])
  click('#outline')
  assert p.locator('[data-pos26="%d"] svg'%(count-1)).count()
  p.wait_for_timeout(850)
  p.reload(timeout=90000)
  p.wait_for_selector('#courses',state='attached')
  if p.is_visible('#outline'):click('#outline')
  else:course(0)
  click('#tree13')
  assert p.is_visible('#portfolio13')
  click('#close')
  for item in data[7:]:
   course(item['ci'])
   run(item,replay=item['id'] in ['js','cs'])
  assert not errors,errors
  print('Paths, draft, checkpoints, saved work, result tracing and optional studies passed.')
 except Exception:
  print(errors,p.locator('body').inner_text()[-400:],flush=True)
  p.screenshot(path='depth-failure-'+('phone' if mobile else 'desktop')+'.png')
  raise
 finally:b.close()

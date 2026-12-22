"""Exercise the packaged content in a separate, disposable Chrome profile."""
from game_controls import choose_picker
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
import json,sys,os
out=Path(os.environ.get('BYTEQUEST_OUTPUT','../outputs/ByteQuest-13')).resolve()
mobile='phone' in sys.argv
site='https://appassets.androidplatform.net/'
data=json.loads(Path('depth-cases.json').read_text(encoding='utf8'))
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
 try:
  click('#courses')
  if mobile:click('.courseGroup:has([data-course="0"]) .pShelf')
  click('[data-course="0"]')
  assert p.locator('[data-pos26]').count()==201
  shot('path')
  for n,item in enumerate(data):
   if n:click('#outline')
   if n in [2,5]:click('#swap13')
   if mobile:
    unit=p.locator('[data-unit]').evaluate_all('(els,p)=>els.filter(b=>+b.dataset.unit<=p).length-1',item['p'])
    choose_picker(p, '#phoneChapter',str(unit))
   click('[data-pos26="%d"]'%item['p'])
   p.wait_for_selector('#teach26')
   print(item['p']+1,p.inner_text('#teach26 h1'),flush=True)
   if n==4:
    click('#teach26 details:has-text("Shared workshop") summary')
    assert 'wherever' in p.inner_text('#teach26')
   if n==1:shot('data-lab')
   if n==5:shot('release')
   for j,t in enumerate(item['steps']):
    if j:click('#continue26')
    if p.is_visible('#try26'):click('#try26')
    elif p.is_visible('.pContinue') and p.is_visible('.grid26[data-teaching]'):click('.pContinue')
    if 'choice' in t:click('[data-choice26="%d"]'%t['choice'])
    else:
     if n==0:enter('def solve(x):\n    return x',False)
     if n==5 and j==2:enter('8 1 0\n8 1 0\n8 1 0\n8 1 0',False)
     enter(t['answer'])
    assert p.is_visible('#continue26')
   assert p.is_visible('#export26')
   if n==5:shot('delivery')
  click('#outline')
  assert p.locator('[data-pos26="200"] svg').count()
  p.wait_for_timeout(800)
  p.reload(timeout=90000)
  p.wait_for_selector('#courses',state='attached')
  if p.is_visible('#outline'):click('#outline')
  else:
   click('#courses')
   if mobile and not p.is_visible('[data-course="0"]'):click('.courseGroup:has([data-course="0"]) .pShelf')
   click('[data-course="0"]')
  assert p.locator('[data-pos26="200"] svg').count()
  assert not errors,errors
  print('Advanced studies, shared workshop, final review and restored progress passed.')
 except Exception:
  print(errors,flush=True)
  p.screenshot(path='depth-failure-'+('phone' if mobile else 'desktop')+'.png')
  raise
 finally:b.close()


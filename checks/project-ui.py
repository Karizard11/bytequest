"""Exercise the packaged content in a separate, disposable Chrome profile."""
from game_controls import choose_picker
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
import json,sys,os
out=Path(os.environ.get('BYTEQUEST_OUTPUT','../outputs/ByteQuest-13')).resolve()
mobile='phone' in sys.argv
site='https://appassets.androidplatform.net/'
data=json.loads(Path('project-cases.json').read_text(encoding='utf8'))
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
  item=p.locator(q).first
  if mobile:item.tap()
  else:item.click()
  p.wait_for_timeout(100)
  assert not errors,errors
 def shot(label):
  p.wait_for_timeout(160)
  p.screenshot(path=('phone-' if mobile else 'desk-')+label+'.png')
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 def search(ci,n):
  click('#findAll')
  p.fill('#query11',data[ci*5+n]['title'])
  click(f'[data-go11="project11/{ci}/{n}"]')
 def solve(ci,n):
  click('#startBuild11')
  for j,t in enumerate(data[ci*5+n]['tasks']):
   if t.get('rows'):
    for k,_ in enumerate(t['rows']):
     click(f'[data-setting="{k}"][data-option="1"]')
   else:
    click('#projectEditor .cm-content')
    p.keyboard.press('Control+a')
    p.keyboard.insert_text(t['answer'])
   click('#verify11')
   p.wait_for_selector('#pass11',timeout=30000)
   click('#pass11')
 def deliver(n):
  p.fill('#own11','My design and results for build '+str(n))
  for j in range(n+1):p.fill('#proof'+str(j),'I tried case '+str(j)+' and observed the expected result.')
  click('#self11')
  click('#deliver11')
  p.wait_for_selector('#resume11')
 try:
  click('#courses')
  if mobile:click('.courseGroup:has([data-course="0"]) .pShelf')
  click('[data-course="0"]')
  assert p.locator('.road11 [data-build11]').count()==5
  if mobile:choose_picker(p, '#phoneChapter','1')
  click('[data-pos26="19"]')
  click('.projectWhy11 summary')
  click('.projectWhy11 button:last-child')
  assert p.inner_text('.projectWhy11 pre').strip()
  click('#next11')
  shot('project-brief')
  click('#startBuild11')
  click('#projectEditor .cm-content')
  p.keyboard.press('Control+a')
  p.keyboard.insert_text('print("wrong")')
  click('#verify11')
  p.wait_for_selector('#report11.failed11')
  assert not p.is_visible('#pass11')
  click('#projectEditor .cm-content')
  p.keyboard.press('Control+a')
  p.keyboard.insert_text(data[0]['tasks'][0]['answer'])
  click('#verify11')
  p.wait_for_selector('#pass11')
  click('#pass11')
  p.fill('#own11','site = " Bay ".strip()\nprint(site, 7 - 2)')
  click('#runOwn11')
  p.wait_for_function('document.querySelector("#outputOwn11").innerText.includes("Bay 5")')
  click('#deliver11')
  assert not p.is_visible('#resume11')
  p.fill('#proof0','Bay 5 appeared without spaces around the name.')
  click('#self11')
  click('#deliver11')
  click('#resume11')
  assert '21 /' in p.inner_text('.pager11')
  search(51,0)
  shot('project-plan')
  click('#startBuild11')
  click('[data-setting="0"][data-option="0"]')
  click('[data-setting="1"][data-option="1"]')
  click('#verify11')
  assert p.is_visible('#report11.failed11')
  click('[data-setting="0"][data-option="1"]')
  click('#verify11')
  click('#pass11')
  p.fill('#own11','build 1 test')
  p.wait_for_timeout(900)
  p.reload(timeout=90000)
  p.wait_for_selector('#write11')
  click('#write11')
  assert p.input_value('#own11')=='build 1 test'
  deliver(0)
  for n in range(1,5):
   click(f'[data-stage11="{n}"]')
   solve(51,n)
   click('#carry11')
   assert 'build '+str(n-1) in p.input_value('#own11')
   deliver(n)
  assert '5 / 5' in p.inner_text('#projectCount')
  if not mobile:
   with p.expect_download() as dl:click('#zip11')
   with ZipFile(dl.value.path()) as z:
    assert len([x for x in z.namelist() if x.endswith('Delivery.txt')])==5
    assert b'build 4' in z.read('Build-5/Delivery.txt')
  shot('project-release')
  search(47,4)
  shot('microgrid-project')
  click('#write11')
  click('#deliver11')
  assert 'build 1' in p.inner_text('#notice11')
  search(70,0)
  solve(70,0)
  deliver(0)
  search(100,0)
  solve(100,0)
  deliver(0)
  search(100,0)
  click('#write11')
  click('#self11')
  click('#deliver11')
  assert p.is_visible('#resume11')
  for course in [47,51,70,100]:
   search(course,0)
   click('#outline')
   if mobile:choose_picker(p, '#phoneChapter','1')
   click('[data-pos26="13"]')
   click('.projectWhy11 summary')
   click('.projectWhy11 button:last-child')
   assert p.inner_text('.projectWhy11 pre').strip()
  assert not errors,errors
  print('PASS',url,flush=True)
 finally:
  shot('project-end')
  print('Errors',errors,flush=True)
  b.close()

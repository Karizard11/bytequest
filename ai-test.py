exec(open('review25/base.py',encoding='utf-8-sig').read())
import zipfile
def openai(ci,n):
 p.evaluate("""([ci,n])=>{
   document.querySelector('#courses').click()
   document.querySelector('.course[data-course="'+ci+'"]').click()
   document.querySelector('[data-pos26="'+n+'"]').click()
  }""",[ci,n])
def submit(wait):
 p.evaluate("document.querySelector('#check26').click()")
 if wait:p.wait_for_function("document.querySelector('#continue26') || !document.querySelector('#check26').disabled",timeout=25000)
 return p.locator('#continue26').count()>0
def check(t):
 ci,n=t['ci'],t['p']
 openai(ci,n)
 for i,a in enumerate(t['tasks']):
  if 'choice' in a:
   p.evaluate("x=>document.querySelector('[data-choice26=\"'+x+'\"]').click()",a['choice'])
  else:
   if (n%10==7 or n==4) and not p.locator('#continue26').count():
    assert not submit(a['python']),('bad answer accepted',ci,n)
   p.locator('#editor26 .cm-content').focus()
   p.keyboard.press(mod+'+a');p.keyboard.insert_text(a['answer'])
   if not submit(a['python']):raise Exception(read('#feedback26')[:220])
  if i<len(t['tasks'])-1:p.evaluate("document.querySelector('#continue26').click()")
  else:
   assert p.locator('#export26').count(),read('#feedback26')
   if n==99:
    with p.expect_download() as dl:click('#export26')
    z=zipfile.ZipFile(dl.value.path());assert z.testzip()==None and 'Review.txt' in z.namelist()
    if ci==108:assert 'island-notice/SKILL.md' in z.namelist()
    if ci==102:assert 'kiosk.html' in z.namelist()
    log(ci,'exported',z.namelist(),xp())
with sync_playwright() as pw:
 play(pw,sys.argv[1]);p.set_default_timeout(6500)
 click('#courses');assert p.locator('.course').count()==68
 click('[data-filter="8"]');assert p.locator('.course').count()==10
 snap('ai-set');click('[data-jump="104-4"]')
 click('#tune27 button:nth-child(2)');click('#tune27 button:nth-child(2)')
 snap('ai-fit');log('fit',read('#live27'))
 assert submit(False)
 p.evaluate("document.querySelector('#continue26').click()")
 p.locator('[data-choice26]').filter(has_text='Feature').first.click()
 assert p.locator('#continue26').count()
 assert xp()=='10 XP'
 p.wait_for_timeout(350)
 click('#courses');click('[data-filter="0"]')
 checks=json.loads(Path('ai-cases.json').read_text('utf-8'))
 bad=0
 for t in checks:
  if len(sys.argv)>2 and t['p'] not in (4,7,8,99):continue
  try:check(t)
  except Exception as ex:
   bad+=1;log('FAIL',t['ci'],t['p'],str(ex)[:210])
   if bad>=5:break
 log('end',bad,len(errors),xp())
 assert bad==0 and not errors
 b.close()

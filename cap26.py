exec(open('review25/base.py',encoding='utf-8-sig').read())
with sync_playwright() as pw:
 play(pw,'chrome')
 p.set_default_timeout(25000)
 for ci,tasks in enumerate(json.loads(Path('cap26.json').read_text('utf8'))):
  try:
   p.evaluate("""ci=>{
   document.querySelector(ci>=55?'#studio':'#courses').click()
   document.querySelector(ci>=55?'[data-act="track26:'+(ci-55)+'"]':'[data-course="'+ci+'"]').click()
   document.querySelector('[data-pos26="99"]').click()
   }""",ci)
   for i,t in enumerate(tasks):
    if t.get("choice") is not None:
     p.evaluate("x=>document.querySelector('[data-choice26=\"'+x+'\"]').click()",t["choice"])
    else:
     p.keyboard.press('Control+a')
     p.keyboard.insert_text(t['code'])
     p.evaluate("document.querySelector('#check26').click()")
    if t['runs']:p.wait_for_function("document.querySelector('#continue26') || !document.querySelector('#check26').disabled",timeout=80000)
    if not p.locator('#continue26').count():
     log('FAIL',ci,i,read('#feedback26')[:130]);break
    if i<len(tasks)-1:p.evaluate("document.querySelector('#continue26').click()")
    else:
     assert p.locator('#export26').count()
     if ci in (0,51,99):
      with p.expect_download() as dl:click('#export26')
      import zipfile
      z=zipfile.ZipFile(dl.value.path());assert z.testzip()==None and 'Review.txt' in z.namelist()
      log('exported',ci,z.namelist())
   if ci%10==9:log('through',ci,xp())
  except Exception as e:log('FAIL',ci,str(e)[:170])
 log('done',xp(),len(errors))
 b.close()

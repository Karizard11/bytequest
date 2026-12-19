exec(open('review25/base.py',encoding='utf-8-sig').read())
with sync_playwright() as pw:
 play(pw,sys.argv[1])
 click('#courses')
 log('academy',p.locator('.course').count())
 assert p.locator('.course').count()==65
 click('[data-filter="7"]');assert p.locator('.course').count()==6
 snap('DevOps26')
 click('[data-filter="0"]')
 for n in [*range(55),*range(100,110)]:
  p.evaluate("i=>document.querySelector('[data-course=\"'+i+'\"]').click()",n)
  assert p.locator('[data-pos26]').count()==100 and p.locator('[data-unit]').count()==10,n
  if n==49:snap('map26')
  p.evaluate("document.querySelector('#modal').close()")
 click('#studio');assert p.locator('[data-act^="track26:"]').count()==45
 for n in range(45):
  p.evaluate("i=>document.querySelector('[data-act=\"track26:'+i+'\"]').click()",n)
  assert p.locator('[data-pos26]').count()==100 and p.locator('[data-unit]').count()==10,n
  p.evaluate("document.querySelector('#modal').close()")
 log('110 x 100 verified')
 click('[data-act="track26:44"]');click('[data-pos26="99"]')
 log('last',read('.brief26 h1'));assert p.locator('#editor26').count()
 click('#navBack');p.wait_for_selector('.studioCards')
 click('#findAll');p.fill('#query11','Measure lead time')
 click('[data-go11^="study26/51/"]')
 log('search',read('.brief26 h1'));click('#courses');click('#begin');log('resume',read('.brief26 h1'))
 course(51);click('[data-pos26="78"]');snap('incident26');fit('incident')
 p.set_viewport_size({'width':390,'height':844});p.wait_for_timeout(350);snap('mobile26',True)
 assert fit('mobile')['scroll']==0
 course(47);click('[data-pos26="99"]');assert fit('modbus')['scroll']==0
 click('#progress11');log('progress',read('#modal')[:380]);assert not errors,errors
 b.close()

exec(open('review25/base.py',encoding='utf-8-sig').read())
with sync_playwright() as pw:
 play(pw)
 course(0);click('[data-pos26="1"]')
 def finish(guided):
  p.locator('[data-choice26]').filter(has_text='console shows').click()
  click('#continue26')
  if guided:
   click('#hint26');click('#hint26');assert p.locator('#hintText26 pre').count()
   assert xp()=='0 XP'
  replace('print("Hi")');click('#check26')
  log(read('#feedback26'),xp())
  assert ('Guided' in read('#feedback26'))==guided
  assert xp()=='10 XP'
 finish(True)
 click('#outline');assert 'Guided' in read('[data-pos26="1"]')
 click('[data-pos26="1"]');finish(False)
 click('#outline');assert 'Guided' not in read('[data-pos26="1"]')
 click('[data-pos26="0"]');click('[data-step="2"]');run('print("Welcome Byte")')
 assert 'Mission passed' in read('#feedback')
 log('old+new',xp());p.wait_for_timeout(700)
 log('new progress', saved()['voyage']['wins'].get('learn26_0_1'),saved()['academy']['marks']['py0'])
 log(errors);b.close()

exec(open('review25/base.py',encoding='utf-8-sig').read())
def pick(prompt):
 for opt in p.locator('[data-choice26]').all():
  if prompt in opt.inner_text():
   opt.click()
   assert p.locator('#continue26').count(),read('#feedback26')
   return
 raise AssertionError(prompt+' not among '+read('#challenge26'))
def pos(n):click('[data-pos26="'+str(n)+'"]')
def nxt():click('#continue26')
def solve(s):
 replace(s)
 click('#check26')
 p.wait_for_selector('#continue26',timeout=7000)
with sync_playwright() as pw:
 play(pw,sys.argv[1])
 course(0);assert p.locator('[data-pos26]').count()==100
 pos(0);click('#next11');log(read('.lab26'));snap('first26');fit('first')
 pick('console shows');nxt();snap('code26')
 replace('bogus');click('#check26');log(read('#feedback26'));assert not p.locator('#continue26').count()
 p.wait_for_timeout(700);p.reload(timeout=120000);p.wait_for_selector('#check26')
 log('resume',read('#editor26'))
 assert 'bogus' in read('#editor26')
 solve('print("Hi")');log(read('#feedback26'),xp());nxt()
 log(read('.pager11'))
 course(49);pos(0);log(read('.lab26'));snap('ops26')
 pick('sam@bay');nxt();solve('sam@bay:~$');nxt()
 click('#studio');click('[data-act="track26:0"]');pos(3);log(read('.lab26'));pick('party <= 0');nxt();snap('studio26')
 solve(json.loads(Path('kits.json').read_text('utf-8-sig'))[0]['script']);log('studio',xp())
 course(0);pos(7);log(read('.lab26'))
 pick('parenthesis');nxt();solve('print("Ready")');nxt();log(read('.task26'));solve(courses[0]['lessons'][1]['answer']);snap('run26')
 log('end',errors,xp());assert not errors
 b.close()

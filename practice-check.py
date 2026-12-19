from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1366,height=790),reduced_motion='reduce',offline=engine=='chrome')
 t.set_default_timeout(14500)
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(s):t.locator(s).first.click()
 def read(s):return t.locator(s).first.inner_text()
 def shot(s):
  t.wait_for_timeout(120)
  t.screenshot(path=engine+'16'+s+'.png',animations='disabled',timeout=60000)
 def fit():
  assert t.evaluate('document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+2')
 def run(code):
  click('.cm-content:visible')
  t.keyboard.press(('Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control')+'+a')
  t.keyboard.insert_text(code)
  click('#execute');t.wait_for_selector('#execute:enabled')
  return read('#feedback')
 click('#courses');shot('Home');click('[data-course="14"]');click('#outline16')
 assert 'Encapsulation' in read('.room16 h2')
 shot('Java');click('[data-choice16="0"]')
 assert 'Try again' in read('#result16')
 click('[data-input16="0"]');assert '2 credits' in read('#sample16')
 click('[data-choice16="1"]');assert read('#xp')=='10 XP'
 click('[data-wallet16="write"]')
 assert 'Private · 4' in read('#balances16') and 'Public · -3' in read('#balances16')
 shot('Wallet');fit()
 t.set_viewport_size(dict(width=1440,height=1050));t.evaluate('document.querySelector("#modal").scrollTop=0');shot('Full')
 t.set_viewport_size(dict(width=1366,height=790))
 click('[data-wallet16="reset"]');click('[data-wallet16="-1"]');click('[data-wallet16="4"]')
 assert 'Private · 0' in read('#balances16')
 click('#exercise16');assert 'Protect a balance' in read('.reader')
 click('[data-step="2"]')
 lessons=json.loads(Path('obj7.json').read_text('utf-8'))
 answer=lessons[1]['lessons'][11]['answer']
 assert 'keep balance private' in run(answer.replace('private int','public int')),read('#feedback')
 shot('Public')
 assert 'negative request' in run(answer.replace('cost >= 0 && ','')),read('#feedback')
 shot('Negative')
 assert 'passed' in run(answer.replace('cost >= 0 && cost <= this.balance','this.balance >= cost && cost >= 0')),read('#feedback')
 click('#quality8');click('#improve16');click('[data-choice16="1"]')
 assert 'Already earned' in read('#result16')
 click('#close')
 for i,l in enumerate(lessons):
  click('#courses');click('[data-course="'+str(i+31)+'"]');click('[data-index="11"]');click('[data-step="2"]')
  good=l['lessons'][11]['answer']
  negative=good.replace('cost >= 0 && ','').replace('cost >= 0 and ','')
  assert 'negative request' in run(negative),read('#feedback')
  if i in [3,4]:
   assert 'keep balance private' in run(good.replace('private','public')),read('#feedback')
  assert 'passed' in run(good),read('#feedback')
 print('Private field enforcement, negative spends, alternate solution and five object labs passed',flush=True)
 click('#courses');click('#practices16');shot('Library')
 assert t.locator('[data-language16]').count()==19
 t.set_viewport_size(dict(width=390,height=840));fit();click('[data-language16="cpp"]');fit();shot('Mobile')
 t.set_viewport_size(dict(width=1366,height=790))
 click('#all16')
 result=t.evaluate("""()=>{
 const click=s=>document.querySelector(s).click(),text=s=>document.querySelector(s).innerText
 const ids=[...document.querySelectorAll('[data-language16]')].map(b=>b.dataset.language16)
 let n=0
 for(const [i,id] of ids.entries())for(let j=0;j<2;j++){
  click('[data-language16="'+id+'"]');click('[data-case16="'+j+'"]')
  const right=(i+j+1)%2
  click('[data-choice16="'+(1-right)+'"]')
  if(!text('#result16').includes('Try again')||text('#explain16').length<75)throw Error(id+' miss')
  const a=text('#sample16')
  click('[data-input16="0"]')
  if(a===text('#sample16')||text('#exercise16').includes('undefined'))throw Error(id+' compare')
  click('[data-choice16="'+right+'"]')
  if(!text('#result16').includes('Correct'))throw Error(id+' solve')
  n++;click('#all16')
 }
 return n
 }""")
 assert result==38 and '38 / 38' in read('.score16')
 assert read('#xp')=='505 XP',read('#xp')
 click('#close')
 t.wait_for_timeout(550);t.reload(timeout=120000)
 click('#findAll');t.fill('#query11','encapsulation');click('[data-go11="review16/java/0"]')
 assert '38 / 38' in read('#earned16') and read('#xp')=='505 XP'
 assert not errors,errors
 print(engine,'38 reviews, both choices and cases, repeat XP, reload, search, mobile layout passed',flush=True)
 b.close()

"""Fresh offline profiles. Compare intro, first real lesson and next lesson in the same browser."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,statistics
file=Path(sys.argv[1] if len(sys.argv)>1 else '../outputs/ByteQuest.html').resolve()
print(file.stat().st_size)
with sync_playwright() as api:
 b=api.chromium.launch(channel='chrome',args=['--enable-precise-memory-info'])
 runs=[]
 for _ in range(5):
  p=b.new_page(offline=True,viewport={'width':1366,'height':768})
  p.on('pageerror',lambda e:print(e,flush=True))
  p.add_init_script("""let raf=window.requestAnimationFrame;window.framesSeen=0;window.requestAnimationFrame=f=>raf(t=>{framesSeen++;f(t)})""")
  session=p.context.new_cdp_session(p)
  session.send('Performance.enable')
  def cpu():
   return next(m['value'] for m in session.send('Performance.getMetrics')['metrics'] if m['name']=='TaskDuration')
  def sample():
   return p.evaluate("()=>[performance.now(),performance.memory.usedJSHeapSize/1e6,document.querySelectorAll('*').length]")
  p.goto(file.as_uri(),wait_until='domcontentloaded')
  p.wait_for_selector('#ignite:visible,#predict:visible')
  row=sample()
  p.wait_for_timeout(400)
  p.evaluate('framesSeen=0')
  start=cpu()
  p.wait_for_timeout(1000)
  row+=[p.evaluate('framesSeen'),1000*(cpu()-start)]
  t=p.evaluate('performance.now()')
  if p.is_visible('#ignite'):
   p.click('#ignite')
   p.click('#depart')
   p.click('#begin')
  p.wait_for_selector('#predict')
  lesson=sample()
  row+=[lesson[0]-t,*lesson[1:]]
  row+=[p.evaluate("""async()=>{const start=performance.now();document.querySelector('#next11').click();await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);return performance.now()-start}""")]
  print([round(x,2) for x in row],flush=True)
  runs.append(row)
  p.context.close()
 print('median', [round(statistics.median(xs),2) for xs in zip(*runs)])

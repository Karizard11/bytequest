"""Local Chrome benchmark. Every run uses a fresh, isolated, offline profile."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,time
target=Path(sys.argv[1] if len(sys.argv)>1 else '../outputs/ByteQuest.html').resolve()
with sync_playwright() as api:
 b=api.chromium.launch(channel='chrome',args=['--disable-gpu','--disable-background-timer-throttling','--disable-renderer-backgrounding'])
 p=b.new_page(offline=True,viewport={'width':1366,'height':768},reduced_motion='no-preference')
 p.set_default_timeout(45000)
 p.add_init_script("""
 window.stats={writes:0,chars:0,canvas:0,draws:0,frame:0}
 const put=Storage.prototype.setItem
 Storage.prototype.setItem=function(k,v){if(k==='bytequest.save.v1'){stats.writes++;stats.chars+=v.length}return put.call(this,k,v)}
 for(const [f,key] of [['createImageData','canvas'],['putImageData','draws']]){
  const orig=CanvasRenderingContext2D.prototype[f]
  CanvasRenderingContext2D.prototype[f]=function(...args){if(this.canvas.closest('#land10'))stats[key]++;return orig.apply(this,args)}
 }
 const raf=window.requestAnimationFrame
 window.requestAnimationFrame=fn=>raf.call(window,t=>{stats.frame++;fn(t)})
 """)
 errors=[]
 lab_requests=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:lab_requests.append(r.url) if '/labs/' in r.url and r.url.endswith('.js') else None)
 for run in range(3):
  p.goto(target.as_uri(),wait_until='domcontentloaded',timeout=120000)
  if p.is_visible('#predict'):p.click('#town')
  p.wait_for_function("stats.draws>0")
  print('load',p.evaluate("""()=>({readyMs:Math.round(performance.now()),domMs:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd),heapMB:Math.round(performance.memory.usedJSHeapSize/1e6)})"""),flush=True)
 p.evaluate("""()=>{stats.canvas=0;stats.draws=0}""")
 p.evaluate("""async()=>{for(let i=0;i<12;i++){document.querySelector('#orbit10').click();await new Promise(requestAnimationFrame)}}""")
 print('orbit',p.evaluate('stats'),flush=True)
 p.click('#settings')
 p.wait_for_timeout(300)
 p.evaluate("stats.draws=stats.frame=0")
 p.wait_for_timeout(1000)
 print('settings',p.evaluate('stats'),flush=True)
 p.click('#close')
 p.click('#courses')
 p.click('[data-filter="8"]')
 p.click('[data-jump="104-4"]')
 if p.is_visible('#try26'):p.click('#try26')
 p.click('#editor26 .cm-content')
 p.keyboard.press('Control+End')
 p.evaluate('stats.writes=stats.chars=0')
 p.keyboard.type('abcdefghijklmnopqrst',delay=15)
 p.wait_for_timeout(450)
 assert p.evaluate("localStorage.getItem('bytequest.save.v1').includes('abcdefghijklmnopqrst')")
 print('20 keys',p.evaluate('stats'),flush=True)
 assert not lab_requests,lab_requests
 # Reload before the quiet-period timer can fire. The pagehide handler must save.
 p.keyboard.insert_text('more_input')
 p.reload(wait_until='domcontentloaded',timeout=120000)
 assert p.evaluate("localStorage.getItem('bytequest.save.v1').includes('abcdefghijklmnopqrstmore_input')")
 assert not errors,errors
 print('No eager lab requests. Draft survived immediate reload.',flush=True)
 b.close()

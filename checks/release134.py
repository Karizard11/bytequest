"""Exercise local builds, offline PWA and the signed APK shell in Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import sys,tempfile,zipfile
out=Path('../outputs').resolve()
shots=Path('/tmp/bq134shots')
shots.mkdir(exist_ok=True)
tmp=tempfile.TemporaryDirectory()
with zipfile.ZipFile(out/'ByteQuest-Android.apk') as apk:
 apk.extract('assets/index.html',tmp.name)
assert max(f.stat().st_size for f in (out/'web').rglob('*') if f.is_file()) < 20*1024**2
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
web=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(out/'web')))
Thread(target=web.serve_forever,daemon=True).start()
urls={'pwa':'http://127.0.0.1:%d/'%web.server_port,'apk':(Path(tmp.name)/'assets/index.html').as_uri(),'desktop':(out/'ByteQuest.html').as_uri()}
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome')
 for mode in sys.argv[1:] or ['apk','desktop','pwa']:
  url=urls[mode]
  errors=[]
  p=browser.new_page(viewport=dict(width=1366,height=840),accept_downloads=True)
  p.set_default_timeout(12000)
  p.on('pageerror',lambda e:(errors.append(e),print('ERROR',e.stack[:420],flush=True)))
  p.on('console',lambda e:print('CONSOLE',e.text[:240],flush=True) if e.type=='error' else None)
  def go(h,target):
   p.goto(url+'#'+h)
   p.wait_for_selector(target)
   p.wait_for_timeout(280)
  def snap(name):
   p.screenshot(path=shots/(mode+'-'+name+'.png'))
   print(mode,name,p.title(),p.evaluate('document.documentElement.scrollWidth'),flush=True)
  def rect(sel):return p.locator(sel).first.bounding_box()
  def size(w,h):
   p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(360)
  if mode=='apk':
   size(412,892)
   p.goto(url)
   p.click('#adventure134')
   p.wait_for_selector('#begin')
   p.evaluate("""()=>{
    const key='bytequest.save.v1',s=JSON.parse(localStorage[key])
    s.voyage.deployed.chapter_learn26_0_9='print(1)'
    localStorage[key]=JSON.stringify(s)
   }""")
   p.reload()
   p.click('#shelf')
   p.wait_for_selector('button:has-text("Save Trophy PNG")')
   snap('creations')
   # Emulate the WebView end of the private port, including the PNG signature.
   p.evaluate("""()=>{
     const ch=new MessageChannel()
     window.sent=[]
     ch.port1.onmessage=e=>sent.push(e.data)
     dispatchEvent(new MessageEvent('message',{data:'bytequest-export',ports:[ch.port2]}))
     window.testPort=ch.port1
   }""")
   p.click('button:has-text("Save Trophy PNG")')
   p.wait_for_function("sent.includes('end')")
   assert p.evaluate("sent.includes('file:ByteQuest-Trophy.png') && sent.some(s=>s.startsWith('iVBOR'))")
   p.click('#close')
  go('play/cs/1','#outline');snap('cs')
  assert 'C#' in p.title()
  go('blitz' ,'#sprint');snap('blitz')
  p.click('#close')
  go('trail/html','#begin');snap('adventure')
  assert p.is_visible('#adventure134') and p.is_visible('#studio')
  p.click('#courses')
  p.wait_for_selector('.starterShelf')
  assert p.locator('.coreStop').count()==9
  p.click('#brand11')
  p.wait_for_selector('#begin')
  go('library' ,'.starterShelf');snap('library')
  go('island','#land10 canvas');snap('island')
  print('Pip',p.locator('.guide23').inner_text().count('Pip'),rect('#land10 canvas'),flush=True)
  assert p.locator('.guide23').inner_text().count('Pip')==1
  assert rect('#land10 canvas')['height']>=100
  go('arcade' ,'#scene')
  if mode=='desktop':
   p.click('#code .cm-content')
   p.keyboard.press('ControlOrMeta+a')
   p.keyboard.insert_text('tickets = 123')
   p.keyboard.press('ControlOrMeta+/')
   assert p.locator("#code .cm-content").inner_text().startswith("# tickets")
   print('comment' ,p.locator('#code .cm-content').inner_text(),flush=True)
   p.keyboard.press('ControlOrMeta+/')
   old=rect('#scene')['width']
   divider=rect('#arcade .split134')
   p.mouse.move(divider['x']+9,divider['y']+100)
   p.mouse.down()
   p.mouse.move(divider['x']-95,divider['y']+100)
   p.mouse.up()
   assert rect('#scene')['width']<old-50
   p.click('#scratch134')
   p.click('[data-mode=Python]')
   p.wait_for_selector('#sky')
   p.wait_for_timeout(750)
   snap('fireworks')
   with p.expect_download() as dl:p.click('#trophy134')
   dl.value.save_as(shots/'Trophy.png')
   assert (shots/'Trophy.png').read_bytes().startswith(b'\x89PNG')
   p.click('[data-mode="HTML/CSS"]')
   with p.expect_download() as dl:p.click('#trophy134')
   dl.value.save_as(shots/'Neon.png')
   p.click('#close')
  if mode=='pwa':
   p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
   p.wait_for_function('navigator.serviceWorker.controller!==null')
   print('SW',p.evaluate('caches.keys()'))
   p.click('#arcadeFerry')
   p.frame_locator('#boat8').locator('#stops button').first.wait_for()
   p.click('#map')
   p.wait_for_selector('#scene')
   p.context.set_offline(True)
   assert p.evaluate("""async()=>{for(const group of ['science','solar']){
     const parts=await Promise.all(QUEST_CHUNKS[group].map(async path=>(await fetch(path)).arrayBuffer()))
     if(!Object.keys(JSON.parse(await new Blob(parts).text())).length)return false
   }return true}""")
   p.reload()
   p.wait_for_selector('#scene')
   snap('offline')
   p.click('#code .cm-content')
   p.keyboard.press('ControlOrMeta+a')
   p.keyboard.insert_text('archive = 1\n'+'# abcdefghij\n'*500)
   p.wait_for_timeout(700)
   print('journal',p.evaluate('localStorage.getItem("bytequest.save.v1").slice(0,40)'),flush=True)
   p.reload()
   p.wait_for_selector('#code .cm-content')
   print('restore',p.evaluate('window.questStore.initial.length'),p.locator('#code .cm-content').inner_text()[:16])
   assert 'archive = 1' in p.locator('#code .cm-content').inner_text()
  p.evaluate('document.activeElement.blur()');size(412,892)
  print('jump',rect('[data-jump11="1"]'),flush=True)
  p.click('[data-jump11="1"]')
  p.wait_for_timeout(290)
  snap('portrait')
  assert rect('#stage')['y']+rect('#stage')['height']<=rect('#code')['y']<892
  print('pos' ,rect('#stage'),rect('#code'),flush=True)
  p.click('#code .cm-content',position={'x':44,'y':18})
  p.keyboard.press('ControlOrMeta+a')
  p.keyboard.insert_text('tickets = 3\n')
  size(412,470)
  snap('keyboard')
  print(p.locator('#phoneKeys').inner_text()[:130],rect('#stage'),rect('#code'),flush=True)
  assert p.locator('#phoneKeys button:last-child').inner_text()=='Done'
  assert p.locator('#phoneKeys button:nth-last-child(2)').inner_text()=='▶ Run'
  p.click('#phoneKeys .nameKey')
  assert p.locator('#code .cm-content').inner_text().count('tickets')==2
  print('inserted',p.locator('#code .cm-content').inner_text()[:70],flush=True)
  p.click('#phoneKeys button:last-child')
  size(892,412)
  snap('landscape')
  print('side',rect('#stage'),rect('#code'),flush=True)
  assert rect('#stage')['x']+rect('#stage')['width']<=rect('#code')['x']
  p.click('#code .cm-content',position={'x':42,'y':16})
  p.keyboard.press('ControlOrMeta+a')
  p.keyboard.insert_text('move(4)')
  p.click('#phoneKeys .runKey')
  p.wait_for_function("document.getElementById('count').textContent.startsWith('3')")
  assert rect('#stage')['y']>=0
  assert not errors,errors
  print('ERRORS',len(errors))
  p.context.close()
web.shutdown()
tmp.cleanup()

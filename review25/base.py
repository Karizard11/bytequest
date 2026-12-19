from pathlib import Path
import json,sys,time
from playwright.sync_api import sync_playwright
out=Path('review25')
get=lambda n:json.loads((out/(n+'.json')).read_text('utf8'))
courses=get('catalog')['courses']
clients=get('clients')['clients']
def play(pw,engine='chrome',width=1366,height=768,reduce=True):
 global b,p,mod,errors
 b=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport=dict(width=width,height=height),offline=engine=='chrome',reduced_motion='reduce' if reduce else 'no-preference')
 mod='Meta' if engine=='webkit' else 'Control'
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),log('PAGE ERROR',e)))
 p.set_default_timeout(14500)
 start=time.monotonic()
 p.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 p.wait_for_selector('#predict')
 log('start seconds',round(time.monotonic()-start,2))
def log(*args):print(*args,flush=True)
def click(s):p.locator(s).first.click()
def read(s):return p.locator(s).first.inner_text()
def act(s):click('[data-bay="'+s+'"]:visible')
def course(i,j=None):
 click('#courses');click('[data-course="'+str(i)+'"]')
 if j is not None:click('[data-index="'+str(j)+'"]')
def replace(code):
 click('.cm-content:visible');p.keyboard.press(mod+'+a');p.keyboard.insert_text(code)
def snap(name,full=False):
 p.wait_for_timeout(230);p.screenshot(path=str(out/(name+'.png')),full_page=full,animations='disabled',timeout=60000)
def run(code=None,selector='#execute'):
 if code is not None:replace(code)
 click(selector)
 p.wait_for_selector(selector+':enabled',timeout=55000)
 return read('#feedback' if selector=='#execute' else '#feedback8')
def xp():return read('#xp')
def saved():return p.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1'))")
def fit(name):
 r=p.evaluate("""()=>{const ctl=[...document.querySelectorAll('button,a[href],input,summary,select,textarea,[role=button]')].filter(x=>x.getBoundingClientRect().height>0&&!x.disabled)
 const shown=ctl.filter(e=>{let r=e.getBoundingClientRect();return r.y>=0 && r.bottom<=innerHeight && r.x>=0 && r.right<=innerWidth})
 const text=e=>e.innerText.trim()||e.getAttribute('aria-label')||e.title||e.placeholder||e.id
 return {scroll:document.documentElement.scrollWidth-innerWidth,height:document.documentElement.scrollHeight,all:ctl.length,visible:shown.length,primary:shown.filter(x=>x.classList.contains('primary')).map(text),small:shown.filter(x=>x.offsetHeight<24||x.offsetWidth<24).length}}""")
 log(name,json.dumps(r,ensure_ascii=False));return r

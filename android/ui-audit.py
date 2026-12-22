import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "checks"))
from game_controls import choose_picker
from playwright.sync_api import sync_playwright
from zipfile import ZipFile
import json
here=Path(__file__).resolve().parent
src=here.parent
origin="https://appassets.androidplatform.net/"
with ZipFile(src.parent/'outputs/ByteQuest-Android.apk') as archive, sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--disable-gpu'])
 p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p.set_default_timeout(5500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
    name=r.request.url[len(origin):]
    data=archive.read(name)
    if name=='assets/index.html' and 'dev' in sys.argv:
        page=(src/'ports/ByteQuest.html').read_text('utf8').replace("window.QUEST_LABS='../UE/Content/UI/labs/';","window.QUEST_LABS='labs/';",1).replace("connect-src 'none';","connect-src blob:;",1)
        page=page.replace('</head>','<style>'+Path('mobile.css').read_text('utf8')+'</style></head>',1)
        page=page[:page.rindex('</body>')]+'<script>'+Path('phone-layout.js').read_text('utf8')+'\n'+Path('phone-shell.js').read_text('utf8')+'\n'+Path('mobile.js').read_text('utf8')+'</script></body></html>'
        data=page.encode()
    r.fulfill(body=data,content_type='text/html' if name.endswith('.html') else 'text/javascript')
 p.route('**/*',route)
 p.goto(origin+'assets/index.html',timeout=60000)
 p.wait_for_selector('#bay10')
 def tap(sel):
    if sel in ("#courses","#studio","#map","#town") and p.is_visible(".pNavMenu"):p.tap(".pNavMenu")
    if sel in ("#courses","#studio","#map","#town") and p.is_visible(".pSheet"):sel=f".pMenuItem:nth-child({['#town','#courses','#studio','#map'].index(sel)+1})"
    p.locator(sel).first.tap()
    p.wait_for_timeout(185)
 def nav(term,id):
    tap('#findAll')
    p.fill('#query11',term)
    tap('[data-go11="'+id+'"]')
 def report(tag):
    p.wait_for_timeout(130)
    info=p.evaluate("""() => {
        const desc=e=>(e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+String(e.className).replaceAll(' ','.')).slice(0,48)
        const rect=e=>e.getBoundingClientRect()
        const visible=e=>rect(e).height>0&&rect(e).width>0
        const buttons=[...document.querySelectorAll('button,summary,[role=button]')].filter(visible)
        let tree=[]
        for (const root of document.querySelectorAll('#global11,.pDock,.pNavMenu,#school,#arcade,#jumps11,dialog[open]')){
         function show(el,depth){
          if(!visible(el)||el.tagName==='svg')return
          const {y,height,width}=rect(el)
          tree.push(' '.repeat(depth)+desc(el)+' '+Math.round(y+scrollY)+'+'+Math.round(height)+' '+(el.innerText||'').trim().replace(/\\s+/g,' ').slice(0,33))
          if (el.matches('button,svg,.cm-editor,.course')||depth>7)return
          for(const c of [...el.children].slice(0,22))show(c,depth+1)
         }
         show(root,0)
        }
        const info=e=>desc(e)+' '+(e.innerText||e.title||e.ariaLabel||'').slice(0,25)
        const dialog=document.querySelector('dialog[open]')
        const blocked=[]
        for(const e of buttons) {
          const r=rect(e)
          const x=r.x+r.width/2, y=r.y+r.height/2
          if(e.disabled || (dialog&&!dialog.contains(e)) || x<0||y<0||x>innerWidth||y>=innerHeight || !e.checkVisibility()) continue
          if(!dialog&&!e.closest('#global11,.pDock,.pNavMenu,#jumps11,#phoneKeys')&&(y<rect(document.getElementById('global11')).bottom||y>innerHeight-60))continue
          const hit=document.elementFromPoint(x,y)
          if(dialog&&(y<rect(dialog).top || y>rect(dialog).bottom))continue
          if(hit&&!e.contains(hit))blocked.push([info(e),desc(hit)])
        }
        return {tree,blocked,height:document.documentElement.scrollHeight, width:document.documentElement.scrollWidth,buttons:buttons.length,small:buttons.filter(e=>Math.min(rect(e).width,rect(e).height)<32).map(info).slice(0,8),missing:buttons.filter(e=>!e.onclick&&!e.disabled&&e.tagName==='BUTTON'&&!e.closest('dialog')).map(info).slice(0,12),disabled:buttons.filter(e=>e.disabled).map(info).slice(0,6)}
    }""")
    Path(tag+'.tree').write_text('\n'.join(info.pop('tree')),'utf8')
    print(tag,info['height'],'px', info['width'],'wide',info['buttons'],'controls, blocked',info['blocked'][:6],flush=True)
    if 'shots' in sys.argv:p.screenshot(path=tag+'.png')
    assert not errors,errors
    assert not info['blocked'], (tag,info['blocked'])
 report('island')
 if p.locator('#bay10 .pSwitch').count():
    tap('#bay10 .pSwitch button:nth-child(2)')
    report('town-map')
    tap('#bay10 .pSwitch button:nth-child(3)')
    report('explore')
    tap('#bay10 .pSwitch button:first-child')
 tap('[data-bay="build"]')
 report('built')
 tap('[data-bay="learn:0"]')
 report('practice')
 tap('#town')
 tap('[data-bay="lab:0"]')
 report('workshop')
 tap('#courses')
 report('academy')
 if p.locator('.pShelf').count():tap('.courseGroup:has([data-course="0"]) .pShelf')
 tap('[data-course="0"]')
 report('outline')
 if p.locator('#modal[open]').count():tap('#close')
 tap('#begin')
 report('python')
 tap('#jumps11 button:nth-child(2)')
 report('python-code')
 tap('#courses')
 if p.locator('#phoneFilter').count():
    choose_picker(p, '#phoneFilter','8')
    p.wait_for_timeout(150)
 else:tap('[data-filter="8"]')
 tap('[data-jump="104-4"]')
 report('ml')
 if p.locator('#jumps11 button').count():
    tap('#jumps11 button:nth-child(2)')
    report('ml-code')
 tap('#studio')
 report('studio')
 tap('#map')
 if p.locator('#modal[open]').count():tap('#close')
 report('arcade')
 nav('sandbox','sandbox')
 report('sandbox')
 tap('#town')
 if p.locator('#bay10 .pSwitch').count():tap('#bay10 .pSwitch button:last-child')
 tap('[data-bay="games"]')
 report('games')
 tap('#town')
 if p.locator('#bay10 .pSwitch').count():tap('#bay10 .pSwitch button:last-child')
 tap('[data-bay="visit:town"]')
 report('sail')
 b.close()

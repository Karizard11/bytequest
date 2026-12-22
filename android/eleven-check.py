"""Test learning before assessment, including a return to an ungraded demo."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "checks"))
from game_controls import choose_picker
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
from sys import argv

import os
apk=Path(os.environ.get("BYTEQUEST_OUTPUT", Path(__file__).resolve().parents[2]/"outputs/ByteQuest-11"))/"ByteQuest-Android.apk"
site="https://appassets.androidplatform.net/"
with ZipFile(apk) as archive, sync_playwright() as pw:
    b=pw.chromium.launch(channel="chrome",args=["--disable-gpu"])
    p=b.new_page(viewport=dict(width=390,height=810),is_mobile=True,has_touch=True,reduced_motion="reduce")
    p.set_default_timeout(9500)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    def route(r):
        path=r.request.url[len(site):]
        r.fulfill(body=archive.read(path),content_type="text/html" if path.endswith("html") else "text/javascript")
    p.route("**/*",route)
    def tap(q):
        p.locator(q).first.tap()
        p.wait_for_timeout(150)
        assert not errors,errors
    def lesson(ci,pos):
        if p.is_visible(".pNavMenu"):
            tap(".pNavMenu")
            tap(".pMenuItem:nth-child(2)")
        else:tap("#courses")
        course=f'[data-course="{ci}"]'
        if not p.is_visible(course) and p.is_visible('#library.pSubject'):tap('.pShelf[aria-expanded=true]')
        if not p.is_visible(course):tap('.courseGroup:has('+course+') .pShelf')
        tap(course)
        choose_picker(p, '#phoneChapter',str(pos//10))
        tap('[data-pos26="'+str(pos)+'"]')
        p.wait_for_selector('#teach26')
        assert not p.is_visible("[data-choice26]")
        assert not p.is_visible("#editor26")
        print(ci,pos,p.inner_text('#teach26 h1'),flush=True)
    def run(code,passed=True):
        tap("#editor26 .cm-content")
        p.keyboard.press("Control+a")
        p.keyboard.insert_text(code)
        p.wait_for_timeout(110)
        tap("#check26")
        p.wait_for_function("document.querySelector('#feedback26').textContent.length && !document.querySelector('#feedback26').textContent.startsWith('Running')",timeout=40000)
        status=p.inner_text("#feedback26")
        print(status[:125],flush=True)
        assert p.is_visible("#continue26")==passed, status
        return status
    def shot(name):
        p.wait_for_timeout(240)
        p.screenshot(path=name+'.png')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    try:
        p.goto(site+"assets/index.html",timeout=90000)
        tap('#courses')
        course='[data-course="12"]'
        if not p.is_visible(course):tap('.courseGroup:has('+course+') .pShelf')
        tap(course)
        tap('[data-pos26="0"]')
        tap('.first11 button:has-text("Respawn")')
        assert 'Respawn' in p.inner_text('.first11 output')
        shot('phone-first-instruction')
        tap('#next13')
        assert 'parentheses' in p.inner_text('#page13')
        tap('#outline')
        choose_picker(p, '#phoneChapter','2')
        tap('[data-pos26="21"]')
        tap('#next13')
        assert 'readings.Length' in p.inner_text('#page13')
        lesson(12,14)
        shot('phone-parse')
        tap('.stepper button:last-child')
        tap('.variants26 button:nth-child(2)')
        assert 'west' in p.inner_text('#teach26')
        tap('.pContinue')
        tap('[data-choice26]:has-text("false and 0")')
        assert 'Zero' in p.inner_text('#feedback26')
        tap('[data-choice26]:has-text("true and 0")')
        tap('#continue26')
        shot('phone-first-code')
        run('Console.WriteLine("True");\nConsole.WriteLine(14);',False)
        run('bool ok=int.TryParse(raw,out int number);\nConsole.WriteLine(ok);\nConsole.WriteLine(number);')
        lesson(12,23)
        shot('phone-bounds')
        tap('.pContinue')
        tap('[data-choice26] span:text-is("2")')
        tap('#continue26')
        run('foreach (int x in data) Console.WriteLine(x);')
        lesson(12,28)
        tap('.pContinue')
        tap('[data-choice26] span:text-is("0")')
        tap('#continue26')
        run('Console.WriteLine(data[0]);', False)
        run('if(data.Length>0) Console.WriteLine(data[0]); else Console.WriteLine("Empty");')
        lesson(12,29)
        tap('#outline')
        tap('#compare11')
        shot('phone-compare')
        choose_picker(p,'#lab11 bq-picker >> nth=-1','rust')
        assert 'i32' in p.locator('#lab11 article pre').last.inner_text()
        tap('#back11')
        tap('#extra11')
        p.wait_for_selector('#teach26')
        assert 'balance' in p.inner_text('#teach26').lower()
        shot('phone-extended')
        tap('#outline')
        tap('#branch11')
        tap('[data-branch="34"]')
        assert 'Object design' in p.inner_text('dialog')
        assert not errors,errors
        print('New lessons, comparison lab and next steps passed')
    except:
        print('Errors',errors)
        p.screenshot(path="eleven-error.png")
        raise

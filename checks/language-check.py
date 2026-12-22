from game_controls import editor_text
from pathlib import Path
import sys
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 engine=sys.argv[1] if len(sys.argv)>1 else 'chrome'
 b=pw.webkit.launch(headless=True) if engine=='webkit' else pw.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='reduce',offline=engine=='chrome')
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',str(e),flush=True)))
 t.on('console',lambda e:print(e.text[:200],flush=True) if e.text.startswith(('FAIL','Verified','Suite','COMPARE','CHOICES')) else None)
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 def click(sel):t.locator(sel).first.click(timeout=12000)
 def screenshot(tag):
  t.wait_for_timeout(250)
  t.screenshot(path=engine+'12'+tag+'.png',animations='disabled')
 def search(q,key):
  click('#findAll');t.fill('#query11',q);click('[data-go11="'+key+'"]')
 click('#courses')
 click('[data-filter="1"]')
 assert t.locator('.course').count()==14
 click('[data-course="36"]');click('[data-index="11"]')
 screenshot('Rust')
 click('#across12');screenshot('Compare')
 click('[data-peer="37"]')
 assert 'Go' in t.inner_text('#outline')
 click('#program')
 assert 'package main' in t.inner_text('#modal')
 click('#close')
 click('#across12');click('[data-peer="38"]')
 assert 'Lua' in t.inner_text('#outline')
 for name,n,value in [('Rust',9,'5'),('Go',10,'2'),('Lua',11,'8'),('Ruby',12,'15'),('PHP',13,'20')]:
  search(name,'sandbox/'+str(n));click('#exec8')
  t.wait_for_selector('#feedback8.ok8',timeout=25000)
  assert value in t.inner_text('#feedback8')
  with t.expect_download() as download:click('#snippet')
  with ZipFile(download.value.path()) as archive:
   ext,match={9:('rs','fn main()'),10:('go','package main'),11:('lua','local hero'),12:('rb','scores'),13:('php','<?php')}[n]
   assert match in archive.read('play.'+ext).decode()
  print(name,'sandbox and export OK',flush=True)
 search('Rust','outline/36');click('[data-index="15"]')
 click('[data-step="2"]')
 def run(src):
  click('.cm-content:visible')
  t.keyboard.press(('Meta' if 'Mac' in t.evaluate('navigator.platform') else 'Control')+'+a')
  t.keyboard.insert_text(src);click('#execute')
  t.wait_for_selector('#execute:enabled',timeout=25000)
 run('let tag = String::from("Scout");\nlet badge = tag;\nprintln!("{}", tag);')
 assert 'moved' in t.inner_text('#feedback')
 run('let tag = String::from("Scout");\nlet badge = tag;\nprintln!("{}", badge);')
 assert 'Pilot' in t.inner_text('#printed')
 click('#traceLab');click('#close')
 t.reload(timeout=120000)
 t.wait_for_selector('.cm-content:visible')
 assert 'let badge' in editor_text(t, '.cm-content:visible')
 t.set_viewport_size(dict(width=390,height=844))
 click('#prev11');click('#across12');screenshot('Mobile')
 assert t.evaluate('document.documentElement.scrollWidth')<=390
 click('#close')
 print('Navigation, diagnostics, cases and resume OK',flush=True)
 search('portfolio','bag')
 with t.expect_download() as download:click('#export8')
 with ZipFile(download.value.path()) as archive:
  program=archive.read('Academy/rust/16.rs').decode()
  assert 'fn main()' in program and 'let badge = tag;' in program
 print('Portfolio verified',flush=True)
 if 'quick' not in sys.argv:assert t.evaluate('window.verifyAll(undefined,36)')==0
 assert not errors,errors
 b.close()

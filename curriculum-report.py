"""Turn both curriculum-audit snapshots into a local, searchable review."""
from collections import Counter
from html import escape as e
from pathlib import Path
import json

root = Path(__file__).resolve().parent
out = root.parent / 'outputs'
old, new = [json.loads((root / ('curriculum-'+suffix+'.json')).read_text('utf8')) for suffix in ('before','after')]
assert len(old)==len(new)==110
assert all(a['keys']==b['keys'] and len(a['keys'])==100 for a,b in zip(old,new))

metrics = {
 'laterAnswer': 'Correct answers drawn from later lessons',
 'laterOptions': 'Questions with a later idea among the wrong choices',
 'labelQuiz': 'Questions asking for the name of a task',
 'earlyIncident': 'Operations scenarios before module practice',
 'recallMismatch': 'Recall questions drawn from a different module than the title',
 'directEditor': 'Activities opening without a dedicated Learn example'
}
def total(rows):
 return sum((Counter(r['counts']) for r in rows), Counter())
before,after=total(old),total(new)
assert not any(after[k] for k in metrics)
changes={
 'py':'Lesson 4 runs two lines in order. Repair comes at 9. Lessons 42 and 44 print totals and field lookups before functions at 45.',
 'js':'Lessons 14–16, 19, 24–26, 29 and 32 use console output and varied inputs. Functions start at lesson 33.',
 'rust':'Lesson 4 fills a message with a value. Learn numeric types and constants before diagnosing a mismatch at 9. Lessons 64, 84 and 86 avoid writing functions before lesson 91.',
 'linux':'Run commands in an isolated shell. Lesson 9 repairs a quoted path, lesson 40 compares job snapshots and lesson 100 automates a report with a backup.',
 'objjava':'Start with a wallet’s private balance. Decide where to validate a withdrawal before studying constructor inputs.',
 'modbus':'Compare two simulated device maps before deciding which table and offset identify a point.',
 'ml':'Distinguish the target from information known at prediction time. Learn about late inputs before testing for leakage.',
 'regex':'Use JavaScript flags, anchors, named groups and Unicode handling consistently with the coding labs.',
 'go':'Use a stored value, combine numbers and declare a type before reading a missing-name error. Use printed results before functions.',
 'ruby':'Start with stored values and interpolation. Diagnose a missing name in lesson 9. Replace early returns and yield with conditions and totals.',
 'php':'Read names and types before a warning about a misspelled variable. Use a copied value before introducing a function declaration.',
 'lua':'Practise local variables and updates before finding the faulty line. Later checks avoid premature return statements.',
 'cs':'Trace the current score and a fixed cost before larger integer types. Avoid return before methods.',
 'cpp':'Read a changing variable, initialize it, fix a limit and check the starting value.',
 'java':'Read an updated score and initialize local variables before testing a fixed value or empty balance.'
}
def note(row):
 name=row['id']
 if name in changes:return changes[name]
 if name in ('solid','patterns','systems','fp','game'):return 'Replaced Python-style fragments in a JavaScript course. The first guided checks now apply an idea in context.'
 if name in ('stm32','pi','arduino','rs485','netplus','i2c'):return 'The course introduction points to the exact functions lesson needed for its simulations. The first guided examples explain the model before asking for an outcome.'
 return {'Studio':'Start with the working line and its fault. The first module no longer borrows the second repair. A repair opening in the editor now has a Learn example.',
 'AI':'The first check uses an original situation. Introduce the three ideas one at a time. Later checks can compare them. A lab opening with an editor has a Learn example.',
 'Operations':'Practise individual concepts before applying them to the incident in lesson 9 of each module. Recall follows the module named in the title.',
 'Course':'The first module uses worked examples and new situations. Completed coding reviews remain available from the original lesson.'}[row['category']]
def detail(a,b):
 c=a['counts']
 revised=[(i,old_title,new_title) for i,(old_title,new_title) in enumerate(zip(a['first'],b['first']),1) if old_title!=new_title]
 order=''.join(f'<li>{e(title)}</li>' for title in b['first'])
 latest=''.join(f'<li>Lesson {i} · {e(x)} → {e(y)}</li>' for i,x,y in revised)
 examples=[]
 for lesson,kind,data in a['issues']:
  if kind=='laterAnswer': examples.append(f'Lesson {lesson} used a lesson {data[1]} answer · {e(data[2])}')
  if kind=='laterOptions' and not examples: examples.append(f'Lesson {lesson} offered a lesson {data[0][0]} choice · {e(data[0][1])}')
  if len(examples)==3:break
 bits=''.join(f'<tr><td>{desc}</td><td>{c.get(k,0)}</td><td>{b["counts"].get(k,0)}</td></tr>' for k,desc in metrics.items() if c.get(k))
 return f"""<details data-kind="{b['category']}" data-name="{e(b['name'].lower())}">
 <summary>{e(b['name'])}<small>{b['category']} · 100 lessons</small></summary>
 <section><p>{e(note(b))}</p><p><b>Starting point</b> · {e(b['prior'])}</p>
 <table><tr><th>Order check</th><th>Before</th><th>After</th></tr>{bits}</table>
 <h3>Examples flagged in 10.0.5</h3><ul>{''.join('<li>'+x+'</li>' for x in examples)}</ul>
 {('<h3>Revised lesson titles</h3><ul>'+latest+'</ul>') if revised else ''}
 <h3>First module in 10.0.6</h3><ol>{order}</ol>
 <p>{b['anchors']} original guided labs · {b['questions']} choice questions · {b['exercises']} other generated steps, including {b['counts'].get('linkedRepeat',0)} linked reviews.</p>
 </section></details>"""
header="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ByteQuest · Curriculum review</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:32px 18px 68px;max-width:920px;background:#0e1527;color:#eaf1ff;font:16px/1.5 system-ui}h1{font-size:clamp(28px,5vw,50px);line-height:1.1;margin:12px 0 22px}h2{margin:32px 0 8px}h3{font-size:17px;color:#9ad8ff}b,strong,small{color:#71ebcc}p,li{color:#cbd6ee}details{border:1px solid #36445f;background:#151f34;border-radius:12px;margin:.6rem 0;overflow-wrap:anywhere}summary{cursor:pointer;font-weight:650;padding:15px}details[open] summary{border-bottom:1px solid #36445f}small{float:right;font-weight:500}section{padding:0 16px}table{border-collapse:collapse;width:100%;font-size:15px}th,td{text-align:right;padding:9px;border-bottom:1px solid #354362}td:first-child,th:first-child{text-align:left}th{color:#aebfdb}input,select{background:#18253f;color:#fff;border:1px solid #58698b;border-radius:8px;padding:12px;font:inherit;min-width:0}input{flex:1}nav{display:flex;gap:8px;flex-wrap:wrap;position:sticky;top:0;padding:12px 0;background:#0e1527}code{color:#ffcf96} @media(max-width:570px){small{float:none;display:block;margin:6px 0 0 18px}body{font-size:15px}th,td{padding:7px 4px}input,select{width:100%}input{flex-basis:100%}}</style>
<main><strong>BYTEQUEST · 10.0.5 → 10.0.6 · 17 DEC 2026</strong>
<h1>What does a player know before each question?</h1>
<p>Review of <b>65 courses</b> and <b>45 studio projects</b>. The scan covers all 11,000 lesson positions. The detailed teaching review focused on the opening modules and selected later prerequisites.</p>
<h2>What changed</h2>
<p>Python now teaches working examples before repairs. Early JavaScript questions no longer assume functions. Rust introduces an error location after basic output and types. Linux waits until the learner knows how paths work. The first AI and studio modules stay with the idea being taught.</p>
<table><tr><th>Across the catalogue</th><th>Before</th><th>After</th></tr>"""
checks=''.join(f'<tr><td>{desc}</td><td>{before[k]:,}</td><td>{after[k]:,}</td></tr>' for k,desc in metrics.items())
intro="""</table>
<p>Exact matches compare generated choices with the first scheduled occurrence of the same concept text, example or name in its own path. A flag is a review signal. A learner might already know the term. Zero matches cannot establish that every prerequisite has been taught. Categories can overlap.</p>
<p>The revised plans contain 15,640 choice checks, down from 17,532 after removing repeated and premature questions. They retain 5,296 other generated steps and 1,490 original guided labs. All lesson keys match the earlier version. The 1,863 linked coding reviews can be skipped automatically when their original lab is already complete.</p>
<h2>Where a beginner can still need help</h2>
<ul><li>Advanced courses assume the preparation shown in the course description. Players can jump ahead. There is no forced prerequisite lock.</li><li>Some later generated practice uses short snippets and recognition questions. A linked lab may cover a broader skill from the same module.</li><li>Studio repairs can check file structure without running a compiler. The Rust practice runner covers a subset of Rust.</li><li>Automated coverage checks structure and order. Human playtesting with first-time learners is still needed to measure understanding.</li></ul>
<h2>Inspect a course or project</h2>
<nav><input id="q" type="search" aria-label="Search courses and projects" placeholder="Search by name"><select id="category" aria-label="Filter paths"><option value="">All paths</option><option>Course</option><option>Operations</option><option>AI</option><option>Studio</option></select></nav>
<strong id="total" aria-live="polite">110 paths</strong>"""
end="""</main><script>
const box=document.querySelector('#q'),menu=document.querySelector('#category');
function filter(){let n=0;for(const row of document.querySelectorAll('details')){row.hidden=!row.dataset.name.includes(box.value.trim().toLowerCase())||!!menu.value&&row.dataset.kind!==menu.value;if(!row.hidden)n++}document.querySelector('#total').textContent=n+(n===1?' path':' paths')}
box.oninput=menu.onchange=filter;
</script></html>"""
(out/'ByteQuest-10.0.6-Curriculum-Review.html').write_text(header+checks+intro+''.join(detail(a,b) for a,b in zip(old,new))+end,encoding='utf8')

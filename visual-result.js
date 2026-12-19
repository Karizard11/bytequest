const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// The input here is from a completed run. Never infer an answer from the prompt.
export function visualResult(s){
 if(s==null||s===''||s.length>100)return ''
 if(/^(true|false)$/i.test(s)){
  const yes=s.toLowerCase()==='true'
  return '<div class="fork13" aria-hidden="true"><span class="'+(yes?'lit':'')+'">✓ True</span><span class="'+(!yes?'lit':'')+'">× False</span></div>'
 }
 if(/^(0|[1-9]\d?)$/.test(s)&&+s<=40){
  const count=Number(s),capacity=Math.max(10,Math.ceil(count/10)*10)
  return '<div class="gems13" role="img" aria-label="'+count+' filled crystals, grouped by tens">'+Array.from({length:capacity},(_,i)=>'<i class="'+(i<count?'filled':'')+'"></i>').join('')+'</div>'
 }
 if(s.includes('\n')){
  const rows=s.split('\n')
  if(rows.length>6)return ''
  return '<div class="prints13" aria-hidden="true">'+rows.map((v,i)=>'<span><b>'+(i+1)+'</b>'+esc(v)+'</span>').join('')+'</div>'
 }
 const chars=Array.from(s)
 if(chars.length>16)return ''
 return '<div class="letters13" aria-hidden="true">'+chars.map(ch=>'<span>'+esc(ch===' '?'␣':ch)+'</span>').join('')+'</div>'
}
export function editableInput(l){
 if(l.view||l.science||l.lang==='SQL'||l.poly)return ''
 const old=l.old
 const numeric=/^(0|[1-9]\d?)$/.test(old)&&+old<=12&&/^\d+$/.test(l.change)&&+l.change<=12
 const text=/^[a-zA-Z][\w ]{0,14}$/.test(old)&&/^[a-zA-Z][\w ]{0,14}$/.test(l.change)&&/["']$/.test(l.example.slice(0,l.offset))&&/["']/.test(l.example[l.offset+old.length]||'')
 if(!numeric&&!text)return ''
 return '<form id="input13"><label for="custom13">'+(numeric?'Test a number':'Test a word')+'</label>'+(numeric?'<input id="custom13" type="range" min="0" max="12" value="'+old+'"><output for="custom13">'+old+'</output>':'<input id="custom13" maxlength="15" pattern="[A-Za-z0-9 ]+" required value="'+old+'" autocomplete="off" title="Use letters, numbers and spaces">')+'<button class="subtle" type="submit">Try it</button></form>'
}

// The hosted page and its srcdoc children share CSP. Authorize only this
// fixed bootstrap in sandboxed frames. Keep the changing payload inert in HTML.
const loader="if(self!==top)Function(document.currentScript.previousElementSibling.textContent)()";
function framePage(html){
  if(!window.QUEST_CHUNKS)return html;
  return html.replace("<script>",'<script type="application/octet-stream">')
    .replace("</script>",()=>"</script><script>"+loader+"</script>");
}
module.exports={loader,framePage};

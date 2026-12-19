const { app, BrowserWindow, Menu, session } = require('electron')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const mac = process.platform==='darwin'
const entry=path.join(__dirname,'ByteQuest.html')
const href=pathToFileURL(entry).href
let game
app.setName('ByteQuest')
app.enableSandbox()
function launch(){
 if(game){if(game.isMinimized())game.restore();game.show();game.focus();return}
 game=new BrowserWindow({
  title:'ByteQuest',width:1390,height:895,minWidth:720,minHeight:560,
  backgroundColor:'#10152f',icon:path.join(__dirname,'icon.png'),
  autoHideMenuBar:!mac,show:false,
  webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,
    nodeIntegrationInWorker:false,nodeIntegrationInSubFrames:false,webSecurity:true,
    webviewTag:false,spellcheck:false,devTools:false}
 })
 game.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 game.webContents.on('will-navigate',(e,url)=>{if(url!==href)e.preventDefault()})
 game.webContents.on('will-attach-webview',e=>e.preventDefault())
 game.once('ready-to-show',()=>game?.show())
 game.once('closed',()=>{game=null})
 game.loadFile(entry)
}
if(!app.requestSingleInstanceLock())app.quit()
else{
 app.on('second-instance',()=>{if(app.isReady())launch()})
 app.whenReady().then(()=>{
  const local=session.defaultSession
  local.setPermissionRequestHandler((web,permission,respond)=>respond(false))
  local.setPermissionCheckHandler(()=>false)
  local.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*','ws://*/*','wss://*/*']},(request,respond)=>respond({cancel:true}))
  local.on('will-download',(event,item,owner)=>{
   if(owner!==game?.webContents||!item.getURL().startsWith('blob:')||!/^ByteQuest-(?:\d{4}-\d\d-\d\d\.json|Portfolio\.zip)$/.test(item.getFilename())){
    event.preventDefault();return
   }
  })
  const menu=[
   ...(mac?[{role:'appMenu'}]:[]),
   {label:'Edit',submenu:[{role:'undo'},{role:'redo'},{type:'separator'},{role:'cut'},{role:'copy'},{role:'paste'},{role:'selectAll'}]},
   {label:'View',submenu:[{role:'resetZoom'},{role:'zoomIn'},{role:'zoomOut'},{type:'separator'},{role:'togglefullscreen'}]},
   {role:'windowMenu'}
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(menu))
  launch()
  app.on('activate',launch)
 })
 app.on('window-all-closed',()=>{if(!mac)app.quit()})
}

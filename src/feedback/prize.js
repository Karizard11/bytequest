export function showPrize({chest,rows,card},tone,reduce){
  const banner=document.createElement("aside");
  banner.className="discovery";
  banner.role="status";
  const title=document.createElement("strong");
  title.textContent=[rows?"🏝 Chapter Cleared!":"",chest?"🎁 Milestone Chest! "+chest:"","💡 New concept card"].filter(Boolean).join(" · ");
  banner.append(title,document.createElement("br"),card);
  document.body.append(banner);
  if(!reduce)banner.animate([{opacity:0,transform:"translateY(25px)"},{opacity:1,transform:"none"}],{duration:300});
  if(chest||rows)[392,523,659,784,1047].forEach((n,i)=>tone(n,.26,i*.09));
  setTimeout(()=>banner.remove(),3800);
}

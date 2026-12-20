const faces = { curious:"• •", puzzled:"× ×", aha:"✦ ✦", cheering:"^ ^", proud:"⌐ ‿" };
export function portrait(mood="curious", gear={}) {
  return `<span class="buddy ${mood}" role="img" aria-label="Byte, ${mood}" style="--shell:${gear.paint||'#64f5de'}">
    <i>${gear.hat || (mood==="aha"?"💡":"")}</i><b>${gear.visor||faces[mood]}</b><em>${gear.pet||""}</em></span>`;
}

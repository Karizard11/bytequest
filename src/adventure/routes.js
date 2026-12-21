export function route(hash){
  const match=/^#(play|trail)\/([\w-]+)(?:\/([1-9]\d*))?$/.exec(hash);
  if(match && (match[1]==="play")===!!match[3])
    return {mode:match[1],id:match[2],position:Number(match[3])-1};
  if(/^#(adventure|library|arcade|island|blitz|projects)$/.test(hash))return {mode:hash.slice(1)};
}

// Shared by the tiny landing bundle and the full game. Never import the catalogue here.
export const starters=[
  ["py","Python",'print("Ahoy!")',/^print\(\s*(["'])([^"'\\]+)\1\s*\)$/],
  ["js","JavaScript",'console.log("Ahoy!");',/^console\.log\(\s*(["'])([^"'\\]+)\1\s*\);?$/],
  ["html","HTML","<h1>Ahoy!</h1>",/^<h1>([^<>]+)<\/h1>$/i],
  ["css","CSS","h1 { color: gold; }",/^h1\s*\{\s*color\s*:\s*([a-z]+|#[a-f\d]{3}(?:[a-f\d]{3})?)\s*;?\s*\}$/i],
  ["sql","SQL","SELECT 'Ahoy!';",/^SELECT\s+'([^']+)'\s*;?$/i],
  ["cs","C#",'Console.WriteLine("Ahoy!");',/^Console\.WriteLine\(\s*"([^"\\]+)"\s*\);$/],
  ["java","Java",'System.out.println("Ahoy!");',/^System\.out\.println\(\s*"([^"\\]+)"\s*\);$/],
  ["cpp","C++",'std::cout << "Ahoy!";',/^std::cout\s*<<\s*"([^"\\]+)"\s*;$/],
  ["rust","Rust",'println!("Ahoy!");',/^println!\(\s*"([^"\\{}]+)"\s*\);$/],
  ["go","Go",'fmt.Println("Ahoy!")',/^fmt\.Println\(\s*"([^"\\]+)"\s*\)$/],
  ["lua","Lua",'print("Ahoy!")',/^print\(\s*(["'])([^"'\\]+)\1\s*\)$/]
].map(([id,name,line,pattern])=>({id,name,line,pattern}));

export function harbourSign(track,source,supports=colour=>CSS.supports("color",colour)){
  const value=track.pattern.exec(source.trim())?.at(-1);
  if(!value?.trim()||value.length>25)return;
  if(track.id!=="css")return {message:value};
  if(supports(value)&&!/^(transparent|inherit|initial|unset|revert|currentcolor)$/i.test(value))
    return {message:"Ahoy!",colour:value};
}

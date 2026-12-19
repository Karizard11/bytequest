// The TypeScript compiler and standard declarations are embedded in the offline worker.
self.compileLesson=(src)=>{
 const opt={target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.None,strict:true,skipLibCheck:true,noEmitOnError:true,noLib:true}
 const files={'lesson.ts':src,'base.d.ts':self.baseLibrary+'\ndeclare const console:{log(...values:unknown[]):void};'}
 let out=''
 const host={getSourceFile:(f,v)=>Object.hasOwn(files,f)?ts.createSourceFile(f,files[f],v):undefined,
  getDefaultLibFileName:()=> 'base.d.ts',writeFile:(f,text)=>{if(f.endsWith('.js'))out=text},getCurrentDirectory:()=>'',getDirectories:()=>[],fileExists:f=>Object.hasOwn(files,f),readFile:f=>files[f],getCanonicalFileName:f=>f,useCaseSensitiveFileNames:()=>true,getNewLine:()=>'\n'}
 const program=ts.createProgram(['lesson.ts','base.d.ts'],opt,host)
 const bad=[...program.getSyntacticDiagnostics(),...program.getSemanticDiagnostics()].find(d=>d.file?.fileName==='lesson.ts')
 if(bad)throw Error('Line '+(bad.file.getLineAndCharacterOfPosition(bad.start).line+1)+' · '+ts.flattenDiagnosticMessageText(bad.messageText,' '))
 program.emit()
 if(!out)throw Error('Add executable TypeScript to this file.')
 return out
}

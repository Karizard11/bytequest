import sys,json,copy
out=[]
for row in json.load(sys.stdin):
 try:
  env={}
  exec(row['example']+'\n'+row['answer'],env)
  s=[env['sample'](*copy.deepcopy(args)) for args in row['inputs']]
  v=[env[row['name']](*copy.deepcopy(args)) for args in row['inputs']]
  out.append(dict(samples=s,values=v,shown=list(map(str,s))))
 except:
  print(row,file=sys.stderr)
  raise
print(json.dumps(out,allow_nan=False))

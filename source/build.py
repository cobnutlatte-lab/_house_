# build: index.src.html + src/*.js (sorted) injected at /*__BETA__*/ -> index.html
import glob,os,sys
D=os.path.dirname(os.path.abspath(__file__))
t=open(D+'/index.src.html').read()
js='\n'.join(open(f).read() for f in sorted(glob.glob(D+'/src/*.js')))
assert t.count('/*__BETA__*/')==1
open(D+'/index.html','w').write(t.replace('/*__BETA__*/',js))
print('built',len(t)+len(js))

# Pack per-row occlusion layer images (img/*_s<s>_r<r>.webp) into one atlas per prefix.
# usage: python3 packly.py <game dir> <live_files.json>   -> img/ly/<prefix>.webp + lyatlas.json
import json,re,sys,os,collections
from PIL import Image
D=sys.argv[1];fs=[f['path'] for f in json.load(open(sys.argv[2]))]
ly=[p for p in fs if re.search(r'_s\d_r\d+\.webp$',p) and '/cards/' not in p]
g=collections.defaultdict(list)
for p in ly:g[re.sub(r'_s\d_r\d+\.webp$','',p.split('/')[-1])].append(p)
os.makedirs(D+'/img/ly',exist_ok=True)
man={};sizes={};PAD=2
for pre,ps in sorted(g.items()):
  ims=[(p,Image.open(D+'/'+p).convert('RGBA')) for p in ps]
  ims.sort(key=lambda t:-t[1].size[1])
  maxw=max(i.size[0] for _,i in ims);W=max(maxw,min(4096,int((sum(i.size[0]*i.size[1] for _,i in ims))**.5*1.3)))
  x=y=rowh=0;pos=[]
  for p,i in ims:
    w,h=i.size
    if x+w>W:x=0;y+=rowh+PAD;rowh=0
    pos.append((p,i,x,y));x+=w+PAD;rowh=max(rowh,h)
  H=y+rowh;A=Image.new('RGBA',(W,H),(0,0,0,0))
  for p,i,x,y in pos:A.paste(i,(x,y));man[p]=[pre,x,y,i.size[0],i.size[1]]
  A.save(D+f'/img/ly/{pre}.webp',quality=90,method=6);sizes[pre]=[W,H]
  print(pre,len(ps),W,H,os.path.getsize(D+f'/img/ly/{pre}.webp')//1024,'KB')
json.dump({'m':man,'s':sizes},open(D+'/lyatlas.json','w'),separators=(',',':'))
print('layers',len(man),'atlases',len(sizes))

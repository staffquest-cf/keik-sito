# uso: metti.py <chiave> <file> x0 y0 x1 y1  (ritaglio -> 1280x760)
import sys,json,hashlib,io
from PIL import Image
k,f,*b=sys.argv[1:];b=list(map(int,b));im=Image.open(f).convert('RGB').crop(b).resize((1280,760),Image.LANCZOS)
R='/home/claude/sito/'
def w(i,q=84):
    o=io.BytesIO();i.save(o,'WEBP',quality=q,method=6);return o.getvalue()
d=w(im);h=hashlib.md5(d).hexdigest();open(R+f'blobs/{h}.webp','wb').write(d)
for n in(480,960):open(R+f'imgcache/{h}-{n}.webp','wb').write(w(im.resize((n,round(n*760/1280)),Image.LANCZOS)))
m=json.load(open(R+'imgcache/manifest.json'));I='/home/claude/bozza/ids.json';ids=json.load(open(I));old=ids['st_chef'][0]
if old in m: m[h]=json.loads(json.dumps(m[old]).replace(old,h)); json.dump(m,open(R+'imgcache/manifest.json','w'))
else: sys.exit('manifest: formato diverso')
ids[k]=[h,[1280,760]];json.dump(ids,open(I,'w'));json.dump(ids,open('/tmp/ids.json','w'));im.save('/tmp/crop.png');print(h,len(d))

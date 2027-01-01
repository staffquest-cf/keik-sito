import re,os,base64,shutil
P='/home/claude/bozza/pub/';h=open(P+'index.html').read()
b64=lambda f,t:f'data:{t};base64,'+base64.b64encode(open(P+f,'rb').read()).decode()
im={}
for f in sorted(x for x in os.listdir(P+'assets/img') if not x.endswith('.mp4')):
    i=f[:32];w=int(f[33:-5]) if f[32]=='-' else 0
    if i not in im or (w>im[i][1] and w<=960): im[i]=(f,w)
t=lambda f:'image/png' if f.endswith('png') else 'image/webp'
A={i:b64('assets/img/'+f,t(f)) for i,(f,w) in im.items()}
css=open(P+'assets/fonts/fonts.css').read()
def face(m):
    s=m[0]; u=re.search(r'url\(["\']?(?:\./)?([^)"\']+)',s)[1]
    return '' if '-ext-' in u else re.sub(r'url\([^)]*\)','url('+b64('assets/fonts/'+u,'font/woff2')+')',s)

h=re.sub(r'<link rel="preload"[^>]*>\n?','',h);h=re.sub(r'<link rel="stylesheet" href="assets/fonts/fonts.css[^"]*">',lambda m:'<style>'+css+'</style>',h)
h=re.sub(r'<link rel="icon"[^>]*>',lambda m:'<link rel="icon" href="'+A['cab2c85a72f518cbd8df0064e68be490']+'">',h)
a=h.index('<div id="dc-root">');z=h.index('<script type="text/x-dc-tpl"');h=h[:a]+'<div id="dc-root"></div>\n'+h[z:]
eng=open(P+'assets/js/keik-dc.js').read().replace("if (tag === 'img') imgEnhance(out, start);","if (tag === 'img') { var _h = out.slice(start).join('').replace(/src=\"assets\\/img\\/([0-9a-f]{32})[^\"]*\"/, function (m, i) { return A[i] ? 'src=\"' + A[i] + '\"' : m; }); out.splice(start, out.length - start, _h); }")
assert '_h' in eng
import json
js={'kimg.js':'window.A='+json.dumps(A)+';','keik-dc.js':eng,'morphdom.min.js':open(P+'assets/js/morphdom.min.js').read(),'kk-track.js':''}
h=re.sub(r'<script src="assets/js/([\w.-]+)(?:\?[^"]*)?"></script>',lambda m:'<script>'+js[m[1]].replace('</script','<\\/script')+'</script>',h)
def faces(m):
    s=m[0];u=re.search(r'([\w-]+\.woff2)',s)
    if not u or 'data:font' in s: return s if 'data:font' in s else ''
    if '-ext-' in u[1]: return ''
    return re.sub(r'src:[^;}]*',lambda _:"src:url("+b64('assets/fonts/'+u[1],'font/woff2')+") format('woff2')",s)
seen=set()
def once(m):
    r=faces(m);k=re.sub(r'\s','',re.sub(r'src:[^}]*','',r))
    if k in seen: return ''
    seen.add(k);return r
h=re.sub(r'<link rel="preload"[^>]*woff2[^>]*>\n?','',h);h=re.sub(r'@font-face\s*\{[^}]*\}',once,h)
if os.path.exists('/home/claude/bozza/proposte.html'): h=h.replace('</body>',open('/home/claude/bozza/proposte.html').read()+'</body>')
h=re.sub(r'poster="assets/img/([0-9a-f]{32})[^"]*"',lambda m:'poster="'+A[m[1]]+'"',h);h=re.sub(r'assets/img/([0-9a-f]{32}\.mp4)',r'\1',h)
[shutil.copy(P+'assets/img/'+x,'/home/claude/bozza/') for x in os.listdir(P+'assets/img') if x.endswith('.mp4')]
open('/home/claude/bozza/bozza-eventi-gennaio.html','w').write(h);print(len(h)//1024,'KB',re.findall(r'(?:src|href)="assets[^"]*"',h)[-3:])

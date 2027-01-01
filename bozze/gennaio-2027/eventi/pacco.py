import re,os,shutil
D='/home/claude/sito/site-build/dist/';O='/home/claude/bozza/pub/';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
h=open(D+'eventi.html').read()
h=re.sub(r"<script>\(function\(\)\{var L=\['it'.*?</script>\n",'<script>window.__KLANG__="it"</script><style>.kk-lang{display:none!important}</style>\n',h,flags=re.S)
h=re.sub(r'<title>.*?</title>','<title>Bozza eventi gennaio KEIK</title><meta name="claude:search" content="Bozza della pagina Eventi di gennaio 2027 del sito keik.it. Mostra la mappa dei sei eventi con i timbri, la spiegazione del Viaggia col gusto, le schede degli eventi, un pulsante in ogni scheda che apre il modulo di prenotazione, un video e le foto degli eventi passati.">',h,count=1,flags=re.S)
h=re.sub(r'href="(\./|[a-z0-9-]+\.html(?:#[\w-]+)?)"',lambda m:'href="https://keik.it/'+('' if m[1]=='./' else m[1])+'" target="_blank"',h)
h=h.replace("link: 'bynight.html","link: 'https://keik.it/bynight.html")
for a in set(re.findall(r'assets/(?:js|fonts)/[\w.-]+',h)): os.makedirs(O+os.path.dirname(a),exist_ok=True);shutil.copy(D+a,O+a)
os.makedirs(O+'assets/img',exist_ok=True)
ids=set(re.findall(r'assets/img/([0-9a-f]{32})',h))
for f in os.listdir(D+'assets/img'):
    if f[:32] in ids and (re.search(r'-(480|720|960)\.webp$',f) or '-' not in f): shutil.copy(D+'assets/img/'+f,O+'assets/img/'+f)
for f in os.listdir(D+'assets/fonts'): shutil.copy(D+'assets/fonts/'+f,O+'assets/fonts/'+f)
import json
k=open(D+'assets/js/kimg.js').read();j=json.loads(k[k.index('{'):k.rindex('}')+1]);have=set(os.listdir(O+'assets/img'))
j={i:dict(v,v=[q for q in v['v'] if f'{i}-{q}.webp' in have]) for i,v in j.items() if i in ids};j={i:v for i,v in j.items() if v['v']}
open(O+'assets/js/kimg.js','w').write('window.__KIMG__='+json.dumps(j)+';')
# originali gia' coperti dalle versioni leggere: via
for i in j:
    for f in list(have):
        if f.startswith(i+'.'): os.remove(O+'assets/img/'+f)
h=re.sub(r' (srcset|sizes)="[^"]*"','',h)
def fix(m):
    i=m[1]; return f'src="assets/img/{i}-{j[i]["v"][-1]}.webp"' if i in j else m[0]
a,b=h.split('id="dc-tpl"',1);a=re.sub(r'src="assets/img/([0-9a-f]{32})[^"]*"',fix,a);h=a+'id="dc-tpl"'+b
a0="const f = document.createElement('iframe'); f.title = 'Prenota ' + e.title; box.appendChild(f); setTimeout(() => { f.src = e.form; }, 300);"
assert a0 in h
h=h.replace(a0,"box.innerHTML = '<div style=\"padding:44px 24px;text-align:center\"><p style=\"font-weight:800;color:#54005A;font-size:19px\">Qui si apre il modulo Pienissimo</p><p style=\"margin:10px auto 0;max-width:30em\">Nella bozza i moduli esterni non si caricano dentro la pagina: sul sito vero compare qui. Per vederlo ora usa il link qui sotto.</p></div>'; box.style.minHeight = 0;")
open(O+'index.html','w').write(h)
n=sum(len(f) for _,_,f in os.walk(O));print(n,'file',sum(os.path.getsize(os.path.join(p,f)) for p,_,fs in os.walk(O) for f in fs)//1024,'KB')

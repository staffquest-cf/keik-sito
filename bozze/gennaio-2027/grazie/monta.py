import json,re,base64,glob,os
ids={k:v[0] for k,v in json.load(open('/tmp/ids.json')).items()};S='/home/claude/sito/';G='/home/claude/grazie/'
f=lambda n:re.sub(r'@@(\w+)@@',lambda m:ids[m[1]],open(G+n).read())
css,body,code=f('style.css'),f('body.html'),f('code.js')
T='Grazie, prenotazione ricevuta · KEIK Modena'
dc=f'''<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>{T}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="Abbiamo ricevuto la tua prenotazione per l’evento da KEIK, Via Canalino 51, Modena.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400..900&amp;display=swap">
<style>
body{{margin:0;background:#fff}}
{css}</style>
</helmet>
{body}</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":1300}}}}'>
class Component extends DCLogic {{
  componentDidMount() {{
{code}
    if (!navigator.webdriver) grazie();
  }}
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(S+'keikcanvas/project/Grazie.dc.html','w').write(dc)
# bozza in un file solo
def uri(i):
    c=sorted(glob.glob(S+f'imgcache/{i}-480.webp'))+glob.glob(S+f'blobs/{i}.*');p=c[0]
    return 'data:image/'+p.rsplit('.',1)[1].replace('svg','svg+xml')+';base64,'+base64.b64encode(open(p,'rb').read()).decode()
im={i:uri(i) for i in set(re.findall(r'/_blob/([0-9a-f]{32})',body+code))}
font=base64.b64encode(open(glob.glob(S+'fonts/node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2')[0],'rb').read()).decode()
sw=re.sub(r"'/_blob/([0-9a-f]{32})'",r"IM['\1']",code).replace("href=\"eventi.html#","target=\"_blank\" href=\"https://keik.it/eventi.html#")
b=re.sub(r'src="/_blob/([0-9a-f]{32})"',lambda m:f'src="{im[m[1]]}"',body).replace('href="Main.dc.html"','href="https://keik.it/" target="_blank"')
# selettore solo per la bozza
sw=sw.replace("const id = (location.search.match(/[?&]e=([a-z]+)/) || [])[1]","const id = window.ZID")
bar='''<div id="zb" role="group" aria-label="Solo nella bozza: scegli l’evento"><span>Bozza, vedi come arriva da:</span><button data-i="mamma">Mamma per amica</button><button data-i="kpop">KPop</button><button data-i="sushi">Sushi Go!</button><button data-i="delitto">Delitto</button><button data-i="chef">Little Chef</button><button data-i="">Generica</button></div>'''
barc='#zb{display:flex;gap:8px;align-items:center;overflow-x:auto;padding:10px 16px;background:#F2DB0D;font:600 14px Montserrat,sans-serif;color:#2A0830}#zb>*{flex:none}#zb button{min-height:44px;padding:0 14px;border:0;border-radius:99px;background:#fff;color:#2A0830;font:inherit;cursor:pointer}#zb button[aria-pressed=true]{background:#54005A;color:#fff}'
h=f'''<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bozza grazie eventi KEIK</title><meta name="claude:search" content="Bozza della pagina di ringraziamento per chi prenota un evento KEIK: conferma ricevuta, dettagli dell’evento, invito su WhatsApp, calendario, prossime tappe e Passaporto Fidelity.">
<style>@font-face{{font-family:Montserrat;font-weight:100 900;src:url(data:font/woff2;base64,{font}) format('woff2')}}body{{margin:0}}{css}{barc}</style></head><body>{bar}<div id="pg"></div>
<script>const IM={json.dumps(im)};const TPL={json.dumps(b).replace('</','<\\/')};
{sw}
function vai(i){{window.ZID=i;document.getElementById('pg').innerHTML=TPL;grazie();document.querySelectorAll('#zb button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.i===i));}}
document.getElementById('zb').onclick=(ev)=>{{const t=ev.target.closest('button');if(t)vai(t.dataset.i);}};vai('mamma');</script></body></html>'''
open(G+'bozza-grazie-eventi.html','w').write(h);print(len(h)//1024,'KB')

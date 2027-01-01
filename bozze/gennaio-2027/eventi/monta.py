import json,re
B='/home/claude/bozza/';P='/home/claude/sito/keikcanvas/project/Eventi.dc.html'
import subprocess
o=subprocess.run(['git','-C','/home/claude/sito','show','998608d:keikcanvas/project/Eventi.dc.html'],capture_output=True,text=True,check=True).stdout
ids={k:v[0] for k,v in json.load(open('/tmp/ids.json')).items()}
fill=lambda t:re.sub(r'@@(\w+)@@',lambda m:ids[m[1]],t)
css=open(B+'style.css').read();body=fill(open(B+'body.html').read());code=fill(open(B+'code.js').read())
o=o.replace('<title>Eventi a Modena del mese · KEIK Via Canalino</title>','<title>Eventi a Modena, gennaio 2027 · KEIK Via Canalino</title>')
o=re.sub(r'(<meta name="description" content=")[^"]*','\\1Torneo di Sushi Go!, colazioni a tema, laboratorio per bambini e apericena con delitto: gli eventi di gennaio 2027 da KEIK, nel centro di Modena.',o,count=1)
# titoli maiuscoli Big Shoulders solo dove il carattere e' quello (fascia Passaporto)
o=o.replace('h1,h2{text-transform:uppercase;','h2[style*="Big Shoulders"]{text-transform:uppercase;')
o=o.replace('</style>\n</helmet>',css+'</style>\n</helmet>')
priv=o[o.index('<!-- FESTE PRIVATE -->'):o.index('</main>')]
priv=priv.replace("font-family: 'Big Shoulders Display', sans-serif; font-weight: 700; ","").replace('padding: 0 0 104px','padding: 88px 0 92px').replace('<p style="margin: 0; font-family: \'Space Mono\', monospace; font-size: 12px; letter-spacing: 0.18em; color: #E9C6E6">VOLO PRIVATO</p>\n','')
priv=re.sub(r'font-size: clamp\((37|41)px[^)]*\)','font-size: clamp(30px, 3.8vw, 46px)',priv)
priv=priv[priv.index('<!-- DOVE -->'):]
_ig='<a href="https://www.instagram.com/keikmodena/" style="display: inline-flex; align-items: center; gap: 10px; background: #FFFFFF; color: #2A0830;'
assert priv.count(_ig)==1
priv=priv.replace(_ig,'<div class="g-fin"><a class="g-fin1" href="#rotta" style="min-height: 60px">Scegli l’evento</a>'+_ig.replace('background: #FFFFFF; color: #2A0830;','color: #FFFFFF; box-shadow: inset 0 0 0 2px rgba(255,255,255,.5);')).replace('Seguici su Instagram</a>','Seguici su Instagram</a></div>')
priv=priv.replace('Annunciamo ogni evento su Instagram e a chi ha il Passaporto Fidelity, prima che finiscano i posti.','Scegli la tua tappa di gennaio e prenota. Le prossime le annunciamo su Instagram.')
o=o[:o.index('<main id="contenuto">')]+body+priv+o[o.index('</main>'):]
o=o.replace('<a href="#rituali" style="color: #F3E6F2; text-decoration: none">Il drink del mese</a>','<a href="#rotta" style="color: #F3E6F2; text-decoration: none">Le fermate</a>')
o=o.replace('<a href="#partenze" style="display: inline-flex; align-items: center; background: #FFFFFF; color: #2A0830; text-decoration: none; font-weight: 600','<a href="#checkin" style="display: inline-flex; align-items: center; background: #FFFFFF; color: #2A0830; text-decoration: none; font-weight: 600')
i=o.index('class Component extends DCLogic');j=o.index('</script>',i);o=o[:i]+code+o[j:]
o=o.replace('<a href="#partenze" style="color: #F3E6F2; text-decoration: none">Prossime partenze</a>','<a href="#viaggio" style="color: #F3E6F2; text-decoration: none">Viaggia col gusto</a>').replace('<a href="#partenze" style="display: inline-flex; align-items: center; background: #FFFFFF; color: #2A0830; text-decoration: none; font-weight: 600; font-size: 16px','<a id="bar-a" data-ev="{{barEv}}" href="{{barHref}}" style="display: inline-flex; align-items: center; background: #FFFFFF; color: #2A0830; text-decoration: none; font-weight: 600; font-size: 16px').replace('href="#partenze"','href="#rotta"').replace('href="#checkin"','href="#rotta"').replace('<a href="#privati" style="color: #F3E6F2; text-decoration: none">Feste private</a>','<a href="#video" style="color: #F3E6F2; text-decoration: none">Il video</a>')
import re as _r
o=_r.sub(r'(<div class="e-sticky".*?)<a href="#\w+"',r'\1<a id="bar-a" data-ev="{{barEv}}" href="{{barHref}}"',o,count=1,flags=_r.S)
assert 'id="bar-a"' in o and '#privati' not in o
open(P,'w').write(o)

# Sito keik.it: manuale del progetto

Questo ramo (`sorgente`) contiene **tutto il necessario per modificare il sito keik.it**: i testi e le pagine, le foto, le traduzioni, gli strumenti per costruire il sito e le istruzioni per pubblicarlo. Chi lavora sul sito (Elena o Claude) parte sempre da qui.

## Come è fatto

| Ramo GitHub | Cosa contiene | Dove va |
|---|---|---|
| `sorgente` | Le pagine da modificare, foto, traduzioni, strumenti | Solo qui (è il "laboratorio") |
| `main` | Il sito costruito, versione anteprima (noindex) | https://staffquest-cf.github.io/keik-sito/ |
| `keik-it` | Il sito costruito, versione definitiva (Analytics, Clarity, banner iubenda, rimandi) | https://keik.it (FastComet lo scarica da solo ogni 5 minuti) |

Repository: `staffquest-cf/keik-sito` (pubblico).

## Regole del sito (da rispettare sempre)

- Una modifica alla volta; dire sempre quali file cambiano.
- Ogni testo esiste sia nel template sia nei dati dello script: cambiarlo in tutti e due.
- Ogni testo nuovo va tradotto in `site-build/dict_all.json` (formato `"testo italiano": ["inglese", "spagnolo", "francese"]`).
- Se manca un'informazione, chiederla a Elena: mai inventare prezzi, orari, ingredienti.
- KEIK non è una "bakery" e non fa bubble tea. Il sito accompagna un soft rebrand verso bistrot/ristorante, non bar-pasticceria.
- Orari (dal 30/11/2026): da domenica a mercoledì 10–20, giovedì, venerdì e sabato 10–22. Cucina fino alle 19:30, giovedì, venerdì e sabato fino alle 21:30. Giovedì, venerdì e sabato dalle 19:00 c'è il menu cena KEIK by Night. Gli orari sono anche in `site-build/restaurant_ld.json` (Google), in `Contatti.dc.html` (funzione `late`) e in Brady (`brady-keik.txt`, `brady-istruzioni.txt`, risposta di base in `brady.js`).
- Non scrivere mai "niente coperto" (in futuro potrebbe esserci).
- Il panino del giorno dopo il Ringraziamento: mai la parola "avanzi".
- L'asterisco `*` sui piatti = "prodotto surgelato all'origine".
- Senza glutine: sempre la nota "può contenere tracce, non adatto ai celiaci".
- Nella pagina "Verifiche ancora necessarie" non toccare niente.
- Capitano Brady (chat per i QR dei poster e pulsante galleggiante "Chiedi a Brady" solo nella home, classe `k-brady` in `Main.dc.html`): vedi `BRADY.md`. I suoi file si cambiano solo in `brady/`, mai direttamente su FastComet. Ogni volta che cambia la pagina Eventi, aggiornare anche `brady/sito/dati/eventi.json` (e, se serve, `brady/solo-keikit/dati/privato/crispy-gusti.json`).
- `brady.html` su keik.it riceve da `pubprod.sh` (con `deploy/brady-head.py`) gli stessi script iubenda + Analytics/Clarity delle altre pagine; il `noindex, nofollow` resta. Il pulsante "Chiedi al Capitano Brady" non va messo nella pagina Eventi.
- Il file `brady-config.php` (chiave API) sta su FastComet **fuori** da `public_html` (`/home/keikbake/`): non va mai su GitHub, non va sovrascritto.
- Font: Montserrat, Big Shoulders Display, Space Mono, Caveat (ospitati sul sito). Mermaid e Local Brewery non hanno licenza web: non usarli.

## Cartelle

- `keikcanvas/project/*.dc.html`: **le pagine** (una per pagina del sito). Qui si fanno le modifiche.
- `blobs/`: foto originali, chiamate dalle pagine come `/_blob/<codice>`.
- `imgcache/`: versioni leggere delle foto (`<codice>-480.webp`, `-960.webp`) + `manifest.json` con larghezza e altezza.
- `og/`: immagini di anteprima per i social.
- `site-build/build.py`: costruisce il sito. `prerender.js`: scrive l'HTML finale (per Google). `dict_all.json`: traduzioni. `restaurant_ld.json`: dati del ristorante per Google (orari, premi...). `prod_extra/`: file solo per keik.it (`.htaccess` con i rimandi da Shopify, `robots.txt`, `sitemap.xml`, `llms.txt`).
- `brady/`: il Capitano Brady. `brady/sito/` va in anteprima e su keik.it (pagina `brady.html`, script, foto, `dati/eventi.json`); `brady/solo-keikit/` va solo su keik.it (ponte `api/brady.php`, `dati/privato/` bloccata al web). Istruzioni in `BRADY.md`.
- `deploy/aggiorna-keik.sh`: lo script che gira su FastComet (cron ogni 5 minuti). Copia il ramo `keik-it` in `public_html` con `rsync --delete`: tutto ciò che non è nel ramo (e non è nella lista KEEP) viene cancellato dal server. Per questo ogni file del sito, Brady compreso, deve stare nel laboratorio.
: lo script che gira su FastComet (cron ogni 5 minuti).
- `prepara.sh`, `costruisci.sh`, `pubprod.sh`: comandi di lavoro (sotto).

## Come si lavora (per Claude)

1. **Inizio sessione:** clona il ramo `sorgente`, poi `bash prepara.sh` (scarica `main` in `site-build/dist` e `keik-it` in `keikit`, installa gli strumenti).
2. **Modifica** i file in `keikcanvas/project/` (e `dict_all.json` per le traduzioni).
3. **Anteprima:** `bash costruisci.sh`, controlla le pagine (Playwright, con `p.clock.setFixedTime` per provare date diverse), poi nel ramo `main` (`site-build/dist`): `git add -A && git commit && git push`.
4. **Online su keik.it:** `bash pubprod.sh "messaggio"` (ricostruisce la versione definitiva e la pubblica su `keik-it`; FastComet la prende entro 5 minuti). Farlo **dopo** il commit su `main`.
5. **Salva il laboratorio:** commit e push del ramo `sorgente`, così la prossima sessione riparte da qui.
6. Le foto nuove: originale in `blobs/<codice>.jpg`, versioni in `imgcache/`, riga in `imgcache/manifest.json`.

## Dati utili

- Indirizzo principale: **https://keik.it** (senza www; www e http rimandano qui).
- Hosting: FastComet, server `s13610.fra1.stableserver.net`, IP `192.250.229.195`, utente cPanel `keikbake`, cartella `public_html`. DNS gestito nel Zone Editor di FastComet (nameserver ns1/ns2.de1.fcomet.com). Dominio registrato su VHosting. Email @keik.it su FastComet (MX: non toccare).
- Eventi per Google Analytics (`site-build/kk-track.js`, partono solo su keik.it dopo il consenso): `prenota_apri_modulo`, `prenota_click`, `modulo_esterno_click`, `whatsapp_click`, `telefono_click`, `indicazioni_click`, `buono_regalo_click`, `passaporto_click`, `brady_apri`, `brady_messaggio`, `brady_carta_imbarco`. Prova con `?kkdebug` (li scrive nella console). In GA la proprietà raccoglie anche la pagina Google degli annunci (host `business.google.com`): per il solo sito filtrare "Nome host = keik.it".
- Pixel di Meta (ID 1066522540533719, lo stesso che usava Shopify): in `site-build/build.py`, solo su keik.it e solo dopo il consenso iubenda ai cookie di marketing (finalità 5; il servizio "pixel di Meta" è nella policy iubenda). Anche in brady.html tramite `deploy/brady-head.py`. Gli eventi di `kk-track.js` vanno anche a Meta: prenota_apri_modulo/modulo_esterno_click → Schedule, whatsapp/telefono → Contact, indicazioni → FindLocation, buono_regalo → InitiateCheckout, brady_carta_imbarco → Lead. Il pixel "KEIK PIENISSIMO" è di Pienissimo (dentro il modulo), non è nel nostro codice.
- Google Analytics: `G-8TJZ0BY97T` · Microsoft Clarity: `z4auk6y1db` (partono solo su keik.it e solo dopo il consenso ai cookie di misurazione).
- iubenda: siteId 418012, cookiePolicyId 680124. Google Maps si carica con il consenso "Esperienza" o al clic.
- Moduli Pienissimo: `https://forms.pienissimo.pro/?hashform=pw2h42fpguiftebdugzkzw6g3ce2zowg&id=<ID>` · generale (tutto il sito) `vLZP8Y` · KEIK by Night (solo la pagina bynight) `MbjDTW` · Aperitivo in lingua `58ayJR` · Friendsgiving `QLRP7p` · panino del giorno dopo `ULHn9C`.
- Iscrizione al Passaporto del Gusto (fidelity Pienissimo), indirizzo completo: `https://pw2h42fpguiftebdugzkzw6g3ce2zowg.fidelity.pienissimo.pro/?id=1`. Non usare più lo shortlink `pro.pns.sm/y82wkxt` (stesso rischio Imunify dei link brevi). In `kk-track.js` i clic su questo indirizzo contano come `passaporto_click`.
- Buoni regalo: Gift Up. Clienti: Pienissimo. WhatsApp: 353 4732354. Telefono: 059 8396468.
- Search Console: proprietà Dominio `keik.it` (verificata con TXT), sitemap inviata.

## Da fare / in sospeso

- Orari speciali 16–22 novembre 2026 (come la settimana 9–15): popup in home e banner in Prenota (funzione `osRows` in `Main.dc.html` e `Prenota.dc.html`) spariscono da soli dopo sabato 21; il Crispy di venerdì 20 è 17–20 (6° elemento `'20:00'` nell'elenco `fridays` di `Eventi.dc.html`). Dopo il 22/11 si può togliere il codice (la riga "ORARI SPECIALI" di Brady è già stata tolta il 30/11). Per un avviso futuro basta cambiare le righe di `osRows` (date, testi) e aggiungere le traduzioni. Il prerender imposta `window.__KK_PRERENDER__`: gli avvisi temporanei non finiscono nell'HTML per Google.
- Eventi: dal 1/12/2026 `eventi.html` è dicembre (Natale di Caracas 12, Cookie Lab in English 14, Aperitivo creativo con Pensieri a Colori 17, Ugly Sweater Party 18, Ponche Crema drink del mese); novembre è archiviato in `EventiNovembre.dc.html` → `eventi-novembre.html` (noindex, rimanda a eventi.html). In `build.py`: `EV_SWITCH` = data del cambio mese, `EV_PREV` = archivio del mese prima, `EV_ARCHIVI` = archivi con la loro data. Per gennaio: copiare `Eventi.dc.html` in `EventiDicembre.dc.html`, aggiungerlo a `PAGES`, `EV_ARCHIVI` e `robots.txt`, poi rifare `Eventi.dc.html` e `brady/sito/dati/eventi.json`. Dal 19/12 il cartellino dice "Gennaio 2027": entro fine dicembre serve la pagina di gennaio.
- Eventi di dicembre: manca l'orario del Cookie Lab (`COOKIE_ORA` in `Eventi.dc.html` e `quando`/`dettagli` del cookielab in `eventi.json`); il 12 e il 18 usano il modulo generale `vLZP8Y`. Gli eventi senza modulo hanno in `eventi.json` il campo `prenotazione` (Brady lo usa al posto di "non si prenota"); gli eventi prenotabili da Brady ora si calcolano da `eventi.json` (quelli con `modulo`, più festa e tavolo).
- Dopo novembre togliere la riga Merenda Social Club dalla home (ancora da fare).
- SSL keik.it (Let's Encrypt con AutoSSL): il certificato attuale scade il 26/11/2026. Il 3/11 è stato tolto dal Zone Editor il record AAAA di keik.it che puntava ancora a Shopify (bloccava il rinnovo e mandava su Shopify chi si collega in IPv6); ora keik.it, www e mail superano il controllo. Sempre il 3/11 cpanel, webmail, ftp, whm, webdisk, cpcalendars, cpcontacts sono stati rimessi su `192.250.229.195` (`app.keik.it` punta ancora a Shopify, lasciato com'è). Verso il 20/11 controllare che il certificato nuovo sia installato (cPanel → SSL/TLS Status).
- Fra 2–3 settimane dalla migrazione (27/10/2026): togliere il dominio da Shopify, chiudere il piano, cancellare `public_html-backup-2026-10-27` su FastComet.
- Brady: aggiungere su iubenda il fornitore Anthropic (assistente informativo sul sito).
- Domande aperte per Elena: prezzo delle sole patatine Crispy.
- Idee: sezione "Torte e box" nella pagina Pomeriggio; pagine statiche in inglese; FAQ/schema nelle pagine dei momenti.

## KEIK by Night (in preparazione)
- La pagina `bynight.html` e la nuova voce di menu sono nel ramo `sorgente-bynight`, non qui: leggere il MANUALE di quel ramo. Finché Elena non decide il lancio, la pagina Aperitivo resta online e su Google; al lancio si unisce il ramo e si reindirizza `aperitivo.html` su `bynight.html`.

## Passaporto del Gusto
- Dal 23/11/2026 in fondo a ogni pagina (prima della mappa del sito) c'è la fascia di iscrizione "Fai il Passaporto del Gusto" (blocco `<!-- KK-PASSAPORTO -->`, bottone Iscriviti verso Pienissimo). Non c'è in home, che ha la sua sezione `#passaporto`. Ogni pagina nuova deve averla (copiarla da un'altra pagina).
- Ci si iscrive "al tavolo o online" (non "al bancone"); il premio (omaggio) si chiede al tavolo o alla cassa. Le miglia valgono "dal brunch alla cena". Il passaporto fisico (timbri degli eventi) si chiede alla cassa.
- Dal 23/11/2026 la fidelity NON prevede più sconti né 2x1: con le miglia si ricevono solo omaggi. Non scrivere mai "sconti", "2x1" o "tessera" per il Passaporto.
- Dal 27/11/2026 è online la pagina dei premi `passaporto-del-gusto.html` (`Passaporto.dc.html`), collegata da fascia (bottone "Scopri i premi"), home, FAQ, mappa del sito, sitemap.xml e llms.txt. I premi sono quelli della fidelity "CLIENTI KEIK" (id 1) su Pienissimo: spilla 30, Il Turista 120, box cupcake 160, Brunch Traveler 180, borraccia 250, felpa 350 (id premio 61–66); i vecchi sconti/2x1 sono disattivati. Se cambiano i premi, aggiornare insieme Pienissimo, la pagina (`prizeDefs` e FAQ), home, FAQ, Brady e llms.txt. Le miglia si azzerano il 31/08 (regola Pienissimo).

## Antivirus del server (Imunify360): mai link brevi `pnssm.pro`
- Il 5/11 (menu-tavolo.html) e il 17 e 19/11 (menu.html) Imunify360 ha «ripulito» la pagina tagliando un blocco di codice dal primo all'ultimo link `https://pnssm.pro/a16isyw` (motivo: SMW-INJ-CLOUDAV-js.tool.remote). La pagina restava col modello grezzo (`{{exitSecond}}`, popup di Brady's Quest che non si chiude). Il server ricopia i file solo quando cambia il ramo keik-it, quindi la copia rotta restava online.
- Dal 19/11 il sito usa solo l'indirizzo completo `https://forms.pienissimo.pro/?hashform=pw2h42fpguiftebdugzkzw6g3ce2zowg&id=vLZP8Y` (dal 21/11; `MbjDTW` è il modulo serale di KEIK by Night e va SOLO nella pagina bynight) (negli attributi href con `&amp;`). Non usare più link brevi pnssm.pro.
- Se una pagina online sembra rotta: cPanel → Imunify360 → Malware Scanner (elenco «Cleaned») e confrontare la dimensione del file online con quella del ramo keik-it.

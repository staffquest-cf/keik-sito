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
- Orari (dal 15/12/2026): lunedì–mercoledì 10–20, giovedì e venerdì 10–22, sabato 9–22, domenica 9–20. La cucina apre con il locale (sabato e domenica alle 9) e chiude alle 19:30, giovedì, venerdì e sabato alle 21:30. Giovedì, venerdì e sabato dalle 19:00 c'è il menu cena KEIK by Night. Nei testi del sito la formula è «dalle 10 (il sabato e la domenica dalle 9)» o, in breve, «sab e dom dalle 9». Gli orari sono anche in `site-build/restaurant_ld.json` (Google), in `llms.txt`, in `Contatti.dc.html` (funzioni `late` e `early`) e in Brady (`brady-keik.txt`, `brady-istruzioni.txt`, risposta di base in `brady.js`). (Prima, dal 30/11/2026, si apriva alle 10 tutti i giorni.)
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
- Moduli Pienissimo: `https://forms.pienissimo.pro/?hashform=pw2h42fpguiftebdugzkzw6g3ce2zowg&id=<ID>` · generale (tutto il sito) `vLZP8Y` · KEIK by Night (solo la pagina bynight) `MbjDTW` · Aperitivo in lingua `58ayJR` · Friendsgiving `QLRP7p` · panino del giorno dopo `ULHn9C` · Natale a Caracas `L3CL2J` · Ugly Sweater Party 2026 `omHSVS` · GOOGLE ADS – SEARCH (solo `prenota-google.html`) `3pfsd8`.
- Iscrizione al Passaporto Fidelity (fidelity Pienissimo), indirizzo completo: `https://pw2h42fpguiftebdugzkzw6g3ce2zowg.fidelity.pienissimo.pro/?id=1`. Non usare più lo shortlink `pro.pns.sm/y82wkxt` (stesso rischio Imunify dei link brevi). In `kk-track.js` i clic su questo indirizzo contano come `passaporto_click`.
- Buoni regalo: Gift Up. Clienti: Pienissimo. WhatsApp: 353 4732354. Telefono: 059 8396468.
- Search Console: proprietà Dominio `keik.it` (verificata con TXT), sitemap inviata.

- Attenzione (8/12/2026): se il prerender fallisce (errore Playwright «Executable doesn't exist»), `pubprod.sh` pubblica pagine senza prerender (molto più piccole, ~11.000 righe in meno nel commit). Causa: il Playwright installato da `npm install` in `site-build`. Ora `prepara.sh` lo toglie e `pubprod.sh` usa quello del computer (`NODE_PATH`). Dopo ogni pubblicazione controllare che il commit di keik-it non abbia migliaia di righe tolte.

- Caratteri di riserva dei titoli (15/12/2026, `build.py`, `_BSD_FB`): «KK BSD A» (Arial/Helvetica/Liberation, size-adjust 64%) e «KK BSD R» (Roboto, 70%) vengono aggiunti dopo «Big Shoulders Display» in tutte le pagine. Mentre arriva Big Shoulders i titoli occupano le stesse righe e la pagina non «salta» (CLS con carattere in ritardo: Brunch da 0,134 a 0,004, Contatti da 0,208 a 0,010). Valori scelti provando 12 pagine; se cambia il carattere dei titoli, rifare la prova.
- Sitemap: quando una pagina cambia, aggiornare la sua data `<lastmod>` in `prod_extra/sitemap.xml` (il 15/12/2026 tutte le date sono state portate al 15/12).

## Da fare / in sospeso

- Orari speciali: dall'8/12/2026 popup in home e banner in Prenota (funzione `osRows` in `Main.dc.html` e `Prenota.dc.html`) avvisano che mercoledì 9 dicembre si è aperti 10–16 (cucina fino alle 15:30) e che da giovedì 10 c'è l'orario regolare; spariscono da soli da giovedì 10. La riga "ORARI SPECIALI" in `brady-keik.txt` è stata tolta il 15/12. (Prima c'erano gli orari speciali 16–22 novembre.) Per un avviso futuro basta cambiare le righe di `osRows` (date, testi) e aggiungere le traduzioni. Il prerender imposta `window.__KK_PRERENDER__`: gli avvisi temporanei non finiscono nell'HTML per Google.
- Eventi: dal 1/12/2026 `eventi.html` è dicembre (Natale di Caracas 12, Cookie Lab in English 14, Aperitivo creativo con Pensieri a Colori 17, Ugly Sweater Party 18, Ponche Crema drink del mese); novembre è archiviato in `EventiNovembre.dc.html` → `eventi-novembre.html` (noindex, rimanda a eventi.html). In `build.py`: `EV_SWITCH` = data del cambio mese, `EV_PREV` = archivio del mese prima, `EV_ARCHIVI` = archivi con la loro data. Per gennaio: copiare `Eventi.dc.html` in `EventiDicembre.dc.html`, aggiungerlo a `PAGES`, `EV_ARCHIVI` e `robots.txt`, poi rifare `Eventi.dc.html` e `brady/sito/dati/eventi.json`. Dal 19/12 il cartellino dice "Gennaio 2027": entro fine dicembre serve la pagina di gennaio.
- Eventi di dicembre: il Cookie Lab (14/12) non ha orario sul sito perché si prenota direttamente con Wonder English (decisione di Elena), con il loro Google Modulo (`FORM_COOKIE`, indirizzo completo docs.google.com, si apre come link; in `eventi.json` è il `modulo` del cookielab); moduli dedicati: Natale di Caracas `L3CL2J` (form 3656, solo 12/12 19:00–20:45), Ugly Sweater Party 2026 `omHSVS` (form 3657, solo 18/12 18:00–20:45). Gli eventi senza modulo hanno in `eventi.json` il campo `prenotazione` (Brady lo usa al posto di "non si prenota"); gli eventi prenotabili da Brady ora si calcolano da `eventi.json` (quelli con `modulo`, più festa e tavolo).
- Home (15/12/2026): tolta la riga Merenda Social Club dal momento Pomeriggio; titolo per Google «KEIK Modena · Brunch, pranzo e cena in centro» (prima «…aperitivo dalle 10», non parlava della cena e dal 15/12 sabato e domenica si apre alle 9) e «cena» aggiunta nella descrizione. Traduzioni in `dict_all.json`.
- SSL keik.it (Let's Encrypt con AutoSSL): il certificato attuale scade il 26/11/2026. Il 3/11 è stato tolto dal Zone Editor il record AAAA di keik.it che puntava ancora a Shopify (bloccava il rinnovo e mandava su Shopify chi si collega in IPv6); ora keik.it, www e mail superano il controllo. Sempre il 3/11 cpanel, webmail, ftp, whm, webdisk, cpcalendars, cpcontacts sono stati rimessi su `192.250.229.195` (`app.keik.it` punta ancora a Shopify, lasciato com'è). Verso il 20/11 controllare che il certificato nuovo sia installato (cPanel → SSL/TLS Status).
- Fra 2–3 settimane dalla migrazione (27/10/2026): togliere il dominio da Shopify, chiudere il piano, cancellare `public_html-backup-2026-10-27` su FastComet.
- Brady: aggiungere su iubenda il fornitore Anthropic (assistente informativo sul sito).
- Domande aperte per Elena: prezzo delle sole patatine Crispy.
- Orari del weekend (15/12/2026): Elena ha aggiornato la scheda Google Business e i moduli Pienissimo (sabato e domenica dalle 9). Fatto.
- Idee: sezione "Torte e box" nella pagina Pomeriggio; pagine statiche in inglese; FAQ/schema nelle pagine dei momenti.

## Pagina Brunch e SEO (15/12/2026)
- `Brunch.dc.html`: titolo «Brunch a Modena in centro, anche sabato e domenica · KEIK», descrizione nuova, blocco `#weekend` «Il brunch del weekend in centro a Modena» (prima di «Perché da KEIK»): sabato e domenica dalle 9, prenotazione consigliata, senza prenotazione lista d’attesa; piatti consigliati da Elena: NYC bacon & eggs (best seller), Osaka pancakes e Los Roques benedict (per scoprire gusti nuovi); cani benvenuti (indicarlo nella prenotazione), due seggiolini per bambini.
- Domande: 8 (nuove: weekend, cane, seggiolini; «Serve prenotare?» con la lista d’attesa). Le domande sono anche nei dati strutturati `FAQPage` in `<helmet>`, insieme al `Menu` brunch con i prezzi: se cambia una domanda o un prezzo, aggiornare `faqData`, i dati strutturati e le traduzioni.
- Obiettivo: ricerche «brunch modena», «brunch modena domenica», «dove fare brunch a modena» (Search Console, dicembre 2026: «brunch modena» 1.055 impressioni, posizione 5,6). Ricontrollare a metà gennaio.
- Le stesse informazioni (weekend, cani, seggiolini, piatti consigliati) sono in Brady (`brady-keik.txt`, sezione PRENOTAZIONI).

## Menu inverno 2026 (online dal 2/12/2026)
- Il menu del sito (`Menu.dc.html`, dati `D(...)`) segue il menu stampato «PRIMA - INVERNO MENU 2026 - V3» di Elena: Kevin e Carlitos un solo formato a 13,90 € (potato bun, 150 g di manzo), Apple pie (USA) e Cheesecake basca (Spagna, `ESP`) a 7,00 €, niente Cupcake Peanut, allergeni come sul cartaceo. Gli stessi prezzi/allergeni sono anche in `Main.dc.html` (burger), `Pranzo.dc.html`, `Vegano.dc.html` (`MENU`) e `Merenda.dc.html` (dolci). Con la Spagna i paesi del menu sono 13 («13 paesi» in Menu e home).
- Popup «Gioca a Brady’s Quest» nel Menu (`showExit` in `Menu.dc.html`): dal 15/12/2026 (decisione di Elena, dopo l'audit con Clarity: la «×» era l'elemento più toccato e il popup fermava anche chi toccava Prenota) compare SOLO quando si lascia il sito: tasto indietro se la pagina prima non era di keik.it, mouse verso la barra in alto sul computer, e al tavolo (`menu-tavolo`) dopo 30 secondi. Non compare più sui link interni (Prenota, Eventi, Brunch...).
- Velocità del Menu (15/12/2026): con utenti reali la risposta ai tocchi era 264 ms (Google, INP; soglia 200). Causa: a ogni tocco il motore (`keik-dc.js`) ricostruisce tutta la pagina (~185 KB). Ora il Menu (e `menu-tavolo`) imposta `this.renderDopoTocco = true` in `componentDidMount`: dopo un tocco il browser mostra subito il pulsante premuto (classe `kk-tocco`, stile in `Menu.dc.html`) e ridisegna la pagina subito dopo. Con telefono simulato 4 volte più lento: da 136–224 ms a 32–104 ms. Le altre pagine funzionano come prima (non hanno `renderDopoTocco`); si può attivare anche su altre pagine pesanti.
- Accessibilità del Menu (15/12/2026): i pallini della barra delle categorie (`.m-dot`) hanno un’area toccabile di almeno 24×24 px (il pallino visibile resta di 12 px, stessa posizione); il link verso Vegano è «Leggi di più su glutine e celiachia» (prima «Leggi di più», segnalato da PageSpeed come link non descrittivo).
- Foto di Apple pie e Cheesecake basca: originali di Elena scontornate, tela 840×420 (varianti 240/420/840).
- Se cambia il menu stampato: confrontare piatto per piatto prezzi, descrizioni e allergeni e aggiornare tutte le pagine sopra (e le traduzioni).

## Pagina per gli annunci Google (`prenota-google.html`, dal 2/12/2026)
- Pagina `keikcanvas/project/PrenotaGoogle.dc.html` (copia di Prenota): è la pagina di arrivo della campagna Google Ads «KEIK Search». `noindex, nofollow`, non va in sitemap né nei menu del sito.
- Modulo Pienissimo dedicato «GOOGLE ADS – SEARCH» `id=3pfsd8` (creato da Elena il 2/12/2026): va usato SOLO in questa pagina, così in Pienissimo le prenotazioni della Search restano separate da quelle di Maps («ALL DAY LONG – GOOGLE» `XhFpnh`, collegato alla scheda Google) e dal resto del sito (`vLZP8Y`).
- Il link dell'annuncio sceglie il momento: `?m=brunch` | `pranzo` | `merenda` | `vegano` (codice in `componentDidMount`). Momenti: Brunch, Pranzo, Pomeriggio, Vegano, Gruppo o festa (niente aperitivo: la sera ha `bynight.html` e il suo modulo).
- In Google Analytics gli eventi di questa pagina hanno `pagina = prenota-google`.

## KEIK by Night (pagina `bynight.html`, online dal 1/12/2026)
- Pagina `keikcanvas/project/ByNight.dc.html`, stile «notte al neon», logo orizzontale in `imgcache/keik-by-night-oriz-*.webp`. Il ramo `sorgente-bynight` è stato unito in `sorgente` il 1/12/2026: da ora si lavora solo in `sorgente`.
- Voce di menu «KEIK by Night» al posto di «Aperitivo» in tutte le pagine; nella mappa del sito (footer) «KEIK by Night» al posto di «Aperitivo e Il Turista». La pagina Aperitivo resta nel laboratorio ma su keik.it `aperitivo.html` (e i vecchi link Shopify `/pages/aperitivo…`) rimanda con 301 a `bynight.html` (`site-build/prod_extra/.htaccess`).
- Menu cena (scelte di Elena, 30/11–1/12/2026): burger della stagione Seoul After Dark 15,90 € (pollo glassato YangNyeom, iceberg, cetriolini, sesamo, cipollotto, velo di maionese) e Zermatt 17,90 € (manzo, raclette, cipolla caramellata, speck croccante, senape dolce, niente cetriolini). Il Beirut burrito è tolto per ora (vegano resta Hummus & Falafel). Sopra le schede c’è la fascia «Tutti i nostri burger e burrito sono accompagnati da patatine crispy» (classe `bn-fries-banner`).
- Foto: burger e cesti da condividere sono scontornati (WebP trasparenti, classe `bn-cut`, `bn-cut-burger` per i burger con il bollino «Burger della stagione»); banner con la foto del brindisi nel dehors. Nel tagliere World Tour niente foto degli assaggi, solo testo (3 tostones).
- Passaporto Fidelity: il World Tour con drink costa 12,90 € con il Passaporto Fidelity invece di 14,90 €. È un’eccezione voluta da Elena (confermata il 1/12/2026) alla regola «niente sconti»: vale solo per il World Tour. Nel riquadro Passaporto della pagina ci sono «Iscriviti al Passaporto» (link completo, mai lo shortlink) e «Scopri i premi»; la fascia standard `KK-PASSAPORTO` qui non c’è perché la pagina ha già il suo riquadro.
- Prenotazione serale: carta d'imbarco `#prenota` con il modulo Pienissimo dentro la pagina (in «Info e prenotazioni»); tutti i pulsanti «Prenota» della pagina la aprono. Il modulo è `id=MbjDTW`, il modulo serale dedicato (confermato da Elena il 21/11/2026: va usato SOLO in questa pagina; il resto del sito usa il generale `vLZP8Y`). Per cambiarlo: due punti di `ByNight.dc.html`, `pnsSrc` nel codice e il link «Aprilo in una nuova pagina». Niente turni: si sceglie la fascia oraria nel modulo.
- Video d'apertura (4 s, `blobs/6a2e549540d9ab30353261cb1b8436a2.mp4`, fatto da Elena): parte dentro il riquadro della foto principale e poi sfuma nella foto (`introCls`/`introDone` in `ByNight.dc.html`). Con animazioni ridotte o riproduzione automatica bloccata si vede subito la foto. Elena ha deciso: il video si vede solo fino al 2 dicembre 2026 compreso (`videoOn` in `ByNight.dc.html`), poi sparisce da solo e resta la foto. Dopo il 3/12 si possono togliere il blocco `bn-intro`, il suo codice e il file del video.
- Modulo Pienissimo «🌙KK - KEIK BY NIGHT» (id_form 3458): gio–sab 19:00–21:00 ogni 15 minuti, sabato max 9 persone per fascia, conferma a mano. Chiuso 24–25/12 e 31/12–1/1. Anche i 13 moduli «All day long» attivi hanno chiusura il 25/12 e l’1/1 e apertura fino alle 14:45 (o 14:30 dove le fasce sono ogni 30 minuti) il 24 e il 31/12.
- Traduzioni EN/ES/FR della pagina fatte il 1/12/2026 (in `dict_all.json`; nomi di piatti e drink restano uguali). Le lettere dei gate A, B, C hanno `data-notr` (altrimenti «A» diventa «TO»); «Burger» non va nel dizionario (in spagnolo «Hamburguesa» non entra nel bollino). Se cambia un testo della pagina, aggiornare anche la sua traduzione.
- Menu della sera (dal 2/12/2026): pagina `MenuNight.dc.html` → `menu-bynight.html`, con i colori del menu cartaceo «Menu Inverno 2026» (crema, blu notte, cartelli gialli, prezzi magenta, burger della stagione su lilla). È la pagina del QR «Menu in lingua» sul menu cartaceo (Elena cambia il QR in Canva verso https://keik.it/menu-bynight.html). Contenuti presi dal PDF di Elena: da condividere, dal mondo al tavolo, contorni + extras, drink (cocktail, «Viaggio dell’aperitivo» Il Turista +12,90 € per 2 drink, birre La Mi’, mocktail, bibite), dolci; allergeni scritti in parole, ❄ = surgelato all’origine (anche i contorni tranne i Tostones, confermato da Elena). Pollo croccante gochujang 11,90 € (il PDF diceva 10,90: Elena ha confermato 11,90). Card Brady’s Quest (gioco.keik.it) in alto. Per cambiare un piatto o un prezzo si modifica direttamente il file (scheda `mn-item`), insieme ai dati strutturati (Menu) nell’intestazione e alla traduzione in `dict_all.json`. Nella pagina bynight: voce «Menu completo» nell’intestazione, pulsante «Sfoglia il menu» nella foto iniziale e fascia «Menu completo + Brady’s Quest» prima dei drink.
- Da fare: scheda Google Business (orari giovedì 10–22, foto serali, post) e controllo in Search Console di «aperitivo modena», «apericena modena», «cena centro modena».

### SEO e AI di KEIK by Night (18/11/2026)
- Pagina: titolo «Aperitivo e cena in centro a Modena · KEIK by Night», riga «Aperitivo e cena in centro a Modena» dentro l'H1, descrizione nuova, blocco «In breve» in Info, 3 domande frequenti in più, dati strutturati (Menu con prezzi + FAQPage, collegati a `https://keik.it/#restaurant`), descrizioni delle foto, immagine social `og/bynight.jpg`.
- Già pronti per il lancio (vanno online solo unendo il ramo): giovedì aperto fino alle 22 (cucina 21:30) in tutte le pagine, in `restaurant_ld.json`, in `llms.txt` (con sezione «La sera: KEIK by Night») e per Brady; `sitemap.xml` con bynight al posto di aperitivo; redirect 301 `aperitivo.html` → `bynight.html` (anche i vecchi link Shopify `/pages/aperitivo…`); home (momento «Sera» e miniatura «Aperitivo e cena»), riga della 404 e link nel testo del Menu portano a By Night. Traduzioni EN/ES/FR dei testi cambiati nelle altre pagine già aggiunte; quelle della pagina By Night ancora da fare.
- Il giorno del lancio: aggiornare anche la scheda Google Business (orari giovedì 10–22, foto serali, post) e controllare in Search Console le ricerche «aperitivo modena», «apericena modena», «cena centro modena».

## Passaporto Fidelity (e Passaporto del Gusto)
- Dal 23/11/2026 in fondo a ogni pagina (prima della mappa del sito) c'è la fascia di iscrizione "Fai il Passaporto Fidelity" (blocco `<!-- KK-PASSAPORTO -->`, bottone Iscriviti verso Pienissimo). Non c'è in home, che ha la sua sezione `#passaporto`. Ogni pagina nuova deve averla (copiarla da un'altra pagina).
- Nomi (regola di Elena, 15/12/2026): «Passaporto Fidelity» = la fidelity su Pienissimo (promozioni, punti/miglia, omaggi). «Passaporto del Gusto» = il passaporto fisico dei timbri degli eventi. Dal 15/12/2026 tutto il sito, Brady e llms.txt usano «Passaporto Fidelity» per la fidelity; «Passaporto del Gusto» resta solo dove si parla del passaporto di carta dei timbri (home, Prenota, FAQ, pagina premi, By Night). La foto `d20ebb43…` mostra il passaporto di carta (Chillax Republic of KEIK). Nella sezione fidelity della home (`#passaporto`) dal 15/12/2026 c’è la foto della felpa premio (`8b7dfa09…`) e il titolo «Ogni visita, miglia in più.» (prima «Ogni visita è un timbro in più.»). Nella pagina premi la frase iniziale è «Ogni euro è un miglio, le miglia diventano premi.» (prima «…ogni visita un timbro»).
- Merenda Social Club (dal 15/12/2026, fino al 31/01/2027): banner `#social-club` nella pagina Pomeriggio (`Merenda.dc.html`, dopo la parte iniziale), Special Latte + Cupcake a 6,50 € solo mostrando al tavolo il Passaporto Fidelity. Prezzo riservato agli iscritti, eccezione voluta da Elena come il World Tour: mai la parola «sconto». Sparisce da solo dal 1/02/2027 (`mscOn` in `renderVals`); dopo si può togliere il blocco.
- Ci si iscrive "al tavolo o online" (non "al bancone"); il premio (omaggio) si chiede al tavolo o alla cassa. Le miglia valgono "dal brunch alla cena". Il Passaporto del Gusto (di carta, timbri degli eventi) si chiede alla cassa.
- Dal 23/11/2026 la fidelity NON prevede più sconti né 2x1: con le miglia si ricevono solo omaggi. Non scrivere mai "sconti", "2x1" o "tessera" per il Passaporto.
- Dal 27/11/2026 è online la pagina dei premi `passaporto-fidelity.html` (fino al 15/12/2026 `passaporto-del-gusto.html`, che ora rimanda con 301 in `prod_extra/.htaccess`; immagine social `og/passaporto-fidelity.jpg`) (`Passaporto.dc.html`), collegata da fascia (bottone "Scopri i premi"), home, FAQ, mappa del sito, sitemap.xml e llms.txt. I premi sono quelli della fidelity "CLIENTI KEIK" (id 1) su Pienissimo: spilla 30, Il Turista 120, box cupcake 160, Brunch Traveler 180, borraccia 250, felpa 350 (id premio 61–66); i vecchi sconti/2x1 sono disattivati. Se cambiano i premi, aggiornare insieme Pienissimo, la pagina (`prizeDefs` e FAQ), home, FAQ, Brady e llms.txt. Le miglia si azzerano il 31/08 (regola Pienissimo).

## Antivirus del server (Imunify360): mai link brevi `pnssm.pro`
- Il 5/11 (menu-tavolo.html) e il 17 e 19/11 (menu.html) Imunify360 ha «ripulito» la pagina tagliando un blocco di codice dal primo all'ultimo link `https://pnssm.pro/a16isyw` (motivo: SMW-INJ-CLOUDAV-js.tool.remote). La pagina restava col modello grezzo (`{{exitSecond}}`, popup di Brady's Quest che non si chiude). Il server ricopia i file solo quando cambia il ramo keik-it, quindi la copia rotta restava online.
- Dal 19/11 il sito usa solo l'indirizzo completo `https://forms.pienissimo.pro/?hashform=pw2h42fpguiftebdugzkzw6g3ce2zowg&id=vLZP8Y` (dal 21/11; `MbjDTW` è il modulo serale di KEIK by Night e va SOLO nella pagina bynight) (negli attributi href con `&amp;`). Non usare più link brevi pnssm.pro.
- Se una pagina online sembra rotta: cPanel → Imunify360 → Malware Scanner (elenco «Cleaned») e confrontare la dimensione del file online con quella del ramo keik-it.

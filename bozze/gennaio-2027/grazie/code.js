// Pagina di ringraziamento degli eventi. Il modulo Pienissimo la apre con ?e=<id>: senza id (o a evento passato) resta generica.
// Ogni mese: aggiornare solo EV (stessi id della pagina Eventi). g = giorni, da/a = orari, tip = consiglio dopo la prenotazione.
const EV = [
  { id: 'tagliere', no: true, t: 'Tagliere World Tour: Japan', w: 'Giovedì, venerdì e sabato dalle 19', g: ['2027-01-30'], da: '19:00', a: '22:00', s: '/_blob/@@partenza@@' },
  { id: 'chef', t: 'Little Chef: lab di decorazione biscotti', w: 'Giovedì 14 gennaio, ore 18', g: ['2027-01-14'], da: '18:00', a: '19:00', s: '/_blob/@@chef@@', no: true, dove: 'Kids & Us, viale IV Novembre 6, Modena', tip: 'Ci vediamo da Kids & Us, non da KEIK: viale IV Novembre 6. Si decorano biscotti invernali, tutto in inglese.' },
  { id: 'sushi', t: 'Torneo di Sushi Go!', w: 'Venerdì 15 e 22 gennaio, dalle 19:00', g: ['2027-01-15', '2027-01-22'], da: '19:00', a: '22:00', s: '/_blob/@@sushi@@', tip: 'Da solo o in compagnia va bene uguale: i gruppi li formiamo noi. In palio c’è una gift card KEIK da 25 €.' },
  { id: 'mamma', t: 'Colazione Una mamma per amica', w: 'Sabato 16 gennaio, 9:00⁠–⁠10:30', g: ['2027-01-16'], da: '09:00', a: '10:30', s: '/_blob/@@usa@@', tip: 'Vieni con camicia a quadri e cappellino: con la consumazione, il cupcake lo offriamo noi.' },
  { id: 'kpop', t: 'Colazione KPop Demon Hunters', w: 'Sabato 23 gennaio, 9:00⁠–⁠10:30', g: ['2027-01-23'], da: '09:00', a: '10:30', s: '/_blob/@@seoul@@', tip: 'Scalda la voce: ti aspettano la playlist, i pancake a tema e il quiz.' },
  { id: 'delitto', t: 'Delitto sul Tokyo Express', w: 'Giovedì 28 gennaio, 19:30⁠–⁠22:00', g: ['2027-01-28'], da: '19:30', a: '22:00', s: '/_blob/@@tokyo@@', tip: 'Arriva puntuale: alle 19:30 il treno parte e comincia il primo atto.' }
];
function grazie() {
  const $ = (i) => document.getElementById(i);
  if (!$('z-t')) return;
  const T = window.KEIK_T || ((x) => x);
  // Se il modulo era dentro la pagina Eventi, il ringraziamento prende tutta la finestra
  try { if (window.top !== window && window.top.location.host === location.host && /\/eventi/.test(window.top.location.pathname)) { window.top.location.href = location.href; return; } } catch (e) { /* altro sito: resta qui */ }
  const id = (location.search.match(/[?&]e=([a-z]+)/) || [])[1], now = Date.now();
  const fine = (e, d) => Date.parse(d + 'T' + e.a + ':00+01:00');
  const giorni = (e) => e.g.filter((d) => fine(e, d) > now);
  const e = EV.find((x) => x.id === id && giorni(x).length);
  if (e) {
    $('z-t').textContent = T(e.t); $('z-w').textContent = T(e.w); if (e.tip) $('z-p').textContent = T(e.tip); $('z-st').src = e.s;
    const luogo = e.dove || 'KEIK, Via Canalino 51, Modena';
    if (e.dove) { $('z-dove').textContent = e.dove; $('z-dove').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.dove); $('z-k').textContent = ''; $('z-tardi').hidden = true; }
    const quando = e.w.charAt(0).toLowerCase() + e.w.slice(1);
    $('z-inv').href = 'https://wa.me/?text=' + encodeURIComponent('Io ho prenotato, vieni con me da KEIK? ' + e.t + ', ' + quando + '. https://keik.it/eventi.html#' + e.id);
    $('z-wa').href = 'https://wa.me/393534732354?text=' + encodeURIComponent('Ciao KEIK! Ho prenotato per ' + e.t + ' e devo cambiare programma.');
    const G = giorni(e), ios = /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent);
    G.forEach((d) => {
      const z = (h) => new Date(d + 'T' + h + ':00+01:00').toISOString().replace(/[-:]|\.\d{3}/g, ''), a = document.createElement('a');
      a.className = 'z-btn z-2'; a.textContent = T(G.length > 1 ? 'In calendario: ' + Number(d.slice(8)) + ' gennaio' : 'Aggiungi al calendario');
      if (ios) { a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KEIK//Eventi//IT', 'BEGIN:VEVENT', 'UID:' + e.id + d + '@keik.it', 'DTSTAMP:' + z(e.da), 'DTSTART:' + z(e.da), 'DTEND:' + z(e.a), 'SUMMARY:' + e.t + ' da KEIK', 'LOCATION:' + luogo.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')); a.download = 'keik-' + e.id + '.ics'; }
      else { a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.t + ' da KEIK') + '&dates=' + z(e.da) + '/' + z(e.a) + '&location=' + encodeURIComponent(luogo); a.target = '_blank'; a.rel = 'noopener'; }
      $('z-cal').appendChild(a);
    });
  }
  const L = EV.filter((x) => x !== e && !x.no && giorni(x).length).sort((a, b) => giorni(a)[0] < giorni(b)[0] ? -1 : 1).slice(0, 2);
  if (L.length) { $('z-list').innerHTML = L.map((x) => '<li><a href="eventi.html#' + x.id + '"><img src="' + x.s + '" alt=""><span><b>' + T(x.t) + '</b><span>' + T(x.w) + '</span></span></a></li>').join(''); $('z-next').hidden = false; }
  // Statistiche: una prenotazione arrivata in fondo (una sola volta per visita)
  try { const k = 'kk-grazie-' + (id || 'evento'); if (!sessionStorage.getItem(k)) { let n = 0; const t = setInterval(() => { n++; const g = !!window.gtag, f = !!window.fbq; if (window.kkTrack && ((g && f) || ((g || f) && n > 6))) { window.kkTrack('prenotazione_evento_inviata', { evento: id || 'generico' }); sessionStorage.setItem(k, '1'); clearInterval(t); } else if (n > 60) clearInterval(t); }, 500); } } catch (err) { /* niente memoria: si salta */ }
}

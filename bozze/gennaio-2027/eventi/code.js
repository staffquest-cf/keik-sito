class Component extends DCLogic {
  // Moduli Pienissimo di gennaio: qui l'id del modulo dedicato a ogni evento (es. 'omHSVS').
  // DA COMPLETARE prima di andare online: finche' e' vuoto si apre il modulo generale del sito (vLZP8Y).
  forms() { return { tagliere: 'MbjDTW', chef: 'hqE9C7', sushi: 'M2kmtO', mamma: 'S88eUH', kpop: 'rAcK9o', delitto: 'rdkNBI' }; }
  data() {
    return [
      { id: 'tagliere', always: true, first: '2027-01-07', last: '2027-01-30', stamp: '/_blob/@@partenza@@', sh: 457, stampAlt: 'Timbro KEIK Modena, Partenza', mapWhen: 'Dal 7/1', mapTitle: 'World Tour: Japan', title: 'Tagliere World Tour: Japan', when: 'Giovedì, venerdì e sabato dalle 19, dal 7 gennaio',
        text: 'Tre specialità giapponesi e un drink a scelta, da condividere senza fretta.',
        facts: ['Gyoza alla piastra, bao di carne e tamagoyaki al formaggio', '12,90 € con il Passaporto Fidelity'], price: '14,90 €', pnote: 'a persona, drink incluso',
        img: '/_blob/@@st_tagliere@@', alt: 'Illustrazione in stile manifesto di viaggio giapponese: il monte Fuji davanti a un grande sole rosso, un treno e un tagliere con 3 gyoza, 2 bao, 4 tamagoyaki e un calice', cta: 'Prenota la serata' },
      { id: 'chef', days: ['2027-01-14'], stamp: '/_blob/@@chef@@', sh: 460, stampAlt: 'Timbro KEIK Modena, Little Chef', mapWhen: 'Gio 14/1', mapTitle: 'Little Chef', title: 'Little Chef: lab di decorazione biscotti', when: 'Giovedì 14 gennaio, ore 18',
        text: 'Un pomeriggio dolce come la neve: si decorano biscotti a tema invernale, tutto in inglese, con la scuola Kids & Us.',
        facts: ['Per bambini nati dal 2019 al 2023', 'Da Kids & Us, viale IV Novembre 6'], price: '20 €', pnote: 'a bambino',
        img: '/_blob/@@st_chef@@', alt: 'Locandina Kids & Us: Little Chef, Let’s cook in English, con un grande cupcake colorato', cta: 'Prenota il laboratorio', code: 'KID', dest: 'Kids & Us', time: '18:00', gate: 'Viale IV Novembre 6' },
      { id: 'sushi', days: ['2027-01-15', '2027-01-22'], stamp: '/_blob/@@sushi@@', sh: 458, stampAlt: 'Timbro KEIK Modena, Sushi Go', mapWhen: 'Ven 15 e 22/1', mapTitle: 'Torneo di Sushi Go!', title: 'Torneo di Sushi Go!', when: 'Venerdì 15 e 22 gennaio, dalle 19:00',
        text: 'Carte in mano, bacchette pronte: pesca i piatti migliori prima che lo faccia chi ti siede accanto.',
        facts: ['Ogni sera in palio una gift card KEIK da 25 €', 'Vieni anche da solo: i gruppi li formiamo noi'], price: '10 €', pnote: 'con spritz o analcolico', seats: 'Solo 16 posti', inv: true,
        img: '/_blob/@@st_sushi@@', alt: 'Illustrazione in stile manifesto di viaggio giapponese: due mani con cinque carte da gioco con il sushi, in una via di Tokyo con le lanterne rosse', cta: 'Iscriviti al torneo', code: 'HND', dest: 'Tokyo', time: '19:00' },
      { id: 'mamma', days: ['2027-01-16'], stamp: '/_blob/@@usa@@', sh: 457, stampAlt: 'Timbro KEIK Modena, Colazione USA', mapWhen: 'Sab 16/1', mapTitle: 'Una mamma per amica', title: 'Colazione Una mamma per amica', when: 'Sabato 16 gennaio, 9:00–10:30',
        text: 'Un paesino americano sotto la neve, caffè e chiacchiere con mamma, figlia o l’amica di sempre.',
        facts: ['Pancake ai mirtilli con sciroppo d’acero', 'Pancake con banana, gocce di cioccolato fondente e Nutella', 'Uovo all’occhio di bue, bacon e pane di patate semidolce tostato', 'Camicia a quadri e cappellino? Con la tua consumazione il cupcake è in omaggio'], price: 'Da 8,90 €', pnote: 'a piatto, bevande a parte',
        img: '/_blob/@@st_mamma@@', alt: 'Illustrazione in stile manifesto di viaggio: mamma e figlia viste di spalle in una caffetteria, con due caffè fumanti e un cupcake, davanti a un paesino innevato con il gazebo', cta: 'Prenota la colazione', code: 'USA', dest: 'Stati Uniti', time: '9:00' },
      { id: 'kpop', days: ['2027-01-23'], stamp: '/_blob/@@seoul@@', sh: 460, stampAlt: 'Timbro KEIK Modena, Seoul', mapWhen: 'Sab 23/1', mapTitle: 'KPop Demon Hunters', title: 'Colazione KPop Demon Hunters', when: 'Sabato 23 gennaio, 9:00–10:30',
        text: 'Deviazione a Seoul con tutta la famiglia, ispirata al film che i vostri figli (e voi) sapete a memoria.',
        facts: ['Pancake di Rumi: cioccolato bianco, sciroppo ai frutti di bosco e fragole fresche', 'Pancake dei Saja Boys: colata al pistacchio, crumble di Oreo e mirtilli', 'Playlist del film e quiz speciale al tavolo'], price: '8,90 €', pnote: 'a piatto, bevande a parte',
        img: '/_blob/@@st_kpop@@', alt: 'Illustrazione in stile manifesto di viaggio: la silhouette di uno spirito del folklore coreano davanti alla luna, sopra i tetti di Seoul, con luci da concerto e bastoncini luminosi', cta: 'Prenota la colazione', code: 'ICN', dest: 'Seoul', time: '9:00' },
      { id: 'delitto', days: ['2027-01-28'], stamp: '/_blob/@@tokyo@@', sh: 347, stampAlt: 'Timbro KEIK Modena, Tokyo Express', mapWhen: 'Gio 28/1', mapTitle: 'Delitto sul Tokyo Express', title: 'Delitto sul Tokyo Express', when: 'Giovedì 28 gennaio, 19:30–22:00',
        text: 'Un treno notturno, un colpevole a bordo: ogni tavolo indaga e nessuno deve recitare.',
        facts: ['Apericena in quattro atti, tra un assaggio e l’altro', 'Si prenota per tavoli da almeno 4 persone'], price: '25 €', pnote: 'a persona, apericena e un drink inclusi', seats: 'Solo 20 posti', inv: true,
        img: '/_blob/@@st_delitto@@', alt: 'Illustrazione in stile manifesto di viaggio giapponese: un treno di notte davanti al monte Fuji, una sagoma al finestrino, una lente e un biglietto strappato', cta: 'Prenota il tuo tavolo', code: 'TKX', dest: 'Tokyo Express', time: '19:30' }
    ];
  }
  renderVals() {
    const now = Date.now(), end = (d) => Date.parse(d + 'T23:59:59+01:00');
    const DOW = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    const D = this.data(), F = this.forms();
    D.forEach((e, i) => {
      e.past = now > end(e.always ? e.last : e.days[e.days.length - 1]);
      e.cls = e.past ? 'is-past' : ''; e.href = '#' + e.id; e.ev = e.link ? '' : e.id;
      e.href2 = e.link || '#' + e.id; e.cardCls = 'g-card' + (i % 2 ? ' g-flip' : '');
      e.isForm = !e.link && !e.past; e.isLink = !e.isForm;
      if (e.past) { e.cta = 'Già partito: scrivici'; e.href2 = 'https://wa.me/393534732354'; e.ev = ''; }
      e.facts = e.facts.map((t) => ({ t })); e.todo = e.todo || ''; ['price', 'pnote', 'seats'].forEach((k) => { e[k] = e.past ? '' : e[k] || ''; }); e.deal = !!(e.price || e.seats); e.inv = !!e.inv && !e.past; e.off = e.id === 'mamma' || e.id === 'kpop';
      e.invite = 'https://wa.me/?text=' + encodeURIComponent('Vieni con me da KEIK? ' + e.title + ', ' + e.when.charAt(0).toLowerCase() + e.when.slice(1) + '. https://keik.it/eventi.html#' + e.id);
      e.fid = 'modulo-' + e.id;
      e.form = 'https://forms.pienissimo.pro/?hashform=pw2h42fpguiftebdugzkzw6g3ce2zowg&id=' + (F[e.id] || 'vLZP8Y');
      e.wa = 'https://wa.me/393534732354?text=' + encodeURIComponent('Ciao KEIK! Vorrei prenotare: ' + e.title + ', ' + e.when.charAt(0).toLowerCase() + e.when.slice(1));
    });
    const rows = [];
    D.forEach((e) => (e.always ? [e.first] : e.days).forEach((iso) => rows.push({
      e, iso, ev: e.ev, href: e.past ? e.href2 : '#' + e.id, date: e.always ? 'Gio–Sab' : DOW[new Date(iso + 'T12:00:00+01:00').getDay()] + ' ' + iso.slice(8) + '/1', time: e.time || '19:00',
      dest: e.always ? 'Giappone' : e.dest, title: e.always ? e.title + ', dal 7/1' : e.title, gate: e.gate || 'Via Canalino 51', past: now > end(iso) })));
    rows.sort((a, b) => a.iso.localeCompare(b.iso));
    const next = rows.find((r) => !r.past);
    const legs = [
      { dates: 'Dal 7 al 14 gennaio', title: 'Si parte da Modena.', bg: '/_blob/1052df8078b2425597a48b937cead26a', stops: D.slice(0, 2) },
      { dates: 'Dal 15 al 22 gennaio', title: 'Poi si prende quota.', bg: '/_blob/@@lab@@', stops: D.slice(2, 4) },
      { dates: 'Dal 23 al 28 gennaio', title: 'E si va lontano.', bg: '/_blob/335ba7f6638144b36d70efb0986ee7b7', stops: D.slice(4, 6) }];
    const past = [
      { name: 'Corea', text: 'Gimbap, mandu e pancake al kimchi, senza prendere l’aereo.', img: '/_blob/@@corea@@', alt: 'Il piatto coreano di KEIK con gimbap, mandu e la bandierina della Corea', pos: 'center' },
      { name: 'Messico', text: 'Un vassoio di nachos grande quanto il tavolo. E qualcuno che lo guarda così.', img: '/_blob/@@messico@@', alt: 'Una ragazza con occhiali a cuore e cappellino KEIK regge un enorme vassoio di nachos', pos: 'center 40%' },
      { name: 'Laboratorio creativo', text: 'Tovaglia rosa, forbici, perline e mani occupate.', img: '/_blob/@@lab@@', alt: 'Persone attorno a un lungo tavolo rosa durante un laboratorio creativo da KEIK', pos: 'center' },
      { name: 'Ugly Sweater Party', text: 'Renne, pupazzi di neve e il drink offerto a chi aveva il maglione.', img: '/_blob/a6acf013bd9da3b321be5a4736ef8598', alt: 'Lo staff di KEIK con i maglioni di Natale', pos: 'center' },
      { name: 'Friendsgiving', text: 'Tacchino, gravy versata al momento e posto per un amico in più.', img: '/_blob/70011cf827f51ffda41b0a674a8f2e0c', alt: 'Il piatto del Friendsgiving con tacchino, gravy e patate dolci', pos: 'center' },
      { name: 'Halloween', text: 'La zucca luminosa e la nostra squadra in felpa.', img: '/_blob/b776e134616dd6523cb27a8110cd643c', alt: 'Due persone dello staff KEIK davanti a un allestimento di Halloween', pos: 'center 25%' },
      { name: 'Serata a tema', text: 'Sala piena, buste volanti appese al soffitto.', img: '/_blob/1052df8078b2425597a48b937cead26a', alt: 'La sala di KEIK piena durante una serata a tema, con le lettere appese al soffitto', pos: 'center' }];
    // Tappe del video: secondi in cui Elena inizia a parlarne
    const chapters = [['chef', 4.1, 'Little Chef'], ['sushi', 13.6, 'Sushi Go!'], ['mamma', 19.3, 'Una mamma per amica'], ['kpop', 31, 'KPop Demon Hunters'], ['delitto', 37, 'Delitto sul Tokyo Express']]
      .map((k) => { const e = D.find((x) => x.id === k[0]); return { t: String(k[1]), name: k[2], stamp: e.stamp, sh: e.sh, at: '0:' + String(Math.floor(k[1])).padStart(2, '0') }; })
      .concat([{ t: '44.9', name: 'Passaporto del Gusto', stamp: '/_blob/6fa55471a2e7e80b970005d5155ea84a', sh: 460, at: '0:44' }]);
    this.D = D; this.F = F;
    return { stops: D, chapters, legs, past, nextSticky: next ? 'Prossimo: ' + next.date + (next.date === 'Gio–Sab' ? ' dal 7/1' : '') : 'Gennaio è arrivato', nextTitle: next ? next.title : 'Febbraio in arrivo', barHref: next ? next.href : '#rotta', barEv: next ? next.ev : '' };
  }
  componentDidMount() {
    const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
    const NS = 'http://www.w3.org/2000/svg', PL = 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z';
    const plane = (x, y, a, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="19" fill="#F8F0E0"/><path d="' + PL + '" fill="#54005A" transform="rotate(' + (a + 90) + ') translate(-11.5 -12)"/></g>';
    // Mappa: linea a puntini da un timbro all'altro, calcolata sulla disposizione reale (3 colonne o 2 sul telefono)
    const drawMap = () => {
      const svg = $('#g-route'), box = $('#mappa').getBoundingClientRect(); if (!svg || !box.width) return;
      const P = $$('.g-stops li').map((li) => { const i = $('img', li).getBoundingClientRect(), l = li.getBoundingClientRect(); return { x: i.left - box.left + i.width / 2, y: i.top - box.top + i.height / 2, r: i.width / 2 + 4, b: l.bottom - box.top, t: i.top - box.top }; });
      const small = box.width < 700, W = box.width, s = small ? .8 : 1.15; let d = '', pl = '';
      P.forEach((p, i) => {
        const q = P[i + 1]; if (!q) return;
        if (q.x > p.x + 20) {
          const x1 = p.x + p.r, x2 = q.x - q.r, mx = (x1 + x2) / 2, my = (p.y + q.y) / 2 + 6;
          d += 'M' + x1 + ' ' + p.y + 'Q' + mx + ' ' + (my + 4) + ' ' + x2 + ' ' + q.y;
          if (x2 - x1 > 40) pl += plane(mx, my, Math.atan2(q.y - p.y, x2 - x1) * 57.3, s);
        } else {
          const e = small ? 8 : 22, my = (p.b + q.t) / 2 + 2, R = W - e, h = my - p.y, k = q.y - my;
          d += 'M' + (p.x + p.r) + ' ' + p.y + 'C' + R + ' ' + p.y + ' ' + R + ' ' + (p.y + h * .3) + ' ' + R + ' ' + (p.y + h * .6) + 'Q' + R + ' ' + my + ' ' + (R - 40) + ' ' + my + 'L' + (e + 40) + ' ' + my + 'Q' + e + ' ' + my + ' ' + e + ' ' + (my + k * .4) + 'Q' + e + ' ' + q.y + ' ' + (q.x - q.r) + ' ' + q.y;
          pl += plane(W / 2, my, 180, s);
        }
      });
      const l = P[P.length - 1]; d += 'M' + (l.x + l.r) + ' ' + l.y + 'Q' + (W - 20) + ' ' + l.y + ' ' + (W + 10) + ' ' + (l.y - 24);
      svg.innerHTML = '<path d="' + d + '" fill="none" stroke="#A5008A" stroke-width="' + (small ? 4 : 5) + '" stroke-linecap="round" stroke-dasharray="0 ' + (small ? 11 : 14) + '"/>' + pl;
    };
    // Rotta: un solo nastro continuo, dall'alto in basso, che passa da tutti i timbri; l'aereo avanza mentre si scorre
    // e la scheda dell'evento raggiunto prende il bordo giallo (is-here)
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rot = $('#rotta');
    let R = null, curY = null, raf = 0;
    const drawLegs = () => {
      const b = rot.getBoundingClientRect(), W = b.width, H = b.height, sm = W < 960; if (!W) return;
      const cards = $$('.g-card', rot), top = (el) => { let y = 0; while (el && el !== rot) { y += el.offsetTop; el = el.offsetParent; } return y; }, left = (el) => { let x = 0; while (el && el !== rot) { x += el.offsetLeft; el = el.offsetParent; } return x; };
      const S = cards.map((k) => { const i = $('.g-stamp', k); return { x: left(i) + i.offsetWidth / 2, y: top(i) + i.offsetHeight / 2 }; });
      const railX = sm ? 28 : W / 2, pts = [{ x: railX, y: -10 }];
      S.forEach((p, i) => { pts.push(p); const q = S[i + 1]; if (sm && q) pts.push({ x: 28, y: p.y + 110 }, { x: 28, y: q.y - 110 }); });
      if (sm) { pts.splice(1, 0, { x: 28, y: S[0].y - 110 }); pts.push({ x: 28, y: S[S.length - 1].y + 110 }); }
      pts.push({ x: railX, y: H + 10 });
      let d = 'M' + pts[0].x + ' ' + pts[0].y;
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], z = pts[i], m = (z.y - a.y) * .5; d += 'C' + a.x + ' ' + (a.y + m) + ' ' + z.x + ' ' + (z.y - m) + ' ' + z.x + ' ' + z.y; }
      $('#g-ribbon').innerHTML = '<path d="' + d + '" fill="none" stroke="#EBCFE4" stroke-width="' + (sm ? 22 : 30) + '"/><path d="' + d + '" fill="none" stroke="#A5008A" stroke-width="' + (sm ? 5 : 7) + '" stroke-linecap="round" stroke-dasharray="0 ' + (sm ? 14 : 18) + '"/>';
      $('#g-fly').innerHTML = '<g><circle r="' + (sm ? 24 : 33) + '" fill="#F2DB0D"/><path d="' + PL + '" fill="#54005A" transform="scale(' + (sm ? 1.35 : 1.8) + ') rotate(90) translate(-11.5 -12)"/></g>';
      const path = $('#g-ribbon path'); R = { path, len: path.getTotalLength(), pl: $('#g-fly g'), S, cards, H }; kick();
    };
    const at = (y) => { let lo = 0, hi = R.len; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (R.path.getPointAtLength(m).y < y) lo = m; else hi = m; } return lo; };
    const tick = () => {
      raf = 0; if (!R) return;
      const b = rot.getBoundingClientRect(), goal = Math.max(24, Math.min(R.H - 40, innerHeight * .46 - b.top));
      const far = b.bottom < -300 || b.top > innerHeight + 300;
      curY = curY == null || calm || far ? goal : curY + (goal - curY) * .2;
      const l = at(curY), A = R.path.getPointAtLength(l), B = R.path.getPointAtLength(Math.min(R.len, l + 3)), C = R.path.getPointAtLength(Math.max(0, l - 3));
      R.pl.setAttribute('transform', 'translate(' + A.x + ' ' + A.y + ') rotate(' + Math.atan2(B.y - C.y, B.x - C.x) * 57.3 + ')');
      let here = -1; R.S.forEach((p, i) => { if (p.y <= curY + 46) here = i; });
      // con un modulo aperto e visibile, la fermata attiva e' quella
      R.cards.forEach((k, i) => { if (k.classList.contains('is-open')) { const q = k.getBoundingClientRect(); if (q.top < innerHeight * .7 && q.bottom > innerHeight * .3) here = i; } });
      R.cards.forEach((k, i) => k.classList.toggle('is-here', i === here));
      // quando l'aereo e' all'altezza del pulsante della scheda, il pulsante diventa viola scuro
      R.cards.forEach((k) => { const q = $('.g-act .g-btn', k); if (!q) return; const u = q.getBoundingClientRect(), y = b.top + curY; q.classList.toggle('is-at', y > u.top - 36 && y < u.bottom + 36); });
      if (this.bar) this.bar(b.top < innerHeight * .46 && b.bottom > innerHeight * .4 && here >= 0 ? this.D[here] : null);
      if (Math.abs(goal - curY) > 1) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const all = () => { drawMap(); drawLegs(); };
    all(); this._ro = new ResizeObserver(all); this._ro.observe($('#mappa')); this._ro.observe($('#rotta'));
    addEventListener('scroll', kick, { passive: true }); if (document.fonts) document.fonts.ready.then(all);

    // Prenotazione: il modulo si apre a tendina dentro la scheda dell'evento (uno alla volta), come nel resto del sito
    const T = window.KEIK_T || ((x) => x);
    const toggle = (id, show) => $$('.g-card').forEach((k) => {
      const btn = $('.g-open', k); if (!btn) return;
      const e = this.D.find((x) => x.id === k.id), open = k.id === id && (show || !k.classList.contains('is-open')), box = $('.g-frame', k);
      k.classList.toggle('is-open', open); $('.g-tenda', k).classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = T(open ? 'Chiudi il modulo' : e.cta);
      if (open && !box.firstChild) { if (window.kkTrackModulo) window.kkTrackModulo('kpEv'); const f = document.createElement('iframe'); f.title = 'Prenota ' + e.title; box.appendChild(f); setTimeout(() => { f.src = e.form; }, 300); }
    });
    // aprendo il modulo si riaccende subito il bordo giusto
    const see = (el) => requestAnimationFrame(() => scrollBy({ top: el.getBoundingClientRect().top - 120, behavior: calm ? 'auto' : 'smooth' }));
    document.addEventListener('click', (e) => {
      const t = e.target.closest && e.target; if (!t) return;
      const o = t.closest('.g-open'); if (o) { toggle(o.dataset.open); kick(); return see(o); }
      const a = t.closest('a[data-ev]'); if (a && a.dataset.ev) { e.preventDefault(); toggle(a.dataset.ev, true); see($('#' + a.dataset.ev + ' .g-open')); }
    });
    addEventListener('message', (e) => { const h = e.data && e.data.type === 'pns-iframe-height' ? Math.ceil(+e.data.height) : 0; if (h > 0) $$('.g-frame iframe').forEach((f) => { if (e.source === f.contentWindow) f.style.height = h + 'px'; }); });
    // Barra in basso sul telefono: propone l'evento che si sta guardando, altrimenti il prossimo
    const bar = $('.e-sticky'), ba = $('#bar-a'), bs = $('strong', bar), bt = bs.nextSibling, base = { s: bs.textContent, t: bt.textContent, h: ba.getAttribute('href'), ev: ba.dataset.ev };
    this.bar = (e) => {
      const v = e && !e.past ? { s: T(e.mapTitle), t: T(e.mapWhen + (e.time ? ', ore ' + e.time : ', dalle 19')), h: e.href2, ev: e.ev } : base;
      if (bs.textContent === v.s) return; bs.textContent = v.s; bt.textContent = v.t; ba.setAttribute('href', v.h); ba.dataset.ev = v.ev;
    };
    $('#to-video').addEventListener('click', () => from(null));
    // "Come funziona?" in alto apre anche la tendina coi quattro punti
    $('.g-intro a[href="#viaggio"]').addEventListener('click', () => { $('#come').open = true; });

    // Finestrino: il volo Fuji, Tokyo, Shibuya va in loop, muto, solo quando si vede; col risparmio dati o le animazioni ridotte resta la foto
    const fj = $('#fuji'), fb = $('#fuji-b'), nt = navigator.connection || {}; let still = calm || !!nt.saveData || !!window.__KK_PRERENDER__;
    fj.muted = true; fj.loop = true; fb.hidden = !!window.__KK_PRERENDER__;
    const fst = () => { fb.classList.toggle('is-off', still); fb.setAttribute('aria-label', T(still ? 'Fai partire il video del finestrino' : 'Metti in pausa il video del finestrino')); };
    const fgo = () => { const p = fj.play(); if (p && p.catch) p.catch(() => {}); }; fst();
    fb.onclick = () => { still = !still; if (still) fj.pause(); else fgo(); fst(); };
    if ('IntersectionObserver' in window) { this._fo = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting && !still) fgo(); else fj.pause(); })); this._fo.observe(fj); }

    // Video: arrivando alla sezione parte da solo, senza audio (i browser bloccano l'avvio automatico con l'audio);
    // il pulsante "Attiva l'audio" lo fa ripartire dall'inizio con la voce. I timbri saltano alla tappa.
    const vd = $('#vd'), pb = $('#vd-play'), sb = $('#vd-sound'), ch = $$('.g-chap');
    let auto = false, mine = false; // auto = sta andando da solo; mine = chi guarda ha toccato i comandi
    const from = (t) => {
      const start = auto && t == null ? 0 : t; auto = false; mine = true;
      vd.muted = false; vd.controls = true; pb.hidden = true; sb.hidden = true;
      const go = () => { if (start != null) vd.currentTime = start; };
      if (vd.readyState > 0) go(); else vd.addEventListener('loadedmetadata', go, { once: true });
      const p = vd.play(); if (p && p.catch) p.catch(() => {});
    };
    const net = navigator.connection || {};
    if (!calm && !net.saveData && !window.__KK_PRERENDER__ && 'IntersectionObserver' in window) {
      this._io = new IntersectionObserver((en) => en.forEach((x) => {
        if (mine) { if (!x.isIntersecting && !vd.paused) vd.pause(); return; }
        if (x.intersectionRatio >= .5) {
          vd.muted = true; auto = true;
          const p = vd.play(); if (p) p.then(() => { if (!mine) { vd.controls = false; pb.hidden = true; sb.hidden = false; } }).catch(() => { auto = false; if (!mine) { pb.hidden = false; sb.hidden = true; } });
        } else if (auto) vd.pause();
      }), { threshold: [0, .5] });
      this._io.observe(vd);
    }
    sb.onclick = () => from(null); vd.addEventListener('click', () => { if (auto) from(null); });
    pb.onclick = () => from(null); vd.addEventListener('play', () => { pb.hidden = true; });
    vd.addEventListener('ended', () => { auto = false; mine = true; sb.hidden = true; pb.hidden = false; vd.controls = false; vd.load(); ch.forEach((b) => b.classList.remove('is-on')); });
    vd.addEventListener('timeupdate', () => { let on = -1; ch.forEach((b, i) => { if (vd.currentTime >= +b.dataset.t - .15) on = i; }); if (vd.currentTime >= 25.5 && vd.currentTime < 30.9) on = 1; ch.forEach((b, i) => b.classList.toggle('is-on', i === on && !vd.paused)); });
    ch.forEach((b) => { b.onclick = () => { from(+b.dataset.t); if (innerWidth < 960) vd.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }; });

    // Album
    const al = $('#al'), go = (k) => al.scrollBy({ left: k * 322, behavior: calm ? 'auto' : 'smooth' });
    $('#al-prev').onclick = () => go(-1); $('#al-next').onclick = () => go(1);
    al.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  }
}

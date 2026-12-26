// Ogni esercizio riceve (contenitore, dati, fine) e chiama fine(errori) quando il bambino ci riesce.
// Non si perde mai: dopo due errori la risposta giusta lampeggia.
const mescola = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uno = a => a[Math.random() * a.length | 0];
const sicuro = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const BRAVO = ['Ottimo!', 'Esatto!', 'Che occhio!', 'Perfetto!', 'Evviva!'];
let tasto = null, turno = 0;                       // tastiera fisica attiva; turno annulla i ritardi vecchi
const dopo = (f, ms = 1100) => { const t = ++turno; setTimeout(() => t === turno && f(), ms); };
const scuoti = el => { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); };

function telaio(el, { figura = '', testo, voce }) {
  tasto = null;
  el.innerHTML = `${figura ? `<div class="fig">${figura}</div>` : ''}<p class="dom">${sicuro(testo)}</p>${haVoce ? '<button class="ascolta">Ascolta</button>' : ''}<div class="area"></div><p class="esito" role="status"></p>`;
  document.getElementById('dentro').focus({ preventScroll: true }); // così Invio non preme la ✕
  const detto = voce || testo;
  el.querySelector('.ascolta')?.addEventListener('click', () => parla(detto, true));
  parla(detto);
  return [el.querySelector('.area'), (t, tipo = '') => { const e = el.querySelector('.esito'); e.textContent = t; e.className = 'esito ' + tipo; }];
}
function vinto(dici, errori, fine, frase) {
  tasto = null; const b = uno(BRAVO); dici(b, 'si'); suono('ok'); parla(frase || b); dopo(() => fine(errori));
}

function scelta(el, d, fine) {
  const [area, dici] = telaio(el, d); let err = 0;
  const opz = d.numeri ? d.altre.concat(d.giusta).sort((a, b) => a - b) : mescola([d.giusta, ...d.altre]);
  area.innerHTML = `<div class="opz">${opz.map(o => `<button>${sicuro(o)}</button>`).join('')}</div>`;
  const bb = [...area.querySelectorAll('button')];
  bb.forEach((b, i) => b.onclick = () => {
    if (opz[i] === d.giusta) { bb.forEach(x => x.disabled = true); b.classList.add('giusto'); vinto(dici, err, fine, d.finale); }
    else { err++; b.disabled = true; b.classList.add('sbagliato'); suono('no'); dici(d.aiuto || 'Non è questa. Prova ancora!'); if (err > 1) bb[opz.indexOf(d.giusta)].classList.add('lampo'); }
  });
}

function ordina(el, d, fine) {                      // pezzi: lettere, sillabe o parole
  const [area, dici] = telaio(el, d), p = d.pezzi; let pos = 0, err = 0, fila = 0, mix;
  do mix = mescola(p.map((_, i) => i)); while (p.length > 1 && mix.every((x, i) => p[x] === p[i]));
  area.innerHTML = `<div class="caselle ${d.classe || ''}">${p.map(x => `<span>${d.modello ? `<i>${sicuro(x)}</i>` : ''}</span>`).join('')}</div><div class="tessere ${d.classe || ''}">${mix.map(i => `<button>${sicuro(p[i])}</button>`).join('')}</div><button class="aiuto">Aiuto</button>`;
  const cas = area.querySelectorAll('.caselle span'), tes = [...area.querySelectorAll('.tessere button')];
  const giusta = () => tes.find((b, i) => !b.disabled && p[mix[i]] === p[pos]);
  const mira = () => cas.forEach((c, i) => c.classList.toggle('qui', i === pos)); mira();
  tes.forEach((b, i) => b.onclick = () => {
    if (pos >= p.length) return;
    if (p[mix[i]] === p[pos]) {
      cas[pos].textContent = p[pos]; cas[pos].classList.add('ok'); b.disabled = true; tes.forEach(x => x.classList.remove('lampo')); pos++; fila = 0; mira(); dici('');
      if (pos === p.length) { area.querySelector('.aiuto').disabled = true; vinto(dici, err, fine, d.finale); } else suono('tic');
    } else { err++; scuoti(b); suono('no'); dici('Quasi! Prova con un’altra.'); if (++fila > 1) giusta().classList.add('lampo'); }
  });
  area.querySelector('.aiuto').onclick = () => { err++; giusta()?.classList.add('lampo'); };
  if (p.every(x => x.length === 1)) tasto = k => tes.find((b, i) => !b.disabled && p[mix[i]] === k)?.click();
}

function tastiera(el, d, fine) {                    // livello difficile: scrivo da solo
  const [area, dici] = telaio(el, d), p = d.pezzi, s = p.map(() => ''), fisse = p.map(() => false); let err = 0, finito = false;
  area.innerHTML = `<div class="caselle">${p.map(() => '<span></span>').join('')}</div><div class="tasti">${[...'abcdefghilmnopqrstuvz'].map(l => `<button data-l="${l}">${l}</button>`).join('')}</div><div class="fila"><button class="canc">Cancella</button><button class="aiuto">Aiuto</button><button class="vai contr">Controlla</button></div>`;
  const cas = area.querySelectorAll('.caselle span'), $ = q => area.querySelector(q);
  const mostra = () => { const v = s.indexOf(''); cas.forEach((c, i) => { c.textContent = s[i]; c.classList.toggle('ok', fisse[i]); c.classList.toggle('qui', i === v); }); $('.contr').disabled = v >= 0; };
  const batti = l => { const v = s.indexOf(''); if (v >= 0 && !finito) { s[v] = l; suono('tic'); dici(''); mostra(); } };
  const cancella = () => { for (let i = s.length; i--;) if (s[i] && !fisse[i]) { s[i] = ''; break; } mostra(); };
  const controlla = () => {
    if (finito || s.includes('')) return;
    if (s.every((l, i) => l === p[i])) { finito = true; fisse.fill(true); mostra(); area.querySelectorAll('button').forEach(b => b.disabled = true); return vinto(dici, err, fine, d.finale); }
    err++; suono('no'); s.forEach((l, i) => { if (l === p[i]) fisse[i] = true; else s[i] = ''; }); mostra(); scuoti($('.caselle')); dici('Le lettere verdi sono giuste. Completa le altre!');
  };
  $('.tasti').onclick = e => { if (e.target.dataset.l) batti(e.target.dataset.l); if (e.detail) e.target.blur(); };
  $('.canc').onclick = cancella; $('.contr').onclick = controlla;
  $('.aiuto').onclick = () => { const i = p.findIndex((l, i) => !fisse[i]); if (i >= 0) { err++; s[i] = p[i]; fisse[i] = true; mostra(); } };
  tasto = k => k === 'Backspace' ? cancella() : k === 'Enter' ? controlla() : /^[a-z]$/.test(k) && batti(k);
  mostra();
}

function battimani(el, d, fine) {
  const [area, dici] = telaio(el, d); let n = 0, err = 0;
  area.innerHTML = `<div class="colpi" aria-live="polite"></div><div class="fila"><button class="mani">Batti!</button><button class="canc">Da capo</button><button class="vai contr">Controlla</button></div>`;
  const $ = q => area.querySelector(q), mostra = () => { $('.colpi').innerHTML = '<b></b>'.repeat(n); $('.colpi').setAttribute('aria-label', n + ' colpi'); $('.contr').disabled = !n; };
  $('.mani').onclick = () => { if (n < 8) { n++; suono('tic'); mostra(); } };
  $('.canc').onclick = () => { n = 0; mostra(); };
  $('.contr').onclick = () => {
    if (n === d.sil.length) { area.querySelectorAll('button').forEach(b => b.disabled = true); $('.colpi').innerHTML = d.sil.map(x => `<b>${x}</b>`).join(''); vinto(dici, err, fine, d.finale); }
    else { err++; suono('no'); n = 0; mostra(); dici(err > 1 ? `Leggi piano: ${d.sil.join(' - ')}. Un colpo per ogni pezzo.` : 'Riprova: di’ la parola piano piano.'); }
  };
  mostra();
}

// Dal nome dell'esercizio e dalla parola costruisce l'esercizio pronto.
const figura = g => g.figura ? { figura: FIGURE[g.figura] } : {};   // un disegno diverso dall'oggetto
const GIOCHI = {
  sillabe: id => [ordina, { testo: 'Metti in ordine le sillabe.', voce: `Metti in ordine le sillabe di: ${id}`, pezzi: PAROLE[id].sil, classe: 'larghe' }],
  iniziale: (id, g) => [scelta, { testo: 'Con quale lettera comincia?', voce: `Con quale lettera comincia ${id}?`, giusta: id[0], altre: g.altre || mescola([...'abcdfgilmnoprstvz'].filter(l => l !== id[0])).slice(0, 2) }],
  manca: id => { const i = 1 + (Math.random() * (id.length - 1) | 0); return [scelta, { testo: `Quale lettera manca? ${id.slice(0, i)}_${id.slice(i + 1)}`, voce: `Quale lettera manca nella parola ${id}?`, giusta: id[i], altre: mescola([...('aeiou'.includes(id[i]) ? 'aeiou' : 'bcdfglmnprstvz')].filter(l => l !== id[i])).slice(0, 2) }]; },
  battimani: id => [battimani, { testo: 'Di’ la parola e batti le mani: un colpo per ogni sillaba.', voce: `Di’ la parola ${id}. Batti un colpo per ogni sillaba.`, sil: PAROLE[id].sil }],
  conta: (id, g) => [scelta, { testo: g.testo, numeri: true, giusta: g.quanti, altre: [g.quanti - 1, g.quanti + 1], ...figura(g), aiuto: 'Conta ancora, piano piano.' }],
  rima: (id, g) => [scelta, { testo: `Quale parola fa rima con ${id}?`, giusta: g.giusta, altre: g.altre, finale: `${id}, ${g.giusta}`, aiuto: 'Ascolta come finisce la parola.' }],
  gruppo: (id, g) => [scelta, { testo: `Che cosa manca? ${id.replace(g.gruppo, '__')}`, voce: `Che cosa manca nella parola ${id}?`, giusta: g.gruppo, altre: g.altre }],
  doppie: (id, g) => [scelta, { testo: 'Quale parola è scritta bene?', voce: `Quale parola è scritta bene? ${id}`, giusta: id, altre: [g.sbagliata], aiuto: 'Ascolta: la lettera è forte, è doppia!' }],
  articolo: id => [scelta, { testo: `Quale va bene? … ${id}`, voce: `Quale va bene con ${id}?`, giusta: PAROLE[id].art, altre: mescola(['il', 'la', 'lo', "l'"].filter(a => a !== PAROLE[id].art)).slice(0, 2), finale: conArt(id) }],
  frase: (id, g) => [scelta, { testo: g.testo, giusta: g.giusta, altre: g.altre, finale: g.testo.includes('…') ? g.testo.replace('…', g.giusta) : g.giusta, ...figura(g) }],
};
function avvia(el, id, g, fine) { const [f, d] = GIOCHI[g.tipo](id, g); f(el, { figura: oggetto(id), ...d }, fine); }
function scrivi(el, id, fine, testo) {
  const d = { figura: oggetto(id), testo: testo || 'Ora scrivi la parola.', voce: `${testo || 'Ora scrivi la parola:'} ${id}`, pezzi: [...id], finale: id, modello: S.livello === 1 };
  (S.livello === 3 ? tastiera : ordina)(el, d, fine);
}

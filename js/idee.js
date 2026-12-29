// Archivio delle idee narrative.
// ARCHIVIO (idee/archivio.js) è la parte pubblicata con il gioco. Le aggiunte e le modifiche
// restano nel browser, in localStorage, e per la stessa idea vince la versione più recente.
const CHIAVE_IDEE = 'detective-idee';
const TIPI = { caso: 'Caso intero', sorpresa: 'Colpo di scena', personaggio: 'Personaggio', luogo: 'Luogo', indizio: 'Indizio' };
const STATI = { nuova: 'Da sviluppare', lavoro: 'In lavorazione', usata: 'Già usata' };
const VOTI = { 0: 'Senza voto', 1: '★', 2: '★★', 3: '★★★' };
const TESTI = ['titolo', 'idea', 'sorpresa', 'perche', 'luoghi', 'note'];

const $ = id => document.getElementById(id);
const modulo = $('modulo'), scheda = $('scheda');
let aperta = null, iniziale = '';

// Si rilegge sempre prima di scrivere: così due schede aperte non si cancellano le idee.
function leggiLocali() {
  const v = JSON.parse(localStorage.getItem(CHIAVE_IDEE) || '{}');
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
function salvaLocali(nuove) {
  try {
    const locali = leggiLocali();
    for (const x of nuove) locali[x.id] = x;
    localStorage.setItem(CHIAVE_IDEE, JSON.stringify(locali));
    return true;
  } catch {
    alert('Il browser non riesce a salvare. Copia il testo da un’altra parte prima di chiudere la pagina.');
    return false;
  }
}
function tutte() {
  const m = new Map(ARCHIVIO.map(x => [x.id, x]));
  let locali = {};
  try { locali = leggiLocali(); } catch {}
  for (const x of Object.values(locali)) {
    const base = m.get(x.id);
    if (!base || x.modificata >= base.modificata) m.set(x.id, x);
  }
  return m;
}
const vive = () => [...tutte().values()].filter(x => !x.eliminata);

// Accetta solo la forma prevista: il file caricato potrebbe essere stato scritto a mano.
function pulisci(x) {
  if (!x || typeof x !== 'object' || typeof x.titolo !== 'string' || !x.titolo.trim()) return null;
  const y = { id: typeof x.id === 'string' && x.id ? x.id : nuovoId() };
  for (const c of TESTI) y[c] = typeof x[c] === 'string' ? x[c].trim() : '';
  y.tipo = Object.hasOwn(TIPI, x.tipo) ? x.tipo : 'caso';
  y.stato = Object.hasOwn(STATI, x.stato) ? x.stato : 'nuova';
  y.voto = Object.hasOwn(VOTI, x.voto) ? Number(x.voto) : 0;
  y.etichette = Array.isArray(x.etichette) ? [...new Set(x.etichette.map(e => String(e).trim().toLowerCase()).filter(Boolean))] : [];
  const data = new Date(x.modificata);
  y.modificata = (x.modificata && !isNaN(data) ? data : new Date()).toISOString();
  return y;
}
const nuovoId = () => 'idea-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function el(tag, testo, classe) {
  const e = document.createElement(tag);
  if (testo) e.textContent = testo;
  if (classe) e.className = classe;
  return e;
}
const voci = (select, dati) => { for (const [v, t] of Object.entries(dati)) select.append(new Option(t, v)); };
// Cerca senza badare a maiuscole e accenti.
const piatto = s => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, "'").toLowerCase();

function mostra() {
  const parole = piatto($('cerca').value).split(/\s+/).filter(Boolean);
  const tipo = $('f-tipo').value, stato = $('f-stato').value, idee = vive();
  const scelte = idee.filter(x => {
    const testo = piatto([...TESTI.map(c => x[c]), ...x.etichette].join(' '));
    return (!tipo || x.tipo === tipo) && (!stato || x.stato === stato) && parole.every(p => testo.includes(p));
  }).sort((a, b) => (a.stato === 'usata') - (b.stato === 'usata') || b.voto - a.voto || b.modificata.localeCompare(a.modificata));
  $('esito').textContent = scelte.length ? `${scelte.length} ${scelte.length === 1 ? 'idea' : 'idee'} su ${idee.length}`
    : idee.length ? 'Nessuna idea con questi filtri.' : 'L’archivio è vuoto. Scrivi la prima idea.';
  $('lista').replaceChildren(...scelte.map(x => {
    const li = el('li');
    li.append(el('h2', x.titolo), el('p', `${TIPI[x.tipo]}, ${STATI[x.stato].toLowerCase()}`, 'riga'));
    if (x.voto) {
      const s = el('p', VOTI[x.voto], 'riga stelle');
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', `Voto ${x.voto} su 3`);
      li.append(s);
    }
    if (x.idea) li.append(el('p', x.idea));
    for (const [c, t] of [['sorpresa', 'Sorpresa'], ['perche', 'Perché funziona']]) if (x[c]) {
      const p = el('p');
      p.append(el('b', t + ': '), x[c]);
      li.append(p);
    }
    if (x.luoghi) li.append(el('p', 'Luoghi: ' + x.luoghi, 'riga'));
    if (x.etichette.length) li.append(el('p', x.etichette.map(e => '#' + e).join(' '), 'riga'));
    const b = el('button', 'Modifica');
    b.setAttribute('aria-label', 'Modifica: ' + x.titolo);
    b.onclick = () => apri(x);
    li.append(b);
    return li;
  }));
}

const contenuto = () => JSON.stringify([...new FormData(modulo)]);
function apri(x) {
  aperta = x;
  modulo.reset();
  if (x) for (const c of [...TESTI, 'tipo', 'stato', 'voto']) modulo.elements[c].value = x[c];
  if (x) modulo.elements.etichette.value = x.etichette.join(', ');
  $('scheda-titolo').textContent = x ? 'Modifica idea' : 'Nuova idea';
  $('elimina').hidden = !x;
  iniziale = contenuto();
  scheda.showModal();
  scheda.scrollTop = 0;
  modulo.elements.titolo.focus();
}
const possoChiudere = () => contenuto() === iniziale || confirm('Chiudere senza salvare quello che hai scritto?');

modulo.onsubmit = e => {
  e.preventDefault();
  const dati = Object.fromEntries(new FormData(modulo));
  const x = pulisci({ ...dati, id: aperta?.id, etichette: dati.etichette.split(','), modificata: new Date().toISOString() });
  if (!x) { modulo.elements.titolo.value = ''; modulo.reportValidity(); return; }
  if (salvaLocali([x])) { scheda.close(); mostra(); }
};
$('annulla').onclick = () => { if (possoChiudere()) scheda.close(); };
scheda.addEventListener('cancel', e => { if (!possoChiudere()) e.preventDefault(); });
$('elimina').onclick = () => {
  if (!confirm(`Eliminare «${aperta.titolo}»?`)) return;
  if (salvaLocali([{ id: aperta.id, eliminata: true, modificata: new Date().toISOString() }])) { scheda.close(); mostra(); }
};
$('nuova').onclick = () => apri(null);

$('scarica').onclick = () => {
  const testo = '// Archivio delle idee narrative. Lo legge idee.html, che lo sa anche riscrivere con «Scarica archivio».\n'
    + 'const ARCHIVIO = ' + JSON.stringify(vive(), null, 2) + ';\n';
  const a = el('a');
  a.href = URL.createObjectURL(new Blob([testo], { type: 'text/javascript' }));
  a.download = 'archivio.js';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('carica').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0];
  if (!f) return;
  try {
    // Il file si legge come dati e non si esegue mai.
    const testo = await f.text();
    const idee = JSON.parse(testo.slice(testo.indexOf('['), testo.lastIndexOf(']') + 1));
    const ora = tutte(), nuove = [];
    for (const x of idee.map(pulisci).filter(Boolean)) {
      const c = ora.get(x.id);
      // Un'idea eliminata torna se la si ricarica; altrimenti vince la versione più recente.
      if (!c || c.eliminata || x.modificata > c.modificata) nuove.push(x);
    }
    if (!nuove.length || salvaLocali(nuove)) {
      mostra();
      alert(nuove.length ? `Idee aggiunte o aggiornate: ${nuove.length}.` : 'Nessuna novità: queste idee ci sono già.');
    }
  } catch {
    alert('Non riesco a leggere questo file. Scegli un archivio scaricato da questa pagina.');
  }
  $('file').value = '';
};

voci($('f-tipo'), { '': 'Tutti i tipi', ...TIPI });
voci($('f-stato'), { '': 'Tutti gli stati', ...STATI });
for (const [c, d] of [['tipo', TIPI], ['stato', STATI], ['voto', VOTI]]) voci(modulo.elements[c], d);
for (const id of ['cerca', 'f-tipo', 'f-stato']) $(id).oninput = mostra;
addEventListener('storage', mostra);
mostra();

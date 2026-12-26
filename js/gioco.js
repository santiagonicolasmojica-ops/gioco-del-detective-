{
const $ = q => document.querySelector(q), schermo = $('#schermo'), dlg = $('#pannello'), dentro = $('#dentro'), CHIAVE = 'detective-1';
const VUOTO = () => ({ stelle: {}, luogo: 0, passo: 0, risolto: false });
window.S = { nome: '', livello: 2, maiuscolo: true, voce: true, vista: 'copertina', caso: 'gatto', casi: {}, libro: {}, fatti: {} };   // fatti: casi risolti almeno una volta
const segna = (id, n) => { S.libro[id] = Math.max(S.libro[id] || 0, n); };   // il taccuino resta anche se il caso ricomincia
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch {} };
const caso = () => CASI.find(c => c.id === S.caso) || CASI[0];
const prog = () => S.casi[caso().id] ||= VUOTO();
const luogo = () => caso().luoghi[prog().luogo];
const stelle = err => err === 0 ? 3 : err < 3 ? 2 : 1;
const disegnaStelle = n => `<span class="stelle" role="img" aria-label="${n} stelle su 3">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'piena' : ''}"><path d="M12 2l3 6.5 7 .9-5.100 4.900 1.300 7L12 17.900 5.800 21.300l1.300-7L2 9.400l7-.9z"/></svg>`).join('')}</span>`;
const nomeDet = () => S.nome ? `detective ${S.nome}` : 'detective';
const lettere = () => document.body.classList.toggle('maiu', S.maiuscolo);

function apri() { if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
function chiudi() { if (dlg.open) dlg.close(); }
dlg.addEventListener('close', () => { turno++; tasto = null; if (haVoce) speechSynthesis.cancel(); mostra(); });
$('#chiudi').onclick = chiudi;
function pagina(html, bottone, poi, voce) {
  tasto = null; dentro.innerHTML = `${html}<div class="fila"><button class="vai" id="avanti">${bottone}</button></div>`; apri();
  $('#avanti').onclick = poi; $('#avanti').focus({ preventScroll: true }); if (voce) parla(voce);
}
const passi = n => `<ol class="passi">${['Leggo', 'Gioco', 'Scrivo'].map((t, i) => `<li class="${i < n ? 'fatto' : i === n ? 'ora' : ''}">${t}</li>`).join('')}</ol><div id="es"></div>`;

// ---------- schermate ----------
const VISTE = {
  copertina() {
    const stato = c => { const p = S.casi[c.id]; return p && !p.risolto && (p.luogo || Object.keys(p.stelle).length) ? 'Continua' : S.fatti[c.id] ? 'Risolto!' : 'Inizia'; };
    const prossimo = CASI.find(c => stato(c) === 'Continua') || CASI.find(c => !S.fatti[c.id]), risolti = CASI.filter(c => S.fatti[c.id]).length;
    schermo.innerHTML = `<section class="cop">${COPERTINA}<div class="carta"><h1>Scegli un caso</h1><p>Trova gli indizi, scrivi le parole e risolvi il mistero!${risolti ? ` <b>Casi risolti: ${risolti} su ${CASI.length}.</b>` : ''}</p>
      <label for="nome">Come ti chiami?</label><input id="nome" maxlength="14" autocomplete="off" placeholder="Scrivi il tuo nome" value="${sicuro(S.nome)}">
      <div class="casi">${CASI.map((c, i) => `<button data-caso="${c.id}" class="${c === prossimo ? 'prossimo' : S.fatti[c.id] ? 'fatto' : ''}"><i>${i + 1}</i>${svg(D[c.copertina])}<b>${c.titolo}</b><span>${stato(c)}</span></button>`).join('')}</div>
      <button id="palestra">Palestra: esercizi a sorpresa</button></div></section>`;
    $('#nome').oninput = e => { S.nome = e.target.value.trim(); salva(); };
    schermo.querySelectorAll('[data-caso]').forEach(b => b.onclick = () => {
      S.caso = b.dataset.caso; let p = prog(); if (p.risolto) p = S.casi[S.caso] = VUOTO();
      vai(!(p.luogo || Object.keys(p.stelle).length) ? 'storia' : p.luogo >= caso().luoghi.length ? 'finale' : 'luogo');
    });
    $('#palestra').onclick = palestra;
  },
  storia(i = 0) {
    const st = caso().storia[i], ultimo = i === caso().storia.length - 1;
    schermo.innerHTML = `<section class="storia"><div class="ill">${FIGURE[st.figura]}</div><div class="fumetto"><p>${st.testo}</p><div class="fila">${haVoce ? '<button id="leggi">Ascolta</button>' : ''}<button class="vai" id="poi">${ultimo ? 'Cerchiamo!' : 'Avanti'}</button></div></div></section>`;
    parla(st.testo);
    if (haVoce) $('#leggi').onclick = () => parla(st.testo, true);
    $('#poi').onclick = () => { suono('tic'); ultimo ? vai('luogo') : VISTE.storia(i + 1); };
  },
  luogo() {
    const l = luogo(); if (!l) return vai('finale');
    const p = prog(), manca = l.indizi.filter(x => !p.stelle[x.id]), indizi = l.indizi.map(x => x.id), testo = manca[0]?.cerca || 'Hai tutti gli indizi! Che cosa è successo?';
    schermo.innerHTML = `<section class="luogo"><div class="scena"><svg viewBox="0 0 1000 620" role="group" aria-label="${l.nome}">${SFONDI[l.sfondo]}${l.cose.map(([id, x, y, s]) => `<g class="cosa" data-id="${id}" tabindex="0" role="button" aria-label="${conArt(id)}" transform="translate(${x} ${y}) scale(${s})"><g class="dis">${id === 'albero' ? '' : '<rect x="-55" y="-50" width="110" height="104" fill="transparent"/>'}${D[id]}</g>${indizi.includes(id) && p.stelle[id] ? `<g transform="translate(34 -34) scale(${1 / s})"><circle r="21" fill="#17784f" stroke="#fff" stroke-width="5"/><path d="M-9 0l7 7 12-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}</g>`).join('')}${DAVANTI[l.sfondo] || ''}</svg><div class="nomeluogo">${l.nome}</div></div>
      <div class="banco"><div class="gino">${FIGURE[caso().gino || 'topo']}</div><div class="fumetto"><p id="dice">${testo}</p><div class="fila">${haVoce ? '<button id="leggi">Ascolta</button>' : ''}${manca.length ? '<button id="indica">Aiuto</button>' : '<button class="vai" id="deduci">Rispondi</button>'}</div></div>
      <ul class="tasca" aria-label="Indizi trovati">${l.indizi.map(x => `<li>${p.stelle[x.id] ? svg(D[x.id], undefined, x.id) : '<b>?</b>'}</li>`).join('')}</ul></div></section>`;
    parla(testo); let detto = testo;
    if (haVoce) $('#leggi').onclick = () => parla(detto, true);
    if ($('#indica')) $('#indica').onclick = () => schermo.querySelector(`[data-id=${manca[0].id}]`).classList.add('guarda');
    if ($('#deduci')) $('#deduci').onclick = deduzione;
    const tocca = g => {
      const id = g.dataset.id, ind = l.indizi.find(x => x.id === id);
      if (ind && !p.stelle[id]) return indizio(ind);
      suono('tic'); detto = ind ? ind.scopri : `${['i', 'gli', 'le'].includes(PAROLE[id].art) ? 'Sono' : 'È'} ${conArt(id)}. Non è un indizio. Cerca ancora!`; $('#dice').textContent = detto; parla(detto);
    };
    schermo.querySelectorAll('.cosa').forEach(g => { g.onclick = () => tocca(g); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocca(g); } }; });
  },
  finale() {
    const f = caso().finale, p = prog();
    if (p.risolto) {
      const v = Object.entries(p.stelle), tot = v.reduce((a, [, n]) => a + n, 0);
      schermo.innerHTML = `<section class="fine"><div class="ill">${FIGURE[f.figura]}</div><div class="diploma"><h1>Caso risolto!</h1><p>${f.testo}</p><p class="premio">Complimenti, ${sicuro(nomeDet())}! Hai scritto <b>${v.length} parole</b> e hai <b>${tot} stelle</b> su ${v.length * 3}.</p><div class="fila"><button class="vai" id="palestra">Palestra</button><button id="parole">Le mie parole</button><button id="altri">Altri casi</button><button id="ancora">Gioca ancora</button></div></div></section>`;
      $('#palestra').onclick = palestra; $('#parole').onclick = taccuino; $('#altri').onclick = () => vai('copertina'); $('#ancora').onclick = () => { S.casi[caso().id] = VUOTO(); vai('storia'); };
      return;
    }
    schermo.innerHTML = `<section class="fine"><div class="ill">${FIGURE[f.figura]}</div><div class="diploma"><h1>${f.titolo}</h1><p>${f.inizio}</p><div class="fila"><button class="vai" id="prove">Scopri il segreto</button></div></div></section>`;
    parla(`${f.titolo} ${f.inizio}`); $('#prove').onclick = provaFinale;
  },
};
function mostra() { (VISTE[S.vista] || VISTE.copertina)(); }
function vai(v) { S.vista = v; salva(); chiudiSenza(); mostra(); scrollTo(0, 0); }
function chiudiSenza() { if (dlg.open) dlg.close(); }

// ---------- indizi ----------
function indizio(ind) {
  suono('ok'); const id = ind.id;
  pagina(`${passi(0)}<div class="fig">${oggetto(id)}</div><p class="dom">Hai trovato un indizio! Leggi la parola.</p><p class="parolona">${id}</p>`, 'Ho letto', () => {
    dentro.innerHTML = passi(1);
    avvia($('#es'), id, ind.gioco, e1 => {
      dentro.innerHTML = passi(2);
      scrivi($('#es'), id, e2 => {
        const n = stelle(e1 + e2); prog().stelle[id] = n; segna(id, n); salva();
        pagina(`<div class="fig">${oggetto(id)}</div><p class="parolona">${id}</p>${disegnaStelle(n)}<p class="dom">${ind.scopri}</p>`, 'Nel taccuino!', () => luogo().indizi.every(x => prog().stelle[x.id]) ? deduzione() : chiudi(), ind.scopri);
      });
    });
  }, `Hai trovato un indizio! ${id}`);
}
function deduzione() {
  const l = luogo(), d = l.domanda;
  dentro.innerHTML = `<h2>Pensa, detective</h2><ul class="prove">${l.indizi.map(x => `<li>${oggetto(x.id)}<span>${x.scopri}</span></li>`).join('')}</ul><div id="es"></div>`; apri();
  scelta($('#es'), { testo: d.testo, giusta: d.giusta, altre: d.altre, aiuto: 'Rileggi gli indizi e riprova.' }, () => { const p = prog(); p.luogo++; vai(p.luogo < caso().luoghi.length ? 'luogo' : 'finale'); });
}
function provaFinale() {
  const f = caso().finale, p = prog(), x = f.passi[p.passo];
  if (!x) { p.risolto = true; S.fatti[caso().id] = 1; vai('finale'); suono('festa'); return parla(f.testo); }
  dentro.innerHTML = '<div id="es"></div>'; apri();
  const poi = err => { if (x.id) { p.stelle[x.id] = stelle(err); segna(x.id, p.stelle[x.id]); } p.passo++; salva(); provaFinale(); }, el = $('#es');
  if (x.tipo === 'scrivi') scrivi(el, x.id, poi, x.testo);
  else if (x.tipo === 'ordina') ordina(el, { testo: x.testo, pezzi: x.frase, classe: 'frase', figura: FIGURE[f.figura], finale: x.frase.join(' ') }, poi);
  else { const [g, d] = GIOCHI[x.tipo](null, x); g(el, { figura: FIGURE[f.figura], ...d }, poi); }
}

// ---------- palestra: esercizi a sorpresa con tutte le parole ----------
function palestra() {
  const QUANTI = 8, ids = mescola(Object.keys(PAROLE)).slice(0, QUANTI), tipi = mescola(['sillabe', 'iniziale', 'manca', 'battimani', 'articolo', 'scrivi', 'scrivi', 'manca']);
  let i = 0, primi = 0;
  const poi = err => { if (err === 0) primi++; i++; giro(); };
  const giro = () => {
    if (i === QUANTI) { suono('festa'); return pagina(`<div class="fig">${FIGURE.topo}</div><h2>Allenamento finito!</h2><p class="dom">Giusti al primo colpo: ${primi} su ${QUANTI}</p>`, 'Altri esercizi', palestra, 'Allenamento finito!'); }
    dentro.innerHTML = `<div class="barra" role="progressbar" aria-label="Esercizi fatti" aria-valuemin="0" aria-valuemax="${QUANTI}" aria-valuenow="${i}"><i style="width:${i / QUANTI * 100}%"></i></div><div id="es"></div>`; apri();
    const id = ids[i], t = tipi[i];
    if (t === 'scrivi') scrivi($('#es'), id, poi);
    else avvia($('#es'), id, { tipo: t === 'articolo' && ['i', 'le'].includes(PAROLE[id].art) ? 'iniziale' : t }, poi);
  };
  giro();
}

// ---------- taccuino e opzioni ----------
function taccuino() {
  const parti = CASI.map(c => {
    const ind = c.luoghi.flatMap(l => l.indizi), v = [...ind, ...c.finale.passi].map(x => x.id).filter(id => S.libro[id]);
    return v.length ? `<h3>${c.titolo}</h3><ul class="tac">${v.map(id => `<li>${oggetto(id)}<div><strong>${conArt(id)}</strong>${disegnaStelle(S.libro[id])}<span>${ind.find(x => x.id === id)?.scopri || c.finale.nota}</span></div></li>`).join('')}</ul>` : '';
  }).join('');
  dentro.innerHTML = `<h2>Il taccuino</h2>${parti || '<p class="dom">Il taccuino è vuoto. Trova il primo indizio!</p>'}`; apri();
}
function opzioni() {
  const gr = (nome, tit, k, vv) => `<fieldset><legend>${tit}</legend>${vv.map(([v, t, n]) => `<label><input type="radio" name="${nome}" id="${nome}-${v}" value="${v}" ${String(S[k]) === String(v) ? 'checked' : ''}><span><b>${t}</b>${n ? ` ${n}` : ''}</span></label>`).join('')}</fieldset>`;
  dentro.innerHTML = `<h2>Opzioni</h2>${gr('livello', 'Come scrivo le parole', 'livello', [[1, 'Copio.', 'Vedo la parola e metto le lettere.'], [2, 'Compongo.', 'Metto in ordine le lettere.'], [3, 'Scrivo da solo.', 'Uso tutta la tastiera.']])}
    ${gr('lettere', 'Lettere', 'maiuscolo', [[true, 'Maiuscole'], [false, 'Minuscole']])}${gr('voce', 'Voce e suoni', 'voce', [[true, 'Accesi'], [false, 'Spenti']])}<div class="fila"><button class="vai" id="ok">Fatto</button><button id="azzera">Ricomincia: ${caso().titolo}</button></div>`; apri();
  dentro.querySelectorAll('input').forEach(i => i.onchange = () => { if (i.name === 'livello') S.livello = +i.value; else S[i.name === 'lettere' ? 'maiuscolo' : 'voce'] = i.value === 'true'; lettere(); salva(); });
  $('#ok').onclick = chiudi;
  $('#azzera').onclick = e => { if (e.target.dataset.sicuro) { S.casi[caso().id] = VUOTO(); vai('copertina'); } else { e.target.dataset.sicuro = 1; e.target.textContent = 'Sicuro? Tocca ancora'; } };
}
$('#casa').onclick = () => vai('copertina'); $('#b-taccuino').onclick = taccuino; $('#b-opzioni').onclick = opzioni;
addEventListener('keydown', e => {
  if (!tasto || !dlg.open || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === 'Enter' && e.target.closest?.('button')) return;   // Invio preme già il pulsante scelto
  if (/^[a-z]$|^Backspace$|^Enter$/.test(k)) { e.preventDefault(); tasto(k); }
});

const inizia = d => {
  try { Object.assign(S, JSON.parse(localStorage.getItem(CHIAVE) || '{}')); } catch {}
  if (d?.S) Object.assign(S, d.S);
  Object.values(S.casi).forEach(p => Object.entries(p.stelle).forEach(([id, n]) => segna(id, n)));
  Object.entries(S.casi).forEach(([id, p]) => { if (p.risolto) S.fatti[id] = 1; });
  if (!VISTE[S.vista] || !d?.S) S.vista = 'copertina';
  lettere(); mostra();
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(inizia) : inizia(hot?.data);
}

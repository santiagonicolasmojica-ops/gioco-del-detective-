{ // Caso 4: il tesoro del pirata
const tarta = (x, y, s) => foto('tartaruga', x, y + 44 * s, s);
const nilo = (x, y, s) => persona(x, y, s, PERSONE.nilo);
Object.assign(D, {
  tartaruga: `${ombra(42, 50, 5)}${tarta(-6, 0, 1)}`,
  conchiglia: `${ombra(39, 47, 5)}${cosa('conchiglia')}`,
  granchio: `${ombra(41, 51, 5)}${cosa('granchio')}`,
  bottiglia: `${ombra(36, 53, 5)}${cosa('bottiglia')}`,
  ombrellone: `${cosa('ombrellone')}`,
  paletta: `${cosa('paletta')}`,
  bandiera: `${cosa('bandiera')}`,
  timone: `<g stroke="#8a4f24" stroke-width="9" stroke-linecap="round">${[0, 45, 90, 135].map(a => `<path d="M0-56V56" transform="rotate(${a})"/>`).join('')}</g><circle r="38" fill="none" stroke="#c98246" stroke-width="13"/><path d="M18-34c28 16 28 52 0 68" fill="none" stroke="#a5662f" stroke-width="12"/><circle r="13" fill="#e8b52a"/><circle r="5" fill="#8a4f24"/>`,
  pappagallo: `<path d="M-40 44h80" stroke="#8a4f24" stroke-width="9" stroke-linecap="round"/><path d="M4 20l-4 42 14-4 8-38z" fill="#2f86c2"/><path d="M-26-14c0-30 14-44 30-44s30 14 28 42c-2 34-12 56-28 58-20-4-30-26-30-56z" fill="#e8394a"/><path d="M8-10c14 0 26 6 24 0-2 30-12 50-26 52-8-18-8-36 2-52z" fill="#2f9fc4"/><path d="M12 14c8 2 14 0 19-4-3 18-12 30-25 32-4-8-2-20 6-28z" fill="#ffd23f"/><ellipse cx="-8" cy="-34" rx="14" ry="13" fill="#fff"/><circle cx="-7" cy="-36" r="5.500" fill="#23303a"/><circle cx="-9" cy="-38" r="2" fill="#fff"/><path d="M-20-40c-20 0-24 16-16 26 4-8 10-10 18-10z" fill="#3a3f45"/><path d="M-26-22c0 6 4 8 8 6v-8z" fill="#23303a"/><path d="M-8 44v-6M6 44v-6" stroke="#ff8a3c" stroke-width="7" stroke-linecap="round"/>`,
  corda: `${ombra(36, 50, 7)}<g fill="none" stroke="#d9a860" stroke-width="13"><ellipse cy="22" rx="42" ry="13"/><ellipse cy="8" rx="42" ry="13"/><ellipse cy="-6" rx="42" ry="13"/></g><g fill="none" stroke="#a87838" stroke-width="3" stroke-dasharray="4 9"><ellipse cy="22" rx="42" ry="13"/><ellipse cy="8" rx="42" ry="13"/><ellipse cy="-6" rx="42" ry="13"/></g><path d="M40-2c20-10 6-30 16-40" fill="none" stroke="#d9a860" stroke-width="11" stroke-linecap="round"/>`,
  botte: `${ombra(54, 42)}<path d="M-32-52h64c14 30 14 72 0 106h-64c-14-34-14-76 0-106z" fill="#c98246"/><path d="M10-52h22c14 30 14 72 0 106H10c10-34 10-76 0-106z" fill="#9c5f2c"/><path d="M-14-52c-6 34-6 72 0 106M10-52c6 34 6 72 0 106" stroke="#8a4f24" stroke-width="3" fill="none"/><path d="M-38-32h76M-38 34h76" stroke="#5f6d73" stroke-width="9"/><ellipse cy="-52" rx="32" ry="7" fill="#e8b678"/>`,
  mappa: `${ombra(37, 49, 5)}${cosa('mappa')}`,
  pala: `${cosa('pala')}`,
  baule: `${ombra(50, 58)}<path d="M-50-8l-6-26c-2-16 10-24 22-24h68c12 0 24 8 22 24l-6 26z" fill="#6a3b1c"/><path d="M-44-12l-4-20c0-12 8-16 16-16h64c8 0 16 4 16 16l-4 20z" fill="#3b2010"/><path d="M-54-10H54v58h-108z" fill="#a5662f"/><path d="M26-10h28v58H26z" fill="#7a4320"/><path d="M-54-10H54V0h-108z" fill="#e8b52a"/><path d="M-36-10v58M36-10v58" stroke="#e8b52a" stroke-width="9"/><rect x="-10" y="-4" width="20" height="22" rx="4" fill="#ffd23f"/><circle cy="5" r="4" fill="#6a3b1c"/><path d="M-6-44l28 6-6 30h-26z" fill="#fff"/><path d="M0-32l14 3M-2-24l14 3" stroke="#9fb0b8" stroke-width="3"/>`,
  pipistrello: `<path d="M0-60v14" stroke="#5b4a6a" stroke-width="5"/><path d="M-8-44c-30-10-50 4-52 34 10-10 18-8 22 2 8-8 16-6 20 4zM8-44c30-10 50 4 52 34-10-10-18-8-22 2-8-8-16-6-20 4z" fill="#6d5880"/><path d="M8-44c30-10 50 4 52 34-10-10-18-8-22 2-8-8-16-6-20 4z" fill="#55436a"/><ellipse cy="-18" rx="17" ry="28" fill="#8a74a0"/><circle cy="16" r="21" fill="#8a74a0"/><path d="M-19 24l-3 24 17-13zM19 24l3 24-17-13z" fill="#6d5880"/><circle cx="-8" cy="14" r="5" fill="#fff"/><circle cx="8" cy="14" r="5" fill="#fff"/><circle cx="-8" cy="14" r="3" fill="#23303a"/><circle cx="8" cy="14" r="3" fill="#23303a"/><path d="M-6 4c4-4 8-4 12 0" stroke="#3b2c48" stroke-width="3" fill="none" stroke-linecap="round"/>`,
});
const onda = (y, c, f = 0) => { let d = `M-40 ${y}`; for (let i = 0; i < 14; i++) d += `q20 ${i % 2 ^ f ? 14 : -14} 80 0`; return `<path d="${d}V620H-40z" fill="${c}"/>`; };
Object.assign(SFONDI, {
  spiaggia: `<image href="${IMG}spiaggia.jpg" y="-20" width="1000" height="667"/><g transform="translate(600 535) rotate(20) scale(.5)">${cosa('piuma-rossa')}</g>`,
  nave: `<image href="${IMG}nave.jpg" y="-30" width="1000" height="667"/><path d="M770 395h90l14 160H756z" fill="#8a4f24" stroke="#4a2814" stroke-width="3"/><path d="M830 395h30l14 160h-40z" fill="#6a3b1c"/>`,
  grotta: `<image href="${IMG}grotta.jpg" y="-47" width="1000" height="667"/>`,
});
Object.assign(FIGURE, {
  nilo: svg(nilo(0, 0, 1), riquadro('nilo')),
  messaggio: scena('bottiglia', 'Una bottiglia e una mappa del tesoro nel mare'),
  tartarughe: `<svg viewBox="100 70 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tante piccole tartarughe sulla spiaggia">${soloFoto(SFONDI.spiaggia)}
    ${nilo(740, 500, 1.45)}${topo(255, 500, 1.4)}<ellipse cx="500" cy="490" rx="120" ry="28" fill="#c79a4c"/><ellipse cx="500" cy="494" rx="98" ry="19" fill="#9c7030"/>${[[440, 486], [476, 478], [516, 484], [552, 480], [496, 494]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="#fff"/><path d="M${x + 6} ${y - 21}c14 6 16 36 2 42 4-14 4-30-2-42z" fill="#dfe5ee"/>`).join('')}<path d="M424 482l8-7 7 8 8-8 9 6" fill="none" stroke="#9db4c0" stroke-width="3"/>
    ${tarta(500, 446, .85)}${[[380, 545, .7, '#6fc07a'], [470, 562, .75, '#4aa35a'], [570, 545, .7, '#59b5a0'], [650, 565, .75, '#6fc07a'], [560, 590, .6, '#4aa35a']].map(([x, y, s, c]) => tarta(x, y, s, c, '#a5803f')).join('')}</svg>`,
});
}

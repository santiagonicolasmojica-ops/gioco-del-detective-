{ // Caso 10: il castello misterioso
const drago = (x, y, s, sopra = '') => foto('scintilla', x, y, s) + `<g transform="translate(${x} ${y}) scale(${s})">${sopra}</g>`;
const lentona = `<path d="M18 18L46 48" stroke="#5a3520" stroke-width="15" stroke-linecap="round"/><path d="M16 16l8 8" stroke="#b4c0c3" stroke-width="13"/><circle cx="-10" cy="-10" r="36" fill="#d5f3f5cc" stroke="#ffd23f" stroke-width="11"/><path d="M12-38c24 12 26 44-2 58" stroke="#e0a31f" stroke-width="11" fill="none"/><path d="M-32-16c4-10 10-16 20-18" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>`;
const olga = (x, y, s, bocca) => persona(x, y, s, { ...PERSONE.olga, bocca });
const torre = (x, y, w, h, tetto) => `<path d="M${x - w / 2} ${y}v${-h}h${w}v${h}z" fill="#b8b4cc"/><path d="M${x + w * .15} ${y}v${-h}h${w * .35}v${h}z" fill="#938fae"/>${tetto ? `<path d="M${x - w * .65} ${y - h}L${x} ${y - h - w * 1.1}l${w * .65} ${w * 1.1}z" fill="#8f2d6b"/><path d="M${x} ${y - h - w * 1.1}l${w * .65} ${w * 1.1}h${-w * .45}z" fill="#6b1d50"/><path d="M${x} ${y - h - w * 1.1}v-26l24 8-24 9" fill="#ffd23f" stroke="#ffd23f" stroke-width="3"/>` : [0, 1, 2, 3].map(i => `<rect x="${x - w / 2 - 4 + i * (w + 8) * .286}" y="${y - h - 20}" width="${(w + 8) * .143}" height="22" fill="${i > 2 ? '#938fae' : '#b8b4cc'}"/>`).join('')}<path d="M${x - 11} ${y - h + 74}v-26c0-16 22-16 22 0v26z" fill="#3a2f5a"/>`;
const pietre = (c, y0, y1) => { let r = ''; for (let y = y0, k = 0; y < y1; y += 62, k++) { r += `<path d="M0 ${y}h1000" stroke="${c}" stroke-width="4"/>`; for (let x = k % 2 ? 60 : 120; x < 1000; x += 125) r += `<path d="M${x} ${y}v${Math.min(62, y1 - y)}" stroke="${c}" stroke-width="4"/>`; } return r; };
Object.assign(D, {
  drago: `${ombra(56, 46, 5)}${drago(0, 48, .74)}`,
  castello: `<g transform="translate(0 58) scale(.36)">${torre(-100, 0, 80, 170, 1)}${torre(100, 0, 80, 170, 1)}<path d="M-80 0v-130H80V0z" fill="#c9c6da"/><path d="M-80-130v-22h24v22h24v-22h24v22h24v-22h24v22h24v-22h24v22z" fill="#c9c6da"/>${torre(0, -130, 70, 100, 1)}<path d="M-34 0v-56c0-44 68-44 68 0V0z" fill="#5a3520"/><path d="M-12 0v-88M12 0v-88" stroke="#3b2010" stroke-width="4"/></g>`,
  scudo: `${cosa('scudo')}`,
  pozzo: `${ombra(51, 43, 5)}${cosa('pozzo')}`,
  freccia: `${cosa('freccia')}`,
  cespuglio: `${ombra(39, 52, 5)}${cosa('cespuglio')}`,
  armatura: `${ombra(53, 26, 5)}${cosa('armatura')}`,
  specchio: `${ombra(53, 35, 5)}${cosa('specchio')}`,
  trono: `${ombra(51, 39, 5)}${cosa('trono')}<g fill="#f0c98a" stroke="#8a5a2a" stroke-width=".8"><circle cx="-8" cy="14" r="2.600"/><circle cx="2" cy="18" r="3.200"/><circle cx="11" cy="13" r="2.200"/><circle cx="-3" cy="22" r="1.800"/></g>`,
  tappeto: `<path d="M-40-20h80l18 44h-116z" fill="#8f2d6b"/><path d="M-32-13h64l12 30h-88z" fill="none" stroke="#ffd23f" stroke-width="5"/><path d="M-14 4c6-10 22-10 28 0-6 8-22 8-28 0z" fill="#ffd23f"/><path d="M-46-18l-6-4M-50-8l-7-2M-54 4l-7 0M-58 16l-6 2M46-18l6-4M50-8l7-2M54 4l7 0M58 16l6 2" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`,
  spada: `<g transform="rotate(38)"><path d="M-8-60h16l0 72H-8z" fill="#cbd8e0"/><path d="M0-60h8v72H0z" fill="#9fb0b8"/><path d="M-8-60L0-72l8 12z" fill="#e8f0f4"/><path d="M-24 14h48" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/><path d="M0 18v22" stroke="#7a4320" stroke-width="10"/><circle cy="46" r="8" fill="#e8566b"/></g>`,
  lente: lentona,
  squama: `<path d="M0-50c34 14 50 40 42 64-6 20-24 34-42 40-18-6-36-20-42-40-8-24 8-50 42-64z" fill="#4ab58f"/><path d="M0-50c34 14 50 40 42 64-6 20-24 34-42 40 20-30 20-70 0-104z" fill="#2f8f6e"/><path d="M0-34V38M-16-20c-10 12-14 26-10 40M16-20c10 12 14 26 10 40" stroke="#b9f0d8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M36-40l3-9 3 9 9 3-9 3-3 9-3-9-9-3z" fill="#fff"/>`,
  fumetto: `<path d="M-56-34c20-10 40-8 56 2 16-10 36-12 56-2v72c-20-8-40-8-56 2-16-10-36-10-56-2z" fill="#fff"/><path d="M0-32c16-10 36-12 56-2v72c-20-8-40-8-56 2z" fill="#e8eef2"/><path d="M-48-28c14-6 28-5 40 1v24c-12-5-26-5-40 0z" fill="#ffd23f"/><path d="M-48 4c14-5 28-5 40 1v24c-12-5-26-5-40 0z" fill="#2f9fc4"/><path d="M8-27c12-6 26-7 40-1v58c-14-5-28-5-40 0z" fill="#e8566b"/><path d="M28-20l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/><circle cx="-34" cy="-16" r="6" fill="#e8566b"/><path d="M-24-16h12" stroke="#23303a" stroke-width="4"/><path d="M-40 20l8-10 8 10z" fill="#fff"/><path d="M-56-34v72c20-8 40-8 56 2V-32M0-32c16-10 36-12 56-2v72c-20-8-40-8-56 2" fill="none" stroke="#4a5559" stroke-width="4" stroke-linejoin="round"/>`,
  fazzoletto: `${ombra(42, 48, 5)}<path d="M-50 36c4-30-4-50-2-70 24 12 34-8 52-4 14 4 28 14 50 0-6 26 4 46 2 72-20 10-30-4-50 2-22 6-34 10-52 0z" fill="#fff"/><path d="M14-32c12 2 22 4 36-6-6 26 4 46 2 72-10 6-20 4-30 1 6-22 4-46-8-67z" fill="#d5e3ec"/><path d="M-36-16c8 16 4 32 2 48M-12-28c4 20 2 40 0 58M34-18c-4 14 0 30 2 44" stroke="#b4c8d6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50-38c-6 26 4 46 2 72l-8 3c-10-4-2-12-12-18 8-8-4-16 6-24-6-10 0-18-2-26z" fill="#5a4334"/><path d="M-46-26l10 5M-46 28l12 4" stroke="#e8566b" stroke-width="5" stroke-linecap="round"/>`,
});
Object.assign(SFONDI, {
  cortile: `<image href="${IMG}cortile.jpg" y="-40" width="1000" height="667"/>`,
  trono: `<image href="${IMG}trono.jpg" y="-40" width="1000" height="667"/>`,
  torre: `<image href="${IMG}torre.jpg" y="-40" width="1000" height="667"/><path d="M960 496c-70 54-142 46-144-16-1-14 2-22 6-30 12 6 18 14 20 28 4 30 40 30 98-14z" fill="#5fae4a" stroke="#2c5a26" stroke-width="4" stroke-linejoin="round"/><path d="M826 414c14 12 22 26 22 42l-40-2c2-16 8-30 18-40z" fill="#ff9a3c" stroke="#9a4a10" stroke-width="4" stroke-linejoin="round"/><clipPath id="tenda"><path d="M940 355c-14 60-31 100-31 127l4 62h87V355z"/></clipPath><image href="${IMG}torre.jpg" y="-40" width="1000" height="667" clip-path="url(#tenda)"/>`,
});
Object.assign(FIGURE, {
  olga: svg(olga(0, 0, 1, 'oh'), riquadro('olga')),
  castellone: scena('castello', 'Un sentiero di scintille porta al castello sulla collina'),
  senzalente: svg(topo(0, 0, 1, 'gino-senza-lente'), '-85 -195 205 203'),
  lettura: `<svg viewBox="100 60 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Il draghetto legge un libro con Gino, la regina e gli amici">${soloFoto(SFONDI.torre)}${nonna(345, 440, 1.05, 'felice')}${ugo(660, 440, 1.05)}${topo(235, 550, 1.3)}${olga(770, 550, 1.35, 'ride')}<ellipse cx="500" cy="552" rx="140" ry="16" fill="#2a1a2055"/>${drago(500, 550, 1.75, '<g fill="#ffffff44" stroke="#c23b3b" stroke-width="3.500" stroke-linecap="round"><circle cx="-19.500" cy="-102" r="15"/><circle cx="19.500" cy="-102" r="15"/><path d="M-4.500-103q4.500-4 9 0M-34.500-104l-8-3M34.500-104l8-3" fill="none"/></g>')}<g transform="translate(500 505) scale(1.15)">${D.fumetto}</g></svg>`,
});
}

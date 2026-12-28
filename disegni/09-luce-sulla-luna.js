{ // Caso 9: la luce sulla Luna
const alieno = (x, y, s) => foto('zip', x, y, s);
const dora = (x, y, s, bocca) => persona(x, y, s, { ...PERSONE.dora, bocca });
const razzo = (x, y, s, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M-14 52c-4 18 6 30 14 44 8-14 18-26 14-44z" fill="#ff9a2c"/><path d="M-7 52c-2 10 3 16 7 24 4-8 9-14 7-24z" fill="#ffe27a"/><path d="M-26 14l-26 28 4 16 26-12zM26 14l26 28-4 16-26-12z" fill="#c23b3b"/><path d="M-26 50c-10-50 0-96 26-122 26 26 36 72 26 122z" fill="#f4f7fa"/><path d="M0-72c26 26 36 72 26 122H8c10-44 8-88-8-122z" fill="#cbd8e3"/><path d="M-19-38C-14-52-8-64 0-72c8 8 14 20 19 34z" fill="#e8483f"/><circle cy="-8" r="13" fill="#5aa9c4" stroke="#2c5f8a" stroke-width="6"/><path d="M-28 34h56" stroke="#e8483f" stroke-width="8"/></g>`;
Object.assign(D, {
  alieno: alieno(0, 58, .74),
  luna: `${cosa('luna')}`,
  telescopio: `${ombra(53, 50, 5)}${cosa('telescopio')}`,
  messaggio: `<g transform="rotate(-5)"><path d="M-48-46h96v92h-96z" fill="#2a1a2033" transform="translate(5 5)"/><path d="M-50-48h96v92h-96z" fill="#fff"/><path d="M-40-34h76" stroke="#d5dfe6" stroke-width="5"/>${[[-32, -14, 'l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z', '#ffb52a']].map(([x, y, d, c]) => `<path d="M${x} ${y - 12}${d}" fill="${c}" transform="translate(4 0)"/>`).join('')}<circle cx="0" cy="-10" r="11" fill="#e8566b"/><path d="M18 0l12-22 12 22z" fill="#2f9fc4"/><circle cx="-28" cy="24" r="11" fill="#2f9fc4"/><path d="M-12 34L0 12l12 22z" fill="#e8566b"/><rect x="20" y="13" width="20" height="20" fill="#4aa35a"/></g>`,
  stella: `${cosa('stella')}`,
  pianeta: `${cosa('pianeta')}`,
  casco: `${ombra(45, 48, 5)}${cosa('casco')}`,
  cintura: `${cosa('cintura')}`,
  bottone: `${cosa('bottone')}`,
  tuta: `${cosa('tuta')}`,
  leva: `${ombra(45, 37, 5)}${cosa('leva')}`,
  impronta: `<g fill="#6f7488"><ellipse cy="22" rx="26" ry="30"/><ellipse cx="-28" cy="-22" rx="12" ry="19" transform="rotate(-22 -28 -22)"/><ellipse cy="-34" rx="12" ry="20"/><ellipse cx="28" cy="-22" rx="12" ry="19" transform="rotate(22 28 -22)"/></g><g fill="#565b70"><ellipse cx="3" cy="18" rx="19" ry="23"/><ellipse cx="2" cy="-37" rx="8" ry="14"/><ellipse cx="-26" cy="-25" rx="8" ry="13" transform="rotate(-22 -26 -25)"/><ellipse cx="30" cy="-25" rx="8" ry="13" transform="rotate(22 30 -25)"/></g>`,
  antenna: `${ombra(53, 45, 5)}${cosa('antenna')}`,
  torcia: `<g transform="translate(-16 0)"><path d="M43 -13L64 -12L32 38L22 24z" fill="#fff0a8" opacity=".35"/><path d="M43 -13L74 -10L40 47L22 24z" fill="#fff0a8" opacity=".35"/><path d="M43 -13L84 -9L48 57L22 24z" fill="#fff0a8" opacity=".35"/>${cosa('torcia')}</g>`,
  roccia: `${ombra(45, 47, 5)}${cosa('roccia')}`,
});
const buchi = a => a.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .3}" fill="#9a9db0"/><ellipse cx="${x}" cy="${y + r * .06}" rx="${r * .82}" ry="${r * .2}" fill="#848799"/>`).join('');
const terra = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 50})"><circle r="50" fill="#3f9fd6"/><path d="M-40-26c14-16 34-20 44-12-4 12-16 12-18 24-12 6-24 0-26-12zM6-4c16-8 34-4 40 6-4 20-16 32-28 34-10-10-18-26-12-40z" fill="#5cb85a"/><path d="M12-48c50 14 48 84-4 98 26-28 26-68 4-98z" fill="#0b1c3a44"/></g>`;
Object.assign(SFONDI, {
  osservatorio: `<image href="${IMG}osservatorio.jpg" y="-30" width="1000" height="667"/><circle cx="532" cy="222" r="44" fill="#fff" opacity=".18"/><path d="M532 196l7 17 19 1-15 12 5 18-16-10-16 10 5-18-15-12 19-1z" fill="#fff" stroke="#ff8a3c" stroke-width="3"/>`,
  razzo: `<image href="${IMG}razzo.jpg" y="-40" width="1000" height="667"/>`,
  luna: `<image href="${IMG}luna.jpg" y="-30" width="1000" height="667"/>`,
});
Object.assign(FIGURE, {
  dora: svg(dora(0, 0, 1, 'oh'), riquadro('dora')),
  lucina: scena('lucina', 'La Luna con una lucina che brilla', '<circle cx="531" cy="338" r="62" fill="#fff" opacity=".35"/><path transform="translate(531 338) scale(2.2)" d="M0-34l7 27 27 7-27 7-7 27-7-27-27-7 27-7z" fill="#fff" stroke="#ff8a3c" stroke-width="2.500"/>'),
  duealieni: svg(alieno(-62, 56, .74) + alieno(62, 56, .74), '-130 -70 260 135'),
  amicospaziale: `<svg viewBox="100 70 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zip l’alieno con Gino e Dora sulla Luna">${SFONDI.luna}${topo(270, 550, 1.4)}${dora(730, 550, 1.4, 'ride')}<ellipse cx="500" cy="552" rx="110" ry="14" fill="#23303a44"/>${alieno(500, 548, 1.75)}${[[400, 200], [600, 220], [500, 170]].map(([x, y], i) => `<path transform="translate(${x} ${y}) scale(${1.1 - i * .2})" d="M0 14C-30-6-14-28 0-12 14-28 30-6 0 14z" fill="#ff7fa8"/>`).join('')}</svg>`,
});
}

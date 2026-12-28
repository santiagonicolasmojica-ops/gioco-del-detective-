{ // Caso 5: il gallo senza voce
const occhi = (x, y, r = 5, chiusi) => chiusi ? `<path d="M${-x - r} ${y}q${r} ${r} ${2 * r} 0M${x - r} ${y}q${r} ${r} ${2 * r} 0" fill="none" stroke="#23303a" stroke-width="3.500" stroke-linecap="round"/>` : `<circle cx="${-x}" cy="${y}" r="${r}" fill="#23303a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#23303a"/><circle cx="${-x - 1.5}" cy="${y - 2}" r="${r * .35}" fill="#fff"/><circle cx="${x - 1.5}" cy="${y - 2}" r="${r * .35}" fill="#fff"/>`;
const gallo = dorme => foto('chicco', 0, 58) + (dorme ? '<g transform="translate(-29.6 -37.6)"><circle r="3.1" fill="#d8423a"/><path d="M-2.8-.3q2.8 2.800 5.600 0" fill="none" stroke="#4a1c14" stroke-width="1.100" stroke-linecap="round"/></g>' : '');
const rosa = (x, y, s, bocca) => persona(x, y, s, { ...PERSONE.rosa, bocca });
Object.assign(D, {
  gallo: gallo(),
  pecora: `${ombra(54, 44, 5)}${cosa('pecora')}`,
  agnello: foto('agnello', 0, 56),
  gallina: `${ombra(53, 38, 5)}${cosa('gallina')}`,
  paglia: `${ombra(37, 53, 5)}${cosa('paglia')}`,
  cesto: `${ombra(45, 43, 5)}${cosa('cesto')}`,
  mucca: `${ombra(53, 45, 5)}${cosa('mucca')}`,
  cavallo: `${ombra(56, 36, 5)}${cosa('cavallo')}`,
  campana: `${cosa('campana')}`,
  stivale: `${ombra(55, 40, 5)}${cosa('stivale')}`,
  cancello: `${cosa('cancello')}`,
  latte: `${ombra(55, 22, 5)}${cosa('latte')}`,
  trattore: `${ombra(53, 49, 5)}${cosa('trattore')}`,
  zucca: `${ombra(46, 49, 5)}${cosa('zucca')}`,
});
const fienile = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0v-110L0-170l110 60V0z" fill="#c23b3b"/><path d="M40 0v-148l70 38V0z" fill="#962a30"/><path d="M-122-104L0-172l122 68" fill="none" stroke="#fff3df" stroke-width="13"/><path d="M-38 0v-76h76V0z" fill="#7c2028" stroke="#fff3df" stroke-width="7"/><path d="M-38-76L38 0M38-76L-38 0" stroke="#fff3df" stroke-width="6"/></g>`;
const prato = `${cielo('pr', '#6cc6ea', '#e8f7e4')}${nube(200, 90)}${nube(560, 60, .7)}<path d="M0 350c200-90 420-70 600-20 160-50 300-40 400-10v300H0z" fill="#a5d78a"/>${fienile(180, 380, 1)}<path d="M0 390c300-40 700-30 1000 0v230H0z" fill="#7fbf5c"/><path d="M0 540c300-40 600 20 1000-20v100H0z" fill="#69ab49"/>`;
const staccionata = (y, x0 = 0, x1 = 1000) => `<path d="M${x0} ${y}H${x1}M${x0} ${y + 36}H${x1}" stroke="#e8c08a" stroke-width="13"/>` + [...Array(Math.ceil((x1 - x0) / 90))].map((_, i) => `<path d="M${x0 + 30 + i * 90} ${y - 22}v90" stroke="#c98f4c" stroke-width="16" stroke-linecap="round"/>`).join('');
const passo = (x, y, g) => `<path transform="translate(${x} ${y}) rotate(${g})" d="M0 14V-4M0-4l-11-13M0-4v-17M0-4l11-13" stroke="#4f2c12" stroke-width="6" stroke-linecap="round" fill="none"/>`;
Object.assign(SFONDI, {
  pollaio: `<image href="${IMG}pollaio.jpg" y="-40" width="1000" height="667"/><text x="500" y="314" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="30" fill="#7a1f1f">CHICCO</text>${[[575, 590, 70], [640, 575, 65], [704, 556, 65], [764, 535, 58], [818, 510, 48], [862, 482, 40]].map(a => passo(...a)).join('')}`,
  stalla: `<image href="${IMG}stalla.jpg" y="-40" width="1000" height="667"/>`,
  ovile: `<image href="${IMG}ovile.jpg" y="-20" width="1000" height="667"/>`,
});
DAVANTI.ovile = `<g transform="translate(722 401) rotate(25) scale(.42)" pointer-events="none">${cosa('piuma-verde')}</g>`;
const zeta = (x, y, s) => `<text x="${x}" y="${y}" font-family="Grandstander,sans-serif" font-weight="900" font-size="${s}" fill="#fff">z</text>`;
Object.assign(FIGURE, {
  rosa: svg(rosa(0, 0, 1, 'oh'), riquadro('rosa')),
  fattoria: scena('fattoria', 'Il sole è alto e la mucca dorme ancora'),
  novebottiglie: svg([0, 1, 2, 3, 4].map(i => `<g transform="translate(${i * 80 - 160} 0)">${D.latte}</g>`).join(''), '-210 -70 420 135'),
  ninnananna: `<svg viewBox="100 70 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Il gallo dorme vicino a un agnello">${SFONDI.ovile}${rosa(745, 510, 1.5, 'ride')}${topo(235, 510, 1.4)}
    <path d="M330 560c0-50 80-80 170-80s170 30 170 80z" fill="#f2c94c"/><path d="M540 484c80 8 130 38 130 76H560c10-30 0-60-20-76z" fill="#d3a42a"/><g transform="translate(555 420) scale(1.9)">${cosa('pecora')}</g><g transform="translate(440 480) scale(1.35)">${D.agnello}</g><g transform="translate(618 492) scale(1.2)">${gallo(true)}</g>${zeta(640, 420, 34)}${zeta(664, 392, 44)}<g stroke="#e0b030" stroke-width="6" stroke-linecap="round"><path d="M350 552l40-14M420 566l44-8M500 556l40 6M600 566l40-12"/></g></svg>`,
});
}

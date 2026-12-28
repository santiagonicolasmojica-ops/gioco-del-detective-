{ // Caso 7: la valigia scambiata
const pinguino = (x, y, s, sopra = '') => foto('pino', x, y, s) + `<g transform="translate(${x} ${y}) scale(${s})">${sopra}</g>`;
const cilindro = (x, y, s, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M-30 0c4-24 0-44-4-58h68c-4 14-8 34-4 58z" fill="#23303a"/><path d="M12 0c6-22 4-42 2-58h20c-4 14-8 34-4 58z" fill="#121b22"/><path d="M-31-16h62l1 14h-64z" fill="#d8323f"/><ellipse rx="52" ry="9" fill="#23303a"/></g>`;
const mago = (x, y, s, bocca, cap = true) => persona(x, y, s, { ...PERSONE.mago, bocca, sopra: cap ? cilindro(0, -156, .95) : '' });
Object.assign(D, {
  pinguino: `${ombra(56, 40, 5)}${pinguino(0, 56, .78)}`,
  valigia: `${ombra(43, 49, 5)}${cosa('valigia')}`,
  biglietto: `${cosa('biglietto')}`,
  fischietto: `${cosa('fischietto')}`,
  lampione: `${cosa('lampione')}`,
  sciarpa: `${ombra(43, 48, 5)}${cosa('sciarpa')}`,
  ghiaccio: `${cosa('ghiaccio')}`,
  giornale: `${cosa('giornale')}`,
  panino: `${ombra(33, 51, 5)}${cosa('panino')}`,
  slitta: `${cosa('slitta')}`,
  pupazzo: `${ombra(56, 39, 5)}${cosa('pupazzo')}`,
  pesce: `${cosa('pesce')}`,
  abete: `${ombra(55, 41, 5)}${cosa('abete')}`,
});
const neve = (y, c = '#fff', d = 0) => `<path d="M0 ${y}c200-${50 + d} 420 ${20 + d} 600-10s300-30 400 0V620H0z" fill="${c}"/>`;
const fiocchi = [[70, 60], [160, 150], [250, 50], [330, 200], [420, 90], [510, 30], [560, 160], [660, 70], [740, 190], [830, 40], [930, 120], [970, 240], [40, 260]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>`).join('');
const monti = `<path d="M-20 420L200 130l140 190L520 90l260 330z" fill="#7fa3c4"/><path d="M200 130l50 68-26-4-22 22-24-22-30 4zM520 90l66 84-32-6-30 26-28-28-32 8z" fill="#fff"/><path d="M640 420l200-220 200 220z" fill="#93b4d1"/><path d="M840 200l46 50-24-2-20 18-22-18-24 4z" fill="#fff"/>`;
Object.assign(SFONDI, {
  stazione: `<image href="${IMG}stazione.jpg" y="-20" width="1000" height="667"/><text x="481" y="122" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="22" fill="#ffd23f">TRENO</text><text x="481" y="149" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="22" fill="#ffd23f">DELLA NEVE</text>`,
  vagone: `<image href="${IMG}vagone.jpg" y="-40" width="1000" height="667"/>`,
  montagna: `<image href="${IMG}montagna.jpg" y="-20" width="1000" height="667"/>${[[330, 566], [380, 578], [430, 566], [480, 580], [530, 568]].map(([x, y]) => `<path transform="translate(${x} ${y}) rotate(80)" d="M0 10V0M0 0l-9-12M0 0v-15M0 0l9-12" stroke="#6f9cc4" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('')}`,
});
DAVANTI.montagna = `<g pointer-events="none">${cilindro(642, 296, .8, 6)}</g>`;
Object.assign(FIGURE, {
  mago: svg(mago(0, 0, 1, 'triste'), riquadro('arturo')),
  valigiaaperta: scena('valigia', 'Una valigia aperta piena di pesci'),
  spettacolo: `<svg viewBox="100 90 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Il pinguino, il mago e Gino sulla neve">${SFONDI.montagna}${topo(255, 560, 1.4)}${mago(755, 560, 1.45, 'ride')}<ellipse cx="500" cy="562" rx="150" ry="16" fill="#1c2c4f33"/>${pinguino(500, 558, 1.75, '<path d="M-36-74c20 12 52 12 72 0l4 14c-22 14-58 14-80 0z" fill="#e8566b"/><path d="M10-64h18l6 38H14z" fill="#b93550"/>' + cilindro(0, -132, .85, -4))}<g transform="translate(350 540) scale(.95)">${D.valigia}</g><g transform="translate(640 545) scale(.95)">${D.valigia}</g>${[[430, 250, '#ffd23f'], [580, 220, '#e8566b'], [390, 330, '#fff'], [620, 320, '#4aa35a']].map(([x, y, c]) => `<path transform="translate(${x} ${y})" d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="${c}"/>`).join('')}</svg>`,
});
}

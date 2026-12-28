{ // Caso 8: il ladro di calzini
const calza = (c, v, w = '#fff') => `<path d="M-18-50h34v52c0 8 6 10 18 16 18 8 16 34-4 34H2c-16 0-20-10-20-24z" fill="${c}"/><path d="M2-50h14v52c0 8 6 10 18 16 18 8 16 34-4 34H18C28 34-2 30 2 0z" fill="${v}"/><path d="M-20-54h38v14h-38z" fill="${w}"/><path d="M-18-26h34M-18-10h34" stroke="${w}" stroke-width="7"/><path d="M34 18c18 8 16 34-4 34-8-10-8-24 4-34z" fill="${w}"/>`;
const ghiro = (x, y, s, dorme) => foto('ronfo', x, y, s) + (dorme ? `<g transform="translate(${x} ${y}) scale(${s})">${[-15.2, 15.2].map(a => `<ellipse cx="${a}" cy="-95" rx="8.200" ry="8.600" fill="#a89c90"/><path d="M${a - 6.5}-94q6.500 6 13 0" fill="none" stroke="#3a2418" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>` : '');
const tea = (x, y, s) => persona(x, y, s, PERSONE.tea);
Object.assign(D, {
  calzini: `${cosa('calzini')}`,
  calzino: `${cosa('calzino')}`,
  ghiro: `${ombra(56, 44, 5)}${ghiro(-12, 56, .82)}`,
  tenda: `${ombra(45, 51, 5)}${cosa('tenda')}<path d="M22 26l7-2 6 4-1 7-8 2-6-5z" fill="#5a2f1c"/>`,
  chitarra: `${cosa('chitarra')}`,
  fuoco: `${ombra(45, 34, 5)}${cosa('fuoco')}`,
  ghianda: `${cosa('ghianda')}`,
  gufo: `${cosa('gufo')}`,
  castagna: `${ombra(39, 42, 5)}${cosa('castagna')}<path transform="translate(-6 0) scale(-1 1)" d="M34 38c10-10 20 4 10 8-12 4-12-12 2-10 10 2 14 10 22 4" fill="none" stroke="#2f9fc4" stroke-width="3.500" stroke-linecap="round"/>`,
  pigna: `${ombra(47, 36, 5)}${cosa('pigna')}`,
  foglia: `${cosa('foglia')}`,
  nocciola: `${ombra(43, 48, 5)}${cosa('nocciola')}`,
  letto: `${ombra(49, 49, 5)}${cosa('letto')}`,
  cucchiaio: `${cosa('cucchiaio')}`,
});
const tronco = (x, w, c, v, h = 470) => `<path d="M${x - w / 2} ${h}c${w * .3}-140 ${w * .1}-320 0-480h${w}c${-w * .1} 160 ${-w * .3} 340 0 480z" fill="${c}"/><path d="M${x + w * .15} ${h}c${w * .1}-140 0-320 0-480h${w * .35}c${-w * .1} 160 ${-w * .3} 340 0 480z" fill="${v}"/>`;
Object.assign(SFONDI, {
  campeggio: `<image href="${IMG}campeggio.jpg" y="-40" width="1000" height="667"/>${[['#e8566b', '#b93550', 660, 192], ['#4aa35a', '#2f8047', 735, 200], ['#ff8a3c', '#d0601a', 810, 194]].map(([a, b, x, y]) => `<g transform="translate(${x} ${y}) scale(.62)">${calza(a, b)}</g><path d="M${x - 2} ${y - 48}v18" stroke="#8a5828" stroke-width="7" stroke-linecap="round"/>`).join('')}<path d="M848 138v18" stroke="#8a5828" stroke-width="7" stroke-linecap="round"/>`,
  bosco: `<image href="${IMG}bosco.jpg" y="-40" width="1000" height="667"/>${[[470, 575, 20], [545, 560, -15], [620, 540, 25], [685, 518, -10], [740, 492, 15]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(0.3)">${D.ghianda}</g>`).join('')}`,
  tana: `<image href="${IMG}tana.jpg" y="-40" width="1000" height="667"/>${[[110, 288, 0], [150, 287, 0], [190, 286, 0], [230, 285, 0], [270, 284, 0]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(0.3)">${D.nocciola}</g>`).join('')}${[[140, 570, 20], [260, 592, -30], [420, 585, 60], [600, 595, 10], [880, 585, -40]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(0.42)">${D.foglia}</g>`).join('')}`,
});
Object.assign(FIGURE, {
  tea: svg(tea(0, 0, 1), riquadro('tea')),
  filo: scena('calzini', 'Cinque calzini stesi e una molletta vuota'),
  letargo: `<svg viewBox="100 60 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Il ghiro dorme in un letto di calzini">${SFONDI.tana}<ellipse cx="500" cy="540" rx="270" ry="22" fill="#2a1a2044"/>${[[300, 500, -70, '#e8566b', '#b93550'], [700, 500, 60, '#2f9fc4', '#1f7a9c'], [380, 520, -100, '#4aa35a', '#2f8047'], [620, 515, 100, '#ff8a3c', '#d0601a']].map(([x, y, g, a, b]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(1.2)">${calza(a, b)}</g>`).join('')}${ghiro(500, 510, 1.9, true)}${[[420, 520, -95, '#ffd23f', '#e0a31f', '#fff'], [510, 528, -85, '#8a6fd1', '#6549ac', '#ffd23f'], [590, 530, -95, '#e8566b', '#b93550', '#fff']].map(([x, y, g, a, b, w]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(1.15)">${calza(a, b, w)}</g>`).join('')}${topo(230, 545, 1.15)}${tea(790, 545, 1.2)}<text x="610" y="330" font-family="Grandstander,sans-serif" font-weight="900" font-size="40" fill="#fff">z</text><text x="640" y="290" font-family="Grandstander,sans-serif" font-weight="900" font-size="54" fill="#fff">z</text></svg>`,
});
}

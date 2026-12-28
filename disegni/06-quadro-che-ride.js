{ // Caso 6: il quadro che ride
// Il ritratto del re Tibo: allegro (pulito) oppure serio e scuro (sporco). Centro in x, y; largo 135 e alto 180 per s = 1.
const tela = (x, y, s, ride) => `<g transform="translate(${x} ${y}) scale(${s})"><image href="${IMG}scena-ritratto${ride ? '' : '-scuro'}.jpg" x="-67.500" y="-90" width="135" height="180"/></g>`;
const elio = (x, y, s, bocca) => persona(x, y, s, { ...PERSONE.elio, bocca }), marta = (x, y, s) => persona(x, y, s, PERSONE.marta);
Object.assign(D, {
  ritratto: tela(0, 0, .66, true),
  cornice: `${cosa('cornice')}`,
  corona: `${cosa('corona')}`,
  vaso: `${ombra(53, 34, 5)}${cosa('vaso')}`,
  sgabello: `${ombra(51, 35, 5)}${cosa('sgabello')}`,
  osso: `${cosa('osso')}`,
  dinosauro: `${ombra(49, 51, 5)}${cosa('dinosauro')}`,
  cappello: `${ombra(38, 51, 5)}${cosa('cappello')}`,
  pennello: `${cosa('pennello')}`,
  scopa: `${cosa('scopa')}`,
  spugna: `${ombra(29, 42, 5)}${cosa('spugna')}`,
  fotografia: `${cosa('fotografia')}`,
  occhiali: `${cosa('occhiali')}`,
  tavolozza: `${cosa('tavolozza')}`,
  sorriso: `${cosa('sorriso')}`,
});
const muro = (a, b) => `<rect width="1000" height="620" fill="${a}"/><path d="M0 330h1000v110H0z" fill="${b}"/><path d="M0 330h1000" stroke="#fff3df" stroke-width="10"/>`;
Object.assign(SFONDI, {
  quadri: `<image href="${IMG}quadri.jpg" y="-40" width="1000" height="667"/>${tela(500, 175, 1.5, true)}<rect x="445" y="322" width="110" height="28" rx="5" fill="#ffd23f"/><text x="500" y="343" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="20" fill="#6a3b1c">RE TIBO</text><g fill="#3b342d"><ellipse cx="850" cy="588" rx="8" ry="5"/><ellipse cx="890" cy="576" rx="7" ry="4"/><ellipse cx="930" cy="566" rx="6" ry="4"/><ellipse cx="968" cy="556" rx="6" ry="4"/></g>`,
  dinosauri: `<image href="${IMG}dinosauri.jpg" y="-40" width="1000" height="667"/><g fill="#3b342d"><ellipse cx="630" cy="482" rx="9" ry="5"/><ellipse cx="682" cy="488" rx="8" ry="5"/><ellipse cx="732" cy="498" rx="7" ry="4"/></g><rect x="410" y="502" width="180" height="42" rx="6" fill="#fff" stroke="#8a6f48" stroke-width="3"/><text x="500" y="532" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="25" fill="#2f6f86" textLength="160" lengthAdjust="spacingAndGlyphs">NON TOCCARE</text>`,
  laboratorio: `<image href="${IMG}laboratorio.jpg" y="-40" width="1000" height="667"/>`,
});
// Il cappello dimenticato in testa al dinosauro: la parola "cappello" è un indizio a parte.
Object.assign(FIGURE, {
  elio: svg(elio(0, 0, 1, 'oh'), riquadro('elio')),
  dueritratti: svg(`<rect x="-170" y="-110" width="340" height="220" fill="#8f3f5c"/>${tela(-84, 0, 1.05, false)}${tela(84, 0, 1.05, true)}<path d="M-8 0h12M0-9l9 9-9 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, '-170 -110 340 220'),
  restauro: `<svg viewBox="100 60 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Il quadro del re che sorride, con Marta, Elio e Gino">${SFONDI.quadri.replace(/<rect x="445".*$/s, '').replace('translate(500 175)', 'translate(500 212)')}${topo(210, 560, 1.4)}${elio(790, 560, 1.4)}${marta(645, 575, 1.45)}</svg>`,
});
}

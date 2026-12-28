// Tutti i disegni sono SVG. Gli oggetti stanno in un quadrato da -60 a 60. Luce da sinistra in alto.
const zampa = (x, y, r = 1, g = 0, c = '#6b3a22') => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${r})" fill="${c}"><path d="M0-1c6 0 10 6 9 10-1 4-5 3-9 3s-8 1-9-3C-10 5-6-1 0-1z"/><ellipse cx="-10" cy="-4" rx="3" ry="4.4"/><ellipse cx="-4" cy="-10" rx="3" ry="4.6"/><ellipse cx="4" cy="-10" rx="3" ry="4.6"/><ellipse cx="10" cy="-4" rx="3" ry="4.4"/></g>`;
const ombra = (y, rx, ry = 6) => `<ellipse cy="${y}" rx="${rx}" ry="${ry}" fill="#2a1a2033"/>`;

// Gatto seduto: la base è a y=0, alto circa 150.
const gatto = (x, y, s) => foto('briciola', x, y, s);

// Gino, il topo assistente: base y=0, alto circa 190.
const topo = (x, y, s, file = 'gino') => `<g transform="translate(${x} ${y}) scale(${s})"><image href="${IMG}${file}.webp" x="-87" y="-191" width="178.5" height="200"/></g>`;

const nonna = (x, y, s, umore = 'triste') => foto(umore === 'triste' ? 'nonna-triste' : 'nonna-felice', x, y, s);

const ugo = (x, y, s) => foto('ugo', x, y, s);
// Coniglio seduto: base a y=0, alto circa 215 con le orecchie.
const coniglio = (x, y, s) => foto('nuvola', x, y, s);
const maestra = (x, y, s) => foto('lia', x, y, s);
const candelina = (x, y, c) => `<rect x="${x - 3}" y="${y - 20}" width="6" height="20" fill="${c}"/><path d="M${x} ${y - 34}c6 8 4 13 0 13s-6-5 0-13z" fill="#ff9a3c"/>`;
const candeline = n => [...Array(n)].map((_, i) => candelina((i - (n - 1) / 2) * 10, -27, ['#2f9fc4', '#ff6b4a', '#4aa35a'][i % 3])).join('');

const D = {
  coniglio: coniglio(-3, 56, .53),
  fantasma: `<path d="M-42 50V-14c0-56 84-56 84 0v64c-8 8-14 8-21-3-7 11-14 11-21 0-7 11-14 11-21 0-7 11-13 11-21 3z" fill="#fff"/><path d="M14-54c18 6 28 20 28 40v64c-8 8-14 8-21-3 8-36 8-74-7-101z" fill="#cfdcec"/><ellipse cx="-14" cy="-14" rx="6" ry="9" fill="#23303a"/><ellipse cx="14" cy="-14" rx="6" ry="9" fill="#23303a"/><path d="M-8 6c4 7 12 7 16 0z" fill="#23303a"/><path d="M-22-51c-6-16 0-22 6-14M20-51c6-16 0-22-6-14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  lavagna: `<rect x="-60" y="-44" width="120" height="82" rx="3" fill="#c98246"/><path d="M60-41v76c0 2-1 3-3 3H-57l6-6H54v-76z" fill="#8a4f24"/><rect x="-54" y="-38" width="108" height="70" fill="#2b363b"/><path d="M-44-26l6 14M-38-26l-6 14M-30-20h12M-24-26v12" stroke="#8fa0a6" stroke-width="2"/><g opacity=".9">${zampa(-34, 22, .55, 10, '#fff')}${zampa(-14, 25, .55, -10, '#fff')}${zampa(8, 21, .55, 15, '#fff')}</g><path d="M22 26c8-6 14 2 24-4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-40" y="36" width="80" height="6" rx="2" fill="#e0a262"/>`,
  quaderno: `${ombra(40, 50, 5)}<path d="M-46-46h84c5 0 8 3 8 8v68c0 5-3 8-8 8h-84z" fill="#2f86c2"/><path d="M-36-40h76v70h-76z" fill="#fff"/><path d="M40-40c-10 2-8 10-2 12-10 0-12 10-3 13-8 2-6 12 5 11v-36zM20 30c2-10 10-8 11-2 2-8 9-6 9-2v4z" fill="#2f86c2"/><path d="M-28-24h44M-28-10h48M-28 4h50M-28 18h42" stroke="#9cc4dc" stroke-width="3"/><path d="M-28-30v52" stroke="#e8566b" stroke-width="2"/><path d="M-50-34h12M-50-18h12M-50-2h12M-50 14h12" stroke="#23303a" stroke-width="5" stroke-linecap="round"/>`,
  gesso: `${ombra(37, 39, 5)}${cosa('gesso')}`,
  banco: `${ombra(54, 52, 5)}<path d="M-42-10v62M42-10v62" stroke="#4a6a75" stroke-width="8" stroke-linecap="round"/><path d="M-42 30h84" stroke="#4a6a75" stroke-width="5"/><rect x="-46" y="-14" width="92" height="22" fill="#a5662f"/><rect x="-56" y="-24" width="112" height="13" rx="4" fill="#e8b678"/><path d="M-56-15h112" stroke="#c98f4c" stroke-width="4"/>`,
  matita: `${cosa('matita')}`,
  carota: `${cosa('carota')}`,
  bicchiere: `${cosa('bicchiere')}`,
  insalata: `${ombra(39, 48, 5)}${cosa('insalata')}`,
  pentola: `${ombra(38, 49, 5)}${cosa('pentola')}`,
  forchetta: `${cosa('forchetta')}`,
  banana: `${ombra(33, 51, 5)}${cosa('banana')}`,
  lenzuolo: `${ombra(45, 53, 5)}${cosa('lenzuolo')}`,
  cuscino: `${ombra(35, 50, 5)}${cosa('cuscino')}<path d="M-20-6l6-7M-8 2l8-5M-26 8l8-4M4-12l6-6M-4 16l8-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  ombrello: `${cosa('ombrello')}`,
  mappamondo: `${cosa('mappamondo')}`,
  gatto: gatto(-6, 58, .78),
  piatto: `${ombra(29, 46, 5)}${cosa('piatto')}`,
  chiave: `${cosa('chiave')}`,
  farina: `${ombra(52, 52, 5)}${cosa('farina')}`,
  forno: `${ombra(55, 52, 5)}${cosa('forno')}`,
  tazza: `${ombra(40, 36, 5)}${cosa('tazza')}`,
  uovo: `${ombra(48, 28, 5)}${cosa('uovo')}`,
  mela: `${ombra(46, 34, 5)}${cosa('mela')}`,
  nastro: `${cosa('nastro')}`,
  guanto: `${cosa('guanto')}`,
  bici: `${ombra(48, 56, 4)}${cosa('bici')}`,
  semaforo: `<path d="M0 34v24" stroke="#4a4d52" stroke-width="9"/><path d="M-16 58h32" stroke="#4a4d52" stroke-width="8" stroke-linecap="round"/>${cosa('semaforo')}<g fill="#23272ccc"><circle cy="-16.400" r="9.200"/><circle cy="7" r="9.200"/></g>`,
  panchina: `${ombra(47, 54, 5)}${cosa('panchina')}`,
  palloncino: `${cosa('palloncino')}`,
  candela: `<path d="M0-58c16 18 12 32 0 32s-16-14 0-32z" fill="#ff9a3c"/><path d="M0-46c8 10 6 18 0 18s-8-8 0-18z" fill="#ffe27a"/><path d="M0-28v10" stroke="#3a2418" stroke-width="4"/><rect x="-14" y="-18" width="28" height="58" rx="4" fill="#fff3df"/><path d="M4-18h6c2 0 4 2 4 4v54H4z" fill="#dcc6a4"/><path d="M-14-12c0 16 8 16 8 4 0 20 8 18 8-2" fill="#fff"/><path d="M-36 38h72c0 14-10 18-36 18s-36-4-36-18z" fill="#e8b52a"/><path d="M34 42c16-6 22 10 4 10" fill="none" stroke="#b98612" stroke-width="5"/>`,
  regalo: `${ombra(54, 52)}<rect x="-44" y="-14" width="88" height="68" rx="4" fill="#2f9fc4"/><path d="M18-14h26v64c0 2-2 4-4 4H18z" fill="#1f7a9c"/><rect x="-50" y="-26" width="100" height="19" rx="4" fill="#55bfe0"/><rect x="-8" y="-26" width="16" height="80" fill="#ffd23f"/><path d="M0-26c-12-28-38-28-36-12 2 10 20 14 36 12zM0-26c12-28 38-28 36-12-2 10-20 14-36 12z" fill="#ffd23f" stroke="#d99b1c" stroke-width="3"/><g transform="rotate(-8 -26 16)"><rect x="-42" y="6" width="32" height="18" rx="3" fill="#fff"/><text x="-26" y="19" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="11" fill="#23303a">GINO</text></g>`,
  ragno: `<path d="M0-60v32" stroke="#fff" stroke-width="2.500"/>${cosa('ragno')}`,
  sedia: `${ombra(54, 36, 5)}${cosa('sedia')}`,
  tamburo: `${ombra(48, 46)}<path d="M-46-18v44c0 24 92 24 92 0v-44z" fill="#e23b3b"/><path d="M18-4h28v30c0 10-12 16-28 18z" fill="#b0252c"/><path d="M-46-10l18 48 18-40 18 44 18-44 14 38" fill="none" stroke="#ffd23f" stroke-width="4"/><ellipse cy="-18" rx="46" ry="16" fill="#fff3df" stroke="#ffd23f" stroke-width="6"/><path d="M-30-56l26 36M34-56L10-22" stroke="#a5662f" stroke-width="6" stroke-linecap="round"/><circle cx="-4" cy="-20" r="6" fill="#a5662f"/><circle cx="10" cy="-22" r="6" fill="#a5662f"/>`,
  torta: `${ombra(52, 54)}<ellipse cy="46" rx="58" ry="10" fill="#dbe8ee"/><path d="M-48 8h96v34c-14 10-82 10-96 0z" fill="#f7a5b8"/><path d="M20 8h28v34c-6 4-16 6-28 7z" fill="#dc7d96"/><path d="M-34-26h68V8c-10 7-58 7-68 0z" fill="#fff3df"/><path d="M14-26h20V8c-4 3-12 4-20 5z" fill="#e0c9a4"/><path d="M-48 8c0 18 14 18 16 6 2 14 18 14 20 2 2 12 22 12 24 0 2 12 18 12 20-2 2 12 16 12 16-6-20 8-76 8-96 0z" fill="#fff"/><path d="M-34-26c0 16 12 16 14 5 2 12 18 12 20 0 2 12 16 12 18 0 2 11 16 11 16-5-10-8-58-8-68 0z" fill="#e8566b"/><g fill="#c21f3a"><circle cx="-24" cy="-32" r="7"/><circle cy="-35" r="7"/><circle cx="24" cy="-32" r="7"/></g>`,
  ciotola: `${ombra(40, 56, 6)}${cosa('ciotola')}`,
  gomitolo: `${ombra(46, 44, 5)}${cosa('gomitolo')}`,
  finestra: `${cosa('finestra')}`,
  poltrona: `${ombra(57, 56, 6)}${cosa('poltrona')}`,
  lampada: `${ombra(56, 28, 5)}${cosa('lampada')}`,
  quadro: `${cosa('quadro')}`,
  pianta: `${ombra(54, 30, 5)}${cosa('pianta')}`,
  orologio: `<circle r="52" fill="#c23b3b"/><path d="M20-48c40 20 40 80-20 100 70 0 70-86 20-100z" fill="#962a30"/><circle r="41" fill="#fff"/><path d="M0-34v7M0 34v-7M-34 0h7M34 0h-7" stroke="#23303a" stroke-width="5" stroke-linecap="round"/><path d="M0 0v-20M0 0l18 10" stroke="#23303a" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="#c23b3b"/>`,
  orme: [[-48, 34, 1, 60], [-32, 10, 1, 60], [-10, 26, 1, 65], [6, 0, 1, 60], [28, 12, 1, 60], [44, -16, 1, 60]].map(a => zampa(...a)).join(''),
  piuma: `${cosa('piuma')}`,
  scala: `${cosa('scala')}<path d="M-9 18l3-7 3 7 4-7M2-22l4-7 2 7" stroke="#ff8a1f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  sole: `${cosa('sole')}`,
  albero: `${cosa('albero')}`,
  fiore: `${cosa('fiore')}`,
  palla: `${ombra(48, 40)}<circle r="48" fill="#fff"/><path d="M0-48c-26 26-26 70 0 96-64 0-64-96 0-96z" fill="#ff6b4a"/><path d="M0-48c26 26 26 70 0 96 64 0 64-96 0-96z" fill="#2f9fc4"/><path d="M22-42c34 20 34 66-22 90 66 0 66-78 22-90z" fill="#2a1a2022"/><circle cx="-18" cy="-24" r="8" fill="#ffffff88"/>`,
  fungo: `${ombra(54, 32)}<path d="M-16 0h32c0 20 4 36 8 46 2 8-46 8-48 0 4-10 8-26 8-46z" fill="#fff3df"/><path d="M4 0h12c0 20 4 36 8 46 0 4-10 6-20 6 6-18 4-36 0-52z" fill="#dcc6a4"/><path d="M-56 6c0-40 26-60 56-60S56-34 56 6c-20 10-92 10-112 0z" fill="#e23b3b"/><path d="M20-50c26 8 36 28 36 56-8 4-20 6-34 7 12-20 10-44-2-63z" fill="#b0252c"/><g fill="#fff"><circle cx="-26" cy="-16" r="9"/><circle cx="4" cy="-34" r="8"/><circle cx="28" cy="-10" r="8"/><circle cx="-2" cy="-4" r="6"/></g>`,
  collare: `${cosa('collare')}<path d="M-6 28v20h7c8 0 8-10 0-10h-7 6c7 0 7-10 0-10z" fill="none" stroke="#7a4a10" stroke-width="4" stroke-linejoin="round"/>`,
  coperta: `${ombra(44, 60)}<path d="M-58 40c-6-34 8-62 34-66 30-8 62 0 74 20 10 16 12 34 8 46-30 10-86 10-116 0z" fill="#e8566b"/><path d="M26-22c30 10 38 38 32 62-14 5-30 7-46 7 22-18 24-46 14-69z" fill="#b93550"/><g stroke="#ffd0a8" stroke-width="6" fill="none"><path d="M-46-4c30-14 66-14 100 8M-56 20c36-12 76-10 115 4M-26-24c-10 22-14 44-12 70M12-27c4 26 4 50-2 74"/></g><path d="M-30-24c14 12 44 14 62 2" stroke="#ff8d9a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  scatola: `${ombra(48, 58)}<path d="M-50-16h100v58c0 3-2 5-5 5h-90c-3 0-5-2-5-5z" fill="#d49a5b"/><path d="M18-16h32v58c0 3-2 5-5 5H18z" fill="#b0763a"/><path d="M-50-16l-10-22 58 6 2 16zM50-16l10-22-58 6-2 16z" fill="#e8b678"/><path d="M50-16l10-22-58 6-2 16z" fill="#c98f4c"/><rect x="-8" y="-16" width="16" height="22" fill="#f3d9ae"/>${zampa(-28, 18, 1, 0, '#8a5828')}<rect x="20" y="16" width="20" height="8" rx="4" fill="#7a4719"/>`,
  libro: `<path d="M-52-30h80c14 0 22 6 22 14v50h-82c-12 0-20-4-20-14z" fill="#2f86c2"/><path d="M-46 22c0-8 6-10 14-10h82v22h-82c-8 0-14-4-14-12z" fill="#fff"/><path d="M-32 19h80M-32 26h80" stroke="#c9d6dd" stroke-width="2.5"/><path d="M-18-16h42" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><path d="M-10-3h26" stroke="#bfe0f3" stroke-width="5" stroke-linecap="round"/>`,
  lanterna: `<path d="M-22-28c0-34 44-34 44 0" fill="none" stroke="#6a3b2a" stroke-width="6"/><path d="M-28-24h56l-8-12h-40z" fill="#c23b3b"/><rect x="-24" y="-24" width="48" height="62" fill="#fff0a8"/><path d="M0 26c-16-10-8-26 0-38 8 12 16 28 0 38z" fill="#ff9a3c"/><path d="M0 24c-7-6-4-13 0-20 4 7 7 14 0 20z" fill="#ffe27a"/><path d="M-24-24v62M24-24v62" stroke="#962a30" stroke-width="6"/><rect x="-32" y="36" width="64" height="14" rx="4" fill="#c23b3b"/>`,
  zaino: `${ombra(52, 46, 6)}${cosa('zaino')}`,
  secchio: `${ombra(48, 34, 5)}${cosa('secchio')}`,
  gattini: foto('gattini', 0, 34),
};
const tavolo = `<path d="M-165 0l-12 200M165 0l12 200" stroke="#7a4320" stroke-width="22" stroke-linecap="round"/><rect x="-200" y="-14" width="400" height="28" rx="8" fill="#c98246"/><rect x="-200" y="4" width="400" height="10" rx="5" fill="#8a4f24"/>`;
const assi = (y0, y1, passo, a, b) => { let r = `<rect y="${y0}" width="1000" height="${y1 - y0}" fill="${a}"/>`; for (let y = y0 + passo; y < y1; y += passo) r += `<path d="M0 ${y}h1000" stroke="${b}" stroke-width="5"/>`; return r; };
// Un tavolino basso: (x, y) è il centro del piano, le gambe scendono di 100.
const tavolino = (x, y) => `<g transform="translate(${x} ${y})" stroke="#6a3b1c" stroke-width="3" stroke-linejoin="round"><path d="M-40 6h11l-4 94h-9zM29 6h11l2 94h-9z" fill="#b0703a"/><ellipse cy="8" rx="56" ry="13" fill="#9a5c2c"/><ellipse rx="56" ry="13" fill="#cf8f52"/></g>`;
const SFONDI = {
  salotto: `<image href="${IMG}salotto.jpg" y="-44" width="1000" height="667"/><path d="M24 32h460" stroke="#7a4320" stroke-width="12" stroke-linecap="round"/>
    <path d="M485 540c-90 40-80-60-140-50s-80-40-70-130" fill="none" stroke="#d9534a" stroke-width="5" stroke-linecap="round"/>${tavolino(925, 400)}`,
  giardino: `<image href="${IMG}giardino.jpg" y="-47" width="1000" height="667"/>`,
  casetta: `<image href="${IMG}casetta.jpg" y="-40" width="1000" height="667"/><path d="M530 0v105" stroke="#6a3b2a" stroke-width="6"/>`,
};
const bandierine = (y, c) => `<path d="M0 ${y}q250 90 500 20t500 0" stroke="#fff" stroke-width="4" fill="none"/>` + [...Array(14)].map((_, i) => { const x = 40 + i * 71, u = (x % 500) / 500, w = x < 500, yy = w ? y + 180 * u * (1 - u) + 20 * u * u : y + 20 * (1 - u) ** 2 - 100 * u * (1 - u); return `<path d="M${x - 17} ${yy}h34l-17 36z" fill="${c[i % c.length]}"/>`; }).join('');
Object.assign(SFONDI, {
  cucina: `<image href="${IMG}cucina.jpg" y="-40" width="1000" height="667"/><g fill="#fff"><ellipse cx="640" cy="590" rx="95" ry="13"/></g><g fill="#fff"><ellipse cx="750" cy="560" rx="20" ry="9" transform="rotate(-18 750 560)"/><ellipse cx="778" cy="528" rx="19" ry="8" transform="rotate(-18 778 528)"/><ellipse cx="808" cy="512" rx="17" ry="7" transform="rotate(-24 808 512)"/><ellipse cx="812" cy="480" rx="15" ry="6" transform="rotate(-24 812 480)"/></g>`,
  strada: `<image href="${IMG}strada.jpg" y="-40" width="1000" height="667"/><text x="500" y="269" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="23" fill="#ffe9b8">PASTICCERIA</text><text x="815" y="291" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="16" fill="#8f1f43" textLength="140" lengthAdjust="spacingAndGlyphs">SALA DELLE FESTE</text>`,
  sala: `<image href="${IMG}sala.jpg" y="-20" width="1000" height="667"/><path d="M300 20v112" stroke="#fff" stroke-width="2.500"/>`,
});
const COLORI = ['#e8566b', '#ffd23f', '#2f9fc4', '#4aa35a', '#ff8a3c', '#8a6fd1', '#fff3df'];
const scaffale = (x, y, w) => { let r = `<rect x="${x}" y="${y}" width="${w}" height="16" fill="#8a4f24"/>`, i = 0; for (let k = x + 10; k < x + w - 34; i++) { const l = 18 + (i * 7) % 16, h = 56 + (i * 13) % 26; r += `<rect x="${k}" y="${y - h}" width="${l}" height="${h}" fill="${COLORI[(i * 3 + y) % 7]}"/><path d="M${k} ${y - h + 13}h${l}" stroke="#0002" stroke-width="5"/>`; k += l + ((i % 6) === 5 ? 26 : 2); } return r; };
const salti = (a, c) => a.map(([x, y, g]) => zampa(x, y, 1.05, g, c)).join('');
Object.assign(SFONDI, {
  aula: `<image href="${IMG}aula.jpg" y="-40" width="1000" height="667"/>${[...'ABCDEFG'].map((l, i) => `<rect x="${535 + i * 34}" y="20" width="30" height="38" rx="4" fill="${COLORI[i]}"/><text x="${550 + i * 34}" y="48" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="24" fill="#23303a">${l}</text>`).join('')}${salti([[470, 570, 75], [540, 585, 75], [610, 590, 80], [690, 580, 70], [765, 558, 60], [830, 528, 50], [885, 495, 45]], '#fff')}`,
  mensa: `<image href="${IMG}mensa.jpg" y="-25" width="1000" height="667"/><text x="498" y="180" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="44" fill="#ffd23f">MENSA</text><text x="498" y="226" text-anchor="middle" font-family="Andika,sans-serif" font-size="22" fill="#fff">Oggi: carote e insalata</text><text transform="matrix(1 -.386 0 1 911 64)" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="14" textLength="74" lengthAdjust="spacingAndGlyphs" fill="#4c338a">BIBLIOTECA</text><path d="M838 512c10-26 44-28 62-10-14 22-40 28-62 10z" fill="#5cb85a"/><path d="M838 512c20-6 40-10 56-9" stroke="#b9e8a4" stroke-width="4" fill="none"/>`,
  biblioteca: `<image href="${IMG}biblioteca.jpg" y="-40" width="1000" height="667"/><g transform="translate(-10 -4)"><path d="M782 352c-26-26-32-84-14-92 20-4 28 50 28 90zM812 352c26-24 40-78 22-88-20-6-34 46-32 86z" fill="#fff"/><path d="M780 342c-14-24-16-60-9-66 10 2 14 36 15 66zM815 342c16-22 22-56 15-62-10 0-16 34-17 62z" fill="#f7a8b4"/></g>${tavolino(82, 425)}`,
});
// Dettagli che stanno davanti agli oggetti
const DAVANTI = {
  giardino: `<g transform="translate(700 175)" pointer-events="none"><path d="M-105 105h230" stroke="#6a3b1c" stroke-width="16" stroke-linecap="round"/><path d="M-80 100v-90H100v90z" fill="#d79a5c"/><path d="M52 10h48v90H52z" fill="#b97a3e"/><path d="M-80 40H100M-80 70H100" stroke="#b97a3e" stroke-width="4"/><path d="M-108 16L10-70 128 16z" fill="#c23b3b"/><path d="M10-70L128 16H70z" fill="#962a30"/><path d="M-50 100V58c0-30 46-30 46 0v42z" fill="#4a2814"/><circle cx="52" cy="50" r="18" fill="#4a2814" stroke="#8a4f24" stroke-width="6"/></g>`,
};
// Nei finali serve il luogo vuoto, senza gli indizi disegnati sopra
const soloFoto = s => s.replace(/(<image[^>]*>).*$/s, '$1');
const famiglia = `<svg viewBox="150 60 700 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Una scatola con dei gatti">${soloFoto(SFONDI.casetta)}
  <ellipse cx="500" cy="500" rx="300" ry="24" fill="#2a1a2044"/><path d="M270 350h460v80H270z" fill="#7a4719"/>${gatto(500, 440, 1.75)}${foto('gattini', 500, 495, 3.1)}
  <path d="M270 400h460l-14 100H284z" fill="#d49a5b"/><path d="M600 400h130l-14 100H590z" fill="#b0763a"/><path d="M270 400l-70 40 14 26 58-40zM730 400l70 40-14 26-58-40z" fill="#e8b678"/>${zampa(430, 450, 2.2, 0, '#8a5828')}</svg>`;
const festa = `<svg viewBox="100 40 800 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Una festa con la torta">${soloFoto(SFONDI.sala)}
  <g transform="translate(205 170) scale(1.3)">${D.palloncino}</g><g transform="translate(790 160) scale(1.5)">${cosa('palloncino-blu')}</g>
  ${[...Array(34)].map((_, i) => `<rect x="${110 + (i * 197) % 780}" y="${60 + (i * 83) % 320}" width="13" height="8" transform="rotate(${i * 47} ${110 + (i * 197) % 780} ${60 + (i * 83) % 320})" fill="${['#ffd23f', '#55bfe0', '#fff', '#ff7f3f'][i % 4]}"/>`).join('')}
  ${nonna(310, 470, 1.35, 'felice')}${ugo(690, 470, 1.4)}${topo(500, 440, 1.3)}<path d="M250 455h500l20 170H230z" fill="#fff"/><path d="M640 455h110l20 170H660z" fill="#e4dbe6"/><ellipse cx="500" cy="455" rx="252" ry="16" fill="#fff" stroke="#e4dbe6" stroke-width="4"/>
  <g transform="translate(405 400) scale(1.25)">${D.torta}${candeline(7)}</g><g transform="translate(620 410) scale(.8)">${D.regalo}</g>${gatto(175, 565, .95)}</svg>`;
const nuvola = `<svg viewBox="100 60 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un coniglio bianco in biblioteca">${soloFoto(SFONDI.biblioteca)}
  ${topo(300, 520, 1.45)}${maestra(705, 520, 1.6)}<ellipse cx="500" cy="545" rx="160" ry="18" fill="#2a1a2044"/><path d="M345 545c10-60 60-50 80-90h150c20 40 74 30 84 90-40 16-60-4-90 4-40 12-60-6-100 0-50 10-80-12-124-4z" fill="#e4ecf5"/>${coniglio(500, 535, 1.75)}<path d="M345 545c30-30 60-30 92-22 40 10 90 10 130 0 36-10 70-4 92 22-40 16-60-4-90 4-40 12-60-6-100 0-50 10-80-12-124-4z" fill="#fff"/><g transform="translate(425 515) scale(.95)">${D.carota}</g></svg>`;
const svg = (dentro, vb = '-70 -70 140 140', nome = '') => `<svg viewBox="${vb}" ${nome ? `role="img" aria-label="${nome}"` : 'aria-hidden="true"'}>${dentro}</svg>`;
const FIGURE = {
  nonna: svg(nonna(0, 0, 1), riquadro('nonna-triste')), topo: svg(topo(0, 0, 1), '-85 -195 205 203'),
  cartello: svg(`<g transform="rotate(-2)"><rect x="-84" y="-122" width="172" height="232" fill="#2a1a2033"/><rect x="-90" y="-128" width="172" height="232" fill="#fff"/><text x="-4" y="-94" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="28" fill="#c23b3b">SMARRITO</text><rect x="-74" y="-82" width="140" height="142" fill="#bfe6ea"/>${gatto(-8, 60, .86)}<text x="-4" y="90" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="24" fill="#23303a">BRICIOLA</text><circle cx="-4" cy="-126" r="7" fill="#c23b3b"/></g>`, '-105 -140 210 258'),
  sottotavolo: svg(`<g transform="scale(.55)">${tavolo}</g><g transform="translate(0 72) scale(.9)">${D.scatola}</g>`, '-125 -20 250 150'),
  famiglia, festa, nuvola,
  maestra: svg(maestra(0, 0, 1), riquadro('lia')),
  corridoio: scena('corridoio', 'Una cosa bianca con due orecchie lunghe nel corridoio della scuola'),
  duecarote: svg(`<g transform="translate(-52 0)">${D.carota}</g><g transform="translate(58 0)">${D.carota}</g>`, '-115 -65 235 125'),
  nonnaseria: svg(nonna(0, 0, 1, 'seria'), riquadro('nonna-felice')),
  vetrina: scena('vetrina', 'La vetrina della pasticceria con il piatto della torta vuoto'),
  duebici: svg(`<g transform="translate(-68 0)">${D.bici}</g><g transform="translate(68 0)">${cosa('bici-blu')}</g>`, '-135 -60 270 125'),
  cinquecandeline: svg(D.torta + candeline(5)),
};
const oggetto = id => svg(D[id], undefined, id);
const COPERTINA = `<svg viewBox="0 0 1248 832" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><image href="${IMG}copertina.jpg" width="1248" height="832"/>${topo(1050, 805, 1.3)}</svg>`;

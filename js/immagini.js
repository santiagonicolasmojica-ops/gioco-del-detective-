// Personaggi in immagini/. Misure: [x, y, larghezza, altezza], con la base a y=0 e il centro a x=0.
const IMG = 'immagini/';
const MISURE = {
  'olga': [-61.4, -204.0, 122.9, 204.0],
  'dora': [-56.0, -200.2, 111.9, 200.2],
  'tea': [-59.3, -199.3, 118.3, 199.3],
  'arturo': [-105.2, -220.0, 210.5, 220.0],
  'marta': [-82.1, -206.2, 146.7, 206.2],
  'elio': [-64.5, -213.8, 128.8, 213.8],
  'rosa': [-76.7, -210.2, 153.3, 210.2],
  'nilo': [-68.3, -201.7, 136.7, 201.7],
  'lia': [-64.8, -205.0, 129.8, 205.0],
  'ugo': [-68.3, -223.1, 136.7, 223.1],
  'nonna-felice': [-65.2, -218.3, 130.5, 218.3],
  'nonna-triste': [-65.2, -218.3, 130.5, 218.3],
  'briciola': [-43.8, -144.9, 103.6, 153.1],
  'gattini': [-59.4, -69.7, 119.0, 72.0],
  'nuvola': [-54.2, -212.0, 109.3, 214.7],
  'tartaruga': [-60.9, -82.3, 122.0, 85.0],
  'chicco': [-46.1, -116.7, 92.3, 118.0],
  'agnello': [-50.6, -109.8, 100.8, 112.1],
  'pino': [-53.4, -146.6, 106.8, 149.8],
  'ronfo': [-44.2, -132.4, 123.6, 134.6],
  'zip': [-60.0, -159.3, 120.0, 162.0],
  'scintilla': [-75.0, -154.8, 149.8, 173.0],
};
const foto = (nome, x = 0, y = 0, s = 1) => { const [a, b, w, h] = MISURE[nome]; return `<g transform="translate(${x} ${y}) scale(${s})"><image href="${IMG}${nome}.webp" x="${a}" y="${b}" width="${w}" height="${h}"/></g>`; };
// Riquadro giusto per mostrare un personaggio da solo.
const riquadro = nome => { const [a, b, w, h] = MISURE[nome]; return `${a - 4} ${b - 4} ${w + 8} ${h + 4}`; };
// Una scena delle storie, in immagini/scena-*.jpg. "sopra" si disegna sull'immagine, nelle sue misure.
const scena = (nome, descrizione, sopra = '') => `<svg viewBox="0 0 1248 832" role="img" aria-label="${descrizione}"><image href="${IMG}scena-${nome}.jpg" width="1248" height="832" style="clip-path:inset(0 round 44px)"/>${sopra}</svg>`;

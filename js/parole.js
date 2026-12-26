// Vocabolario del gioco. Ogni chiave ha anche un disegno con lo stesso nome in disegni.js.
// Le parole sono in minuscolo: il maiuscolo lo decide l'opzione "Lettere".
const PAROLE = {
  ciotola:  { art: 'la', sil: ['cio', 'to', 'la'] },
  gomitolo: { art: 'il', sil: ['go', 'mi', 'to', 'lo'] },
  finestra: { art: 'la', sil: ['fi', 'ne', 'stra'] },
  poltrona: { art: 'la', sil: ['pol', 'tro', 'na'] },
  lampada:  { art: 'la', sil: ['lam', 'pa', 'da'] },
  quadro:   { art: 'il', sil: ['qua', 'dro'] },
  pianta:   { art: 'la', sil: ['pian', 'ta'] },
  orologio: { art: "l'", sil: ['o', 'ro', 'lo', 'gio'] },
  orme:     { art: 'le', sil: ['or', 'me'] },
  piuma:    { art: 'la', sil: ['piu', 'ma'] },
  scala:    { art: 'la', sil: ['sca', 'la'] },
  sole:     { art: 'il', sil: ['so', 'le'] },
  albero:   { art: "l'", sil: ['al', 'be', 'ro'] },
  fiore:    { art: 'il', sil: ['fio', 're'] },
  palla:    { art: 'la', sil: ['pal', 'la'] },
  fungo:    { art: 'il', sil: ['fun', 'go'] },
  collare:  { art: 'il', sil: ['col', 'la', 're'] },
  coperta:  { art: 'la', sil: ['co', 'per', 'ta'] },
  scatola:  { art: 'la', sil: ['sca', 'to', 'la'] },
  libro:    { art: 'il', sil: ['li', 'bro'] },
  lanterna: { art: 'la', sil: ['lan', 'ter', 'na'] },
  zaino:    { art: 'lo', sil: ['zai', 'no'] },
  secchio:  { art: 'il', sil: ['sec', 'chio'] },
  gattini:  { art: 'i',  sil: ['gat', 'ti', 'ni'] },
};
const conArt = id => PAROLE[id].art + (PAROLE[id].art.endsWith("'") ? '' : ' ') + id;

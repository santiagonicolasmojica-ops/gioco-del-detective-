CASI.push({
  id: 'gallo',
  titolo: 'Il gallo senza voce',
  copertina: 'gallo',
  storia: [
    { figura: 'rosa', testo: 'Rosa, la contadina, ci chiama. Sono le dieci e nella fattoria dormono tutti!' },
    { figura: 'fattoria', testo: 'Ogni mattina il gallo Chicco canta e sveglia gli animali. Oggi silenzio. Dov’è Chicco?' },
    { figura: 'topo', testo: 'Uaaah! Senza il gallo ho dormito troppo anch’io. Mi metto il cappello e arrivo!' },
  ],
  luoghi: [
    {
      id: 'pollaio', nome: 'Il pollaio', sfondo: 'pollaio',
      cose: [['paglia', 150, 440, 1.7], ['gallina', 395, 440, 1.7], ['cesto', 480, 555, 1.05], ['secchio', 660, 450, 1.05], ['uovo', 270, 570, .7], ['stivale', 930, 545, 1.15]],
      indizi: [
        { id: 'gallina', cerca: 'Fa le uova e dice coccodè. Che cos’è?', gioco: { tipo: 'doppie', sbagliata: 'galina' },
          scopri: 'La gallina sbadiglia e dice: «Questa notte ho sentito cantare!»' },
        { id: 'paglia', cerca: 'È gialla e secca. Gli animali ci dormono sopra. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'gli', altre: ['li', 'gni'] },
          scopri: 'La paglia di Chicco è fredda. Non ha dormito qui!' },
        { id: 'cesto', cerca: 'Rosa ci mette le uova. Che cos’è?', gioco: { tipo: 'ombra', altre: ['secchio', 'zucca'] },
          scopri: 'Vicino al cesto ci sono le orme del gallo. Vanno fuori, verso la stalla!' },
      ],
      domanda: { testo: 'Le orme escono dal pollaio. Dove è andato Chicco?', giusta: 'nella stalla', altre: ['in piscina', 'al cinema'] },
    },
    {
      id: 'stalla', nome: 'La stalla', sfondo: 'stalla',
      cose: [['campana', 335, 165, 1.35], ['cavallo', 665, 345, 1.75], ['mucca', 385, 450, 2], ['stivale', 90, 545, 1.1], ['secchio', 560, 560, 1.1], ['zucca', 880, 540, 1.25]],
      indizi: [
        { id: 'mucca', cerca: 'Mangia l’erba e dice muuu. Che cos’è?', gioco: { tipo: 'frase', testo: 'Quale animale non vive nella fattoria?', giusta: 'lo squalo', altre: ['la mucca', 'la pecora'] },
          scopri: 'La mucca dice: «Chicco è passato di qui. Cantava piano piano».' },
        { id: 'cavallo', cerca: 'Galoppa e ha una lunga criniera. Che cos’è?', gioco: { tipo: 'sillabe' },
          scopri: 'Il cavallo dice: «Non era il solito canto. Era una ninna nanna!»' },
        { id: 'campana', cerca: 'La suoni e fa din don. Che cos’è?', gioco: { tipo: 'rima', giusta: 'lana', altre: ['latte', 'gatto'] },
          scopri: 'Sulla campana c’è un filo di lana bianca.' },
      ],
      domanda: { testo: 'C’è un filo di lana bianca. Quale animale ha la lana?', giusta: 'la pecora', altre: ['il pesce', 'la rana'] },
    },
    {
      id: 'ovile', nome: 'Il prato delle pecore', sfondo: 'ovile',
      cose: [['trattore', 480, 350, 1.5], ['cancello', 650, 415, 1.65], ['pecora', 330, 480, 1.85], ['latte', 545, 540, 1.05], ['zucca', 120, 540, 1.2], ['fiore', 860, 530, 1.15]],
      indizi: [
        { id: 'cancello', cerca: 'Si apre e si chiude, come una porta. Che cos’è?', gioco: { tipo: 'frase', testo: 'Il contrario di aperto è …', giusta: 'chiuso', altre: ['alto', 'verde'] },
          scopri: 'Sul cancello c’è una penna di Chicco. È entrato qui!' },
        { id: 'pecora', cerca: 'Ha la lana e dice beee. Che cos’è?', gioco: { tipo: 'frase', testo: 'Una pecora, due …', giusta: 'pecore', altre: ['pecora', 'pecori'] },
          scopri: 'La pecora dice: «Shhh! Fate piano, stanno dormendo!»' },
        { id: 'latte', cerca: 'È bianco. I piccoli lo bevono. Che cos’è?', gioco: { tipo: 'battimani' },
          scopri: 'È il latte per un piccolo appena nato. Non riusciva a dormire.' },
      ],
      domanda: { testo: 'Per chi cantava Chicco questa notte?', giusta: 'per un piccolo', altre: ['per un trattore', 'per una zucca'] },
    },
  ],
  finale: {
    figura: 'ninnananna',
    titolo: 'Shhh… eccoli!',
    inizio: 'Chicco dorme vicino a un piccolo amico. Risolvi le ultime prove.',
    nota: 'Il nuovo amico di Chicco!',
    passi: [
      { tipo: 'scrivi', id: 'agnello', testo: 'È il piccolo della pecora. Scrivi la parola.' },
      { tipo: 'ordina', frase: ['Chicco', 'canta', 'la', 'ninna', 'nanna'], testo: 'Metti in ordine le parole e scopri il segreto.' },
      { tipo: 'conta', quanti: 10, testo: 'Chicco ha cantato 6 canzoni e poi altre 4. Quante canzoni in tutto?' },
    ],
    testo: 'È nato un agnello! Di notte aveva paura del buio, e Chicco ha cantato per lui fino al mattino. Ora Chicco riposa, e Rosa fa chicchirichì al posto suo!',
  },
});

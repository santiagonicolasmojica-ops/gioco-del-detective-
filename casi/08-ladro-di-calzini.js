CASI.push({
  id: 'calzini',
  titolo: 'Il ladro di calzini',
  copertina: 'calzini',
  storia: [
    { figura: 'tea', testo: 'Tea e i suoi amici sono in campeggio nel bosco. Ma ogni notte succede una cosa strana!' },
    { figura: 'filo', testo: 'I calzini sono stesi ad asciugare. La mattina ne manca sempre uno!' },
    { figura: 'topo', testo: 'Anche il mio calzino è sparito. Ho un piede freddo! Prendiamo quel ladro.' },
  ],
  luoghi: [
    {
      id: 'campeggio', nome: 'Il campeggio', sfondo: 'campeggio',
      cose: [['tenda', 215, 350, 2.9], ['zaino', 60, 510, 1.2], ['fuoco', 520, 480, 1.35], ['chitarra', 385, 465, 1.35], ['calzino', 860, 550, 1], ['pentola', 700, 495, 1]],
      indizi: [
        { id: 'tenda', cerca: 'È una casetta di stoffa. Ci dormi in campeggio. Che cos’è?', gioco: { tipo: 'rima', giusta: 'merenda', altre: ['tetto', 'letto'] },
          scopri: 'La tenda ha un buchino in basso. Il ladro è molto piccolo!' },
        { id: 'calzino', cerca: 'Lo metti al piede, sotto la scarpa. Che cos’è?', gioco: { tipo: 'sillabe' },
          scopri: 'Questo calzino è caduto per strada. Il ladro correva verso gli alberi!' },
        { id: 'chitarra', cerca: 'Ha le corde e fa musica. Che cos’è?',
          gioco: { tipo: 'memoria', cose: ['pentola', 'chitarra', 'zaino', 'fuoco'], manca: 'zaino', altre: ['tenda', 'lanterna'] },
          scopri: 'Dentro la chitarra c’è una ghianda. Il ladro abita nel bosco!' },
      ],
      domanda: { testo: 'La ghianda viene da un albero. Dove andiamo a cercare?', giusta: 'nel bosco', altre: ['al mare', 'in città'] },
    },
    {
      id: 'bosco', nome: 'Il bosco di sera', sfondo: 'bosco',
      cose: [['gufo', 185, 145, 1.4], ['fungo', 70, 510, 1.15], ['castagna', 320, 495, 1.1], ['ghianda', 385, 565, 1.05], ['pigna', 560, 450, 1], ['lanterna', 940, 555, 1.05]],
      indizi: [
        { id: 'ghianda', cerca: 'È piccola e ha un cappellino. Cade dalla quercia. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'gh', altre: ['g', 'ch'] },
          scopri: 'Le ghiande sono in fila. Portano a un grande albero!' },
        { id: 'gufo', cerca: 'Ha gli occhi grandi e di notte fa uh uh. Che cos’è?', gioco: { tipo: 'ombra', altre: ['gallina', 'pappagallo'] },
          scopri: 'Il gufo dice: «Ha la coda morbida e due grandi occhi neri».' },
        { id: 'castagna', cerca: 'È marrone e lucida. In autunno la mangi arrostita. Che cos’è?', gioco: { tipo: 'battimani' },
          scopri: 'Vicino alla castagna c’è un filo di lana. È di un calzino!' },
      ],
      domanda: { testo: 'Le ghiande finiscono sotto il grande albero. C’è una luce! Dove guardiamo?', giusta: 'dentro l’albero', altre: ['nel fiume', 'sotto il letto'] },
    },
    {
      id: 'tana', nome: 'La casa nell’albero', sfondo: 'tana',
      cose: [['letto', 620, 400, 2.5], ['nocciola', 330, 460, 1.25], ['foglia', 420, 520, 1.15], ['cucchiaio', 95, 545, 1], ['candela', 870, 375, 1.15], ['sedia', 190, 440, 1.2]],
      indizi: [
        { id: 'foglia', cerca: 'In autunno diventa gialla o rossa e cade. Che cos’è?', gioco: { tipo: 'frase', testo: 'Una foglia, due …', giusta: 'foglie', altre: ['foglia', 'figlie'] },
          scopri: 'Il pavimento è pieno di foglie. Qui dentro si sta al caldo!' },
        { id: 'nocciola', cerca: 'È piccola e tonda, con il guscio duro. Che cos’è?', gioco: { tipo: 'doppie', sbagliata: 'nociola' },
          scopri: 'C’è una scorta di nocciole. Qualcuno si prepara per l’inverno!' },
        { id: 'letto', cerca: 'La sera vai lì a dormire. Che cos’è?', gioco: { tipo: 'frase', testo: 'Quando ho sonno vado a …', giusta: 'dormire', altre: ['correre', 'nuotare'] },
          scopri: 'La coperta del letto è fatta di calzini!' },
      ],
      domanda: { testo: 'Perché il ladro voleva i calzini?', giusta: 'per stare al caldo', altre: ['per giocare a palla', 'per fare una torta'] },
    },
  ],
  finale: {
    figura: 'letargo',
    titolo: 'Shhh, dorme!',
    inizio: 'Ecco il ladro di calzini. Risolvi piano piano le ultime prove.',
    nota: 'Il ladro dormiglione!',
    passi: [
      { tipo: 'scrivi', id: 'ghiro', testo: 'Ha la coda morbida e dorme tanto. Scrivi la parola.' },
      { tipo: 'ordina', frase: ['Il', 'ghiro', 'dorme', 'tutto', 'l’inverno'], testo: 'Metti in ordine le parole e scopri il segreto.' },
      { tipo: 'conta', quanti: 9, testo: 'Il ghiro ha preso 7 calzini. Tea gliene regala altri 2. Quanti calzini ha adesso?' },
    ],
    testo: 'Il ghiro Ronfo si prepara al letargo: dorme per tutto l’inverno! Voleva solo un letto caldo. Tea e i bambini gli regalano i calzini spaiati. Buonanotte, Ronfo!',
  },
});

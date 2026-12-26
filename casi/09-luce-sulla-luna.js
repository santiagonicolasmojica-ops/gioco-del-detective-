CASI.push({
  id: 'luna',
  titolo: 'La luce sulla Luna',
  copertina: 'luna',
  storia: [
    { figura: 'dora', testo: 'Dora studia le stelle. Questa notte ha visto una cosa che non aveva mai visto!' },
    { figura: 'lucina', testo: 'C’è una lucina che si accende e si spegne. Lampo lungo, lampo corto, lampo lungo…' },
    { figura: 'topo', testo: 'Lo sanno tutti che la Luna è fatta di formaggio! Io vado a controllare. Vieni?' },
  ],
  luoghi: [
    {
      id: 'osservatorio', nome: 'La torre delle stelle', sfondo: 'osservatorio',
      cose: [['telescopio', 430, 460, 2.3], ['stella', 105, 385, 1.1], ['mappamondo', 790, 345, 1.05], ['messaggio', 910, 354, 1.05], ['tazza', 850, 555, .95], ['sgabello', 230, 490, 1.35]],
      indizi: [
        { id: 'telescopio', cerca: 'Ci guardi dentro e vedi le stelle vicine. Che cos’è?', gioco: { tipo: 'sillabe' },
          scopri: 'Con il telescopio si vede bene: la lucina è sulla Luna!' },
        { id: 'stella', cerca: 'Brilla nel cielo di notte. Che cos’è?', gioco: { tipo: 'doppie', sbagliata: 'stela' },
          scopri: 'Questa è solo una stella di carta. Una stella vera non fa lampi lunghi e corti!' },
        { id: 'messaggio', cerca: 'È un foglio con tanti segni segreti. Che cos’è?', gioco: { tipo: 'codice', parola: 'ciao', extra: ['m'] },
          scopri: 'Dora ha copiato i lampi. Il messaggio segreto dice: ciao!' },
      ],
      domanda: { testo: 'Qualcuno ci saluta dalla Luna. Come ci andiamo?', giusta: 'con il razzo', altre: ['con la bici', 'con la barca'] },
    },
    {
      id: 'razzo', nome: 'Dentro il razzo', sfondo: 'razzo',
      cose: [['tuta', 155, 270, 1.5], ['bottone', 500, 338, 1.1], ['leva', 665, 335, .95], ['cintura', 845, 485, 1.15], ['casco', 200, 520, 1.35], ['libro', 420, 580, .85]],
      indizi: [
        { id: 'casco', cerca: 'L’astronauta lo mette in testa. Che cos’è?', gioco: { tipo: 'iniziale', altre: ['g', 't'] },
          scopri: 'Sulla Luna non c’è aria. Con il casco possiamo respirare!' },
        { id: 'cintura', cerca: 'La allacci prima di partire. Che cos’è?', gioco: { tipo: 'articolo' },
          scopri: 'Cintura allacciata. Siamo pronti!' },
        { id: 'bottone', cerca: 'È rosso. Lo premi e il razzo parte. Che cos’è?', gioco: { tipo: 'frase', testo: 'Conto alla rovescia: 5, 4, 3, … Quale numero viene dopo?', giusta: 2, altre: [4, 6] },
          scopri: 'Tre, due, uno… via! Il razzo vola nello spazio.' },
      ],
      domanda: { testo: 'Dal finestrino vediamo una palla chiara, piena di buchi. Che cos’è?', giusta: 'la Luna', altre: ['il Sole', 'una nuvola'] },
    },
    {
      id: 'luna', nome: 'Sulla Luna', sfondo: 'luna',
      cose: [['roccia', 420, 400, 1.2], ['antenna', 650, 390, 1.7], ['impronta', 330, 530, 1.05], ['torcia', 730, 550, 1.2], ['stella', 420, 130, .6], ['pianeta', 260, 150, .9]],
      indizi: [
        { id: 'impronta', cerca: 'La lasci per terra quando cammini. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'mp', altre: ['np', 'nb'] },
          scopri: 'Questa impronta ha solo tre dita. Non è di una persona!' },
        { id: 'antenna', cerca: 'Serve per mandare messaggi lontano. Che cos’è?', gioco: { tipo: 'battimani' },
          scopri: 'L’antenna è rotta. Qualcuno non può più chiamare casa!' },
        { id: 'torcia', cerca: 'La accendi quando è buio. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'ci', altre: ['chi', 'c'] },
          scopri: 'Ecco la lucina! Qualcuno accendeva la torcia per farsi vedere.' },
      ],
      domanda: { testo: 'Ha tre dita e una nave spaziale viola. Chi chiedeva aiuto?', giusta: 'un alieno', altre: ['un cane', 'un pompiere'] },
    },
  ],
  finale: {
    figura: 'amicospaziale',
    titolo: 'Ciao, Terra!',
    inizio: 'Qualcuno esce dalla nave spaziale. Risolvi le ultime prove.',
    nota: 'Un amico venuto da lontano!',
    passi: [
      { tipo: 'scrivi', id: 'alieno', testo: 'Viene da un altro pianeta. Scrivi la parola.' },
      { tipo: 'codice', parola: 'amico', extra: ['e'], testo: 'L’alieno ti dà un biglietto. Che cosa c’è scritto?' },
      { tipo: 'conta', figura: 'duealieni', quanti: 6, testo: 'Un alieno ha 3 occhi. Quanti occhi hanno due alieni?' },
    ],
    testo: 'È Zip, un piccolo alieno! La sua antenna era rotta e lui era rimasto solo. Gino e Dora la riparano, e Zip può chiamare la mamma. Però la Luna non è di formaggio: che peccato!',
  },
});

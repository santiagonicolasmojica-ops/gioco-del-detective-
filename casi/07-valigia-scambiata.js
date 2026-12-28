CASI.push({
  id: 'valigia',
  titolo: 'La valigia scambiata',
  copertina: 'valigia',
  storia: [
    { figura: 'mago', testo: 'Il mago Arturo è alla stazione. È disperato: questa sera ha uno spettacolo!' },
    { figura: 'valigiaaperta', testo: 'Ha aperto la valigia e… niente bacchetta, niente carte. Dentro ci sono solo pesci!' },
    { figura: 'topo', testo: 'Qualcuno ha preso la valigia sbagliata. Ma chi viaggia con una valigia di pesci?' },
  ],
  luoghi: [
    {
      id: 'stazione', nome: 'La stazione', sfondo: 'stazione',
      cose: [['lampione', 920, 330, 2.7], ['panchina', 400, 440, 1.8], ['zaino', 360, 410, .95], ['valigia', 250, 530, 1.3], ['biglietto', 590, 560, 1.1], ['fischietto', 780, 545, 1.15]],
      indizi: [
        { id: 'valigia', cerca: 'La riempi di vestiti prima di partire. Che cos’è?', gioco: { tipo: 'sillabe' },
          scopri: 'È blu, con una stella. È uguale a quella del mago, ma non è la sua!' },
        { id: 'biglietto', cerca: 'Lo compri per salire sul treno. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'gli', altre: ['li', 'gni'] },
          scopri: 'Sul biglietto c’è scritto: Treno della neve, ore 3.' },
        { id: 'fischietto', cerca: 'Ci soffi dentro e fa fiii! Che cos’è?', gioco: { tipo: 'orologio', testo: 'Il treno parte alle 3. Quale orologio segna le 3?', ora: 3, altre: [9, 6] },
          scopri: 'Il capotreno sta per fischiare. Presto, si parte!' },
      ],
      domanda: { testo: 'Il viaggiatore misterioso ha un biglietto per la neve. Dove saliamo?', giusta: 'sul treno', altre: ['sulla barca', 'sull’aereo'] },
    },
    {
      id: 'vagone', nome: 'Il treno della neve', sfondo: 'vagone',
      cose: [['giornale', 165, 395, .95], ['cuscino', 370, 400, .85], ['sciarpa', 640, 390, 1], ['ghiaccio', 830, 395, 1.05], ['panino', 500, 570, .95], ['tazza', 270, 570, .9]],
      indizi: [
        { id: 'sciarpa', cerca: 'La metti al collo quando fa freddo. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'sci', altre: ['chi', 'si'] },
          scopri: 'È una sciarpa corta corta. Il viaggiatore è piccolo!' },
        { id: 'ghiaccio', cerca: 'È acqua fredda e dura. Che cos’è?', gioco: { tipo: 'doppie', sbagliata: 'ghiacio' },
          scopri: 'Il viaggiatore si è seduto sul ghiaccio. Gli piace stare al freddo!' },
        { id: 'giornale', cerca: 'Lo leggi per sapere le notizie. Che cos’è?', gioco: { tipo: 'frase', testo: 'I posti del treno sono 2, 4, 6, … Quale numero viene dopo?', giusta: 8, altre: [7, 9] },
          scopri: 'Il giornale è bagnato e odora di pesce!' },
      ],
      domanda: { testo: 'Il treno si ferma. Fuori è tutto bianco. Dove siamo?', giusta: 'sulla neve', altre: ['nel deserto', 'in cucina'] },
    },
    {
      id: 'montagna', nome: 'La montagna', sfondo: 'montagna',
      cose: [['abete', 440, 390, 1.8], ['abete', 890, 390, 2.3], ['pupazzo', 640, 380, 2.1], ['slitta', 190, 520, 1.7], ['pesce', 770, 555, 1.15], ['palla', 460, 495, .7]],
      indizi: [
        { id: 'slitta', cerca: 'Scivola sulla neve e ti porta giù. Che cos’è?', gioco: { tipo: 'articolo' },
          scopri: 'Dalla slitta partono delle orme con tre dita. Sono piedi di uccello!' },
        { id: 'pupazzo', cerca: 'È fatto di neve e ha il naso di carota. Che cos’è?', gioco: { tipo: 'battimani' },
          scopri: 'Il pupazzo ha in testa il cappello del mago. La valigia è qui vicino!' },
        { id: 'pesce', cerca: 'Nuota nel mare e ha le pinne. Che cos’è?', gioco: { tipo: 'frase', testo: 'Un pesce, due …', giusta: 'pesci', altre: ['pesce', 'pesche'] },
          scopri: 'Qualcuno sta facendo merenda con il pesce!' },
      ],
      domanda: { testo: 'È un uccello, ama il freddo e mangia pesce. Chi è?', giusta: 'un pinguino', altre: ['un cammello', 'un canarino'] },
    },
  ],
  finale: {
    figura: 'spettacolo',
    titolo: 'Eccolo!',
    inizio: 'Il viaggiatore misterioso ci saluta. Risolvi le ultime prove.',
    nota: 'Il viaggiatore misterioso!',
    passi: [
      { tipo: 'scrivi', id: 'pinguino', testo: 'Chi viaggiava con i pesci? Scrivi la parola.' },
      { tipo: 'ordina', frase: ['Le', 'due', 'valigie', 'erano', 'uguali'], testo: 'Metti in ordine le parole e scopri il segreto.' },
      { tipo: 'conta', quanti: 7, testo: 'Nella valigia c’erano 10 pesci. Il pinguino ne ha mangiati 3. Quanti pesci restano?' },
    ],
    testo: 'Il pinguino Pino tornava a casa e ha preso la valigia sbagliata, perché era uguale alla sua. Il mago ride: questa sera lo spettacolo si fa sulla neve, e Pino è il suo aiutante!',
  },
});

// Un caso è solo dati. Per crearne un altro: copia questo file, cambia i testi,
// aggiungi parole e disegni nuovi, e includilo in index.html.
// cose: [parola, x, y, grandezza] nella scena 1000x620, dal fondo verso il davanti.
CASI.push({
  id: 'gatto',
  titolo: 'Il gatto smarrito',
  copertina: 'gatto',
  storia: [
    { figura: 'nonna', testo: 'Nonna Pina è triste. Il suo gatto è sparito!' },
    { figura: 'cartello', testo: 'Il gatto si chiama Briciola. È arancione. Vive con la nonna da pochi giorni.' },
    { figura: 'topo', testo: 'Io sono Gino, il tuo assistente. Ho un po’ paura dei gatti, ma ti aiuto!' },
  ],
  luoghi: [
    {
      id: 'salotto', nome: 'Il salotto', sfondo: 'salotto',
      cose: [['orologio', 760, 110, 1.15], ['quadro', 560, 170, 1.7], ['finestra', 255, 205, 2.7], ['lampada', 925, 350, 2.4],
             ['poltrona', 730, 390, 2.5], ['pianta', 75, 420, 1.7], ['ciotola', 330, 540, 1.2], ['gomitolo', 530, 510, 1.1]],
      indizi: [
        { id: 'ciotola', cerca: 'Briciola ci mangia dentro. È rotonda. Che cos’è?', gioco: { tipo: 'sillabe' },
          scopri: 'La ciotola è piena. Briciola non ha mangiato la cena!' },
        { id: 'gomitolo', cerca: 'È fatto di lana. Briciola lo fa rotolare. Che cos’è?', gioco: { tipo: 'iniziale', altre: ['c', 'b'] },
          scopri: 'Il filo di lana va verso la finestra.' },
        { id: 'finestra', cerca: 'Ha due vetri. Da lì vedi il cielo. Che cos’è?', gioco: { tipo: 'battimani' },
          scopri: 'La finestra è aperta. Briciola è saltato fuori!' },
      ],
      domanda: { testo: 'La finestra è aperta. Dove è andato Briciola?', giusta: 'in giardino', altre: ['in cucina', 'a scuola'] },
    },
    {
      id: 'giardino', nome: 'Il giardino', sfondo: 'giardino',
      cose: [['sole', 110, 90, 1.2], ['albero', 730, 270, 4.6], ['scala', 610, 395, 2.5], ['orme', 375, 485, 1.9],
             ['fiore', 75, 500, 1.4], ['piuma', 215, 550, 1.05], ['palla', 545, 565, .85], ['fungo', 905, 545, 1.2]],
      indizi: [
        { id: 'orme', cerca: 'Briciola le lascia quando cammina. Che cosa sono?', gioco: { tipo: 'conta', quanti: 6, testo: 'Quante orme vedi?' },
          scopri: 'Le orme vanno verso il grande albero.' },
        { id: 'piuma', cerca: 'È leggera leggera. Era di un uccellino. Che cos’è?', gioco: { tipo: 'rima', giusta: 'schiuma', altre: ['foglia', 'pane'] },
          scopri: 'Un uccellino è volato sull’albero. Briciola lo ha seguito?' },
        { id: 'scala', cerca: 'Ha tanti gradini. Serve per salire. Che cos’è?', gioco: { tipo: 'gruppo', gruppo: 'sc', altre: ['ch', 'gl'] },
          scopri: 'La scala porta alla casetta. Ci sono peli arancioni!' },
      ],
      domanda: { testo: 'I peli arancioni sono sulla scala. Dove è andato Briciola?', giusta: 'sull’albero', altre: ['nel lago', 'sotto terra'] },
    },
    {
      id: 'casetta', nome: 'La casetta sull’albero', sfondo: 'casetta',
      cose: [['lanterna', 330, 115, 1.5], ['scatola', 560, 465, 1.45], ['libro', 610, 292, 1.1], ['coperta', 165, 480, 1.9],
             ['zaino', 880, 450, 1.9], ['secchio', 365, 530, 1.15], ['collare', 725, 565, 1.0]],
      indizi: [
        { id: 'collare', cerca: 'Briciola lo porta al collo. Che cos’è?', gioco: { tipo: 'doppie', sbagliata: 'colare' },
          scopri: 'Sul collare c’è una B. È di Briciola!' },
        { id: 'coperta', cerca: 'È morbida e tiene caldo. Che cos’è?', gioco: { tipo: 'articolo' },
          scopri: 'La coperta è calda. Qualcuno ha dormito qui.' },
        { id: 'scatola', cerca: 'È di cartone. Dentro ci metti le cose. Che cos’è?',
          gioco: { tipo: 'frase', figura: 'sottotavolo', testo: 'La scatola è … il tavolo.', giusta: 'sotto', altre: ['sopra', 'dietro'] },
          scopri: 'La scatola si muove. E fa… miao!' },
      ],
      domanda: { testo: 'La scatola fa miao. Chi c’è dentro?', giusta: 'Briciola', altre: ['un cane', 'la nonna'] },
    },
  ],
  finale: {
    figura: 'famiglia',
    titolo: 'Hai trovato Briciola!',
    inizio: 'Ma c’è una sorpresa. Risolvi le ultime prove.',
    nota: 'I piccoli di Briciola!',
    passi: [
      { tipo: 'scrivi', id: 'gattini', testo: 'Briciola non è da solo! Chi c’è con lui? Scrivi la parola.' },
      { tipo: 'ordina', frase: ['Briciola', 'è', 'una', 'mamma'], testo: 'Metti in ordine le parole e scopri il segreto.' },
      { tipo: 'conta', quanti: 4, testo: 'Una mamma e tre gattini. Quanti gatti sono in tutto?' },
    ],
    testo: 'Briciola non è un gatto: è una gatta! Cercava un posto tranquillo per i suoi gattini. Nonna Pina è felice.',
  },
});

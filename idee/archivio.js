// Archivio delle idee narrative. Lo legge idee.html, che lo sa anche riscrivere con «Scarica archivio».
const ARCHIVIO = [
  {
    "id": "caso-01-gatto",
    "titolo": "Il gatto smarrito",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Il gatto di nonna Pina è sparito, dopo pochi giorni nella casa nuova.",
    "sorpresa": "Briciola è una gatta: cercava un posto tranquillo per i suoi gattini.",
    "perche": "Chi sembrava perso stava proteggendo qualcuno.",
    "luoghi": "Salotto, giardino, casetta sull’albero",
    "etichette": [
      "animali",
      "famiglia"
    ],
    "note": "Caso 1 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-02-torta",
    "titolo": "La torta sparita",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "La grande torta scompare dalla vetrina di Ugo. Gino è triste: nessuno ricorda che oggi è un giorno speciale.",
    "sorpresa": "Nessun ladro: la torta era nascosta per la festa di compleanno di Gino.",
    "perche": "Il mistero riguarda proprio chi indaga.",
    "luoghi": "Pasticceria, strada, sala delle feste",
    "etichette": [
      "festa",
      "amicizia"
    ],
    "note": "Caso 2 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-03-fantasma",
    "titolo": "Il fantasma della scuola",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Di sera una cosa bianca salta nel corridoio della scuola.",
    "sorpresa": "È Nuvola, il coniglio della scuola, sotto un lenzuolo: voleva giocare.",
    "perche": "Quello che fa paura diventa tenero.",
    "luoghi": "Aula, mensa, biblioteca",
    "etichette": [
      "animali",
      "paura",
      "scuola"
    ],
    "note": "Caso 3 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-04-pirata",
    "titolo": "Il tesoro del pirata",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Una bottiglia porta la mappa di un vecchio pirata.",
    "sorpresa": "Il baule è vuoto: il tesoro è vivo, sono le uova di tartaruga sulla spiaggia.",
    "perche": "Cambia il significato della parola tesoro.",
    "luoghi": "Spiaggia, nave, grotta",
    "etichette": [
      "animali",
      "natura",
      "mappa"
    ],
    "note": "Caso 4 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-05-gallo",
    "titolo": "Il gallo senza voce",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Il gallo Chicco non canta e la fattoria dorme fino a tardi.",
    "sorpresa": "Ha cantato la ninna nanna tutta la notte a un agnello che aveva paura del buio.",
    "perche": "Una mancanza si spiega con un gesto gentile.",
    "luoghi": "Pollaio, stalla, prato delle pecore",
    "etichette": [
      "animali",
      "paura",
      "gentilezza"
    ],
    "note": "Caso 5 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-06-quadro",
    "titolo": "Il quadro che ride",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Il re del quadro era serio. Questa mattina ride.",
    "sorpresa": "Rideva da sempre: la restauratrice ha tolto cento anni di polvere.",
    "perche": "Niente è cambiato, prima non si vedeva bene. Fa scoprire un mestiere.",
    "luoghi": "Tre sale del museo",
    "etichette": [
      "arte",
      "mestieri"
    ],
    "note": "Caso 6 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-07-valigia",
    "titolo": "La valigia scambiata",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Il mago apre la valigia prima dello spettacolo e trova solo pesci.",
    "sorpresa": "Un pinguino che tornava a casa ha preso la valigia uguale alla sua.",
    "perche": "Un errore innocente fa nascere un’amicizia.",
    "luoghi": "Stazione, treno, montagna",
    "etichette": [
      "animali",
      "viaggio",
      "scambio"
    ],
    "note": "Caso 7 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-08-calzini",
    "titolo": "Il ladro di calzini",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "In campeggio ogni notte sparisce un calzino.",
    "sorpresa": "Il ghiro Ronfo si faceva una coperta per il letargo.",
    "perche": "Il ladro aveva un bisogno vero, e gli altri lo aiutano.",
    "luoghi": "Campeggio, bosco, tana",
    "etichette": [
      "animali",
      "natura",
      "gentilezza"
    ],
    "note": "Caso 8 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-09-luna",
    "titolo": "La luce sulla Luna",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Una lucina sulla Luna si accende e si spegne.",
    "sorpresa": "È Zip, un piccolo alieno con l’antenna rotta: chiedeva aiuto.",
    "perche": "Il segnale strano è una richiesta di aiuto.",
    "luoghi": "Osservatorio, razzo, Luna",
    "etichette": [
      "spazio",
      "amicizia",
      "codice"
    ],
    "note": "Caso 9 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  },
  {
    "id": "caso-10-castello",
    "titolo": "Il castello misterioso",
    "tipo": "caso",
    "stato": "usata",
    "voto": 0,
    "idea": "Sparisce la lente di Gino. Le scintille portano a un castello dove di notte si sente etciù.",
    "sorpresa": "Un draghetto usava la lente per leggere: gli servivano gli occhiali.",
    "perche": "Il ladro voleva solo leggere, e il detective perde il suo strumento.",
    "luoghi": "Cortile, sala del trono, torre",
    "etichette": [
      "draghi",
      "lettura",
      "gentilezza"
    ],
    "note": "Caso 10 del gioco.",
    "modificata": "2026-12-29T00:00:00.000Z"
  }
];

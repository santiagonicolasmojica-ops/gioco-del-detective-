# Il gioco del detective

Gioco educativo in italiano per bambini di 6 e 7 anni. Il bambino cerca gli indizi, fa un esercizio e scrive la parola dell'oggetto trovato.

Per giocare apri `index.html` in un browser: non c'è niente da installare.

## Caso 1: Il gatto smarrito

Tre luoghi (salotto, giardino, casetta sull'albero), nove indizi e una sorpresa finale.
Per ogni indizio: **leggo** la parola, **gioco** con un esercizio, **scrivo** la parola.

Esercizi: sillabe da ordinare, sillabe da contare battendo le mani, lettera iniziale, lettera mancante, gruppo SC, doppie, articoli, rime, frasi da completare e riordinare, conteggio, comprensione del testo.

## Caso 2: La torta sparita

Pasticceria, strada e sala delle feste: altri nove indizi e una sorpresa per Gino. In più: gruppo CH, plurali, contrari, vero o falso, piccole somme e sottrazioni.

## Caso 3: Il fantasma della scuola

Aula, mensa e biblioteca: nove indizi per scoprire chi è il finto fantasma. Parole con i suoni più difficili (GN, SCI, GLI, QU, CCHI) e problemi con sottrazione e somma.

La **Palestra** propone 8 esercizi a sorpresa con tutte le parole del gioco.

## Opzioni

- Scrittura: *Copio*, *Compongo* o *Scrivo da solo*
- Lettere maiuscole o minuscole
- Voce e suoni (la voce è quella del browser)

I progressi restano nel browser usato.

## Struttura

- `casi/`: un file per caso, solo testi e dati
- `js/parole.js`: vocabolario con articoli e sillabe
- `js/disegni.js`: disegni SVG
- `js/esercizi.js`: i tipi di esercizio
- `js/gioco.js`: schermate e progressi

Per un nuovo caso copia il file in `casi/`, aggiungi parole e disegni e includilo in `index.html`. Comparirà da solo nel menu della copertina.

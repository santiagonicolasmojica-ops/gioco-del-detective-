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

## Casi 4-10

- **4: Il tesoro del pirata.** Spiaggia, nave e grotta. Si segue una mappa con le frecce.
- **5: Il gallo senza voce.** Pollaio, stalla e prato delle pecore. Si riconosce un'ombra.
- **6: Il quadro che ride.** Tre sale di un museo. Si fa un identikit.
- **7: La valigia scambiata.** Stazione, treno e montagna. Si legge l'orologio.
- **8: Il ladro di calzini.** Campeggio, bosco e tana. Si gioca a memoria.
- **9: La luce sulla Luna.** Osservatorio, razzo e Luna. Si legge un codice segreto.
- **10: Il castello misterioso.** Cortile, sala del trono e torre, con quattro indizi per luogo e quattro prove finali.

La **Palestra** propone 8 esercizi a sorpresa con tutte le parole del gioco.

## Opzioni

- Scrittura: *Copio*, *Compongo* o *Scrivo da solo*
- Lettere maiuscole o minuscole
- Voce e suoni (la voce è quella del browser)

I progressi restano nel browser usato.

## Archivio delle idee

`idee.html` è una pagina per chi scrive i casi: raccoglie idee narrative con sorpresa, luoghi, etichette, voto e stato. Contiene già le idee dei dieci casi.

Quello che scrivi resta nel browser usato. Per conservarlo, o per passarlo a un altro dispositivo, premi **Scarica archivio**; con **Carica archivio** le idee del file si aggiungono a quelle presenti. Per pubblicarle con il gioco, metti il file scaricato al posto di `idee/archivio.js`.

## Struttura

- `idee.html`, `js/idee.js`, `css/idee.css`, `idee/archivio.js`: archivio delle idee
- `casi/`: un file per caso, solo testi e dati
- `js/parole.js`: vocabolario con articoli e sillabe
- `immagini/`: luoghi, scene delle storie (`scena-*.jpg`) e personaggi (`*.webp`)
- `immagini/oggetti/`: oggetti ritagliati; le loro misure sono in `js/oggetti.js`
- `js/immagini.js`: funzioni per usare le immagini nei disegni
- `js/disegni.js`: oggetti e luoghi dei casi 1-3
- `disegni/`: oggetti e luoghi dei casi 4-10, un file per caso (`00-comuni.js` ha persone e cieli)
- `js/esercizi.js`: i tipi di esercizio
- `js/gioco.js`: schermate e progressi

Per un nuovo caso copia il file in `casi/`, aggiungi parole, disegni e immagini e includilo in `index.html`. Comparirà da solo nel menu della copertina.

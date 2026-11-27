# Analisi di lunitunes.it a confronto con il nostro sito (27/11/2026)

Sito analizzato: https://www.lunitunes.it/ (Filarmonica Luni Tunes APS, Licciana Nardi, CF 90021210456, nel RUNTS dal 2026).
Metodo: tutte le pagine raggiungibili scaricate con curl (home, `suona-con-noi.html`, `contatti.html`, `sostienici.html`,
robots.txt, sitemap.xml, script e immagini), ricerche web con Firecrawl (indicative: non sono i risultati di Google per
la nostra zona, vanno confrontate con Search Console), il nostro sito letto da `build/` e dai sorgenti. Nessun testo né
immagine loro copiata qui oltre a brevi citazioni come prova.

## Riassunto

1. Il loro è un sito piccolo: 4 pagine in HTML scritto a mano, su Cloudflare. Il nostro ne ha decine, con articoli, eventi, formazioni e trasparenza.
2. La home vende il **gruppo**, non l'istituzione: «Una filarmonica. Un gruppo di amici», gite, cene, foto della vita insieme. Noi raccontiamo soprattutto storia e formazioni.
3. Per entrare chiedono pochissimo: un modulo di 6 campi («Presentati»). Da noi c'è solo la domanda di iscrizione completa, con 33 campi.
4. Hanno il 5×1000 già attivo, con il codice fiscale e le istruzioni. Da noi c'è scritto «Non ancora disponibile».
5. Offrono WhatsApp ovunque, anche con il messaggio già scritto per chiedere un ingaggio. Da noi c'è solo una riga in Contatti.
6. Spiegano in parole semplici cosa suonano (marce, swing e jazz, colonne sonore). È quello che chiede chi organizza un evento.
7. La SEO tecnica è debole: niente dati strutturati, niente Open Graph, niente canonical, immagini da 400-500 KB non ridimensionate.
8. Hanno cambiato sito senza rimandi: Google ha ancora in indice `/dove-siamo`, `/eventi` e `/chi-siamo`, che oggi danno 404, e una vecchia email Gmail.
9. Nessuna storia, nessun articolo, nessuna pagina per evento o per gruppo: possono comparire solo per il proprio nome e per «Licciana».
10. Per noi conviene prendere tre idee, cioè il tono «gruppo», l'ingresso facile e il 5×1000, e difendere quello che già facciamo meglio: contenuti, dati strutturati e trasparenza.

## Cosa fanno meglio di noi

### 1. La home racconta la vita del gruppo, non solo la musica
- **Prova:** in home la sezione «Chi siamo» dice «Una filarmonica. Un gruppo di amici. Età diverse, strumenti diversi.» e la sezione «Fuori dalle prove» mostra la gita a San Fruttuoso e una cena all'aperto, ognuna con la sua foto grande. La galleria ha il filtro «Vita insieme».
- **Perché conta:** chi pensa di iscriversi, soprattutto un adulto che ha smesso o un ragazzo dopo la scuola media, decide in base alle persone e al clima. Il repertorio viene dopo.
- **Cosa faremmo noi:** in home, una sezione breve sulla vita della Filarmonica (prove, trasferte, momenti insieme) con 1-2 foto vere da Instagram e il rimando a Iscrizione. Il testo nel nostro tono, senza la loro formula «gruppo di amici».
- **Impegno:** piccolo per il codice, medio per scegliere le foto (servono i consensi). **Chi:** Claude scrive la sezione, tu scegli le foto e verifichi i consensi.

### 2. Il primo contatto per chi vuole suonare è leggero
- **Prova:** `suona-con-noi.html` ha un modulo di 6 campi: nome, «Suoni già uno strumento?» (sì / «No, vorrei cominciare»), strumenti, livello (da «Alle prime armi» a «Professionista»), telefono o email. Sopra c'è scritto «Preferisci chiamarci?» con il numero.
- **Da noi:** la sezione «Suona con noi» di ogni formazione porta a `/associazione/iscrizione`, la domanda formale con 33 campi, consensi e firma. In Scrivici il motivo «Informazioni» va bene, ma non chiede strumento e livello.
- **Perché conta:** chi è incuriosito ma non ancora deciso abbandona davanti a una domanda di ammissione. Un modulo da «presentati» raccoglie più contatti.
- **Cosa faremmo noi:** un motivo «Suonare con noi» nel modulo Scrivici (`/contatti/scrivi?motivo=suonare`), con i campi strumento, «suono già / vorrei cominciare» e livello, e la domanda formale solo dopo il primo incontro. È un gruppo che compare con il motivo, come vuole la regola dei moduli che cambiano forma. I link «Suona con noi» delle formazioni porterebbero lì.
- **Impegno:** medio. **Chi:** Claude. Prima tu decidi se il primo passo deve restare la domanda di iscrizione.

### 3. Il 5×1000 è già attivo
- **Prova:** `sostienici.html` ha la sezione «Scegli il 5×1000» con il codice fiscale da copiare e dove firmare («Enti del Terzo Settore iscritti nel RUNTS»). Da noi `build/sostienici.html` dice «Non ancora disponibile: aspettiamo di essere ammessi». Anche loro sono nel RUNTS dal 2026.
- **Perché conta:** è un sostegno che non costa niente a chi lo dà, e la campagna delle dichiarazioni comincia in primavera.
- **Cosa faremmo noi:** verificare se l'iscrizione al RUNTS ci rende già ammessi al 5×1000 (gli ETS iscritti entro i termini entrano nell'elenco permanente) e, se sì, attivare la pagina `support/5x1000`, oggi disattivata.
- **Impegno:** piccolo. **Chi:** tu per la verifica (RUNTS / Agenzia delle Entrate), Claude per la pagina. *Da verificare: la data e i requisiti di ammissione per il 2027.*

### 4. WhatsApp con il messaggio già scritto
- **Prova:** 10 link `wa.me` nel sito, tra cui uno con il testo «Ciao Luni Tunes! Vorrei invitarvi a suonare a un evento.» e un `mailto:` già compilato con Data, Luogo, Tipo di evento, Organizzatore e Recapito. Il menu ha sempre «Scrivici o chiamaci» con email, telefono e WhatsApp.
- **Da noi:** la chat WhatsApp è una riga in Contatti (`whatsappChat` in `organization.ts`). Per l'ingaggio c'è solo il modulo, che è più completo.
- **Perché conta:** molti organizzatori, soprattutto di feste di paese, preferiscono un messaggio veloce al modulo. Lo diciamo già noi stessi nell'informativa, quando spieghiamo perché chiediamo il telefono.
- **Cosa faremmo noi:** nella pagina degli ingaggi e nel modulo con il motivo «Ingaggio», sotto il pulsante, una riga «Preferisci WhatsApp?» con il link alla chat e il messaggio già scritto. AGENTS.md oggi tiene la chat solo in Contatti, quindi va deciso e poi registrato tra le convenzioni.
- **Impegno:** piccolo. **Chi:** tu decidi, Claude scrive il codice.

### 5. Dicono cosa suonano, in parole di tutti
- **Prova:** la sezione «Cosa suoniamo» della home ha tre schede: «Radici & tradizione» (marce, cerimonie civili, musica religiosa), «Swing & jazz», «Colonne sonore».
- **Da noi:** i generi ci sono nei dati strutturati delle formazioni (`genre`) e nelle loro pagine, ma la pagina degli ingaggi non dice in breve che musica si può avere per ogni occasione.
- **Perché conta:** chi organizza un matrimonio o una festa cerca «musica per…» e vuole sapere subito se il genere è giusto. Aiuta anche la SEO con ricerche come «street band matrimonio Lunigiana».
- **Cosa faremmo noi:** in `/contatti/ingaggi`, per ogni formazione, una riga su cosa suona e per quali occasioni è adatta, ricavata dal `genre` e dall'elenco delle formazioni (un dato solo, nessuna ripetizione).
- **Impegno:** piccolo. **Chi:** Claude, tu rivedi i testi.

### 6. Pubblicano le date presto, anche senza orario
- **Prova:** in home l'evento del 16 dicembre a Pontremoli dice «Orario da confermare», e ogni evento ha un'etichetta del tipo di occasione («IN PIAZZA», «PER LE SCUOLE»).
- **Perché conta:** una data annunciata presto si condivide prima. L'etichetta fa capire subito se l'evento è aperto a tutti.
- **Cosa faremmo noi:** niente di nuovo nel codice. Basta mettere gli eventi in Google Calendar appena la data è certa, anche senza ora (evento di un giorno intero). *Da verificare: come mostriamo oggi un evento senza ora.*
- **Impegno:** piccolo. **Chi:** tu (calendario). Claude solo se un evento senza ora risulta mostrato male.

### 7. In Sostienici dicono a cosa servono i soldi
- **Prova:** in `sostienici.html` la sezione «A cosa serve il tuo aiuto» dice «Nuovi spartiti. Strumenti da acquistare e riparare.»
- **Perché conta:** chi dona dà più volentieri se sa dove vanno i soldi.
- **Cosa faremmo noi:** una riga o un breve elenco con gli usi veri (strumenti da prestare, parti, sala prove, trasferte) in `/sostienici` e `/sostienici/dona`, solo con voci vere del rendiconto. *Da verificare se c'è già.*
- **Impegno:** piccolo. **Chi:** tu dai le voci, Claude scrive il testo.

### 8. Sono negli elenchi delle associazioni
- **Prova:** la ricerca «filarmonica Licciana Nardi» trova anche le loro schede su italianonprofit.it e su associazioni.net («Associazioni di promozione sociale a Licciana Nardi»).
- **Perché conta:** sono link e citazioni del nome con il paese, che aiutano Google a capire chi sei e dove sei.
- **Cosa faremmo noi:** controllare che la Filarmonica compaia in questi elenchi con il nostro sito e i dati giusti, e chiedere di correggerli dove serve.
- **Impegno:** piccolo. **Chi:** tu (le correzioni le fa chi gestisce l'ente).

### 9. Un messaggio chiaro in alto
- **Prova:** in apertura c'è «Facciamo musica. Insieme.», subito sotto i due pulsanti «Suona con noi» e «Ingaggia la filarmonica», e il titolo della pagina è «Luni Tunes — La musica ci unisce».
- **Perché conta:** chi arriva capisce in tre secondi cosa può fare. Noi abbiamo il motto e i pulsanti, ma in home i due percorsi «suonare» e «farci suonare» vanno messi alla pari. *Da verificare sulla home attuale.*
- **Cosa faremmo noi:** niente di nuovo da copiare. Al prossimo passaggio sulla home, controllare che chi vuole suonare e chi vuole un ingaggio trovino ciascuno la sua azione nella prima schermata.
- **Impegno:** piccolo. **Chi:** Claude propone, tu decidi.

### 10. Galleria divisa per argomento
- **Prova:** in home la galleria ha i filtri «Tutti i momenti / Concerti / Vita insieme» e ogni foto ha luogo e data.
- **Da noi:** Foto e video è ordinata per data e ha più foto, ma non si può scegliere «solo la vita insieme».
- **Cosa faremmo noi:** per ora niente. Prima viene il punto 1. Più avanti si potrebbero usare gli hashtag dei post Instagram come categorie.
- **Impegno:** medio. **Chi:** Claude, quando servirà.

## Cosa facciamo meglio noi (da difendere)

1. **Contenuti e parole chiave.** Abbiamo decine di pagine indicizzabili: storia, Stradella, bande della Lunigiana, formazioni, una pagina per ogni evento, articoli e stampa. Loro ne hanno 4 e possono comparire solo per il proprio nome e per Licciana.
2. **SEO tecnica.** Noi abbiamo dati strutturati per ente, eventi, articoli e formazioni, Open Graph, canonical, sitemap con le date, rimandi dai vecchi indirizzi e immagini in più misure (WebP). Loro non hanno dati strutturati né Open Graph (un link condiviso non mostra l'anteprima), hanno immagini JPEG da 376-524 KB alla misura piena e tre vecchi indirizzi in indice che danno 404.
3. **Fiducia e trasparenza.** Noi abbiamo statuto, consiglio direttivo, contributi pubblici con file da scaricare e informative nostre. Loro rimandano al portale RUNTS per il bilancio, e il loro «privacy» è il PDF generico di FormSubmit (`formsubmit.co/privacy.pdf`).
4. **Calendario utile.** Noi abbiamo una pagina per evento, il file `.ics`, «Segui il calendario» e gli eventi da Google Calendar a ogni build. Loro hanno due eventi scritti a mano nell'HTML e nascosti da uno script dopo la data.
5. **Storia.** Abbiamo una storia documentata dal 1777, la voce su Wikipedia e la stampa che ci cita. Anche l'articolo de «La Nazione» «La prima orchestra della Lunigiana» (10/1/2026) parla della nostra Orchestra Infieri, non di loro: è già in `src/lib/press.ts`.

## Fuori tema, da segnalare

- La ricerca «filarmonica Licciana Nardi» trova un gruppo Facebook «Associazione Filarmonica "G.Verdi" Luicciana»: «nasce nel 1879 dal Sacerdote Don Ferdinando Bianchi», 40 elementi. Non è chiaro se «Luicciana» sia Licciana o un altro paese. Da passare alla sessione storica per l'articolo sulle bande, *da verificare*.
- Nella stessa ricerca Firecrawl ha restituito il vecchio indirizzo `/articoli/vita/missione` del nostro sito. È un controllo da fare nell'audit SEO, non qui.
- Con la ricerca «filarmonica Lunigiana» il nostro sito non compare tra i primi 10 di Firecrawl, mentre compaiono la nostra Street Band su Facebook e visitlunigiana.it. È un dato indicativo: va controllato in Search Console.

## Voci da aggiungere a docs/lista-unica.md (non aggiunte)

- Home: sezione sulla vita della Filarmonica (prove, trasferte, momenti insieme) con 1-2 foto e il rimando a Iscrizione; foto con i consensi.
- Scrivici: motivo «Suonare con noi» (strumento, suono già / vorrei cominciare, livello) come primo contatto leggero; le sezioni «Suona con noi» delle formazioni portano lì; la domanda di iscrizione dopo il primo incontro (da decidere).
- 5×1000: verificare l'ammissione con l'iscrizione al RUNTS e, se ammessi, riattivare `support/5x1000` e aggiornare Sostienici.
- Ingaggi: riga «Preferisci WhatsApp?» con il messaggio già scritto (da decidere; poi aggiornare AGENTS.md, oggi la chat è solo in Contatti).
- Ingaggi: per ogni formazione una riga «cosa suona e per quali occasioni», ricavata da `genre`.
- Sostienici: a cosa servono le donazioni, solo con voci vere del rendiconto.
- Elenchi esterni (italianonprofit.it, associazioni.net e simili): controllare e correggere la scheda della Filarmonica.
- Calendario: controllare come appare un evento senza orario; pubblicare le date appena certe.

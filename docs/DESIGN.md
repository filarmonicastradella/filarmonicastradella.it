# Design system — Filarmonica Alessandro Stradella

Riferimento unico per grafiche, stampa, social e sito. Versione 1.2, ottobre 2026.

**È la regola**: il sito è HTML semantico che si veste con questo sistema, non il contrario. Nel codice i token hanno gli stessi nomi di questo documento e del design system pubblicato (`src/lib/styles/colors.css`, `typography.css`, `layout.css`); nelle regole si usano solo i ruoli (`--bg`, `--text`, `--text-brand`, `--accent`...), mai i valori.

## 1. Identità

La Filarmonica Alessandro Stradella APS è un'istituzione musicale fondata nel 1777 a Fivizzano. Riunisce più formazioni (orchestra, orchestra di fiati, musica antica, street band). Questo documento riguarda il marchio generale; le singole formazioni avranno identità proprie.

**Posizionamento.** Autorevolezza istituzionale e accademica, con un'immagine contemporanea e desiderabile per i giovani. Musica fatta sul serio.

**Da evitare sempre.** Tutto ciò che sembra folkloristico o improvvisato: clipart di strumenti, font "festosi", tricolori e coccarde, foto di gruppo davanti al municipio, la parola "banda".

## 2. Denominazione

| Contesto | Forma |
|---|---|
| Logo e titoli | Filarmonica Alessandro Stradella |
| Testi, dopo la prima citazione | la Filarmonica |
| Documenti ufficiali, contratti, piè di pagina | Filarmonica Alessandro Stradella APS, con codice fiscale e iscrizione RUNTS |

"APS" non compare mai nel logo.

## 3. Colori

| Nome | HEX | Uso |
|---|---|---|
| Bordeaux | `#701521` | Colore principale: logo, titoli, pulsanti, un elemento forte per pagina |
| Bordeaux notte | `#480C15` | Fondi pieni scuri, hover |
| Cipria | `#EBD9DA` | Fondi tenui, testo su bordeaux |
| Carta | `#F6F1EA` | Sfondo principale (stampa e sito) |
| Inchiostro | `#1E1A1B` | Testo, fondi scuri |
| Pietra | `#6E6668` | Testo secondario |
| Ottone | `#B08A4E` | Solo edizioni speciali (gala, 250° anniversario) |

**Proporzione d'uso:** carta 60%, inchiostro 25%, bordeaux 12%, accento 3%. Il bordeaux è un segno, non uno sfondo: se riempie tutto perde valore. Eccezioni: story e campagne giovani, dove il fondo bordeaux pieno è ammesso.

**Tema scuro (sito):** segue l'impostazione del dispositivo. Fondo inchiostro, testo carta; al posto del bordeaux, illeggibile sul nero, il rosa velluto `#C98891` per link, date e azioni. Il piè di pagina passa al bordeaux notte.

Contrasti verificati (tutti conformi WCAG AA): bordeaux su carta 10,3:1, bordeaux su bianco 11,5:1, pietra su carta 5:1, cipria su bordeaux 8,5:1, carta su inchiostro 15,3:1.

## 4. Tipografia

- **Cormorant Garamond** (500, 600, corsivo 500): titoli, solo da 24 px in su. Mai Light o Regular.
- **Plus Jakarta Sans** (400, 500, 600): testi, date, luoghi, menu, pulsanti, didascalie.

| Livello | Font | Peso | Dimensione / interlinea |
|---|---|---|---|
| Display | Cormorant | 500 | 64 / 1,0 |
| Titolo 1 | Cormorant | 500 | 44 / 1,1 |
| Titolo 2 | Cormorant | 600 | 30 / 1,25 |
| Titolo 3 | Cormorant | 600 | 24 / 1,25 |
| Occhiello | Jakarta, maiuscolo, spaziatura 0,16 em | 600 | 12 |
| Testo | Jakarta | 400 | 16 / 1,6 |
| Didascalia | Jakarta | 400 | 13 / 1,5 |
| Pulsante | Jakarta | 600 | 14 |

**Regole**
- Un solo titolo in Cormorant per composizione, con al massimo una parola in corsivo o in bordeaux. È il gesto distintivo del marchio.
- Mai due titoli in Cormorant della stessa dimensione affiancati.
- Cormorant ha numeri "antichi" (non allineati): belli nei titoli ("dal 1777"). Per orari, prezzi e tabelle usare Jakarta con numeri tabulari.

## 5. Logo

Il simbolo è una lira sormontata dalla mezzaluna, emblema della Lunigiana e di Fivizzano. Il logotipo è il nome su due righe alla stessa larghezza, come il frontespizio di un libro, nello stesso colore: **«A. Stradella»** sotto, l'elemento principale, in Cormorant Garamond 600 alla misura piena; sopra **«filarmonica»** tutto nel maiuscoletto vero del Garamond (Cormorant SC 600), con la f minuscola, così tutte le lettere hanno la stessa altezza, a circa due terzi della misura e spaziato (0,1784 em) quanto basta per finire insieme al nome. «Alessandro» si abbrevia solo nel logotipo: nei testi, nei titoli e nei documenti il nome resta intero. La firma "Fivizzano · dal 1777" in Jakarta maiuscolo spaziato. *(F minuscola dal 1/12/2026, decisa dal presidente, prima una F maiuscola più alta delle altre lettere; dal 7/11/2026 nel sito; per un giorno, il 7/11, tutto in maiuscoletto Cormorant SC; dal 4/11 "FILARMONICA" in maiuscole piccole sopra "Alessandro Stradella". Da portare anche in stampa e social, voce 4.15 della lista unica: meglio come disegno SVG con le lettere in tracciati.)*

Il vettoriale di riferimento è `src/lib/assets/favicon.svg`, la favicon del sito è `src/lib/assets/icon.svg` (simbolo carta su quadrato bordeaux arrotondato) e `static/logo.png` è la stessa icona a 512 px per i motori di ricerca. I file originali sono nel kit di marca (cartella `01 Simbolo`).

**Simbolo v1.2** (13/10/2026): simmetrico per costruzione, conca inferiore allargata del 7%, griglia regolarizzata, corde con terminali a pallino (laterali più alte, centrale più bassa). Il logotipo non cambia: il nome di Stradella resta protagonista, cambia solo il simbolo accanto. Nel sito si fissa solo l'altezza del simbolo, mai larghezza e altezza insieme, così non si deforma.

**Versioni**
- Verticale: locandine, copertine, striscioni.
- Orizzontale: intestazione del sito, carta intestata, email, piè di pagina.
- Solo simbolo: avatar social, favicon, timbri.

**Colori ammessi:** bordeaux su carta o bianco; carta su bordeaux; bianco su inchiostro. Ottone solo per edizioni speciali.

**Spazio di rispetto:** almeno l'altezza della mezzaluna su ogni lato.
**Dimensione minima:** simbolo alto almeno 10 mm in stampa, 24 px a schermo.

**Vietato:** deformare, ruotare, aggiungere ombre o contorni, ricolorare con colori non previsti, appoggiare il logo su foto senza fondo uniforme, ricomporre la scritta con altri font, usarlo come motivo ripetuto.

## 6. Elementi grafici

- **Le corde** (elemento base): tre linee verticali sottili e parallele, su un lato della composizione. Presenti in quasi tutti i formati. Di norma a tutta altezza; dove finiscono dentro la composizione hanno i terminali a pallino (sotto).
- **I pallini sulle corde** (dalla v1.2): terminali a pallino che richiamano il simbolo.
  - Solo dove le corde finiscono visibilmente dentro la pagina (per esempio corde che scendono dall'alto e si fermano sopra o accanto al titolo; nella story, corde che scendono sul simbolo). Mai sulle corde a tutta altezza, sui filetti, sul filetto in alto delle schede, né vicino a pulsanti e caroselli: sul web i pallini sembrano indicatori di navigazione. Unica eccezione, il pannello del menu (sotto).
  - Al massimo una volta per schermata.
  - Sempre sfasati come nel simbolo: la corda centrale finisce più in basso delle laterali, in qualunque direzione vadano le corde. Con corde che scendono, i tre capi formano una freccia verso il titolo.
  - Sfasatura fissa, non proporzionale alla lunghezza: circa 20 px (`--corde-dot-offset`). Pallino di circa 6 px (`--corde-dot-size`, circa 3 volte lo spessore della corda), dello stesso colore della corda.
  - Nel sito (`layout.css`): sempre sulla carta, mai sopra le foto (scelto il 20/10/2026, dopo aver provato le corde chiare sopra la foto e le corde sulla carta accanto alla foto: le prime coprivano la foto, le seconde la stringevano o uscivano dall'allineamento). Sempre nello stesso punto, il bordo destro del contenitore, così intestazioni, menu e piè di pagina sono allineati. Scendono e finiscono a freccia nelle intestazioni di pagina; in quelle con foto (copertine e hero), dove la foto è una fascia sopra il testo, partono dal bordo inferiore della foto e scendono accanto al testo. Salgono dal fondo della pagina e finiscono a coppa, come nella lira, nel piè di pagina. Nel pannello del menu (telefono) le corde scendono dal pulsante del menu e finiscono a freccia, con i pallini, poco sotto l'ultima voce: lunghe quanto il menu, non quanto lo schermo (scelto il 29/10/2026; prima restavano a tutta altezza, senza pallini).
  - Il pulsante del menu non ha pallini, ma ha la stessa sfasatura in piccolo: la barra centrale comincia 4 px dopo le altre, così, girata di 90° all'apertura, la sua cima resta più in basso come nel simbolo. Nell'icona la sfasatura è proporzionata ai 22 px del pulsante, non i 20 px delle corde.
  - **Eccezione, la timeline della storia:** i pallini possono marcare le date su una corda (1777, 1779, 1831, 1996…). Lì sono dati, non decorazione: stanno sulle date, senza sfasatura.
- **La mezzaluna** (eventi importanti): la forma della mezzaluna come finestra per la foto. Solo per inaugurazione di stagione, gala, anniversari.
- **Il filetto**: breve linea bordeaux (spessore 2 px) per separare titolo e firma.

## 7. Iconografia

- **Un solo set:** Heroicons, in una sola variante per tutto il sito. Unica eccezione: Simple Icons, solo per i loghi dei social, sempre monocromatici (mai i colori originali dei marchi).
- **Solo funzionali:** un'icona indica un'azione o una destinazione (aprire il menu, link esterno, freccia di rimando, social). Mai decorative, mai strumenti musicali.
- **Colore:** sempre `currentColor`, cioè quello del testo che accompagnano; nessun colore proprio.
- **Dimensione:** 1 em accanto al testo; 1,25 rem nei pulsanti e nei social; mai oltre 24 px.
- **Accessibilità:** sempre con `aria-hidden` e una parola accanto che dice la stessa cosa; l'icona non è mai l'unica etichetta.
- **Niente emoji**, né al posto delle icone né accanto.

## 8. Movimento

Il movimento accompagna, non si esibisce.

| Token | Durata | Uso |
|---|---|---|
| `--duration` | 180 ms | Colori, passaggio del mouse |
| `--duration-slow` | 300 ms | Menu, riquadri, finestre, cambio di pagina |
| `--duration-entrance` | 700 ms | Solo le comparse della prima schermata |
| `--stagger` | 80 ms | Scarto tra elementi che compaiono in sequenza (apertura, voci del menu a metà) |

- **Andamento:** sempre `--ease`, mai rimbalzi.
- **Cosa si anima:** solo opacità, spostamenti brevi (al massimo 1,5 rem) e colori. Mai dimensioni o layout. Unica eccezione: il pulsante del menu, tre corde distese che all'apertura ruotano di 90° e diventano la cima delle corde del pannello, che scendono da lì.
- **Sì:** la comparsa dell'apertura in homepage; le corde delle intestazioni di pagina che si tendono dall'alto e si fermano sui pallini, quando la pagina si apre; una dissolvenza breve tra le pagine con le View Transitions, con l'intestazione del sito ferma.
- **No:** animazioni allo scorrimento, parallasse, caroselli automatici, autoplay, contatori.
- **Movimento ridotto:** con `prefers-reduced-motion` niente spostamenti; restano al massimo le dissolvenze.

## 9. Fotografia

- **Sì:** luce di scena, fondi scuri, dettagli (mani, ance, archi, respiro), ritratti con sguardo in camera, luoghi storici della Lunigiana.
- **No:** foto di gruppo in fila, flash diretto, transenne e gazebo, scatti mossi o sgranati.
- **Trattamento standard sui social:** duotone inchiostro e bordeaux. Bianco e nero quando la qualità è disomogenea. Colore pieno solo per foto professionali.
- **Nel sito:** le immagini delle copertine, foto nuove e d'archivio, dipinti e documenti, restano ai loro colori naturali, senza filtri né velo: i colori d'epoca bastano a dire che una foto è d'archivio, e il velo la spegneva. Resta solo l'ombra leggera della carta sopra e sotto. Il duotone resta per i social. *(Dal 17/11/2026; dal 3/11 c'erano la desaturazione al 60% e il velo dal bordeaux notte all'inchiostro.)*
- **Didascalia delle copertine** (dal 28/12/2026): ogni copertina ha la sua didascalia, in piccolo sulla foto in basso a destra, su un fondo d'inchiostro velato: prima il contesto (che cosa mostra e quando, se non è ovvio: «Duecento anni e un po', 1987»), poi, dopo una virgola, chi l'ha fatta o da dove viene. Le foto nostre non scrivono il credito: sul nostro sito è sottinteso. Compare con la foto, nella stessa dissolvenza, senza movimento.
- Prevedere un servizio fotografico professionale all'anno.

## 10. Componenti

**Regole comuni**
- Margini pari a 1/12 del lato corto.
- Logo sempre in alto o in basso, mai al centro.
- Data e luogo in Jakarta maiuscolo spaziato.
- Massimo tre livelli di testo per formato.
- Angoli quasi vivi (2 px): editoria, non app.

**Formati**
- Post social 4:5 (1080×1350): foto in duotone a tutta pagina, simbolo in alto a sinistra, data, titolo grande in basso, corde sul bordo destro.
- Story 9:16 (1080×1920): fondo bordeaux, corde che scendono sul simbolo, testo centrato, un pulsante.
- Programma di sala A5: fondo carta, corde sul margine sinistro, titolo dell'opera in Cormorant, crediti in Jakarta.
- Locandina standard: fondo carta, corde sul lato destro, titolo in alto a sinistra, data e luogo in basso.
- Locandina speciale: fondo inchiostro, foto nella mezzaluna, titolo centrato.

**Sito**
- Intestazione: logo orizzontale a sinistra, massimo cinque voci di menu, un pulsante a contorno per «Sostienici».
- Pulsante pieno bordeaux solo per l'azione della pagina (per esempio «Chiedi un ingaggio» in home e nella pagina degli ingaggi, l'invio di un modulo), al massimo uno per schermata; dove la pagina non ha un'azione non ce n'è nessuno. «Sostienici» nel menu è su ogni pagina, quindi è a contorno: non fa concorrenza all'azione della pagina. *(Dal 4/11/2026; prima il pulsante pieno era «Sostienici» nell'intestazione e l'azione della home era a contorno.)*
- Pulsante primario: fondo bordeaux, testo carta. Secondario: contorno inchiostro 1 px.
- Un pulsante è un'azione, e il suo testo la dice con un verbo, per quello che succede premendolo: «Chiedi un ingaggio», «Segui il calendario», «Scarica lo statuto», «Condividi l'articolo», «Invia il messaggio»; mai un nome o un'etichetta («Feed RSS», «Statuto in PDF», «Per il tuo evento»). Lo stesso vale per i link che hanno l'aspetto di un pulsante. *(Dal 8/11/2026.)*
- Schede (eventi, notizie, rimandi): nessun riquadro e nessun fondo, solo un filetto in alto (`--rule-width` in `--border`) che diventa bordeaux (`--accent`) al passaggio del mouse o al tocco, insieme al titolo. Scelte il 9/10/2026 al posto delle card bordate: più coerenti con corde e filetti, più editoriali e più pulite nel tema scuro.
- Card evento: ogni informazione una volta sola. La data in occhiello bordeaux sopra il titolo ("sab 10 ottobre"; per più giorni "lun 7 – mar 8 dicembre"), il titolo in Cormorant 600, la descrizione, e in fondo una didascalia con ora di inizio e luogo ("ore 21 · Teatro degli Impavidi"). Le schede sono sempre una sotto l'altra, quindi niente altezze fisse: il titolo si ferma al massimo a due righe e la descrizione a tre, con i puntini, e si leggono interi nella pagina dell'evento, insieme all'ora di fine. *(Dal 29/10/2026; prima ogni parte aveva un numero fisso di righe, per allineare le schede affiancate in griglia.)*
- Apertura della homepage: è una copertina alta una schermata, con la foto ai colori naturali che riempie lo spazio lasciato dal testo (mai meno di 12 rem); sotto, su carta, occhiello, titolo display con una parola in corsivo bordeaux, sottotitolo e pulsante primario. Corde come in tutte le copertine, accanto al testo.
- Intestazione di pagina con foto (copertina): la foto è nell'HTML, un'immagine con il suo testo alternativo dopo titolo e presentazione. A ogni larghezza la foto è una fascia in alto, da un bordo all'altro dello schermo, e il testo scorre sotto: un'impaginazione sola, pensata prima per il telefono (scelta il 20/10/2026 al posto di testo e foto affiancati, che stringevano il titolo). Le corde partono dal bordo inferiore della foto e scendono accanto al testo, sulla carta (vedi Elementi grafici). La foto sta "dietro" la pagina: la carta, sopra e sotto, le proietta un'ombra morbida e ferma, come una finestra incassata (niente parallasse né sfondi fissi, vedi Movimento; niente cornici né ombre da scheda). Mentre la foto si carica si vede una sua anteprima sfocata, incorporata nella pagina. Copertine solo nelle pagine da leggere che hanno una foto propria (formazioni, storia, eventi e notizie, pagine come Alessandro Stradella); mai nelle pagine di servizio (contatti, moduli, informative, ringraziamenti) né negli indici. Solo foto nostre o di luoghi nostri, o documenti d'archivio legati al soggetto della pagina (per esempio un manoscritto di Stradella), in pubblico dominio o con licenza libera e con la fonte citata in pagina; mai foto generiche messe per dare l'idea.
- Colonne di testo al massimo 36 rem: circa 72 caratteri per riga, dentro i 65–75 che si leggono comodi (fino al 29/10/2026 erano 40 rem, circa 81 caratteri).
- Aiuto nelle pagine: le spiegazioni che servono solo a qualcuno (per esempio prima di un modulo) vanno in una sezione «Domande frequenti» con una domanda per `<details>`, chiusa di base, divise da filetti sottili, con più e meno al posto del triangolo del browser. La pagina resta essenziale per chi sa già cosa fare.
- Sezioni da leggere (testo, immagini, elenchi di testo ed elenchi etichetta/valore): su schermo largo, da 64 rem, il titolo sta a sinistra e il contenuto a destra, nella colonna da 36 rem; così la sezione è larga quanto le griglie senza allungare le righe. Le sezioni con griglie di schede o di foto tengono il titolo sopra e usano tutta la larghezza. Gli elenchi in ordine cronologico (prossimi eventi, mesi del calendario, articoli) hanno il titolo sopra e sono righe da un bordo all'altro, come un'agenda: su schermo largo data o categoria a sinistra, con ora e luogo o la firma, e titolo e descrizione a destra nella colonna da 36 rem; su telefono restano schede una sotto l'altra (dal 29/10/2026; prima stavano nella colonna, una scheda sotto l'altra).

## 11. Tono di voce

**Competenti ma accoglienti.** Come un direttore che presenta il concerto al pubblico.

1. Chiari prima che eleganti: frasi brevi, una idea per frase.
2. Precisi sulla musica: titoli, autori, tonalità e cataloghi sempre corretti.
3. Calorosi, mai folkloristici.
4. Inclusivi verso chi non conosce il repertorio: una riga di contesto.

**Convenzioni**
- Si dà del **tu** al pubblico (sito, social, locandine). Forma impersonale o "voi" solo nei documenti ufficiali e con enti e sponsor.
- **Niente emoji**, in nessun canale.
- Date: "sabato 14 novembre, ore 21".
- Opere in corsivo nei testi; autore per esteso alla prima citazione.
- Nessun rilievo a una figura di direttore: i direttori sono alla pari degli altri musicisti. Niente titoli onorifici.
- Un solo punto esclamativo, e solo se serve. Niente maiuscole per enfasi, niente puntini di sospensione.

**Esempio.** No: "Grande serata di musica con la nostra mitica banda!!! Vi aspettiamo numerosi!!!" Sì: "Sabato 14 novembre il Requiem di Mozart torna a Fivizzano. Orchestra e coro della Filarmonica, ingresso libero."

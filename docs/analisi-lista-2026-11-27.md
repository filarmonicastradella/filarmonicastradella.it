# Analisi della lista unica e degli appunti, 27 novembre 2026

Sola lettura. Fonti lette: `docs/lista-unica.md` (213 voci aperte, contando le due 5.29), `TODO.md`, le revisioni e le analisi in `docs/` (30/10, 3/11, 4/11, 7/11, 26/10), i commenti SEGNAPOSTO e BOZZA nel codice, le 14 pagine disattivate (`_page.svelte`), gli 8 articoli in bozza e le note di memoria del progetto. Le voci sono state controllate sul codice e sulla build con ricerche mirate; dove non era possibile è scritto in §6.

## 1. Sintesi

- **213 voci**: 26 da togliere (10 fatte, 6 superate, 10 doppioni); restano **187 aperte**, 128 da decidere (D) e 59 da fare (F).
- **12 appunti mancanti** da aggiungere (§3), due dei quali riguardano la sicurezza e la privacy.
- Più di un terzo delle voci (73) sono idee della parte 9, quasi tutte D: vanno smistate, non fatte una per una.
- Le cinque più urgenti:
  1. **1.1 Moduli**: tutti i moduli mandano ancora a FormSubmit (`contatti/scrivi/+page.svelte:172`, `associazione/iscrizione/+page.svelte:138`); se le caselle non sono attive, iscrizioni, ingaggi e ricevute si perdono. Il worker con Brevo è scritto e fermo dal 4/11.
  2. **Repository pubblico** (nuova 1.11): `gh repo view` dice PUBLIC, e contiene nomi di musicisti ancora in attesa dei consensi (`associazione/musicisti/_page.svelte`).
  3. **Chiave di Google Calendar** (nuova 1.12): secondo la memoria del 28/9 è finita nella storia pubblica del repository; va controllato che sia stata sostituita e limitata.
  4. **1.2 `www`**: `https://www.filarmonicastradella.it` presenta ancora il certificato `*.github.io`, quindi errore di sicurezza (controllato oggi con `curl -v`).
  5. **I 250 anni (9.9)**: il 2027 comincia tra un mese; la pagina e le idee collegate (§4, gruppo G) vanno decise ora.

## 2. Da togliere dalla lista

### Fatte

| Voce | Prova |
|---|---|
| 0.4 | Il ramo `stili` non esiste più (`git branch -a`: solo `main`). |
| 1.0 | Prove ed eventi dei sondaggi esclusi: `src/lib/server/calendar.ts:160-164` (`isInternal`). Le maiuscole nei titoli restano in 1.5. |
| 3.5 | Senza foto la sezione della galleria non compare (revisione della home, punto 6, 4/11; `Gallery.svelte` dal 9/11). |
| 3.8 | Rimandi tenuti per decisione del 4/11 (AGENTS.md, «Rimandi»); maiuscolo ridotto il 7/11 (`typography.css`, «Meno maiuscoletto»). |
| 3.13 | Il pulsante ha un verbo: «Chiedi un ingaggio» (`src/routes/Hero.svelte:31`). |
| 3.34 | Fatta il 7/11: `typography.css`, commento «Meno maiuscoletto (dal 7/11/2026)». |
| 6.3 | Data di modifica degli articoli dalla storia di git (`src/lib/server/git.ts`, AGENTS.md «Dati strutturati»). L'URL dell'autore non serve: gli autori hanno il ruolo (`authorRoles`). |
| 6.6 | Le uscite di giornale sono `NewsArticle`: `src/lib/components/ArticleCard.svelte:14`. |
| 6.11 | Titolo «Calendario dei concerti in Lunigiana» (commit 209595d, `build/calendario.html`). Il titolo però è lungo 71 caratteri: va in 6.5. |
| 9.12 | «Fivizzano · dal 1777» in cima alla home (`Hero.svelte:26`). Aggiungere «Lunigiana» è un ritocco, non una voce. |

### Superate

| Voce | Perché |
|---|---|
| 1.3 | Le donazioni online passano da Stripe dall'8/11 (`donationHref`, AGENTS.md «Erogazione liberale»). Resta solo il blocco PayPal commentato in `sostienici/dona/+page.svelte:70-74`, da togliere se PayPal non serve più. |
| 1.6 | La mostra «La tradizione bandistica in Lunigiana» è stata annullata il 23/11. |
| 2.11 | È diventata una regola: AGENTS.md, «Articolo o pagina» (dal 30/10). |
| 3.21 | La rassegna stampa non c'è più: le uscite sono schede `ArticleCard` nella categoria Stampa (AGENTS.md, dal 1/11). |
| 9.11 | La Filarmonica non organizza corsi (AGENTS.md, «Corsi di strumento», dal 16/11). La voce stessa dice «oggi non serve». |
| 9.68 | Il canale WhatsApp c'è dal 13/11 (AGENTS.md, «WhatsApp»): era l'alternativa semplice proposta dalla voce. |

### Doppioni

| Voce | Contenuta in |
|---|---|
| 3.1 | 3.45 (la «modifica aperta in `layout.css`» non esiste più: il ramo non c'è e `git status` è pulito). |
| 3.18 | 3.49 (stessa misura: le corde stringono le intestazioni sul telefono). |
| 3.23 | 3.47 (l'indice in cima alla storia sul telefono). |
| 3.26 | 9.22 (il «5x1000» conta solo quando si riattiva la pagina). |
| 3.33, 3.48, 4.2 | 4.14 (la scala dei titoli: un'unica decisione). |
| 9.70 | 3.6 (il prossimo concerto nella prima schermata). |
| 9.7 | 2.9 (la pagina dei musicisti è disattivata). |
| 2.10 | 2.9 (si fa quando si riattivano regolamenti e rendiconti). |

### Pulizia fuori dalla lista

- **`TODO.md`** ha parti superate. La sezione «Galleria di Instagram: attivare l'API ufficiale» è fatta (token dal 9/11, AGENTS.md). Il motto è deciso (4/11). Le corde nel menu sono decise (29/10, `DESIGN.md` §6). I titoli del piè di pagina sono fatti (4/11). Gli eventi passati hanno la loro pagina (`getPastEvents` in `calendario/+page.server.ts:5`). PayPal è superato. Da togliere; le istruzioni ancora utili sono quelle su `www` e FormSubmit.
- **Numerazione**: ci sono due voci 5.29 (Fantoni e lineetta). La seconda diventa 5.33 (§3).
- **Ramo `prova-design`**: 3.29-3.33 dicono «prova sul ramo `prova-design`», che non esiste più. Il testo delle voci va corretto.
- **Memoria del progetto**: `project_pending_work.md` (Behold, indirizzi in inglese, settembre) e `project_design_inconsistencies.md` (animazione dell'hamburger, che non c'è più) sono superate. Da riscrivere o cancellare.

## 3. Da aggiungere

Già nel formato della lista unica, da incollare.

Nella parte 1:

```
- [ ] 1.11 **D** — **Repository pubblico con dati personali**: `filarmonicastradella/filarmonicastradella.it` è pubblico e contiene nomi di musicisti ancora in attesa dei consensi (`src/routes/associazione/musicisti/_page.svelte`, e i due che avevano chiesto solo il nome o solo il cognome, `TODO.md`), anche nella storia dei commit. Renderlo privato (GitHub Pages da un repository privato richiede un piano a pagamento per le organizzazioni), oppure togliere i nomi e ripulire la storia. (S, 27/11/2026)
- [ ] 1.12 **F** — **Chiave di Google Calendar**: il 28/9/2026 è finita nella storia pubblica del repository (memoria del progetto). Controllare in Google Cloud che sia stata sostituita e limitata alla sola API Calendar; se no, farlo e aggiornare `.env` e il segreto su GitHub. (S, 27/11/2026)
```

Nella voce 1.1, in fondo: «Il worker con Cloudflare e Brevo, che sostituirebbe FormSubmit e accetta gli allegati, è scritto e fermo dal 4/11 (commit e472030); i passi rimasti sono nella memoria del progetto (`project_forms_worker.md`).»

Nella parte 2:

```
- [ ] 2.15 **D** — Regolamenti (`trasparenza/regolamenti`, disattivata): ci va anche la regola sui direttori (indicati dai componenti dai 14 anni in su, nomina ratificata dal consiglio). Va con 2.9. (T)
```

Nella parte 3:

```
- [ ] 3.50 **D** — Calendario: l'indice dei mesi in cima ripete le stesse parole delle sezioni subito sotto; mostrarlo solo da tre mesi in su? (T)
```

Nella parte 5 (la seconda 5.29 diventa 5.33):

```
- [ ] 5.33 **D** — La lineetta `—` nei titoli di tutte le pagine: antislop la vieta. Tenerla o sostituirla? (S)
- [ ] 5.34 **D** — **Articoli in bozza senza voce**: «Teatro» (`2026-10-30-teatro.md`, fonte Barbieri), «Strumenti» (`2026-11-01-strumenti.md`, per chi parte da zero), «Musica in Lunigiana» (`2026-11-03-lunigiana.md`). Più tre esempi di prova per la categoria Notizie (`2026-06-30-rinnovo-consiglio-direttivo.md`, `2026-07-15-iscrizioni-scuola-di-musica.md`, `2026-07-28-concerto-estate.md`), con testi inventati e «banda» riferito a noi: da cancellare. (S, 27/11/2026)
- [ ] 5.35 **F** — Dati segnaposto da completare: le date dei due post Facebook in `src/lib/press.ts` (righe 34 e 68), gli autori delle foto di copertina di Streetella Band e Orchestra Infieri (`src/lib/content/ensembles/*.md`, va con 9.46), la fonte per la sede di via Radda nell'articolo su Fivizzano in bozza. (S, 27/11/2026)
```

Nella parte 6:

```
- [ ] 6.21 **F** — **Articolo «Orchestra in Lunigiana, dal Settecento a oggi»**, in bozza (`2026-11-24-orchestra-lunigiana.md`): fatti e fonti dal Settecento all'Ottocento già scritti; mancano il Novecento (dalla ricerca) e le orchestre di oggi, poi diventa una pagina Svelte con le note. Per chi cerca «orchestra Lunigiana». Va con 6.16. (S, 24/11/2026)
```

Nella parte 9:

```
- [ ] 9.74 **D** — Riconoscimento CISM per i 250 anni: attestato per le associazioni con più di 10 anni e medaglia ai musicisti di lungo servizio (cism.info, Awards). Va con 9.9. (T)
- [ ] 9.75 **D** — Sponsor: una sezione in Sostienici per le aziende, con la contropartita chiara (logo su locandine e programmi, ringraziamento sul sito e sui social, uno spazio ai concerti) e il link al motivo «Informazioni» del modulo. Va con 9.4 e 9.40. (T, BA)
- [ ] 9.76 **D** — Missione in due parti, quando si riprende la bozza: tre obiettivi presi dallo statuto, poi le attività concrete (idea dalla CISM). Va con 5.3-5.8 e 5.32. (T)
- [ ] 9.77 **D** — Video dei concerti sul canale YouTube, non nel sito, come le foto stanno su Instagram; Foto e video rimanda al canale. Va con 9.43. (T)
```

Nella voce 9.4, aggiungere tra i partner le bande di Moncigoli e di Casola e Luni Tunes (`TODO.md`). Nella voce 4.15, aggiornare la descrizione: dal 7/11 il logotipo è «Filarmonica» in Cormorant SC sopra «A. Stradella» (`DESIGN.md` §5), non più quello del 4/11.

## 4. Le decisioni che servono

Raggruppate per argomento. Per ognuna: la domanda e la mia raccomandazione.

### A. Sicurezza e dati (subito)

- **1.11** Repository pubblico: privato o ripulito? *Consiglio:* togliere i nomi dal file e dalla storia; un piano a pagamento solo per questo non vale.

### B. Funzioni del sito

- **2.2** Menu senza JS sotto 64rem. *Consiglio:* pannello nascosto solo con `@media (scripting: enabled)`: una riga di CSS, e senza JS il menu resta un elenco visibile.
- **2.6** Avviso uscendo dall'iscrizione a metà. *Consiglio:* no, è un modulo breve.
- **2.7** `pattern` per le email. *Consiglio:* no; FormSubmit e il worker rispondono comunque, e un pattern sbagliato blocca indirizzi validi.
- **2.8** Indirizzi degli eventi con l'id di Google. *Consiglio:* tenerli: ci sono già i rimandi dai vecchi `/events/<id>` e un cambio porterebbe altri rimandi.
- **2.9** (con 2.10, 2.15, 9.7) Ordine di riattivazione delle pagine. *Consiglio:* prima `sostienici/volontariato` (serve solo il testo), poi `trasparenza/rendiconti` quando l'assemblea approva il rendiconto (chiude anche 9.2); `musicisti` solo dopo 1.11 e i consensi; `faq` mai (le domande stanno nelle pagine, AGENTS.md).
- **2.12** Stampa delle pagine. *Consiglio:* sì, un `@media print` minimo che nasconda intestazione, menu e corde; serve per le informative e la storia.
- **2.14** Pagina di un evento più pratica (locandina, come arrivare, programma). *Consiglio:* insieme a 9.10 e 9.71, partendo dal programma.
- **8.3** `requested` in Contatti. *Consiglio:* chiudere senza fare nulla, come dice la voce.

### C. Contenuti in attesa

- **0.6** Notizie e gallerie senza fonti. *Consiglio:* restano articoli; la fonte di una notizia è il fatto stesso, con data e luogo.
- **5.34** (nuova) Bozze senza voce. *Consiglio:* cancellare i tre esempi di prova; tenere teatro, strumenti e Lunigiana dietro 6.21 e 6.18.

### D. Aspetto del sito

Sono il grosso delle D: 3.2, 3.3, 3.4, 3.6, 3.7, 3.9, 3.10, 3.11, 3.12, 3.15, 3.16, 3.28, 3.29, 3.30, 3.31, 3.32, 3.35, 3.36, 3.38, 3.39, 3.40, 3.41, 3.42, 3.43, 3.44, 3.47, 3.49, 3.50, 4.10, 4.11, 4.12, 4.14, 4.16. Si decidono bene solo guardando le pagine, e molte dipendono l'una dall'altra.

*Consiglio:* una sessione dedicata, sulle pagine vere, in quest'ordine, perché ogni scelta semplifica le successive:

1. Scala dei titoli (4.14, che assorbe 3.33, 3.48 e 4.2) e la correzione F 3.45.
2. Le corde (3.29, 3.49).
3. Il colore (3.7, 3.30, 3.31, 3.32, 3.28).
4. Le foto (3.2, 3.3, 3.36, 3.43).
5. Struttura delle pagine (3.4, 3.10, 3.35, 3.38, 3.39, 3.40, 3.41, 3.11).
6. La home (3.6, 3.9, 3.12, 3.42, 3.44 con 4.16).
7. Storia (3.15, 3.16) e i testi piccoli (3.47, 3.50).
8. `DESIGN.md` (4.10, 4.11, 4.12) alla fine, per scrivere quello che si è deciso.

### E. Testi

- **5.3, 5.4, 5.5, 5.6, 5.32, 9.76** Missione. *Consiglio:* una sola riscrittura, con il consiglio direttivo, partendo dalla struttura in due parti (9.76); la pagina è in bozza, quindi niente fretta di correggere frasi singole.
- **5.10** «Ogni contributo va ai giovani». *Consiglio:* toglierlo dalla home se la tesoreria non lo conferma.
- **5.12** «Chi è il maestro?». *Consiglio:* «Chi dirige?», coerente con la regola sui direttori.
- **5.14** Apostrofo. *Consiglio:* tipografico (’) ovunque, con una sostituzione alla build come per le virgolette.
- **5.15** Numeri. *Consiglio:* in lettere fino a dieci e nei numeri tondi del testo («cinquanta soci»), in cifre per date, prezzi e organici.
- **5.29** Articolo sui Fantoni. *Consiglio:* «Fantoni e la Filarmonica», dopo aver chiesto il materiale a chi fa la ricerca.
- **5.30** Nomi delle pagine. *Consiglio:* h1 uguali alle voci del menu («Associazione», «Formazioni»); i ringraziamenti rimandano alla pagina del modulo.
- **5.31** Riga personale nel piè di pagina. *Consiglio:* no, il piè di pagina è già alto (3.11).
- **5.33** La lineetta nei titoli. *Consiglio:* tenerla: è il separatore standard tra pagina e sito, e nei risultati di ricerca si legge bene.

### F. SEO

- **6.1** `sizes` della hero. *Consiglio:* misurarlo una volta su un telefono vero, poi chiudere.
- **6.4** `MusicEvent`. *Consiglio:* sì, è una riga in `EventMicrodata.svelte`; `ExhibitionEvent` solo se tornano le mostre.
- **6.5** Titoli oltre 60 caratteri (oggi: l'evento annullato 79, Calendario 71, le foto di Foto e video 66-69). *Consiglio:* accorciare solo Calendario e la parte fissa delle foto; per gli eventi decide il titolo del calendario.
- **6.8** CSP come `<meta>`. *Consiglio:* sì, a basso costo, dopo 1.12.
- **6.14, 6.15, 6.16, 6.18** Articoli per le ricerche. *Consiglio:* in quest'ordine: 6.21 (orchestra, quasi pronto), 6.18 (bande, con la ricerca storica), 6.14 (Stradella), 6.16 (suonare a ogni età), 6.15 (un brano alla volta, dopo ogni concerto).
- **6.19** Agende delle altre zone. *Consiglio:* è lavoro di ufficio stampa, non di sito: una lista per provincia in `docs/`.

### G. Idee della parte 9

Settantatré idee non si decidono una per una. Le ho divise per scopo; per ogni gruppo il consiglio è uno.

- **I 250 anni, da decidere entro dicembre**: 9.9, 9.36, 9.38, 9.45, 9.54, 9.62, 9.74. *Consiglio:* fare 9.9 (la pagina con gli eventi da un hashtag) e 9.74; 9.36 e 9.38 vengono con 9.9; niente conto alla rovescia (9.54, contrasta con il Movimento di `DESIGN.md`); 9.45 e 9.62 sono decisioni del consiglio.
- **Trovare musicisti**: 6.16, 9.1, 9.14, 9.19, 9.23, 9.27, 9.33, 9.41, 9.69. *Consiglio:* una sola cosa concreta: «Cerchiamo» (9.27) con gli strumenti mancanti per formazione, in un punto solo, mostrato in home e in Iscrizione; più giorno e ora delle prove in ogni formazione (9.69). Gli open day (9.19, 9.41) quando c'è una data.
- **Finanziatori e sostenitori**: 9.2 (rendiconto), 9.3, 9.4, 9.16, 9.18, 9.22, 9.40, 9.52, 9.53, 9.75. *Consiglio:* 9.3 (tre numeri in `organization.ts`) e 9.4 (partner con i loghi) subito, perché costano poco; 9.18 alla prima raccolta vera; 9.22 quando arriva il 5×1000.
- **Pubblico dei concerti**: 9.10, 9.28, 9.29, 9.31, 9.37, 9.39, 9.48, 9.71, 9.72, 9.73. *Consiglio:* 9.71 (programma) e 9.39 (guida alla prima volta, come domande nella pagina dell'evento); 9.29 e 9.37 chiuse finché gli eventi sono pochi.
- **Racconto e archivio**: 9.5, 9.8, 9.13, 9.21, 9.24, 9.26, 9.34, 9.42, 9.44, 9.49, 9.59. *Consiglio:* legarle alla ricerca storica e ai 250 anni; 9.5 (una notizia al mese) è una regola di lavoro, non una voce.
- **Audio e video**: 9.25, 9.35, 9.43, 9.61, 9.67, 9.77. *Consiglio:* aspettare una registrazione buona; poi 9.77 e 9.43 insieme, 9.67 con 9.25; 9.35 no (autoplay).
- **Attività fuori dal sito**: 9.17, 9.50, 9.51, 9.60, 9.63, 9.66. *Consiglio:* portarle al consiglio direttivo; nel sito entrano solo quando succedono.
- **Forma della home e delle schede**: 9.20, 9.55, 9.56, 9.57, 9.58, 9.64, 9.65. *Consiglio:* nella sessione del gruppo D.
- **Il resto**: 9.6, 9.15, 9.30, 9.32, 9.47. *Consiglio:* 9.6 con le pagine degli ingaggi quando ci sono video; 9.15 con 2.9 (volontariato); 9.30 dopo il worker di 1.1, che usa già Brevo; 9.32 e 9.47 chiuse.

## 5. Ordine di lavoro per le voci F

Lotti piccoli e coerenti, uno per sessione, dal più urgente.

1. **Fuori dal sito, urgente (tu)**: 1.1 (prova dei moduli, o il worker), 1.2 (CNAME `www` e dominio su GitHub Pages, istruzioni in `TODO.md`), 1.12 (chiave di Google).
2. **Tipografia, piccoli ritocchi CSS**: 3.45, 3.46, 3.22, 3.25.
3. **Senza JS e pagine d'errore**: 2.3, 2.4, 3.14, 8.1, 8.2, 8.4; poi 2.13 (che è JS in più).
4. **Testi, uniformità**: 5.11, 5.16, 5.17, 5.18, 5.19, 5.20, 5.21, 5.22, 5.24, 5.26, 5.27.
5. **Testi, formazioni e moduli**: 5.1, 5.2, 5.7, 5.8, 5.13, 5.23, 2.5 (come e quando si versa la quota: oggi `iscrizione/+page.svelte:346` dice solo l'importo e la scadenza).
6. **Storia**: 3.17, 5.25 (con il SEGNAPOSTO della foto «anni_80», `storia/filarmonica/+page.svelte:289`), 6.17.
7. **Dati segnaposto**: 5.35, 9.46.
8. **`DESIGN.md`, solo scrittura**: 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.13, 4.15 (da aggiornare prima, §3). Meglio dopo la sessione del gruppo D.
9. **Controllo dei testi**: 5.28, dopo i lotti 4 e 5.
10. **Con altri (Google Calendar, consulente, Wikipedia)**: 1.5, 1.7, 1.8, 1.9, 1.10.
11. **Articoli**: 6.21, poi le altre bozze di 5.34.
12. **Associazione**: 3.37, nella sessione del gruppo D (è F, ma tocca la struttura delle pagine indice).
13. **Abitudini, non lavori**: 6.2 (link interni a ogni pagina nuova), 6.20 (Search Console ogni mese), 7.1 e 7.2 (prove a mano, una volta prima dei 250 anni).

## 6. Non verificate

- **1.1** Non ho mandato messaggi di prova, perché arriverebbero a caselle vere. Basta un tuo invio dal modulo «Informazioni» per sapere se FormSubmit consegna.
- **1.12** La chiave di Google si controlla solo dalla console di Google Cloud.
- **1.10** La voce di Wikipedia non l'ho riletta oggi.
- **3.24** Il modulo degli ingaggi è stato spostato in `/contatti/scrivi` (8/11) con un ordine nuovo dei gruppi: il consenso staccato potrebbe non esserci più. Da guardare nella pagina.
- **3.17** e **3.22** Sono questioni da vedere a occhio (la foto sgranata, il «+» delle domande lunghe).
- **6.7** Dati dell'ente: `contactPoint` e percorso di navigazione ci sono dal 9/11 (AGENTS.md); resta da controllare l'URL della home con la barra finale.
- **2.3** Il codice mostra i campi del genitore solo con il JS (`isMinorenne` in `iscrizione/+page.svelte:41`); non ho provato la pagina senza JS.

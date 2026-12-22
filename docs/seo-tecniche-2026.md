# Tecniche SEO 2026: cosa conta per filarmonicastradella.it

Censimento del 22/12/2026, da fonti ufficiali (Google Search Central, Bing) e da esperti; da aggiornare quando escono novità. **[U]** = fatto ufficiale, **[E]** = esperti, **[nv]** = non verificato. Si aggiunge in fondo, con la data, ogni trucco imparato lavorando sul sito o guardando i concorrenti.

## Regole di fondo
- **Ottimizzare per l'IA è SEO normale.** Per comparire negli AI Overviews e in AI Mode basta essere indicizzati e avere lo snippet; servono contenuti «non comuni», con esperienza diretta, fatti esatti e aggiornati. [U] https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (15/5/2026)
- **Non servono:** llms.txt, markup speciale per l'IA, testo spezzato in blocchetti, pagine generate per ogni variante di domanda (sono *scaled content abuse*). [U] stessa guida; Mueller 18/6/2025.
- **Niente pagine fotocopia per ogni comune** («banda a Aulla», «banda a Pontremoli»…): sono *doorway pages*, spam. Una pagina vera per servizio sì. [U]
- **Recensioni:** vietate quelle false o incentivate senza dichiararlo (dal 24/7/2025). Si chiedono dopo concerti e ingaggi, senza dare nulla in cambio, e si risponde a tutte. [U]

## Locale (la leva più forte per noi)
- **Google Business Profile completo e vivo:** categorie, servizi («musica per matrimoni ed eventi»), foto, un post per ogni concerto, risposte alle recensioni. Le funzioni IA di Google attingono al profilo. [U] Fattori locali 2026: recensioni con testo, frequenza e risposte del titolare in cima. [E] https://whitespark.ca/local-search-ranking-factors/
- **Nome, indirizzo, telefono identici** su sito, profilo Google, RUNTS, Cesvot, Wikidata, Comuni, Pro Loco. [E]

## Menzioni e link
- Le menzioni del nome su altri siti contano per l'IA più dei backlink (correlazione 0,66 contro 0,22, studio Ahrefs su 75.000 marchi; correlazione, non causa). [E] https://ahrefs.com/blog/ai-overview-brand-correlation/
- Fonti buone e pulite: Comuni, Unione dei Comuni, Pro Loco, portali turistici (Lunigiana, Toscana), Cesvot, giornali locali (ogni concerto ai giornali e ai calendari eventi), Wikipedia solo con fonti terze. Mai menzioni artificiali. [U]

## Dati strutturati (stato 2026)
- **Tolti:** casella di ricerca nei sitelink (21/11/2024), risultati FAQ (dal 7/5/2026; il markup aiuta ancora a capire la pagina), Dataset ed esercizi (5/11/2025), Course Info, ClaimReview e altri (giugno–settembre 2025). [U]
- **Ancora utili:** Organization/NGO, WebSite (nome del sito), BreadcrumbList (percorso solo su computer dal 22/1/2025), Event, Review. [U]
- **Event:** la scheda arricchita degli eventi **non c'è in Italia** (Paesi elencati: AU, BR, CA, DE, IN, America Latina, ES, UK, US). Il markup resta per far capire la pagina. [U] https://developers.google.com/search/docs/appearance/structured-data/event
- **Nome del sito:** dai dati `WebSite` (name, alternateName), uguale a og:site_name. [U] Fatto il 2/12/2026, pubblicato il 22/12/2026.

## Tecnica
- **Meta refresh immediato = redirect permanente** per Google: va bene su GitHub Pages. [U] https://developers.google.com/search/docs/crawling-indexing/301-redirects
- **Soft 404:** pagine con poco contenuto o titoli da errore. Imparato da noi: i rimandi intitolati «Pagina spostata» finivano tra i Soft 404; dal 22/12/2026 portano titolo e descrizione della pagina d'arrivo.
- **lastmod** solo se affidabile (il nostro viene da git e da Google Calendar). [U]
- **Core Web Vitals:** LCP < 2,5 s, INP < 200 ms, CLS < 0,1; nessuna metrica nuova per il 2027. [U]
- **IndexNow** per Bing e Yandex (Google no [nv]): un passo nella GitHub Action dopo la pubblicazione.
- **www:** l'indirizzo con il www deve avere un certificato valido (oggi non ce l'ha: CNAME `www` → `filarmonicastradella.github.io` su Register, poi rimettere il dominio in GitHub Pages).

## Misure
- **Search Console:** rapporto sull'IA generativa (dal 1/12/2026); il controllo per escludere il sito dall'IA **non va attivato**. [U]
- **Bing Webmaster Tools:** rapporto «AI Performance» con le citazioni in Copilot (2026). [U]
- **Statistiche senza cookie** (Plausible, Umami, GoatCounter) per misurare ingaggi e donazioni. [E]

## Aggiornamenti di Google da tenere d'occhio
- Core update di marzo, 21 maggio e dicembre 2026 (quello di dicembre annunciato prima, sulle query lunghe e complesse). [E/U]
- Linee guida dei valutatori aggiornate l'11/9/2025 e il 10/12/2026. [U]

## Trucchi imparati sul nostro sito (registro)
- 22/12/2026 — Quasi nessuno cerca il nostro nome: le impressioni vengono da «alessandro stradella» (il compositore, sotto Wikipedia e Treccani, CTR 1%) e dall'articolo sulle bande della Lunigiana. Gli articoli di storia locale portano persone; mancano pagine che rispondano a ricerche d'ingaggio.
- 22/12/2026 — I sitelink non si chiedono: arrivano con un nome di marca univoco (Luni Tunes) e un nome del sito chiaro.

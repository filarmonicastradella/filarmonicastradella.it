# Strumenti per scrivere e pubblicare l'articolo sulle bande, 27 novembre 2026

Censimento delle skill e dei plugin, locali e in rete, utili all'articolo «Bande della Lunigiana, da Fivizzano alle frazioni». La bozza la prepara la sessione storica; questi strumenti servono a rifinirla e a pubblicarla. Solo analisi: niente installato, aggiornato o tolto.

Le regole di scrittura del sito (AGENTS.md, «Contenuti»; `docs/DESIGN.md`, tono di voce) vengono prima di ogni strumento: «banda» mai per la Filarmonica, niente domande frequenti negli articoli, fonti in nota.

## Tabella

### Locali (già installati)

| Nome | Dove | Che cosa fa | Italiano | Giudizio |
|---|---|---|---|---|
| `scrittura-italiana` | `.claude/skills/` del sito | Revisione editoriale dell'italiano: naturalezza e tic della prosa generata, correttezza, chiarezza, ritmo. Ha i riferimenti in `references/` | Sì, nato per l'italiano | **Usare**: è lo strumento principale |
| `seo` | `.claude/skills/` del sito | Titolo, descrizione, intestazioni, dati strutturati, sitemap | Neutro | **Usare** per titolo, descrizione e intestazioni |
| `schema-markup` | `.claude/skills/` del sito | Dati strutturati JSON-LD e microdati | Neutro | **Usare** solo per controllare: i dati dell'articolo li genera già il sito |
| `searchfit-seo:seo-check`, `on-page-seo`, `internal-linking` | plugin searchfit-seo | Controllo rapido della pagina, ottimizzazione on-page, collegamenti interni | Neutro | **Usare** `seo-check` e `internal-linking`; `on-page-seo` forse |
| `searchfit-seo:content-brief`, `keyword-clustering` | plugin searchfit-seo | Brief del contenuto, raggruppamento delle parole chiave | In inglese | Forse: le ricerche sono già note (lista unica 6.18) |
| `humanizer` | `~/.claude/skills/` | Toglie i segni della scrittura da IA, dalla guida di Wikipedia | Pensato per l'inglese | Forse, come terza lente; doppione di `scrittura-italiana` |
| `stop-slop` | `~/.claude/skills/` | Stesso scopo, più breve | Inglese | No: doppione |
| `writing-clearly-and-concisely` | `~/.claude/skills/` | Regole di Strunk | Inglese, regole dell'inglese | No |
| `copy-editing`, `copywriting` | `~/.claude/skills/` | Testi di pagine commerciali e loro revisione | Inglese, marketing | No: un articolo storico non è un testo di vendita |
| `made-to-stick`, `storytelling-and-narrative`, `influence-psychology` | `~/.claude/skills/` | Messaggi memorabili, racconto per i social, persuasione | Inglese, marketing | No: spingono verso l'enfasi, che le regole del sito escludono |
| `social-media-skills:ai-search-optimization` | plugin | Contenuti citati dai motori di risposta (AI Overviews, ChatGPT) | Neutro | Forse, dopo la pubblicazione |
| `claude-for-nonprofits:content-review` | plugin | Controllo di un testo prima che esca a nome dell'ente | Neutro | Forse; il plugin oggi non risulta collegato (non verificato) |
| `anthropic-skills:migliora-messaggio` | plugin | Punteggiatura e correzione di messaggi ed email | Sì | No: è per messaggi brevi |
| `web-quality-audit`, `claude_ai_Firecrawl:seo-audit` | sito e plugin | Controllo della pagina pubblicata | Neutro | **Usare** dopo la pubblicazione, una volta |
| `antislop`, `ux-copy`, `accessibility` | `.claude/skills/` del sito | Regole per il codice, testi dell'interfaccia, accessibilità | — | No: non riguardano un articolo |

### In rete (non installati)

| Nome | Dove | Che cosa fa | Italiano | Giudizio |
|---|---|---|---|---|
| `avoid-ai-writing-it` | https://github.com/jurigis/avoid-ai-writing-multilingual (`skills/avoid-ai-writing-it/SKILL.md`, v1.0.0, licenza MIT) | Riconosce ed elimina i segni della scrittura da IA in italiano: 45 pattern, tre livelli di vocabolario, profili per contesto (`blog`, `accademico`) e una modalità «solo segnalare». Le fonti dei pattern sono italiane (Treccani, «IA-taliano») | Sì, scritto per l'italiano, non tradotto | **Usare**, in modalità «solo segnalare». È la seconda lente che la voce 5.28 cercava in `antislop-copywriting`, che è per l'inglese |
| `humanizer-it` | https://github.com/ilyautov/humanizer-it (scheda: https://proskills.md/skills/other/ilyautov-humanizer-it-skills-humanizer-it; v0.1.0, MIT) | Umanizzatore per l'italiano, 52 pattern, toglie anche il burocratese | Sì | Forse: è alla prima versione, e la revisione della scheda era in attesa; si sovrappone a `scrittura-italiana` |
| `fact-check-workflow`, `source-verification`, `web-archiving` | https://github.com/jamditis/claude-skills-journalism (plugin `journalism-core` e `research-toolkit`) | Verifica delle affermazioni con scala di giudizio; metodo SIFT; archiviazione delle fonti web su Wayback Machine e Archive.today | Inglese, ma il metodo vale | Forse: `web-archiving` serve per salvare le fonti in rete citate (lunigiana.net, pagine Facebook) prima che spariscano. La verifica dei fatti la fa già la sessione storica |
| `newsroom-style`, `ai-writing-detox` | stesso repository | Stile AP, parole vietate | Inglese | No: regole dell'inglese giornalistico |
| `fact-checker` | https://tessl.io/registry/skills/github/daymade/claude-code-skills/fact-checker | Verifica affermazioni con ricerche web su fonti ufficiali | Inglese | No: pensato per dati tecnici aggiornati; su fatti d'archivio cercherebbe in rete e «correggerebbe» fonti primarie con fonti peggiori |
| `claude-blog` | https://github.com/AgriciDaniel/claude-blog | Scrive e pubblica articoli per i motori di ricerca, con punteggio su 100 e domande frequenti | Multilingue | No: scrive al posto della ricerca e aggiunge domande frequenti, che negli articoli del sito non vanno (AGENTS.md, «Articolo o pagina») |
| `claude-seo` | https://github.com/AgricIDaniel/claude-seo | Audit SEO completo, 26 sotto-skill; le estensioni con dati dal vivo chiedono chiavi | Neutro | No per ora: troppo per una pagina; l'elenco di awesome-skills.com lo segna con «Caution» (non verificato il motivo) |
| LanguageTool | https://github.com/languagetool-org/languagetool (open source), https://languagetool.org/it/dev | Correttore di grammatica, ortografia e punteggiatura per l'italiano, anche come server in locale | Sì | **Usare**, in locale: l'API pubblica manda il testo ai loro server |

Altri visti e scartati perché fuori tema: le raccolte generiche (ComposioHQ/awesome-claude-skills, alirezarezvani/claude-skills, coreyhaines31/marketingskills, da cui sembrano venire `copywriting` e `copy-editing` installati: non verificato), `family-history-research` (piani di ricerca genealogica), gli strumenti SEO a pagamento con DataForSEO.

## Ordine d'uso proposto

1. **Fatti**: restano quelli della bozza della sessione storica, con i codici. Nessuno strumento li tocca; ogni modifica ai fatti torna alla sessione storica.
2. **`scrittura-italiana`** sulla bozza: correttezza, chiarezza, naturalezza, senza cambiare il senso.
3. **`avoid-ai-writing-it`**, modalità «solo segnalare», profilo `accademico` (le note a piè di pagina lo attivano da sé): seconda lente sui tic rimasti. Da installare prima.
4. **LanguageTool in locale**: refusi, accordi, punteggiatura.
5. **Regole del sito**: controllo a mano di «banda», dei nomi delle persone vive e delle maiuscole.
6. **`seo`**: titolo sotto i 60 caratteri, descrizione tra 110 e 160 (regola del 20/11), intestazioni con i nomi dei paesi e «Lunigiana».
7. **`searchfit-seo:internal-linking`**: collegamenti verso la storia della Filarmonica, Foto e video, il modulo per il materiale storico; e dalla storia verso l'articolo.
8. **`web-archiving`** (se installato) o a mano: salvare su Wayback Machine le fonti in rete citate nelle note.
9. **Pagina Svelte con le note** e build, poi `schema-markup` per controllare i dati dell'articolo.
10. **Dopo la pubblicazione**: `searchfit-seo:seo-check` o `web-quality-audit` sulla pagina vera, poi Search Console dopo qualche settimana (lista unica 6.20).

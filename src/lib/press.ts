// Gli articoli dei giornali sulla Filarmonica: nell'archivio Articoli con la categoria Stampa (articles.ts). Il
// riassunto è il sommario o l'attacco del giornale; per gli annunci senza sommario, una riga nostra che dice di che
// cosa si tratta. Mai il testo intero: si legge sul sito del giornale.
export interface PressItem {
    title: string;
    date: string;
    publisher: string;
    author?: string;
    excerpt: string;
    /** Il link all'articolo online; senza, è un'uscita solo su carta */
    href?: string;
    /** Le formazioni di cui parla, con l'hashtag degli eventi senza il cancelletto (articles.ts) */
    ensembles?: string[];
}

export const press: PressItem[] = [
    {
        title: "Archi, fiati e voci del coro: risuona la millenaria Pieve",
        date: "2026-12-30",
        publisher: "Il Tirreno",
        author: "Marco Landini",
        excerpt: "Il Concerto di Capodanno suona per un compleanno speciale: 250 anni della Filarmonica Alessandro Stradella.",
        ensembles: ["orchestrainfieri"]
    },
    {
        title: "Al Campanone o Resistente è Capodanno",
        date: "2026-12-30",
        publisher: "Il Tirreno",
        author: "Riccardo Sordi",
        excerpt: "Le feste di San Silvestro in Lunigiana; per il 1° gennaio, il Concerto di Capodanno della Filarmonica nella Pieve di San Paolo di Vendaso, con l'Orchestra Infieri e il Coro San Matio.",
        ensembles: ["orchestrainfieri"]
    },
    {
        title: "Concerto di Capodanno per i 250 anni della Filarmonica Alessandro Stradella",
        date: "2026-12-29",
        publisher: "Bollettino di Fivizzano",
        excerpt: "L'annuncio del Concerto di Capodanno per i 250 anni della Filarmonica, il 1° gennaio 2027 nella Pieve di San Paolo di Vendaso.",
        href: "https://www.facebook.com/permalink.php?story_fbid=pfbid0zAComjbTC7rKAH3v5bdgGvgb8K2f4DgNwUxBuqx6iKAMzLbhVCovWa63qnbCEWNEl&id=61589672907462"
    },
    {
        title: "Alla Pieve di Vendaso il Concerto di Capodanno apre i 250 anni della Filarmonica Stradella",
        date: "2026-12-28",
        publisher: "La Gazzetta di Massa e Carrara",
        author: "Sonia Cimoli",
        excerpt: "Il 1º gennaio, con il Coro San Matio, il primo concerto dell'Orchestra Infieri, che riunisce archi e fiati.",
        href: "https://www.lagazzettadimassaecarrara.net/fivizzano/alla-pieve-di-vendaso-il-concertodi-capodanno-apre-i-250-annidella-filarmonica-stradella",
        ensembles: ["orchestrainfieri"]
    },
    {
        title: "La Filarmonica Stradella apre i festeggiamenti per i 150 anni",
        date: "2026-12-27",
        publisher: "La Nazione",
        excerpt: "Sarà nella Pieve San Paolo di Vendaso, nel comune di Fivizzano, che venerdì alle 17 l'Orchestra Infieri e il Coro San Matio danno il benvenuto al nuovo anno con il Concerto di Capodanno.",
        ensembles: ["orchestrainfieri"]
    },
    {
        title: "Successo per gli appuntamenti di «Sapori di Natale»",
        date: "2026-12-10",
        publisher: "Il Corriere Apuano",
        author: "Riccardo Sordi",
        excerpt: "Il bilancio di «Sapori di Natale» a Fivizzano: tra gli eventi, la street band «Alessandro Stradella» per le vie del centro storico.",
        href: "https://www.ilcorriereapuano.it/2026/12/successo-per-gli-appuntamenti-di-sapori-di-natale/",
        ensembles: ["streetellaband"]
    },
    {
        title: "Il Circolo Fantoni 2022 fa il bilancio di fine anno",
        date: "2026-12-17",
        publisher: "La Nazione",
        excerpt: "Il bilancio dell'anno del Circolo Giovanni Fantoni di Serricciolo; tra le attività, i corsi di strumento e di canto, in collaborazione con la Filarmonica.",
        href: "https://www.lanazione.it/massa-carrara/cronaca/il-circolo-fantoni-2022-94c77cdb"
    },
    {
        title: "Concerto di Natale con l'Orchestra del liceo Palma",
        date: "2026-12-06",
        publisher: "La Nazione",
        author: "Roberto Oligeri",
        excerpt: "Gli studenti del Liceo musicale di Massa, ospiti della Filarmonica, al Museo di Arte Sacra di San Giovanni."
    },
    {
        title: "Sapori di Natale apre le feste a Fivizzano",
        date: "2026-12-04",
        publisher: "Il Tirreno",
        excerpt: "Quattro giorni di feste a Fivizzano: il 5 dicembre, per le vie del centro, l'animazione della Streetella Band.",
        ensembles: ["streetellaband"]
    },
    {
        title: "La Filarmonica di Casola ha festeggiato Santa Cecilia",
        date: "2026-12-03",
        publisher: "Il Corriere Apuano",
        author: "Corrado Leoni",
        excerpt: "Alla festa di Santa Cecilia della Filarmonica di Casola, il presidente ricorda la collaborazione con la banda di Moncigoli e con la Filarmonica di Fivizzano.",
        href: "https://www.ilcorriereapuano.it/2026/12/la-filarmonica-di-casola-ha-festeggiato-santa-cecilia-2/"
    },
    {
        title: "I «Sapori di Natale» entrano in scena. E i quartieri si esibiscono ai fornelli",
        date: "2026-12-02",
        publisher: "La Nazione",
        author: "Roberto Oligeri",
        excerpt: "Tra gli appuntamenti di «Sapori di Natale» anche la nostra mostra di immagini storiche al Museo degli Agostiniani.",
        href: "https://www.lanazione.it/massa-carrara/cronaca/i-sapori-di-natale-entrano-93f37fd2"
    },
    {
        title: "Cresce la magia delle feste a Fivizzano: dal 5 all'8 dicembre ci sarà «Sapori di Natale»",
        date: "2026-11-27",
        publisher: "La Gazzetta di Massa e Carrara",
        excerpt: "Il programma di «Sapori di Natale» a Fivizzano: sabato 5 dicembre, tra le musiche per le vie del centro, anche la Streetella Band.",
        ensembles: ["streetellaband"],
        href: "https://www.lagazzettadimassaecarrara.net/fivizzano/cresce-la-magia-delle-feste-a-fivizzano-dal-5-all8-dicembre-ci-sara-sapori-di-natale"
    },
    {
        title: "Torna a splendere la Filarmonica di Fivizzano. Concerto e festa per i 250 anni dalla nascita",
        date: "2026-11-21",
        publisher: "La Nazione",
        author: "Roberto Oligeri",
        excerpt: "Stasera al Cenacolo artistico Micheloni con musiche di Sousa, Sostakovic, Piovani e Offenbach. Le origini, il rilancio e i prossimi progetti con una grande mostra di foto.",
        ensembles: ["stradellafacendo"],
        href: "https://www.lanazione.it/massa-carrara/cronaca/torna-a-splendere-la-filarmonica-8afaff00"
    },
    {
        title: "La Filarmonica Alessandro Stradella suona ad Aulla alla vigilia di Santa Cecilia",
        date: "2026-11-19",
        publisher: "La Gazzetta di Massa e Carrara",
        excerpt: "Nel racconto della serata anche la lettera che un marchese di Pallerone scrisse nel 1782 all'Accademia dei Filarmonici Dissonanti di Fivizzano.",
        ensembles: ["stradellafacendo"],
        href: "https://www.lagazzettadimassaecarrara.net/lunigiana/la-filarmonica-alessandro-stradella-suona-adaulla-alla-vigilia-di-santa-cecilia"
    },
    // SEGNAPOSTO: la data del post è da verificare (dopo il primo concerto, «A tempo di vita», del 10 ottobre 2026)
    {
        title: "«Il coraggio di ricordare»: alla Fondazione Mario Tobino si presenta il volume di Susanna Baldi",
        date: "2026-10-05",
        publisher: "LuccaInDiretta",
        excerpt: "La presentazione del libro alla Fondazione Mario Tobino di Maggiano, il 7 ottobre, con gli interventi musicali dei musicisti della Filarmonica.",
        href: "https://www.luccaindiretta.it/cultura-e-spettacoli/2026/10/05/il-coraggio-di-ricordare-alla-fondazione-mario-tobino-si-presenta-il-volume-di-susanna-baldi/523001/"
    },
    {
        title: "Buona la prima!",
        date: "2026-10-11",
        publisher: "Facebook",
        author: "Gianluigi Giannetti",
        excerpt: "Il saluto del sindaco al primo concerto della Filarmonica rinata, sulla sua pagina Facebook.",
        ensembles: ["stradellafacendo"],
        href: "https://www.facebook.com/gianluigi.giannetti.3/posts/pfbid0TE57TzTGePaGsPge8x5tv5eRhKbxF2vPHeQ1kbyxUaiov7xzymwmkXf158gqgc1Sl"
    },
    {
        title: "Filarmonica Alessandro Stradella",
        date: "2026-09-05",
        publisher: "Radio Elle",
        excerpt: "Un'intervista per presentare la Filarmonica, in video sul canale YouTube della radio.",
        href: "https://www.youtube.com/watch?v=STNhPYbBvh4"
    },
    {
        title: "La biblioteca diffusa di Magliano apre con «Le libere donne» di Tobino",
        date: "2026-03-06",
        publisher: "La Nazione",
        excerpt: "Il reading che inaugura gli incontri della biblioteca diffusa di Magliano, con la musica dal vivo di Carlo Del Nero e dei giovani Marta Viola, Elia Belloni e Leonardo Orietti Del Duca.",
        href: "https://www.lanazione.it/massa-carrara/cronaca/la-biblioteca-diffusa-di-magliano-baa1f038"
    },
    {
        title: "Le attività della «Biblioteca diffusa» di Magliano si aprono nel segno di Mario Tobino",
        date: "2026-03-05",
        publisher: "Città della Spezia",
        excerpt: "L'8 marzo, nel borgo di Magliano, letture da «Le libere donne di Magliano» accompagnate dagli interventi musicali dal vivo.",
        href: "https://www.cittadellaspezia.com/2026/03/05/le-attivita-della-biblioteca-diffusa-di-magliano-si-aprono-nel-segno-di-mario-tobino-643483"
    },
    {
        title: "Lunigiana, a Magliano nasce la Biblioteca Diffusa",
        date: "2026-03-04",
        publisher: "La Voce Apuana",
        excerpt: "Il primo appuntamento della biblioteca del progetto LeggerMENTE: un reading dedicato a Mario Tobino, con musica dal vivo.",
        href: "https://www.voceapuana.com/attualita/2026/03/04/lunigiana-a-magliano-nasce-la-biblioteca-diffusa/98584"
    },
    {
        title: "La prima orchestra della Lunigiana. Stasera il debutto alla Pieve di Monti: «Obiettivo crescere e condividere»",
        date: "2026-01-10",
        publisher: "La Nazione",
        author: "Anastasia Biancardi",
        excerpt: "Licciana Nardi, l'organico è composto da 16 strumenti.",
        ensembles: ["orchestrainfieri"],
        href: "https://www.lanazione.it/massa-carrara/cronaca/la-prima-orchestra-della-lunigiana-17728677"
    },
    {
        title: "La Filarmonica dei giovani. Duecento anni in musica: «Una mostra e tante idee»",
        date: "2026-10-20",
        publisher: "La Nazione",
        author: "Roberto Oligeri",
        excerpt: "Fivizzano, l'evento celebrativo al Museo di Arte Sacra con autorità e cittadini.",
        href: "https://www.lanazione.it/massa-carrara/cronaca/la-filarmonica-dei-giovani-duecento-87a2bdf9"
    },
    // SEGNAPOSTO: la data del post è da inserire
    {
        title: "Grande successo per la rinata Filarmonica fivizzanese «Alessandro Stradella»",
        date: "2026-10-13",
        publisher: "Bollettino di Fivizzano",
        excerpt: "Grande successo per il primo concerto della risorta Filarmonica Alessandro Stradella di Fivizzano.",
        href: "https://www.facebook.com/permalink.php?story_fbid=pfbid02tRBrkg7jdnh948Sj2GF6PMeGqiiVZgwjUK9TdZ6aLpeo2WAqVDQZak4MuMkz9NX8l&id=61589672907462"
    },
    {
        title: "Fivizzano ritrova la sua Filarmonica",
        date: "2026-10-12",
        publisher: "Il Tirreno",
        author: "Marco Landini",
        excerpt: "Applausi per il ritorno della Stradella al Museo d'Arte Sacra di San Giovanni."
    },
    {
        title: "A Fivizzano rinasce la Filarmonica «Alessandro Stradella»",
        date: "2026-10-28",
        publisher: "Il Corriere Apuano",
        excerpt: "Dopo trent'anni di silenzio, lo storico organico fondato nel 1777 è tornato a esibirsi al Museo di Arte Sacra.",
        href: "https://www.ilcorriereapuano.it/2026/10/a-fivizzano-rinasce-la-filarmonica-alessandro-stradella/"
    },
    {
        title: "Successo per «A tempo di vita», il concerto di fiati del gruppo Stradella Facendo della rinata Filarmonica di Fivizzano",
        date: "2026-10-12",
        publisher: "La Gazzetta di Massa e Carrara",
        author: "Sonia Cimoli",
        excerpt: "C'è una nuova energia che muove Fivizzano, ed ha il ritmo della musica.",
        ensembles: ["stradellafacendo"],
        href: "https://www.lagazzettadimassaecarrara.net/fivizzano/successo-per-a-tempo-di-vita-il-concerto-di-fiati-del-gruppo-stradella-facendo-della-rinata-filarmonica-di-fivizzano"
    },
    {
        title: "«Concerto autunnale» a Fivizzano della Filarmonica «Alessandro Stradella»",
        date: "2026-10-07",
        publisher: "Il Corriere Apuano",
        excerpt: "L'annuncio del concerto «A tempo di vita» di sabato 10 ottobre nel salone del Museo d'Arte Sacra di San Giovanni.",
        ensembles: ["stradellafacendo"],
        href: "https://www.ilcorriereapuano.it/evento/concerto-autunnale-a-fivizzano-della-filarmonica-alessandro-stradella/"
    },
    {
        title: "Ultimo appuntamento col Requiem di Natale a Licciana",
        date: "2026-01-08",
        publisher: "Città della Spezia",
        author: "Mel. Sebastiani",
        excerpt: "Alla Pieve di Monti, sabato 10 gennaio, il debutto dell'Orchestra Infieri con la Corale Val Taverone, il Coro Lunigiana e il Coro San Matìo.",
        ensembles: ["orchestrainfieri"],
        href: "https://www.cittadellaspezia.com/2026/01/08/ultimo-appuntamento-col-requiem-di-natale-a-licciana-634913/"
    },
    {
        title: "Nasce l'Orchestra «Infieri» per avvicinare alla musica d'insieme",
        date: "2026-01-22",
        publisher: "Il Corriere Apuano",
        excerpt: "Si è tenuto il concerto di esordio a Licciana.",
        ensembles: ["orchestrainfieri"],
        href: "https://www.ilcorriereapuano.it/2026/01/nasce-lorchestra-infieri-per-avvicinare-alla-musica-dinsieme/"
    },
    {
        title: "Rassegna corale",
        date: "2026-01-08",
        publisher: "Il Corriere Apuano",
        excerpt: "L'annuncio della rassegna corale del 10 gennaio alla Pieve di Monti, chiusa dall'introito del Requiem di Mozart a cori uniti con l'Orchestra Infieri.",
        ensembles: ["orchestrainfieri"],
        href: "https://www.ilcorriereapuano.it/evento/rassegna-corale/"
    }
].sort((a, b) => b.date.localeCompare(a.date));

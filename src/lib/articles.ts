import type { Component } from "svelte";
import { press } from "$lib/press";

// Categorie degli articoli, nell'ordine dell'indice: lo slug è il segmento dell'indirizzo (/articoli/storia)
export const categories = [
    { slug: "storia", name: "Storia", description: "Ricerche e documenti sulla storia della musica a Fivizzano e della Filarmonica, dall'Accademia dei Dissonanti a oggi." },
    { slug: "didattica", name: "Didattica", description: "Guide per chi studia uno strumento o comincia a suonare." },
    { slug: "identita", name: "Identità", description: "Chi siamo e da dove veniamo: la nostra missione, Fivizzano città della musica, i traguardi raggiunti e i progetti per arrivarci." },
    { slug: "notizie", name: "Notizie", description: "Avvisi dell'associazione, iscrizioni e appuntamenti." },
    // Gli articoli dei giornali (press.ts), con il link alla testata: fino al 1/11/2026 erano la Rassegna stampa in /associazione/press
    { slug: "stampa", name: "Stampa", description: "Gli articoli di giornali, radio e siti che hanno parlato della Filarmonica Alessandro Stradella e delle sue formazioni, con il link all'originale." }
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

interface ArticleMetadata {
    title: string;
    date: string;
    excerpt: string;
    category: CategorySlug;
    // Chi l'ha scritto, nome e cognome; più autori separati da virgola
    author?: string;
    // Bozze: restano nel repository ma non vengono pubblicate
    draft?: boolean;
    // Le formazioni di cui parla, con l'hashtag degli eventi senza il cancelletto (stradellafacendo): l'articolo
    // compare anche nella pagina della formazione
    ensembles?: string[];
    // Articoli del 250° (2027): compaiono anche nella pagina /250
    anniversario?: boolean;
}

export interface Article extends ArticleMetadata {
    slug?: string;
    // Il link all'articolo: una nostra pagina, o il sito del giornale; senza, un articolo di giornale solo su carta
    href?: string;
    // Solo per gli articoli dei giornali: la testata
    publisher?: string;
    // Solo per gli articoli in Markdown; quelli con una pagina propria (immagini, impaginazione) non ce l'hanno
    component?: Component;
}

// Articoli in Markdown: il nome del file è data e slug (2026-07-28-concerto-estate.md)
const modules = import.meta.glob<{ default: Component; metadata: ArticleMetadata }>("/src/lib/content/articles/*.md", {
    eager: true
});

const markdownArticles = Object.entries(modules).map(([path, module]) => ({
    slug: path.split("/").pop()!.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
    ...module.metadata,
    component: module.default
}));

// Articoli con una pagina propria in src/routes/articoli/<categoria>/<slug>: qui solo i dati per indici e intestazioni
// Le pagine in bozza hanno draft: true qui e il file della pagina rinominato in _page.svelte (SvelteKit lo ignora)
const pageArticles: (ArticleMetadata & { slug: string })[] = [
    {
        slug: "bande",
        category: "storia",
        author: "Leonardo Orietti Del Duca",
        title: "Tradizione bandistica in Lunigiana",
        date: "2026-11-27",
        excerpt:
            "Le bande dei paesi della Lunigiana nei documenti, dall'Ottocento a oggi: le prime società, le rivalità, le guerre, i raduni, e le storie di Aulla, Casola, Gassano, Licciana, Moncigoli, Olivola e Pallerone."
    },
    {
        slug: "missione",
        category: "identita",
        draft: true,
        author: "Leonardo Orietti Del Duca",
        title: "La nostra missione",
        date: "2026-09-28",
        excerpt:
            "La Filarmonica Alessandro Stradella suona a Fivizzano dal 1777. Siamo un'associazione di musicisti volontari, ragazzi e adulti insieme, che fa musica per chi la suona e per il proprio territorio."
    },
    {
        slug: "filarmonica",
        anniversario: true,
        category: "storia",
        author: "Leonardo Orietti Del Duca",
        title: "Storia della Filarmonica",
        date: "2026-09-28",
        excerpt: "Dal 1777 a oggi: quasi due secoli e mezzo di musica a Fivizzano."
    },
    {
        slug: "sonetto",
        category: "storia",
        author: "Leonardo Orietti Del Duca",
        title: "Sonetto per Santa Cecilia, 1789",
        date: "2026-10-10",
        excerpt: "Un foglio a stampa degli Accademici Dissonanti di Fivizzano, per la festa della patrona dei musicisti."
    },
    {
        slug: "stradella",
        category: "storia",
        author: "Leonardo Orietti Del Duca",
        title: "Alessandro Stradella",
        date: "2026-10-19",
        excerpt: "Il compositore del Seicento che dà il nome alla Filarmonica, e la sua famiglia di Fivizzano."
    },
    {
        slug: "fivizzano",
        category: "storia",
        draft: true,
        title: "Fivizzano, i luoghi della musica",
        date: "2026-11-04",
        excerpt:
            "Una passeggiata nel centro di Fivizzano, dalla Propositura alla piazza, dal teatro degli Imperfetti a San Giovanni, sulle tracce di due secoli e mezzo di musica documentata."
    },
    {
        slug: "fivizzano",
        category: "identita",
        draft: true,
        title: "Fivizzano, città della musica",
        date: "2026-11-04",
        excerpt:
            "A Fivizzano oggi ci sono una filarmonica con quattro formazioni, una scuola media a indirizzo musicale, un festival internazionale e una lunga tradizione di bande nei paesi intorno. E la musica ha radici che risalgono al Settecento."
    },
    // Bozze del 250° e degli articoli sulle bande (21/12/2026): titoli e sommari provvisori, testi dalla ricerca storica
    {
        slug: "raduno-moncigoli",
        anniversario: true,
        category: "storia",
        draft: true,
        title: "Il raduno delle bande e i cento anni di Moncigoli",
        date: "2027-01-01",
        excerpt: "Il raduno delle bande della Lunigiana a Sapori di Fivizzano, con i cento anni della filarmonica di Moncigoli e i nostri 250."
    },
    {
        slug: "marcia-250",
        anniversario: true,
        category: "notizie",
        draft: true,
        title: "La marcia del 250°",
        date: "2027-01-01",
        excerpt: "Il concorso per una marcia dedicata ai 250 anni della Filarmonica: il bando, la giuria, la vincitrice."
    },
    {
        slug: "divisa",
        anniversario: true,
        category: "notizie",
        draft: true,
        title: "La divisa nuova",
        date: "2027-01-01",
        excerpt: "La divisa dei 250 anni e chi ci ha aiutato a farla."
    },
    {
        slug: "mostra-calendimaggio",
        anniversario: true,
        category: "storia",
        draft: true,
        title: "La mostra delle bande al Calendimaggio",
        date: "2027-01-01",
        excerpt: "Foto e documenti delle bande della Lunigiana, esposti al Calendimaggio e poi online."
    },
    {
        slug: "giuseppe-clementi",
        anniversario: true,
        category: "storia",
        draft: true,
        title: "Giuseppe Clementi",
        date: "2027-01-01",
        excerpt: "Chi era il presidente a cui è intitolato l'ufficio della nuova sede, e perché."
    },
    {
        slug: "odoardo-fantoni",
        anniversario: true,
        category: "storia",
        draft: true,
        title: "Il conte Odoardo Fantoni",
        date: "2027-01-01",
        excerpt: "Il fondatore dell'Accademia dei Filarmonici Dissonanti, a cui è intitolata la sala della musica antica."
    },
    {
        slug: "alfio-mercadini",
        anniversario: true,
        category: "storia",
        draft: true,
        title: "Il maestro Alfio Mercadini",
        date: "2027-01-01",
        excerpt: "Il maestro che ricostruì la Filarmonica dopo il terremoto e le guerre, a cui è intitolata la sala dei fiati."
    },
    {
        slug: "moncigoli",
        category: "storia",
        draft: true,
        title: "La filarmonica di Moncigoli",
        date: "2027-01-01",
        excerpt: "Cento anni di musica a Moncigoli."
    },
    {
        slug: "valle-del-lucido",
        category: "storia",
        draft: true,
        title: "Le bande della valle del Lucido",
        date: "2027-01-01",
        excerpt: "Gassano, Vinca, Monzone ed Equi."
    },
    {
        slug: "casola",
        category: "storia",
        draft: true,
        title: "La banda di Casola",
        date: "2027-01-01",
        excerpt: "La banda di Casola in Lunigiana."
    },
    {
        slug: "aulla",
        category: "storia",
        draft: true,
        title: "Le bande di Aulla",
        date: "2027-01-01",
        excerpt: "La banda cittadina di Aulla e quelle delle frazioni: Albiano, Caprigliola, Olivola, Pallerone."
    },
    {
        slug: "olivola",
        category: "storia",
        draft: true,
        title: "La banda di Olivola",
        date: "2027-01-01",
        excerpt: "La banda di Olivola, dal 1980."
    },
    {
        slug: "pallerone",
        category: "storia",
        draft: true,
        title: "La banda di Pallerone",
        date: "2027-01-01",
        excerpt: "La banda di Pallerone."
    },
    {
        slug: "licciana",
        category: "storia",
        draft: true,
        title: "La banda di Licciana",
        date: "2027-01-01",
        excerpt: "La banda di Licciana Nardi, 1898-1929."
    }
];

// I nostri articoli e quelli dei giornali in un solo archivio, dal più recente. Dei giornali solo titolo, sommario e
// link: il testo intero si legge sul loro sito (diritto d'autore)
export const articles: Article[] = [
    ...[...markdownArticles, ...pageArticles]
        .filter(({ draft }) => !draft)
        .map((article) => ({ ...article, href: `/articoli/${article.category}/${article.slug}` })),
    ...press.map((item) => ({ ...item, category: "stampa" as const }))
].sort((a, b) => b.date.localeCompare(a.date));

// Una chiave per gli elenchi: il link, o per le uscite solo su carta testata e titolo
export const articleKey = (article: Article) => article.href ?? `${article.publisher} ${article.title}`;

// Solo le categorie con almeno un articolo: le altre non hanno pagina né link
export const activeCategories = categories.filter(({ slug }) => articles.some(({ category }) => category === slug));

export const categoryName = (slug: CategorySlug) => categories.find((category) => category.slug === slug)!.name;

// Nel server di sviluppo (npm run dev) anche le bozze, in Markdown o con una pagina propria, si aprono dal loro indirizzo, per l'anteprima;
// non compaiono negli elenchi e la build non le genera
const draftPreviews: Article[] = import.meta.env.DEV
    ? [...markdownArticles, ...pageArticles].filter(({ draft }) => draft).map((article) => ({ ...article, href: `/articoli/${article.category}/${article.slug}` }))
    : [];

export const findArticle = (category: string, slug: string) =>
    [...articles, ...draftPreviews].find((article) => article.category === category && article.slug === slug);

export const formatArticleDate = (date: string) =>
    new Date(date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Rome" });

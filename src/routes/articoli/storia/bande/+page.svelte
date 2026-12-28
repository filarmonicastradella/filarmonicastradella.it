<script lang="ts">
    import ArticleHeader from "../../ArticleHeader.svelte";
    import Cover from "$lib/components/Cover.svelte";
    import ArticleFooter from "../../ArticleFooter.svelte";
    import type { PageProps } from "./$types";
    // Copertina: la Filarmonica di Pallerone al Cerreto, estate 1948 (dal libro «In Aulla» di M. De Toffol Sebastiani), in più misure, e la sua anteprima sfocata
    import pallerone1948 from "$lib/assets/imgs/pallerone-cerreto-1948.jpg?enhanced&w=400;640;800;1280;1600&quality=40";
    import pallerone1948Placeholder from "$lib/assets/imgs/pallerone-cerreto-1948.jpg?w=24&blur=2&format=webp&inline";

    // In bozza (draft: true in pageArticles) l'articolo si vede solo nel server di sviluppo: +page.ts risponde 404 nella build.
    // Ogni banda dei paesi è anche un gruppo musicale nei dati strutturati, con il suo paese (MusicGroup).
    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>Bande della Lunigiana: la storia paese per paese — Filarmonica Stradella</title>
    <meta
        name="description"
        content="Le bande della Lunigiana dall'Ottocento a oggi: Fivizzano, Pontremoli, Bagnone, Gassano, Moncigoli, Casola, Licciana Nardi, Pallerone, Olivola e le altre."
    />
</svelte:head>

<ArticleHeader article={data.article} style="--cover-placeholder: url({pallerone1948Placeholder}); --cover-position: center 35%">
<p>Nel settembre 1847 il comandante della provincia, a Sarzana, chiede che gli amici di Pontremoli e di Fivizzano non arrivino alla festa per le riforme «con bande musicali».<sup><a href="#fonte-1" role="doc-noteref" id="rimando-1a" aria-label="Fonte 1">1</a></sup> Il 12 settembre, a Fivizzano, «suonava la banda civica».<sup><a href="#fonte-2" role="doc-noteref" id="rimando-2a" aria-label="Fonte 2">2</a></sup></p>
<p>Non è la più antica: a Fivizzano una banda suona già nel 1802. Dall'Ottocento a oggi le fonti le trovano in una ventina di paesi, da Pontremoli a Casola, da Bagnone a Fosdinovo. Alcune suonano ancora e raccontano da sé la propria storia; di molte restano poche righe in un giornale, un elenco, una fotografia.</p>
    <Cover picture={pallerone1948} alt="La Filarmonica «Santa Cecilia» di Pallerone al Cerreto, nell'estate del 1948: una decina di giovani suonatori in posa sul prato, uno con il tamburo, altri con le trombe e un basso tuba, due seduti davanti; qualcuno ride, qualcuno fuma." caption="Filarmonica di Pallerone al Cerreto, 1948" credit="Melania De Toffol Sebastiani, «In Aulla»" />
</ArticleHeader>

{@html data.body}

<ArticleFooter article={data.article}>
    {@html data.sources}
</ArticleFooter>

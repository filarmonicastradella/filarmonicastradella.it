<script lang="ts">
    import type { PageProps } from "./$types";
    import ArticleHeader from "../../ArticleHeader.svelte";
    import Cover from "$lib/components/Cover.svelte";
    import ArticleFooter from "../../ArticleFooter.svelte";
    // Foto della pagina, in più misure: il browser sceglie quella adatta alla colonna di testo (36rem) e allo schermo.
    import anni30Img from "$lib/assets/imgs/anni_30.jpeg?enhanced&w=400;640;800;1280;1600&quality=40";
    // Anteprima sfocata della copertina, visibile subito mentre la foto si carica
    import anni30Placeholder from "$lib/assets/imgs/anni_30.jpeg?w=24&blur=2&format=webp&inline";

    const sizes = "(min-width: 36rem) 36rem, 100vw";

    let { data }: PageProps = $props();
    const article = $derived(data.article);
</script>

<svelte:head>
    <title>Storia della Filarmonica — Filarmonica Stradella</title>
    <meta name="description" content="La storia della Filarmonica Alessandro Stradella di Fivizzano, dall'Accademia dei Filarmonici Dissonanti del Settecento a oggi, raccontata con i documenti." />
</svelte:head>

<ArticleHeader {article} style="--cover-placeholder: url({anni30Placeholder}); --cover-position: top">
    <p>
        La Filarmonica di Fivizzano nacque nel Settecento come accademia di musica. Nell'Ottocento ebbe un'orchestra, una banda e maestri di professione, e nel <time datetime="1872">1872</time> la statistica del Regno la contava tra le quattro accademie filarmoniche italiane nate prima del <time datetime="1800">1800</time> e ancora attive, con quelle di Roma, Bologna e Alba<sup><a href="#fonte-7" role="doc-noteref" id="rimando-7a" aria-label="Fonte 7">7</a></sup>. Questa è la sua storia, raccontata con i documenti.
    </p>
    <Cover picture={anni30Img} alt="I musicisti della Filarmonica negli anni Trenta, in posa con i loro strumenti" caption="Anni Trenta" credit="Biblioteca civica Abate E. Gerini, Fivizzano" />
</ArticleHeader>

{@html data.body}

<!-- Le fonti dopo «Come citare» e «Hai qualcosa da aggiungere?», prima del rimando (ArticleFooter) -->
<ArticleFooter {article}>
    {@html data.sources}
</ArticleFooter>

<script lang="ts">
    import type { PageProps } from "./$types";
    import ArticleHeader from "../../ArticleHeader.svelte";
    import Cover from "$lib/components/Cover.svelte";
    import ArticleFooter from "../../ArticleFooter.svelte";
    // Copertina: il frontespizio della Serenata a 3, in più misure, e la sua anteprima sfocata
    import serenataImg from "$lib/assets/imgs/serenata-stradella.jpg?enhanced&w=400;640;800;1280;1600&quality=40";
    import serenataPlaceholder from "$lib/assets/imgs/serenata-stradella.jpg?w=24&blur=2&format=webp&inline";

    let { data }: PageProps = $props();
    const article = $derived(data.article);
</script>

<svelte:head>
    <title>Alessandro Stradella: vita, opere e la famiglia di Fivizzano</title>
    <meta
        name="description"
        content="Nato a Bologna nel 1643, non nel 1639 o nel 1644 come si legge ancora: l'atto di battesimo, le opere, la morte a Genova nel 1682 e la famiglia di Fivizzano."
    />
    {@html data.bodyStyle}
</svelte:head>

<!-- Nella fascia si tiene la parte con il titolo e il nome -->
<ArticleHeader {article} style="--cover-placeholder: url({serenataPlaceholder}); --cover-position: center 33%">
    <p>
        La famiglia di Alessandro Stradella era di Fivizzano. Per più di un secolo gli Stradella furono medici, giuristi, notai e uomini di Chiesa del paese. Da qui partì il ramo del compositore, che nacque a Bologna. Per questo la Filarmonica porta il suo nome.
    </p>
    <Cover picture={serenataImg} alt="Frontespizio manoscritto della «Serenata a 3 con stromenti del Sig.r Alessandro Stradella», copia del Settecento" caption="Serenata a 3, copia del Settecento" credit="Bibliothèque nationale de France" />
</ArticleHeader>

{@html data.body}

<!-- Le fonti dopo «Come citare» e «Hai qualcosa da aggiungere?», prima del rimando (ArticleFooter) -->
<ArticleFooter {article}>
    {@html data.sources}
</ArticleFooter>

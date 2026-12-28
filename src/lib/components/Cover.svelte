<script lang="ts">
    import type { Picture } from "vite-imagetools";

    /*
     * La foto di copertina di un'intestazione (home, formazioni, articoli), scritta una volta sola: una <figure> con
     * la foto e, quando c'è, la didascalia, che il CSS mette sulla foto in basso a destra (layout.css). La didascalia
     * è il contesto (che cosa mostra, quando) seguito da chi l'ha fatta o da dove viene; per i motori di ricerca la
     * figura è l'immagine della pagina (ImageObject) con la didascalia e il credito.
     */
    let {
        picture,
        alt,
        caption,
        credit,
        sizes = "100vw",
        itemprop = "image"
    }: {
        picture: Picture;
        alt: string;
        /** Il contesto: che cosa mostra la foto e quando, se non è ovvio */
        caption?: string;
        /** Chi l'ha fatta o da dove viene; le foto nostre non lo scrivono, sul nostro sito è sottinteso */
        credit?: string;
        sizes?: string;
        /** Il ruolo dell'immagine nei dati strutturati della pagina; null dove l'intestazione non è un elemento dei dati (la home) */
        itemprop?: string | null;
    } = $props();
</script>

<figure {itemprop} itemscope itemtype="https://schema.org/ImageObject">
    <enhanced:img src={picture} {alt} {sizes} fetchpriority="high" itemprop="contentUrl" />
    {#if caption || credit}
        <figcaption>
            {#if caption}<span itemprop="caption">{caption}</span>{/if}{#if caption && credit}{", "}{/if}{#if credit}<span
                    itemprop="creditText">{credit}</span
                >{/if}
        </figcaption>
    {/if}
</figure>

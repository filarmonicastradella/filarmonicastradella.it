<!--
    «Diventa amico»: la fascia «Sostieni la Filarmonica» della home (src/routes/+page.svelte) nella versione del 250°.
    Sempre l'ultima sezione della pagina: in ottone, come la fascia della home, da bordo a bordo e attaccata al piè di pagina. Nella pagina /250 e in
    fondo agli articoli del 250° (ArticleFooter), solo nel 2027.
-->
<section class="fascia">
    <h2>Diventa amico</h2>
    <p>Cerchiamo 250 amici, uno per ogni anno di musica a Fivizzano, per festeggiare insieme i 250 anni della Filarmonica.</p>
    <p class="rimando"><a href="/sostienici/250-amici">Aderisci</a></p>
</section>

<style>
    .fascia {
        --text: var(--color-inchiostro);
        --text-muted: var(--color-inchiostro);
        --text-brand: var(--color-inchiostro);
        --accent: var(--color-inchiostro);
        --focus-ring: var(--color-inchiostro);
        grid-column: full;
        padding: var(--space-8) var(--page-inline);
        background-color: var(--color-ottone);
        color: var(--text);
    }

    .fascia a {
        color: var(--text);
    }

    :global(main:has(> section.fascia:last-child)) {
        padding-block-end: 0;
    }
</style>

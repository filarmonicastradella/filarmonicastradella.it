<script lang="ts">
    // La stessa foto della copertina di Stradella Facendo (© Eleonora Rocchi), alla qualità predefinita: è a colori e
    // a tutta larghezza, e con la qualità 40 delle foto d'archivio si vedeva sfocata.
    // In verticale la fascia è più alta che larga in proporzione alla foto (3:2), che la riempie tagliando i lati:
    // da qui i 160vw di "sizes", altrimenti il browser sceglie una versione larga quanto lo schermo e la ingrandisce.
    // Più larghezze delle due predefinite (metà e intera): con solo 1024 e 2048 un telefono scaricava sempre la 2048.
    // SOSPESA finché non ci sono i consensi alle immagini di chi suona oggi (modulo dei consensi); al suo posto la foto
    // d'archivio del concerto del 1987, «duecento anni e un po'» come dice lo striscione (in realtà 210) (scansione raddrizzata di 1,7° e rifilata). Per tornare
    // indietro: togliere il commento a queste due righe, all'alt e alla posizione, e cancellare le due righe della
    // foto d'archivio.
    // import cover from "$lib/assets/imgs/ensembles/stradella-facendo.jpg?enhanced&w=2048;1600;1280;960;640";
    // import coverPlaceholder from "$lib/assets/imgs/ensembles/stradella-facendo.jpg?w=24&blur=2&format=webp&inline";
    import cover from "$lib/assets/imgs/bicentenario-1987.jpg?enhanced&w=1557;1280;960;640";
    // Anteprima sfocata della copertina, visibile subito mentre la foto si carica
    import coverPlaceholder from "$lib/assets/imgs/bicentenario-1987.jpg?w=24&blur=2&format=webp&inline";
    import { anniversario } from "$lib/anniversario";
    import Cover from "$lib/components/Cover.svelte";
    import { organization } from "$lib/organization";
</script>

<!--
    Apertura della home: l'intestazione con foto di tutte le pagine (layout.css, copertina), con la fascia
    più alta, l'occhiello, il titolo in corpo display e la comparsa della prima schermata.
-->
<!-- SOSPESA, la posizione della foto di Stradella Facendo: style:--cover-position="center 35%" -->
<header style:--cover-placeholder="url({coverPlaceholder})">
    <!-- La fascia del 250°, sul bordo inferiore della foto: porta a /250; dal 2028 sparisce da sola -->
    {#if anniversario}
        <div class="rimando anniversario"><a href="/250">250 anni di Filarmonica</a></div>
    {/if}
    <hgroup>
        <p>Fivizzano · dal 1777</p>
        <h1>Filarmonica <span>Alessandro <em>Stradella</em></span></h1>
        <!-- Il motto dell'Accademia de' Filarmonici Dissonanti, dal diploma settecentesco (articoli/storia/filarmonica) -->
        <p>{organization.motto}</p>
    </hgroup>
    <p><a href="/contatti/scrivi?motivo=ingaggio">Chiedi un ingaggio</a></p>
    <!-- La foto è d'archivio: senza la didascalia sembrerebbe la Filarmonica di oggi -->
    <Cover
        picture={cover}
        alt="La Filarmonica in concerto di sera su un palco in piazza, sotto lo striscione «Società Filarmonica Fivizzano, 1777-1987, duecento anni e un po'»"
        caption="Duecento anni e un po', 1987"
        credit="Armando Novelli"
        sizes="(orientation: portrait) 160vw, 100vw"
        itemprop={null}
    />
</header>

<style>
    /*
     * L'apertura è alta una schermata: il testo prende lo spazio che gli serve e la foto riempie il resto
     * (mai meno di 12rem). La fascia diventa una riga della griglia invece di stare sopra l'imbottitura.
     */
    header {
        display: grid;
        /* Una colonna larga quanto lo schermo, mai quanto il titolo: con i caratteri molto grandi il titolo va a capo */
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(12rem, 1fr) auto auto auto; /* foto, fascia del 250° (senza, è alta zero), titolo, pulsante */
        min-block-size: calc(100svh - var(--header-height));
        box-sizing: border-box;
        padding-block-start: 0;
        padding-inline: 0;
    }

    /* La foto va da bordo a bordo, il testo rientra nel contenitore e lascia il posto alle corde */
    hgroup,
    header > p {
        padding-inline: var(--page-inline) calc(var(--page-inline) + var(--corde-span) + var(--space-6));
    }

    /*
     * Le corde (layout.css) accanto al testo, dal bordo della foto in giù: qui l'altezza della foto non è
     * fissa, quindi sono una cella della griglia, nelle righe del testo, invece di essere posizionate.
     */
    header::after {
        position: relative;
        inset: auto;
        grid-row: 3 / -1;
        grid-column: 1;
        justify-self: end;
        margin-inline-end: calc(var(--page-inline) - var(--pad));
    }

    header > :global(figure) {
        position: relative;
        grid-area: 1 / 1;
        inset: auto;
        block-size: auto;
    }

    /* Fuori dal flusso, così non è la foto a decidere l'altezza della riga */
    header > :global(figure) :global(img) {
        position: absolute;
        inset: 0;
    }

    /* Righe esplicite: le corde stanno nelle stesse celle, e la griglia altrimenti sposterebbe il testo */
    hgroup {
        grid-area: 3 / 1;
        margin-block-start: var(--space-7);
    }

    header > p {
        grid-area: 4 / 1;
    }

    /*
     * La fascia del 250°: ottone (solo edizioni speciali, docs/DESIGN.md) da bordo a bordo, tutta cliccabile. Testo in
     * inchiostro nei due temi: la carta sull'ottone non si leggerebbe.
     */
    .anniversario {
        --focus-ring: var(--color-inchiostro);
        grid-area: 2 / 1;
        margin: 0;
        background-color: var(--color-ottone);
    }

    .anniversario a {
        display: flex;
        padding: var(--space-3) var(--page-inline);
        color: var(--color-inchiostro);
        /* Come un titolo, non come gli altri rimandi; cifre alte: lo zero minuscolo del Garamond sembra una «o» */
        font: var(--fw-heading) var(--fs-h3) / var(--lh-snug) var(--font-display);
        font-variant-numeric: lining-nums;
        outline-offset: calc(var(--space-1) * -1);
    }

    hgroup > * {
        margin: 0;
    }

    /* Occhiello sopra il titolo */
    hgroup p:first-child {
        color: var(--text-brand);
        font-size: var(--fs-eyebrow);
        font-weight: var(--fw-text-strong);
        letter-spacing: var(--tracking-eyebrow);
        text-transform: uppercase;
    }

    h1 {
        margin-block-start: var(--space-4);
        font-weight: var(--fw-display);
    }

    /* A capo dopo "Filarmonica", come nel logotipo: il nome di Stradella resta intero sulla seconda riga */
    h1 span {
        display: block;
    }

    hgroup p:last-child {
        margin-block-start: var(--space-5);
        color: var(--text-muted);
        font-size: var(--fs-lead);
    }

    header > p {
        margin-block-start: var(--space-7);
    }

    /*
     * Comparsa della prima schermata (docs/DESIGN.md, Movimento), in CSS puro, funziona anche senza JS:
     * la foto sfuma, poi occhiello, titolo, sottotitolo e pulsante salgono uno dopo l'altro. Con il
     * movimento ridotto resta solo la dissolvenza.
     */
    header {
        --shift: var(--space-5); /* 1,5rem, il massimo ammesso */
    }

    /*
     * Il punto della foto da tenere (layout.css, copertina): su schermo largo la fascia è più bassa in proporzione,
     * e conta che si vedano le teste: al 30% restano dentro quella del direttore e quelle della prima fila anche
     * nella fascia più bassa (1280×720); più in alto si taglia la prima fila, più in basso il direttore.
     */
    header {
        --cover-position: center 40%;
    }

    @media (min-width: 64rem) {
        header {
            --cover-position: center 30%;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        header {
            --shift: 0;
        }
    }

    /* Le corde scendono ogni volta che si torna qui, non solo alla prima apertura come nelle altre intestazioni */
    @media (prefers-reduced-motion: no-preference) {
        header::after {
            animation: corde-scendono var(--duration-slow) var(--ease) calc(var(--stagger) * 3) both;
        }
    }

    header > :global(figure) {
        animation: dissolvenza var(--duration-entrance) var(--ease) both;
    }

    /* "--order": posizione nella sequenza (il ritardo sta nella stessa dichiarazione dell'animazione) */
    hgroup > *,
    header > p {
        animation: comparsa var(--duration-entrance) var(--ease) calc(var(--stagger) * var(--order, 0)) both;
    }

    h1 {
        --order: 1;
    }

    hgroup p:last-child {
        --order: 2;
    }

    header > p {
        --order: 3;
    }

    @keyframes dissolvenza {
        from {
            opacity: 0;
        }
    }

    @keyframes comparsa {
        from {
            opacity: 0;
            translate: 0 var(--shift);
        }
    }
</style>

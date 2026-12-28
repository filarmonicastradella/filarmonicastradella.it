<script lang="ts">
    import Cover from "$lib/components/Cover.svelte";
    import { onMount } from "svelte";
    import ArticleCard from "$lib/components/ArticleCard.svelte";
    import EventCard from "$lib/components/EventCard.svelte";
    import FaqItem from "$lib/components/FaqItem.svelte";
    import PostalAddress from "$lib/components/PostalAddress.svelte";
    import { faq } from "$lib/faq";
    import { articleKey, articles } from "$lib/articles";
    import { hasNotEnded } from "$lib/events";
    import { operationalSeats } from "$lib/locations";
    import { organization, titleSuffix } from "$lib/organization";
    import type { PageProps } from "./$types";

    // Al massimo due appuntamenti e due articoli, come in home: gli altri sono nel Calendario e in Articoli
    const MAX_ITEMS = 2;

    let { data }: PageProps = $props();
    const ensemble = $derived(data.ensemble);
    // La sede dove prova (per i microdati): quella indicata nel Markdown, di base Fivizzano
    const seat = $derived(operationalSeats.find(({ id }) => id === (ensemble.seat ?? "sede-fivizzano"))!);
    // Gli articoli, nostri o dei giornali, che hanno la formazione tra i tag (l'hashtag senza il cancelletto)
    const related = $derived(articles.filter((article) => article.ensembles?.some((tag) => `#${tag}` === ensemble.hashtag)));

    // Con JS si nascondono gli eventi già conclusi dalla build, come nel calendario.
    let now = $state<Date>();
    const events = $derived(now ? data.events.filter((event) => hasNotEnded(event, now!)) : data.events);

    onMount(() => {
        now = new Date();
    });
</script>

<svelte:head>
    <!-- Su Google conta che cosa suona e dove: il genere e la Lunigiana al posto del nome della Filarmonica (dal 27/11/2026, lista unica 6.26) -->
    <title>{ensemble.tagline ? `${ensemble.title}, ${ensemble.tagline} in Lunigiana` : `${ensemble.title}${titleSuffix}`}</title>
    <meta name="description" content={ensemble.description ?? ensemble.summary} />
</svelte:head>

<header
    itemscope
    itemtype="https://schema.org/MusicGroup"
    itemid="{organization.url}/formazioni/{ensemble.slug}#formazione"
    style:--cover-placeholder={ensemble.coverImage && ensemble.cover && `url(${ensemble.coverImage.placeholder})`}
    style:--cover-position={ensemble.cover?.position}
>
    <h1 itemprop="name">{ensemble.title}</h1>
    <p itemprop="description">{ensemble.summary}</p>
    <!-- L'azione della pagina: chi cerca una formazione spesso la vuole al suo evento. Il modulo ha già scelto la formazione. -->
    <p><a href="/contatti/scrivi?motivo=ingaggio&formazione={ensemble.slug}">Chiedi un ingaggio</a></p>
    <link itemprop="url" href="{organization.url}/formazioni/{ensemble.slug}" />
    <link itemprop="parentOrganization" href="{organization.url}/#ente" />
    <!-- Per i motori di ricerca: l'anno di nascita, i generi e la sede dove la formazione prova -->
    {#if ensemble.founded}
        <meta itemprop="foundingDate" content={String(ensemble.founded)} />
    {/if}
    {#each ensemble.genre ?? [] as genre (genre)}
        <meta itemprop="genre" content={genre} />
    {/each}
    <span itemprop="location" itemscope itemtype="https://schema.org/Place"
        ><meta itemprop="name" content={seat.name} /><PostalAddress address={seat.address.join(", ").replace(/ \((\w+)\)$/, " $1")} /></span
    >
    {#if ensemble.coverImage && ensemble.cover}
        <!-- Le foto nostre non hanno il credito in vista: sul nostro sito è sottinteso -->
        <Cover
            picture={ensemble.coverImage.picture}
            alt={ensemble.cover.alt}
            caption={ensemble.cover.caption}
            credit={organization.name.startsWith(ensemble.cover.credit) ? undefined : ensemble.cover.credit}
        />
    {:else}
        <link itemprop="image" href="{organization.url}/anteprima.jpg" />
    {/if}
</header>

<section>
    <h2>Presentazione</h2>
    <ensemble.component />
</section>

<section>
    <h2>Organico</h2>
    <dl>
        {#each ensemble.lineup as { name, instruments } (name)}
            <div>
                <dt>{name}</dt>
                {#each instruments as instrument (instrument)}
                    <dd>{instrument}</dd>
                {/each}
            </div>
        {/each}
    </dl>
</section>

<!-- SEGNAPOSTO, da riattivare quando ci sono i dati: il repertorio della formazione, qualche genere e qualche brano, perché si capisca
     subito come suona (idea da Luni Tunes, 1/11/2026). I dati andrebbero nell'intestazione del Markdown, come l'organico: `repertoire`.
<section>
    <h2>Repertorio</h2>
    <ul>
        {#each ensemble.repertoire as piece (piece)}
            <li>{piece}</li>
        {/each}
    </ul>
</section>
-->

<!-- Come in fondo al Calendario: chi guarda una formazione spesso la cerca per il suo evento; il pulsante nell'intestazione porta al
     modulo, qui la pagina che spiega occasioni e formazioni (dal 27/11/2026, lista unica 6.26) -->
<section>
    <h2>Al tuo evento</h2>
    <p>
        Un matrimonio, una festa di paese, una ricorrenza? {ensemble.title} può suonare anche per te:
        <a href="/contatti/ingaggi">ecco come chiederci un ingaggio</a>.
    </p>
</section>

<section>
    <h2>Suona con noi</h2>
    <p>
        Per suonare in {ensemble.title} si entra da soci: prima la <a href="/associazione/iscrizione">domanda di iscrizione</a> all'associazione, con la quota annuale di
        12 €, poi la richiesta di entrare nella formazione. Le parti e la sala prove le mette l'associazione, e alcuni strumenti si possono avere in
        prestito.
    </p>
    <p>Vuoi prima conoscerci? <a href="/contatti/scrivi?motivo=suonare&formazione={ensemble.slug}">Scrivici</a> che strumento suoni o vorresti suonare.</p>
</section>

{#if events.length > 0}
    <section>
        <h2>Prossimi appuntamenti</h2>
        <ol>
            {#each events.slice(0, MAX_ITEMS) as event (event.id)}
                <li><EventCard {event} /></li>
            {/each}
        </ol>
        {#if events.length > MAX_ITEMS}
            <p class="rimando"><a href="/calendario">Calendario</a></p>
        {/if}
    </section>
{/if}

{#if related.length > 0}
    <section>
        <h2>Se ne parla</h2>
        <ol>
            {#each related.slice(0, MAX_ITEMS) as article (articleKey(article))}
                <li><ArticleCard {article} /></li>
            {/each}
        </ol>
        {#if related.length > MAX_ITEMS}
            <p class="rimando"><a href="/articoli">Articoli</a></p>
        {/if}
    </section>
{/if}

<section>
    <h2>Domande frequenti</h2>
    <FaqItem item={faq.maestro} />
    <FaqItem item={faq.brani} />
    <FaqItem item={faq.nuovaFormazione} />
</section>

<p class="rimando"><a href="/formazioni">Le nostre formazioni</a></p>

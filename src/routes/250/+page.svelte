<script lang="ts">
    import { onMount } from "svelte";
    import ArticleCard from "$lib/components/ArticleCard.svelte";
    import EventCard from "$lib/components/EventCard.svelte";
    import Fascia250 from "$lib/components/Fascia250.svelte";
    import { articleKey, articles } from "$lib/articles";
    import { hasNotEnded } from "$lib/events";
    import type { PageProps } from "./$types";

    // Pagina del 250° (decisa con Leonardo il 21/12/2026): corta, sullo schema delle formazioni. Ordine: che cosa
    // facciamo (appuntamenti, articoli), poi la richiesta (Diventa amico). Un blocco compare solo se ha contenuto.
    // Ci porta la fascia in ottone della home, non il menu. Dal 2028: la fascia sparisce da sola, i verbi al passato, gli appuntamenti si tolgono.
    const MAX_EVENTS = 3;
    const MAX_ARTICLES = 3;

    let { data }: PageProps = $props();
    let now = $state<Date>();
    const events = $derived(now ? data.events.filter((event) => hasNotEnded(event, now!)) : data.events);
    const related = articles.filter((article) => article.anniversario);

    onMount(() => {
        now = new Date();
    });
</script>

<svelte:head>
    <title>250 anni di Filarmonica — Filarmonica Stradella</title>
    <meta
        name="description"
        content="Nel 2027 la Filarmonica Alessandro Stradella di Fivizzano compie 250 anni: gli appuntamenti, gli articoli e come festeggiare insieme."
    />
</svelte:head>

<header>
    <h1>250 anni di Filarmonica</h1>
    <p>
        Tutto comincia nel 1777, con l'Accademia dei Filarmonici Dissonanti.
    </p>
</header>

{#if events.length > 0}
    <section>
        <h2>Prossimi appuntamenti</h2>
        <ol>
            {#each events.slice(0, MAX_EVENTS) as event (event.id)}
                <li><EventCard {event} /></li>
            {/each}
        </ol>
        <p class="rimando"><a href="/calendario">Calendario</a></p>
    </section>
{/if}

{#if related.length > 0}
    <section>
        <h2>Articoli</h2>
        <ol>
            {#each related.slice(0, MAX_ARTICLES) as article (articleKey(article))}
                <li><ArticleCard {article} /></li>
            {/each}
        </ol>
        <p class="rimando"><a href="/articoli">Articoli</a></p>
    </section>
{/if}

<!-- Partner: «Il 250° è sostenuto da…» con il rimando a /associazione/partner, quando la pagina sarà pubblicata (oggi _page.svelte) -->

<Fascia250 />

<style>
    /* Cifre alte: lo zero minuscolo del Garamond sembra una «o» */
    h1 {
        font-variant-numeric: lining-nums;
    }
</style>

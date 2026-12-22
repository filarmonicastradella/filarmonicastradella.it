<script lang="ts">
    import { onMount } from "svelte";
    import ArticleCard from "$lib/components/ArticleCard.svelte";
    import EventCard from "$lib/components/EventCard.svelte";
    import Fascia250 from "$lib/components/Fascia250.svelte";
    import { articleKey, articles } from "$lib/articles";
    import { hasNotEnded } from "$lib/events";
    import type { PageProps } from "./$types";

    // Pagina del 250° (decisa con Leonardo il 21/12/2026): corta, sullo schema delle formazioni. Ordine: che cosa
    // facciamo (appuntamenti, articoli), poi la richiesta (Diventa amico), che è anche il pulsante in cima. Un blocco compare solo se ha contenuto.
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
    <!-- Dalla sintesi dei programmi di sala (Capodanno 2027), parola per parola; il 1872 a capo -->
    <p>
        Nata a Fivizzano nel <time datetime="1777">1777</time> per iniziativa di Odoardo Fantoni, la Filarmonica ottenne il permesso
        sovrano il <time datetime="1779-08-03">3 agosto 1779</time>.
    </p>
    <p>
        Nel <time datetime="1872">1872</time> la statistica del Regno la contava tra le quattro accademie filarmoniche più antiche
        d'Italia.
    </p>
    <p>
        Oggi è un'associazione di promozione sociale che, all'alba dei suoi 250 anni, riparte dai giovani per portare la musica in tutto
        il territorio.
    </p>
    <p><a href="/sostienici/250-amici">Diventa amico</a></p>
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

<script lang="ts">
    import { isIos } from "$lib/device";
    import { onMount } from "svelte";
    import EventCard from "$lib/components/EventCard.svelte";
    import TimelineSections from "$lib/components/TimelineSections.svelte";
    import { hasNotEnded } from "$lib/events";
    import { organization } from "$lib/organization";
    import { anniversario } from "$lib/anniversario";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    // Con JS si nascondono gli eventi già conclusi dalla build.
    let now = $state<Date>();
    const events = $derived(now ? data.events.filter((event) => hasNotEnded(event, now!)) : data.events);

    // Il calendario a cui iscriversi (calendario.ics), con un solo pulsante: Google Calendar, o il calendario del dispositivo su iPhone e iPad
    const feed = `${organization.url}/calendario.ics`;
    const webcal = feed.replace(/^https?:/, "webcal:");
    const google = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}`;
    let ios = $state(false);

    // Il 250° (21/12/2026: nessuna pagina apposita, gli eventi stanno qui): titolo in ottone, il colore delle edizioni
    // speciali (lista unica 3.16), e la frase d'apertura che ricorda l'anniversario

    onMount(() => {
        now = new Date();
        ios = isIos();
    });
</script>

<svelte:head>
    <title>Calendario dei concerti in Lunigiana — Filarmonica Stradella</title>
    <meta name="description" content="I prossimi concerti ed eventi della Filarmonica Alessandro Stradella a Fivizzano, Aulla e nel resto della Lunigiana: date, orari, luoghi, ingresso libero." />
</svelte:head>

<header>
    <h1 class:anniversario>Calendario</h1>
    <p>
        I prossimi concerti e le altre attività pubbliche della Filarmonica Alessandro Stradella di Fivizzano{#if anniversario}, che nel 2027
            compie 250 anni{/if}.
    </p>
    <p><a href={ios ? webcal : google}>Segui il calendario</a></p>
    <!-- Senza eventi l'avviso sta nell'intestazione: niente testo sciolto nella pagina -->
    {#if events.length === 0}
        <p>Per ora non ci sono eventi in programma.</p>
    {/if}
</header>

{#if events.length > 0}
    <TimelineSections items={events} date={(event) => event.start}>
        {#snippet entry(event, level)}
            <EventCard {event} {level} />
        {/snippet}
    </TimelineSections>
{/if}

<!-- Gli eventi già conclusi hanno una pagina loro, impaginata come questa -->
{#if data.hasPast}
    <section>
        <h2>Eventi passati</h2>
        <p>I concerti e gli appuntamenti che ci sono già stati, mese per mese: <a href="/calendario/archivio">eventi passati</a>.</p>
    </section>
{/if}

<!-- Chi guarda dove suoniamo può volerci al suo evento: l'invito porta alla pagina degli ingaggi, che spiega occasioni e formazioni -->
<section>
    <h2>Al tuo evento</h2>
    <p>
        Un matrimonio, una festa di paese, una ricorrenza? Le nostre formazioni possono suonare anche per te:
        <a href="/contatti/ingaggi">ecco come chiederci un ingaggio</a>.
    </p>
</section>

<style>
    .anniversario {
        color: var(--color-ottone);
    }
</style>

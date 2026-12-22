<script lang="ts">
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>Statuto — Filarmonica Stradella</title>
    <meta name="description" content="Lo statuto della Filarmonica Alessandro Stradella APS: scopi, associati, organi, patrimonio e regole di funzionamento." />
</svelte:head>

<header>
    <h1>Statuto</h1>
    <p>Lo statuto della Filarmonica Alessandro Stradella APS.</p>
    <p><a href="/documents/statuto.pdf" type="application/pdf" download>Scarica lo statuto</a></p>
</header>

{@html data.body}

<p class="rimando"><a href="/trasparenza">Amministrazione trasparente</a></p>

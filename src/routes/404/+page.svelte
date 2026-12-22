<script lang="ts">
    import NotFound from "$lib/components/NotFound.svelte";
</script>

<!-- Generata alla build come 404.html, che GitHub Pages mostra per ogni indirizzo che non esiste (dal 22/12/2026): così la
pagina d'errore ha il suo testo anche senza JS. Prima 404.html era il guscio vuoto di SvelteKit (fallback dell'adattatore). -->
<svelte:head>
    <title>404 — Filarmonica Stradella</title>
    <meta name="robots" content="noindex" />
</svelte:head>

<NotFound />

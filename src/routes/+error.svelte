<script>
    import { page } from "$app/state";
    import NotFound from "$lib/components/NotFound.svelte";
</script>

<svelte:head>
    <title>{page.status} — Filarmonica Stradella</title>
</svelte:head>

{#if page.status === 404}
    <NotFound />
{:else}
    <header>
        <h1>Silenzio improvviso</h1>
        <p>Si è verificato un imprevisto tecnico durante l'esecuzione. Riprova più tardi.</p>
        {#if page.error?.message}
            <p><code>{page.error.message}</code></p>
        {/if}
    </header>

    <p class="rimando"><a href="/">Torna alla pagina principale</a></p>
{/if}

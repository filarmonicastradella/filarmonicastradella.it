<script lang="ts">
    import { amici, membershipHref } from "$lib/amici250";
</script>

<svelte:head>
    <title>Diventa amico: 250 amici per 250 anni — Filarmonica Stradella</title>
    <meta name="description" content="Cerchiamo 250 amici per festeggiare insieme i 250 anni della Filarmonica Alessandro Stradella di Fivizzano." />
</svelte:head>

<header>
    <h1>Diventa amico</h1>
    <p>
        Cerchiamo 250 amici, uno per ogni anno di musica a Fivizzano, per festeggiare insieme i 250 anni della Filarmonica.
    </p>
    <!-- L'unico modo di aderire dal sito, pieno come «Dona ora» in Sostienici. -->
    <p><a href={membershipHref}>Aderisci</a></p>
</header>

<!-- L'elenco in ordine di adesione, con la stessa tabella dei contributi pubblici: il numero dice che amico sei e fa da contatore -->
<section>
    <h2 id="elenco">Elenco degli amici</h2>
    <table aria-labelledby="elenco">
        <thead>
            <tr>
                <th scope="col">Numero</th>
                <th scope="col">Nome</th>
            </tr>
        </thead>
        <tbody>
            {#each amici as name, index (index)}
                <tr>
                    <td>{index + 1}</td>
                    <td>{name}</td>
                </tr>
            {:else}
                <tr>
                    <td colspan="2">L'elenco si apre con il primo amico.</td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>

<section>
    <h2>Domande frequenti</h2>
    <details>
        <summary>Quanto si dona?</summary>
        <p>Da 30 € in su. Per un importo più piccolo c'è l'<a href="/sostienici/dona">erogazione liberale</a>.</p>
    </details>
    <details>
        <summary>Il mio nome sarà pubblico?</summary>
        <p>
            Solo se lo scegli tu; altrimenti compari come «Anonimo». Puoi cambiare idea quando vuoi: leggi l'<a href="/informative/privacy"
                >informativa sulla privacy</a
            >.
        </p>
    </details>
    <details>
        <summary>Se divento amico sono anche socio?</summary>
        <p>No. Per diventare socio c'è la <a href="/associazione/iscrizione">domanda di iscrizione</a>.</p>
    </details>
</section>

<p class="rimando"><a href="/sostienici">Sostienici</a></p>

<style>
    /* Pagina del 250°: titolo in ottone, il colore delle edizioni speciali (lista unica 3.16), come il Calendario nel 2027 */
    h1 {
        color: var(--color-ottone);
    }
</style>

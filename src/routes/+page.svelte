<script lang="ts">
    import Hero from "./Hero.svelte";
    import UpcomingEvents from "./UpcomingEvents.svelte";
    import { anniversario } from "$lib/anniversario";
    import Gallery from "./Gallery.svelte";
    import ArticleCard from "$lib/components/ArticleCard.svelte";
    import { articleKey, articles } from "$lib/articles";
    import { ensembles } from "$lib/ensembles";
    import { legalSeat, operationalSeats } from "$lib/locations";
    // Il corsivo serve solo al titolo della home: richiesto subito, solo qui
    import cormorantItalicFont from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2?url";
    import { organization, siteName } from "$lib/organization";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    // Dati strutturati dell'associazione per i motori di ricerca: un ente non profit (NGO, sottotipo di
    // Organization), con le formazioni come MusicGroup e la Lunigiana come zona in cui opera.
    // Un indirizzo di locations.ts («Via Stretta 5», «54013 Fivizzano (MS)») come indirizzo postale
    const postalAddress = ([street, place]: string[]) => {
        const [, postalCode, addressLocality, addressRegion] = place.match(/^(\d{5}) (.+) \((\w+)\)$/) ?? [];
        return { "@type": "PostalAddress", streetAddress: street, postalCode, addressLocality, addressRegion, addressCountry: "IT" };
    };
    // L'ente e il sito, con un "@id" a cui rimandano le altre pagine (hooks.server.ts, eventi, articoli, formazioni)
    const ente = {
        "@type": "NGO",
        "@id": `${organization.url}/#ente`,
        name: organization.name,
        legalName: organization.name,
        alternateName: "Filarmonica Alessandro Stradella",
        slogan: organization.motto,
        description: "Associazione musicale di Fivizzano, in Lunigiana, dal 1777.",
        url: `${organization.url}/`,
        logo: `${organization.url}/logo.png`,
        image: `${organization.url}/anteprima.jpg`,
        foundingDate: organization.foundingYear,
        foundingLocation: { "@type": "Place", name: "Fivizzano" },
        areaServed: { "@type": "Place", name: "Lunigiana" },
        subOrganization: ensembles.map(({ slug, title, summary }) => ({
            "@type": "MusicGroup",
            "@id": `${organization.url}/formazioni/${slug}#formazione`,
            name: title,
            description: summary,
            url: `${organization.url}/formazioni/${slug}`
        })),
        address: postalAddress(legalSeat.address),
        // Le sedi operative, dove si prova e si fanno le iniziative
        location: operationalSeats.map(({ name, address, mapsHref }) => ({ "@type": "Place", name, address: postalAddress(address), hasMap: mapsHref })),
        email: organization.email,
        telephone: organization.phone,
        // I recapiti per argomento: quelli generali e quelli per la stampa
        contactPoint: [
            { "@type": "ContactPoint", contactType: "informazioni", email: organization.email, telephone: organization.phone, availableLanguage: "it" },
            { "@type": "ContactPoint", contactType: "stampa", email: organization.pressEmail, url: `${organization.url}/contatti/stampa`, availableLanguage: "it" }
        ],
        taxID: organization.taxCode,
        // L'iscrizione al Registro unico nazionale del Terzo settore
        identifier: { "@type": "PropertyValue", propertyID: "RUNTS", value: organization.runts.name.replace(/\D/g, "") },
        memberOf: { "@type": "Organization", name: organization.affiliation.name, url: organization.affiliation.href },
        hasMap: organization.mapsProfile,
        sameAs: [...organization.references, organization.mapsProfile, ...organization.socials.map(({ href }) => href)]
    };
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            ente,
            {
                "@type": "WebSite",
                "@id": `${organization.url}/#sito`,
                url: `${organization.url}/`,
                name: siteName,
                alternateName: "Filarmonica Stradella",
                description: "Il sito della Filarmonica Alessandro Stradella APS: formazioni, calendario dei concerti, articoli, iscrizione e sostegno.",
                inLanguage: "it-IT",
                publisher: { "@id": ente["@id"] }
            }
        ]
    };

    // "<" come \u003c: nessun testo dei dati può chiudere lo script prima del tempo
    const structuredDataScript = `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}<\/script>`;

    // In home solo le notizie (la categoria Notizie degli articoli); ricerche e altri scritti stanno in /articoli
    // Gli ultimi articoli di qualsiasi categoria: i nostri e quelli dei giornali, insieme
    const latestArticles = articles.slice(0, 2);
</script>

<svelte:head>
    <title>Filarmonica Alessandro Stradella — Concerti e musica in Lunigiana dal 1777</title>
    <meta name="description" content="La Filarmonica Alessandro Stradella fa musica a Fivizzano, in Lunigiana, dal 1777: quattro formazioni, concerti a ingresso libero e posto per chi vuole suonare." />
    <link rel="preload" href={cormorantItalicFont} as="font" type="font/woff2" crossorigin="anonymous" />
    {@html structuredDataScript}
</svelte:head>

<Hero />

<UpcomingEvents events={data.events} />

<!-- Nel 2027 il 250° in primo piano, subito dopo gli appuntamenti; dal 2028 sparisce da solo -->
{#if anniversario}
    <section>
        <h2>250 anni</h2>
        <p>Nel 2027 la Filarmonica compie 250 anni.</p>
        <p class="rimando"><a href="/250">250 anni</a></p>
    </section>
{/if}

<section>
    <h2>Chi siamo</h2>
    <p>
        Dal 1777 la Filarmonica fa musica a Fivizzano, in Lunigiana: una storia lunga quasi due secoli e mezzo. Oggi riunisce
        <a href="/formazioni">quattro formazioni</a>,
        {#each ensembles as { slug, title }, i (slug)}<a href="/formazioni/{slug}">{title}</a>{i < ensembles.length - 2 ? ", " : i === ensembles.length - 2 ? " e " : ""}{/each},
        e porta il suo repertorio nelle sale e nelle piazze del territorio.
    </p>
    <p class="rimando"><a href="/associazione">Associazione</a></p>
</section>

<section>
    <h2>Suona con noi</h2>
    <p>
        Cerchiamo musicisti di ogni livello: si impara suonando insieme, nelle prove generali e in quelle di sezione. Le parti e la sala prove le mette
        l'associazione, e alcuni strumenti si possono avere in prestito. Vuoi prima conoscerci?
        <a href="/contatti/scrivi?motivo=suonare">Scrivici</a> che strumento suoni o vorresti suonare.
    </p>
    <p class="rimando"><a href="/associazione/iscrizione">Iscrizione</a></p>
</section>

<!--
    Come "Prossimi eventi": righe una sotto l'altra, mai titoli in Cormorant affiancati (docs/DESIGN.md); i nostri articoli
    e quelli dei giornali insieme, con la categoria o la testata in occhiello. Senza articoli la sezione non compare.
-->
{#if latestArticles.length > 0}
    <section>
        <h2>Ultimi articoli</h2>
        <ol>
            {#each latestArticles as article (articleKey(article))}
                <li><ArticleCard {article} /></li>
            {/each}
        </ol>
        <p class="rimando"><a href="/articoli">Articoli</a></p>
    </section>
{/if}

<!-- Home alleggerita il 9/10/2026: versione precedente di "Chi siamo", sostituita dalla bozza sopra.
<section>
    <h2>Chi siamo</h2>
    <p>
        La Filarmonica Alessandro Stradella APS rappresenta un punto di riferimento storico e culturale per il territorio di Fivizzano e della Lunigiana. Custodiamo una tradizione secolare di musica e aggregazione, unendo la passione per il repertorio bandistico alla formazione di nuove generazioni di strumentisti.
    </p>
    <p>
        La nostra missione è mantenere viva la musica bandistica come bene comune: la suoniamo, la insegniamo alle nuove generazioni e la portiamo nelle piazze, nelle feste e nelle occasioni della nostra comunità.
    </p>
    <p class="rimando"><a href="/articoli/identita/missione">La nostra missione</a></p>
</section>
-->

<!-- Home alleggerita il 9/10/2026: "In primo piano", assorbito da "Chi siamo" ("Ultime notizie" è tornata il 29/10/2026
     come "Notizie", sopra, dalla categoria degli articoli). Commenti annidati resi con [...].
<section>
    <h2>In primo piano</h2>
    <ul>
        [Da riattivare insieme a /formazioni:
        <li>
            <a href="/formazioni">
                <h3>Le nostre formazioni</h3>
                <p>
                    Quattro formazioni per suonare insieme: Stradella Facendo, la nostra orchestra di fiati; la Streetella Band; l'Orchestra Infieri; i Filarmonici Dissonanti.
                </p>
            </a>
        </li>
        ]
        <li>
            <a href="/articoli/storia/filarmonica">
                <h3>La Nostra Storia</h3>
                <p>
                    Radici profonde che affondano nel 1777. Un viaggio attraverso i secoli tra cultura bandistica, strumenti storici e la memoria viva della nostra comunità.
                </p>
            </a>
        </li>
        <li>
            <a href="https://accademiastradella.it" target="_blank" rel="noopener noreferrer">
                <h3>Accademia Stradella</h3>
                <p>
                    La scuola di musica è gestita da un'altra associazione, con cui collaboriamo. Corsi e iscrizioni sono sul suo sito.
                </p>
            </a>
        </li>
    </ul>
</section>

-->

<Gallery slides={data.gallery} />

<section>
    <h2>Sostieni la Filarmonica</h2>
    <p>Ogni donazione va alla musica, agli strumenti e ai giovani che iniziano a suonare.</p>
    <p class="rimando"><a href="/sostienici">Sostienici</a></p>
</section>

<!-- Home alleggerita il 9/10/2026: versione precedente, con le schede già presenti in /sostienici.
<section>
    <h2>Sostieni la Filarmonica</h2>
    <p>
        Il sostegno di soci, amici e donatori è fondamentale per permettere all'associazione di continuare la propria attività musicale, promuovere la formazione dei giovani e custodire la nostra tradizione.
    </p>

    <ul>
        <li>
            <a href="/sostienici/join">
                <h3>Diventa socio</h3>
                <p>Entra a far parte della nostra grande famiglia musicale, partecipa alla vita dell'associazione e supporta i nostri progetti formativi e concertistici.</p>
            </a>
        </li>
        <li>
            <a href="/sostienici/dona">
                <h3>Erogazioni liberali</h3>
                <p>Sostieni i nostri progetti con un contributo libero, online o con un bonifico bancario. Le erogazioni a favore delle APS godono delle agevolazioni fiscali previste dalla normativa vigente.</p>
            </a>
        </li>
        [5x1000: da riattivare quando l'associazione è beneficiaria (rinominare anche support/5x1000/_page.svelte in +page.svelte).
        <li>
            <h3>Sostienici con il 5x1000</h3>
            <p>Dona il tuo 5x1000 alla Filarmonica Alessandro Stradella APS. Un piccolo gesto che non costa nulla ma che per noi fa una grande differenza.</p>
            <p class="rimando"><a href="/sostienici/5x1000">Scopri come fare</a></p>
        </li>
        ]
    </ul>
</section>
-->

<style>
    /*
     * La fascia «Sostieni la Filarmonica», l'ultima sezione della home: bordeaux da un bordo all'altro dello schermo e
     * attaccata al piè di pagina, con i ruoli dei colori girati come nel piè di pagina (dal 7/11/2026).
     */
    section:has(> .rimando > a[href="/sostienici"]) {
        --text: var(--color-carta);
        --text-muted: var(--color-cipria);
        --text-brand: var(--color-cipria);
        --accent: var(--color-carta);
        --focus-ring: var(--color-cipria);
        grid-column: full;
        padding: var(--space-8) var(--page-inline);
        background-color: var(--color-bordeaux);
        color: var(--text);
    }

    section:has(> .rimando > a[href="/sostienici"]) a {
        color: var(--text);
    }

    :global(main):has(> section:last-child > .rimando > a[href="/sostienici"]) {
        padding-block-end: 0;
    }
</style>

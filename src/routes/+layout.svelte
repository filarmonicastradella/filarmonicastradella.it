<script lang="ts">
    import "$lib/styles/typography.css";
    import "$lib/styles/colors.css";
    import "$lib/styles/layout.css";
    import "$lib/styles/content.css";
    import "$lib/styles/forms.css";
    import { onNavigate } from "$app/navigation";
    import { menu } from "$lib/menu.svelte";
    import { page } from "$app/state";
    import { organization, siteName } from "$lib/organization";
    import favicon from "$lib/assets/icon.svg";
    import SiteHeader from "./SiteHeader.svelte";
    import SiteFooter from "./SiteFooter.svelte";

    // Cormorant Garamond: solo i pesi del design system (500, 600 e il corsivo 500 per la parola evidenziata)
    import "@fontsource/cormorant-garamond/latin-500.css";
    import "@fontsource/cormorant-garamond/latin-600.css";
    import "@fontsource/cormorant-garamond/latin-500-italic.css";

    // Plus Jakarta Sans — variable
    import "@fontsource-variable/plus-jakarta-sans/wght.css";

    // I caratteri della prima schermata, richiesti subito invece che dopo il CSS (stessi file dei fogli qui sopra)
    import jakartaFont from "@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url";
    import cormorantFont from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2?url";

    let { children } = $props();

    // Le pagine del 250° (/250, /sostienici/250-amici e il ringraziamento): il colore di marca di tutta la pagina è l'ottone (colors.css)
    const special = $derived(/\/250(-|$)/.test(page.route.id ?? ""));

    const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Dopo il primo cambio di pagina le comparse della prima apertura (le corde delle intestazioni) non si ripetono
    let navigated = $state(false);

    // Cambio di pagina animato con le View Transitions (dove il browser le supporta; il CSS descrive l'animazione).
    onNavigate((navigation) => {
        navigated = true;
        // Dal menu aperto basta la sua chiusura: la nuova pagina si carica subito dietro il pannello, ancora
        // coperta mentre le corde risalgono, e il pannello sfumando la scopre. Niente dissolvenza in più.
        if (menu.open) {
            menu.open = false;
            return;
        }
        if (!document.startViewTransition || reducedMotion()) return;

        return new Promise((resolve) => {
            document.startViewTransition(async () => {
                resolve();
                await navigation.complete;
            });
        });
    });
</script>

<!--
    Per motori di ricerca e anteprime dei link: l'indirizzo canonico della pagina (sempre senza "www") e
    un'immagine unica per le condivisioni. Titolo e descrizione delle anteprime vengono dal <title> e dalla
    meta description di ogni pagina.
-->
<svelte:head>
    <link rel="icon" href={favicon} />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <!-- Il sito si può aggiungere alla schermata Home come un'app, con le scorciatoie tenendo premuta l'icona -->
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="preload" href={jakartaFont} as="font" type="font/woff2" crossorigin="anonymous" />
    <link rel="preload" href={cormorantFont} as="font" type="font/woff2" crossorigin="anonymous" />
    <link rel="canonical" href={organization.url + page.url.pathname} />
    <!-- Il feed degli articoli (articoli.xml): lettori di notizie e browser lo trovano da qui, in ogni pagina -->
    <link rel="alternate" type="application/atom+xml" title="Articoli — Filarmonica Alessandro Stradella" href="/articoli.xml" />
    <meta property="og:site_name" content={siteName} />
    <meta property="og:locale" content="it_IT" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={organization.url + page.url.pathname} />
    <meta property="og:image" content="{organization.url}/anteprima.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="I musicisti della Filarmonica in concerto" />
    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<!-- Con il menu aperto il contenuto non si raggiunge: neanche il link per saltarci -->
<a href="#contenuto" inert={menu.open}>Salta al contenuto</a>

<SiteHeader />

<!-- Con il menu aperto il resto della pagina, coperto dal pannello, non si raggiunge con la tastiera -->
<main id="contenuto" inert={menu.open} data-navigated={navigated || undefined} data-special={special || undefined}>
    {@render children()}
</main>
<SiteFooter inert={menu.open} />

<style>
    /* Visibile solo quando riceve il focus da tastiera: chi naviga con Tab salta subito al contenuto */
    a[href="#contenuto"] {
        position: absolute;
        z-index: 20;
        top: var(--space-4);
        left: var(--space-4);
        padding: var(--space-3) var(--space-5);
        background-color: var(--accent);
        color: var(--on-accent);
        transform: translateY(-150%);
    }

    a[href="#contenuto"]:focus {
        transform: none;
    }
</style>

import { error } from "@sveltejs/kit";
import { render } from "svelte/server";
import { findArticle } from "$lib/articles";
import Body from "./Body.svelte";
import Sources from "./Sources.svelte";
import type { PageServerLoad } from "./$types";

// Solo alla build (lato server), non nel browser: il browser riceve i dati già pronti nella pagina e non ricalcola niente
// mentre la carica. Con un +page.ts il caricamento rigirava nel browser, e nel rendering di Google la pagina finiva
// nell'errore «Internal Error» (Soft 404 in Search Console, 28/11/2026): il JavaScript non deve poter rompere una pagina
// che funziona già come HTML. Finché l'articolo è in bozza findArticle lo trova solo nel server di sviluppo (anteprima):
// nella build la pagina risponde 404 e non viene generata (handleHttpError: "warn" in vite.config.ts).
export const load: PageServerLoad = () => {
    const article = findArticle("storia", "bande");
    if (!article) error(404, "Articolo non trovato");
    // Il testo e le fonti diventano HTML qui, alla build: nella pagina entrano con {@html}, e i loro componenti non vanno nel
    // JavaScript unico del sito, che altrimenti ogni pagina scaricherebbe con tutto l'articolo dentro (dal 22/12/2026)
    return { article, body: render(Body).body, sources: render(Sources).body };
};

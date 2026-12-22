import { render } from "svelte/server";
import { findArticle } from "$lib/articles";
import Body from "./Body.svelte";
import Sources from "./Sources.svelte";
import type { PageServerLoad } from "./$types";

// Il testo e le fonti diventano HTML qui, alla build: nella pagina entrano con {@html}, e i loro componenti non vanno nel
// JavaScript unico del sito, che altrimenti ogni pagina scaricherebbe con tutto l'articolo dentro (dal 22/12/2026)
export const load: PageServerLoad = () => ({
    article: findArticle("storia", "filarmonica")!,
    body: render(Body).body,
    sources: render(Sources).body
});

import { error } from "@sveltejs/kit";
import { findArticle } from "$lib/articles";
import type { PageLoad } from "./$types";

// Finché l'articolo è in bozza findArticle lo trova solo nel server di sviluppo (anteprima): nella build la pagina risponde 404
// e non viene generata (handleHttpError: "warn" in vite.config.ts), quindi il file può restare +page.svelte.
export const load: PageLoad = () => {
    const article = findArticle("storia", "bande");
    if (!article) error(404, "Articolo non trovato");
    return { article };
};

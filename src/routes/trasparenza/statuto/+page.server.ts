import { render } from "svelte/server";
import Body from "./Body.svelte";
import type { PageServerLoad } from "./$types";

// Gli articoli dello statuto diventano HTML qui, alla build: nella pagina entrano con {@html}, e non vanno nel JavaScript
// unico del sito, che altrimenti ogni pagina scaricherebbe con tutto lo statuto dentro (dal 22/12/2026)
export const load: PageServerLoad = () => ({ body: render(Body).body });

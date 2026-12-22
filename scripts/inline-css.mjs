// Dopo la build: il CSS del sito dentro ogni pagina, al posto del file a parte (dal 22/12/2026). In vite.config.ts c'è già
// inlineStyleThreshold, ma con il JavaScript in un solo file (bundleStrategy 'single') SvelteKit lo ignora e lascia il
// <link>, che Lighthouse segnava come risorsa che blocca la prima visualizzazione (150-390 ms da telefono). Il CSS compresso
// pesa circa 11 kB; i suoi indirizzi relativi (i font, ./nome.woff2) diventano assoluti, perché ora li legge la pagina.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const BUILD = "build";
const ASSETS = "/_app/immutable/assets/";
const link = /<link href="(?:\.\.?\/)*_app\/immutable\/assets\/(bundle\.[\w-]+\.css)" rel="stylesheet">/;

const pages = readdirSync(BUILD, { recursive: true }).filter((file) => file.endsWith(".html") && !file.startsWith("_app"));
let cssFile;
let inlined = 0;
for (const page of pages) {
    const html = readFileSync(`${BUILD}/${page}`, "utf8");
    const match = html.match(link);
    if (!match) continue;
    cssFile ??= match[1];
    const css = readFileSync(`${BUILD}${ASSETS}${match[1]}`, "utf8").replace(/url\(\.\//g, `url(${ASSETS}`);
    writeFileSync(`${BUILD}/${page}`, html.replace(match[0], () => `<style>${css}</style>`));
    inlined++;
}
console.log(`CSS incorporato in ${inlined} pagine su ${pages.length}${cssFile ? ` (${cssFile})` : ""}`);

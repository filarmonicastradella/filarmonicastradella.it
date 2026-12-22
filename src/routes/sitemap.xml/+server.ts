import { getEvents } from "$lib/server/calendar";
import { articleModified, gitDates, latest } from "$lib/server/git";
import { ensembles } from "$lib/ensembles";
import { activeCategories, articles } from "$lib/articles";
import { galleryPosts, slidePath } from "$lib/gallery";
import { organization } from "$lib/organization";
import type { RequestHandler } from "./$types";

export const prerender = true;

// Pagine che non vanno nella mappa: conferme di invio e pagine con parametri (aggiunte sotto)
const EXCLUDED = /\/grazie(\/|$)|\[|^\/404$/;

// Le pagine con il loro file: i gruppi tra parentesi, come (elenco), non fanno parte dell'indirizzo
const pageFiles = new Map(
    Object.keys(import.meta.glob("/src/routes/**/+page.svelte"))
        .map((file) => [file.replace("/src/routes", "").replace(/\/\([^/]+\)/g, "").replace(/\/?\+page\.svelte$/, "") || "/", file.slice(1)] as const)
        .filter(([path]) => !EXCLUDED.test(path))
        // Gli articoli con una pagina propria ci sono solo se pubblicati: una bozza ha il file ma non è tra gli articoli
        .filter(([path]) => !/^\/articoli\/[^/]+\/[^/]+$/.test(path) || articles.some(({ href }) => href === path))
);

/*
 * La data di ultima modifica (lastmod) di ogni indirizzo, perché Google rilegga prima le pagine nuove o cambiate (dal 9/11/2026):
 * gli eventi dalla modifica su Google Calendar; le pagine, le formazioni e gli articoli dall'ultimo commit del loro file
 * (gli articoli almeno dalla data di pubblicazione); gli elenchi dalla più recente tra il loro file e quello che elencano.
 */
export const GET: RequestHandler = async () => {
    const events = await getEvents(); // anche i passati: le loro pagine restano online
    const git = gitDates();
    const lastmod = new Map<string, string | undefined>();

    for (const [path, file] of pageFiles) lastmod.set(path, git.get(file));

    const eventDates = events.map(({ updated }) => updated);
    for (const { slug, updated } of events) lastmod.set(`/calendario/${slug}`, updated);

    for (const [href, date] of Object.entries(articleModified())) lastmod.set(href, date);
    // Gli elenchi degli articoli anche con quelli dei giornali, che vi compaiono con la loro data
    const articleDate = (list: typeof articles) => latest(...list.map(({ href, date }) => (href && lastmod.get(href)) || date));
    lastmod.set("/articoli", latest(lastmod.get("/articoli"), articleDate(articles)));
    for (const { slug } of activeCategories) {
        lastmod.set(`/articoli/${slug}`, latest(git.get("src/routes/articoli/(elenco)/[category]/+page.svelte"), articleDate(articles.filter(({ category }) => category === slug))));
    }

    for (const { slug } of ensembles) {
        const playing = events.filter(({ ensembles }) => ensembles.some((ensemble) => ensemble.slug === slug)).map(({ updated }) => updated);
        lastmod.set(`/formazioni/${slug}`, latest(git.get(`src/lib/content/ensembles/${slug}.md`), git.get("src/routes/formazioni/[slug]/+page.svelte"), ...playing));
    }

    // Le pagine delle foto e dei video di Foto e video, con la data del post (dal 12/11/2026). Instagram scrive il fuso
    // senza i due punti (+0000), che la sitemap non accetta (Search Console, «Data non valida», 28/11/2026): +00:00
    for (const { slides } of galleryPosts)
        for (const slide of slides) lastmod.set(slidePath(slide), slide.timestamp?.replace(/([+-]\d{2})(\d{2})$/, "$1:$2"));

    for (const path of ["/", "/calendario", "/calendario/archivio"]) lastmod.set(path, latest(lastmod.get(path), ...eventDates));
    lastmod.set("/", latest(lastmod.get("/"), articleDate(articles)));

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...lastmod.keys()]
    .sort()
    .map((path) => {
        const date = lastmod.get(path);
        return `    <url><loc>${organization.url}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`;
    })
    .join("\n")}
</urlset>
`;

    return new Response(body, { headers: { "Content-Type": "application/xml" } });
};

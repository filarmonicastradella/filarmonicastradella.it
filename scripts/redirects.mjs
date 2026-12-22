// Rimandi dai vecchi indirizzi (in inglese fino al 1/11/2026, e quelli cambiati dopo) ai nuovi, dal 9/11/2026: Google li aveva
// già indicizzati e chi arrivava dalla ricerca trovava una pagina che non esiste. GitHub Pages non fa rimandi lato server, quindi
// dopo la build si scrive per ogni vecchio indirizzo una pagina minima con il rimando immediato (meta refresh, che Google tratta
// come un rimando permanente), l'indirizzo canonico nuovo e un link per chi ha i rimandi automatici spenti. Non sono pagine del
// sito: non finiscono nella sitemap. Un indirizzo che cambia ancora si aggiunge qui.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const SITE = "https://filarmonicastradella.it";
const BUILD = "build";

const ensembles = ["stradella-facendo", "streetella-band", "orchestra-infieri", "filarmonici-dissonanti"];

const redirects = {
    // Associazione
    "/about": "/associazione",
    "/about/achievements": "/associazione",
    "/about/partners": "/associazione",
    "/about/locations": "/contatti",
    "/about/mission": "/associazione",
    "/associazione/missione": "/associazione",
    "/articoli/obiettivi/missione": "/associazione",
    "/articoli/vita/missione": "/associazione",
    "/articoli/identita/missione": "/associazione",
    "/faq": "/associazione",
    // Iscrizione
    "/about/join": "/associazione/iscrizione",
    "/about/join/thanks": "/associazione/iscrizione/grazie",
    "/join": "/associazione/iscrizione",
    "/join/form": "/associazione/iscrizione",
    "/join/thanks": "/associazione/iscrizione/grazie",
    "/join/form/thanks": "/associazione/iscrizione/grazie",
    "/support/join": "/associazione/iscrizione",
    "/support/join/thanks": "/associazione/iscrizione/grazie",
    "/support/auditions": "/associazione/iscrizione",
    "/legal/consents": "/associazione/iscrizione?modo=variazione",
    "/legal/consents/thanks": "/associazione/iscrizione/grazie",
    // Formazioni
    "/about/ensembles": "/formazioni",
    "/ensembles": "/formazioni",
    "/about/musicians": "/formazioni",
    "/about/director": "/formazioni",
    "/about/ensembles/infieri": "/formazioni/orchestra-infieri",
    "/ensembles/infieri": "/formazioni/orchestra-infieri",
    ...Object.fromEntries(ensembles.flatMap((slug) => [[`/about/ensembles/${slug}`, `/formazioni/${slug}`], [`/ensembles/${slug}`, `/formazioni/${slug}`]])),
    // Calendario
    "/events": "/calendario",
    // Articoli
    "/articles": "/articoli",
    "/articles/history": "/articoli/storia",
    "/articles/teaching": "/articoli",
    "/articles/theory": "/articoli",
    "/articles/life": "/articoli",
    "/articles/news": "/articoli",
    "/articles/press": "/articoli/stampa",
    "/news": "/articoli",
    "/about/press": "/articoli/stampa",
    "/media/press": "/articoli/stampa",
    "/about/history": "/articoli/storia/filarmonica",
    "/articles/history/filarmonica": "/articoli/storia/filarmonica",
    "/about/stradella": "/articoli/storia/stradella",
    "/articles/history/stradella": "/articoli/storia/stradella",
    "/articles/research/stradella": "/articoli/storia/stradella",
    "/about/sonnet": "/articoli/storia/sonetto",
    "/articles/history/sonnet": "/articoli/storia/sonetto",
    "/articles/research/sonnet": "/articoli/storia/sonetto",
    // Contatti
    "/contacts": "/contatti",
    "/contacts/message": "/contatti/scrivi",
    "/contacts/write": "/contatti/scrivi",
    "/contacts/thanks": "/contatti/grazie",
    "/booking": "/contatti/ingaggi",
    "/media/kit": "/contatti/stampa",
    // Foto e video
    "/media": "/associazione/mediateca",
    "/mediateca": "/associazione/mediateca",
    "/media/photos": "/associazione/mediateca",
    "/media/videos": "/associazione/mediateca",
    "/media/interviews": "/articoli",
    // Sostienici
    "/support": "/sostienici",
    "/support/donate": "/sostienici/dona",
    "/support/5x1000": "/sostienici",
    "/support/forms": "/sostienici",
    "/support/rules": "/trasparenza",
    "/support/volunteer": "/sostienici",
    "/support/faq": "/sostienici",
    // Trasparenza e informative
    "/transparency": "/trasparenza",
    "/legal/transparency": "/trasparenza",
    "/legal/budgets": "/trasparenza",
    "/transparency/board": "/trasparenza/consiglio",
    "/about/board": "/trasparenza/consiglio",
    "/transparency/contributions": "/trasparenza/contributi",
    "/legal/contributions": "/trasparenza/contributi",
    "/transparency/statute": "/trasparenza/statuto",
    "/legal/statute": "/trasparenza/statuto",
    "/legal/privacy": "/informative/privacy",
    "/legal/cookies": "/informative/cookie",
    "/legal/images": "/informative/immagini",
    "/legal/accessibility": "/informative/privacy",
    "/legal/terms": "/informative/privacy",
    "/legal/whistleblowing": "/informative/privacy"
};

// Le pagine dei singoli eventi, che prima stavano in /events/<id>: quelle che esistono ancora (anche passate). Dal 22/12/2026
// l'indirizzo di un evento è leggibile e /calendario/<id> è un rimando che SvelteKit scrive da sé (calendario/[id]): il vecchio
// /events/<id> porta direttamente all'indirizzo nuovo, e il rimando di SvelteKit si riscrive più sotto con titolo e descrizione
const eventStubs = {};
for (const file of readdirSync(`${BUILD}/calendario`)) {
    if (!file.endsWith(".html") || file === "archivio.html") continue;
    const html = readFileSync(`${BUILD}/calendario/${file}`, "utf8");
    const to = html.match(/http-equiv="refresh" content="0;\s*url=([^"]+)"/)?.[1];
    if (to) {
        eventStubs[`/calendario/${file.slice(0, -5)}`] = to;
        redirects[`/events/${file.slice(0, -5)}`] = to;
    }
}

// Il rimando porta il titolo e la descrizione della pagina d'arrivo (dal 22/12/2026): con «Pagina spostata» e una riga di testo
// Google ne classificava alcune come Soft 404 invece che come pagine con reindirizzamento
const meta = (to) => {
    const target = to.split("?")[0];
    const file = target === "/" ? `${BUILD}/index.html` : existsSync(`${BUILD}${target}.html`) ? `${BUILD}${target}.html` : `${BUILD}${target}/index.html`;
    const html = readFileSync(file, "utf8");
    return { title: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "Filarmonica Alessandro Stradella", description: html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "" };
};
const page = (to) => {
    const { title, description } = meta(to);
    return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body>
<p>Questa pagina si è spostata: <a href="${to}">${title}</a>.</p>
</body>
</html>
`;
};

for (const [from, to] of Object.entries(eventStubs)) await writeFile(`${BUILD}${from}.html`, page(to));
let written = 0;
for (const [from, to] of Object.entries(redirects)) {
    const target = to.split("?")[0];
    // Solo verso pagine che esistono davvero, e senza mai coprire una pagina del sito
    if (!existsSync(`${BUILD}${target}.html`) && !existsSync(`${BUILD}${target}/index.html`) && target !== "/") throw new Error(`Rimando verso una pagina che non c'è: ${from} → ${to}`);
    if (existsSync(`${BUILD}${from}.html`)) throw new Error(`Il vecchio indirizzo è una pagina del sito: ${from}`);
    await mkdir(dirname(`${BUILD}${from}.html`), { recursive: true });
    await writeFile(`${BUILD}${from}.html`, page(to));
    written++;
}
// Gli indirizzi con la barra finale (/calendario/, /contatti/ingaggi/) davano 404 su GitHub Pages, che serve
// calendario.html solo senza barra: per ogni pagina del sito (e per ogni vecchio indirizzo) una cartella con index.html
// che rimanda all'indirizzo senza barra (dal 22/12/2026; chi incolla i link, certi crawler e le risposte AI li scrivono così)
const pagine = [];
const visita = (dir) => {
    for (const nome of readdirSync(dir, { withFileTypes: true })) {
        const percorso = `${dir}/${nome.name}`;
        if (nome.isDirectory()) { if (nome.name !== "_app") visita(percorso); }
        else if (nome.name.endsWith(".html") && nome.name !== "index.html" && nome.name !== "404.html") pagine.push(percorso.slice(BUILD.length, -5));
    }
};
visita(BUILD);
let barre = 0;
for (const pagina of pagine) {
    if (existsSync(`${BUILD}${pagina}/index.html`)) continue;
    const html = readFileSync(`${BUILD}${pagina}.html`, "utf8");
    const destinazione = html.includes('http-equiv="refresh"') ? html.match(/url=([^"]*)"/)[1] : pagina;
    await mkdir(`${BUILD}${pagina}`, { recursive: true });
    await writeFile(`${BUILD}${pagina}/index.html`, page(destinazione));
    barre++;
}
// Una sitemap temporanea con i vecchi indirizzi (dal 9/11/2026), come consiglia Google dopo un cambio di indirizzi: la visita
// tutta in poco tempo, trova i rimandi e mette nei risultati i nuovi. Da togliere (anche da robots.txt) quando in Search Console
// i vecchi indirizzi risultano tutti «Pagina con reindirizzamento»
const urls = [...Object.keys(redirects), ...Object.keys(eventStubs)]
    .sort()
    .map((from) => `    <url><loc>${SITE}${from}</loc></url>`)
    .join("\n");
await writeFile(`${BUILD}/sitemap-vecchi.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Rimandi dai vecchi indirizzi: ${written}, anche in sitemap-vecchi.xml; rimandi dagli indirizzi con la barra finale: ${barre}`);

import { error, redirect } from "@sveltejs/kit";
import { getEvents } from "$lib/server/calendar";
import { hasNotEnded } from "$lib/events";
import type { EntryGenerator, PageServerLoad } from "./$types";

// Una pagina per ogni evento pubblico, anche passato (dal 9/11/2026): la pagina di un concerto resta online dopo la data.
// L'indirizzo è leggibile, dal titolo e dalla data (dal 22/12/2026); quello vecchio, con l'id di Google Calendar, rimanda
// a quello nuovo: nella build diventa una pagina di rimando (scripts/redirects.mjs le dà titolo e descrizione).
export const entries: EntryGenerator = async () => (await getEvents()).flatMap(({ id, slug }) => [{ id: slug }, { id }]);

export const load: PageServerLoad = async ({ params }) => {
    const events = await getEvents();
    const event = events.find(({ slug }) => slug === params.id);
    if (!event) {
        const old = events.find(({ id }) => id === params.id);
        if (old) redirect(308, `/calendario/${old.slug}`);
        error(404, "Evento non trovato");
    }

    // Già concluso al momento della build: la pagina lo dice da sé, anche senza JS
    return { event, past: !hasNotEnded(event, new Date()) };
};

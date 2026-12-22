import { getPastEvents } from "$lib/server/calendar";
import type { PageServerLoad } from "./$types";

// «Dove abbiamo suonato» (dal 22/12/2026): gli ultimi eventi passati con una nostra formazione, dall'archivio del calendario,
// come prova per chi pensa di chiamarci; senza quelli annullati e senza quelli dove suonano altri
const MAX_EVENTS = 5;

export const load: PageServerLoad = async () => ({
    pastEvents: (await getPastEvents()).filter(({ ensembles, status }) => ensembles.length > 0 && status !== "cancelled").slice(0, MAX_EVENTS)
});

import { getUpcomingEvents } from "$lib/server/calendar";
import type { PageServerLoad } from "./$types";

// Gli stessi eventi della home, senza scelte: la pagina ne mostra i primi tre
export const load: PageServerLoad = async () => ({ events: await getUpcomingEvents() });

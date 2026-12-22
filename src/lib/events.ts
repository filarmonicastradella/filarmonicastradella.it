export interface EventItem {
    id: string;
    /** L'indirizzo leggibile della pagina, dal titolo e dalla data («concerto-di-capodanno-2027-01-01», dal 22/12/2026) */
    slug: string;
    summary: string;
    // Solo testo (schede, motori di ricerca, file .ics) e HTML già pulito (pagina dell'evento)
    description: string;
    descriptionHtml: string;
    location: string;
    start: string;
    end: string;
    /** Le formazioni che suonano, dagli hashtag della descrizione */
    ensembles: { slug: string; title: string }[];
    /** Chi suona quando non siamo noi: la riga «Suona:» (o «Suonano:») della descrizione, un nome per riga (dal 30/11/2026) */
    guests: string[];
    /** Quando l'evento è stato messo in calendario e quando è stato modificato l'ultima volta (ISO, da Google Calendar):
     *  il primo per «validFrom» dell'ingresso nei microdati, il secondo per «lastmod» nella sitemap */
    created: string;
    updated: string;
    /** Annullato o rinviato: lo dice il titolo, che comincia con «Annullato» o «Rinviato» (dal 13/11/2026) */
    status: "scheduled" | "cancelled" | "postponed";
}

// Un evento è ancora da mostrare finché non è finito (le date "tutto il giorno" finiscono il giorno dopo).
export const hasNotEnded = (event: EventItem, now: Date) => new Date(event.end || event.start).getTime() > now.getTime();

// Date e orari sempre nel fuso di Fivizzano, qualunque sia quello di chi guarda.
const timeZone = "Europe/Rome";
const format = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("it-IT", { timeZone, ...options });
const dayKey = (date: Date) => date.toLocaleDateString("en-CA", { timeZone }); // AAAA-MM-GG, per confrontare i giorni

// Le date "tutto il giorno" non hanno orario e finiscono il giorno dopo l'ultimo (fine esclusa).
const isAllDay = (event: EventItem) => !event.start.includes("T");
const lastDay = (event: EventItem) =>
    event.end ? new Date(new Date(event.end).getTime() - (isAllDay(event) ? 86_400_000 : 0)) : new Date(event.start);

/** Data dell'evento: "sab 10 ottobre"; se dura più giorni "lun 7 – mar 8 dicembre". */
export function eventDate(event: EventItem): string {
    const start = new Date(event.start);
    const last = lastDay(event);
    const lastLabel = format(last, { weekday: "short", day: "numeric", month: "long" });
    if (dayKey(last) === dayKey(start)) return lastLabel;
    const sameMonth = dayKey(last).slice(0, 7) === dayKey(start).slice(0, 7);
    return `${format(start, sameMonth ? { weekday: "short", day: "numeric" } : { weekday: "short", day: "numeric", month: "long" })} – ${lastLabel}`;
}

// L'ora come si scrive: "21", "20.30"
const hour = (date: Date) => {
    const [h, m] = date.toLocaleTimeString("it-IT", { timeZone, hour: "numeric", minute: "2-digit" }).split(/[.:]/);
    return m === "00" ? h : `${h}.${m}`;
};

// Un evento di un giorno solo senza orario è una data messa in calendario appena certa, con l'ora ancora da decidere (dal 27/11/2026,
// come fa Luni Tunes); quelli su più giorni senza orario (una mostra) durano davvero le giornate intere. Solo finché l'evento non è passato:
// nell'archivio l'ora non si conferma più
const UNCONFIRMED = "orario da confermare";
const isUnconfirmed = (event: EventItem) => dayKey(new Date(event.start)) === dayKey(lastDay(event)) && dayKey(lastDay(event)) >= dayKey(new Date());

/** Ora di inizio, "ore 21" o "ore 20.30"; per un giorno solo senza orario "orario da confermare", vuota per più giorni senza orario. */
export function eventTime(event: EventItem): string {
    if (isAllDay(event)) return isUnconfirmed(event) ? UNCONFIRMED : "";
    return `ore ${hour(new Date(event.start))}`;
}

/**
 * Quando, per esteso, nella pagina dell'evento: "sabato 21 novembre 2026, dalle 21 alle 23", "sabato 12 dicembre 2026, orario da confermare",
 * "da domenica 6 a martedì 8 dicembre 2026", "da domenica 6 dicembre, ore 10, a martedì 8 dicembre 2026, ore 18".
 */
export function eventWhen(event: EventItem): string {
    const start = new Date(event.start);
    const last = lastDay(event);
    const day = (date: Date, options: Intl.DateTimeFormatOptions = {}) =>
        format(date, { weekday: "long", day: "numeric", month: "long", year: "numeric", ...options });
    const sameDay = dayKey(start) === dayKey(last);
    const sameMonth = dayKey(start).slice(0, 7) === dayKey(last).slice(0, 7);

    if (isAllDay(event)) {
        if (sameDay) return isUnconfirmed(event) ? `${day(start)}, ${UNCONFIRMED}` : day(start);
        return `da ${day(start, { month: sameMonth ? undefined : "long", year: undefined })} a ${day(last)}`;
    }
    if (!event.end) return `${day(start)}, ore ${hour(start)}`;
    if (sameDay) return `${day(start)}, dalle ${hour(start)} alle ${hour(last)}`;
    return `da ${day(start, { year: undefined })}, ore ${hour(start)}, a ${day(last)}, ore ${hour(last)}`;
}

/** Il nome del luogo: il calendario dà spesso l'indirizzo completo, qui basta la parte prima della prima virgola. */
export const eventPlace = (event: EventItem) => event.location.split(",")[0].trim();

/** Il resto dell'indirizzo, dopo il nome del luogo (vuoto se il calendario dà solo il nome). */
export const eventAddress = (event: EventItem) => event.location.split(",").slice(1).join(",").trim();

/*
 * L'indirizzo di un luogo del calendario diviso nelle sue parti, per i microdati (PostalAddress): Google Calendar lo scrive
 * come «Via Galileo Galilei, 4, 54011 Aulla MS, Italia» (la via può mancare, il paese anche). Se non ha questa forma, undefined.
 */
export function postalAddress(address: string) {
    const match = address.match(/^(?:(.*?),\s*)?(\d{5})\s+(.+?)\s+([A-Z]{2})(?:,\s*Italia)?$/);
    if (!match) return undefined;
    const [, streetAddress, postalCode, addressLocality, addressRegion] = match;
    return { streetAddress, postalCode, addressLocality, addressRegion, addressCountry: "IT" };
}

/*
 * Il link per aggiungere un evento a Google Calendar, già compilato (titolo, date, luogo, descrizione): su Android
 * l'app di Google non apre i file .ics. Date "tutto il giorno" come AAAAMMGG con la fine esclusa, orari in UTC.
 */
export const googleCalendarHref = (event: EventItem, url: string) => {
    const allDay = !event.start.includes("T");
    const stamp = (value: string) =>
        allDay ? value.replace(/-/g, "") : new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const nextDay = (value: string) => new Date(new Date(`${value}T00:00:00Z`).getTime() + 86_400_000).toISOString().slice(0, 10);
    const end = event.end || (allDay ? nextDay(event.start) : event.start);
    const params = new URLSearchParams({
        action: "TEMPLATE",
        text: event.summary,
        dates: `${stamp(event.start)}/${stamp(end)}`,
        details: [event.description, url].filter(Boolean).join("\n\n"),
        location: event.location,
        ctz: "Europe/Rome"
    });
    return `https://calendar.google.com/calendar/render?${params}`;
};

// Il tipo per i motori di ricerca (dal 22/12/2026): un concerto, con una nostra formazione o un ospite che suona, è un MusicEvent;
// il resto (una mostra, un incontro) resta Event
export const eventType = (event: EventItem) => (event.ensembles.length > 0 || event.guests.length > 0 ? "MusicEvent" : "Event");

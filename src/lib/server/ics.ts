import { organization } from "$lib/organization";
import type { EventItem } from "$lib/events";

// File iCalendar (RFC 5545): un evento da aggiungere (calendario/[id].ics) o tutto il calendario a cui iscriversi
// (calendario.ics). Si aprono con qualunque calendario (iPhone, Android, Outlook), non solo con Google.

// Testo: barre, punti e virgola, virgole e a capo vanno protetti (RFC 5545, 3.3.11)
const text = (value: string) => value.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

// Date: "tutto il giorno" come AAAAMMGG, con orario in UTC come AAAAMMGGTHHMMSSZ
const date = (value: string) =>
    value.includes("T") ? `:${new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}` : `;VALUE=DATE:${value.replace(/-/g, "")}`;

// Righe al massimo di 75 byte, le successive rientrate di uno spazio (RFC 5545, 3.1)
const fold = (line: string) => {
    const parts: string[] = [];
    let current = "";
    for (const char of line) {
        if (new TextEncoder().encode(current + char).length > (parts.length ? 74 : 75)) {
            parts.push(current);
            current = "";
        }
        current += char;
    }
    return [...parts, current].join("\r\n ");
};

const eventLines = (event: EventItem) => {
    const url = `${organization.url}/calendario/${event.slug}`;
    return [
        "BEGIN:VEVENT",
        `UID:${event.id}@filarmonicastradella.it`,
        `DTSTAMP${date(new Date().toISOString())}`,
        `DTSTART${date(event.start)}`,
        ...(event.end ? [`DTEND${date(event.end)}`] : []),
        `SUMMARY:${text(event.summary)}`,
        // Un evento annullato resta nel calendario di chi lo segue, segnato come annullato
        ...(event.status === "cancelled" ? ["STATUS:CANCELLED"] : []),
        ...(event.location ? [`LOCATION:${text(event.location)}`] : []),
        `DESCRIPTION:${text([event.description, url].filter(Boolean).join("\n\n"))}`,
        `URL:${url}`,
        "END:VEVENT"
    ];
};

/** Un file iCalendar con gli eventi dati; `header` aggiunge le righe del calendario (nome, aggiornamento) */
export const icsResponse = (events: EventItem[], header: string[] = []) => {
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Filarmonica Alessandro Stradella//Calendario//IT",
        "METHOD:PUBLISH",
        ...header,
        ...events.flatMap(eventLines),
        "END:VCALENDAR"
    ];
    return new Response(lines.map(fold).join("\r\n") + "\r\n", {
        headers: { "Content-Type": "text/calendar; charset=utf-8" }
    });
};

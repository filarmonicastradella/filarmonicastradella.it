// Il 250° (2027): fino alla fine dell'anno alcune pagine lo ricordano (titolo del calendario in ottone, occhiello della home).
// Dal 1° gennaio 2028 tornano come prima, senza toccare il codice.
export const anniversario = new Date() < new Date("2028-01-01");

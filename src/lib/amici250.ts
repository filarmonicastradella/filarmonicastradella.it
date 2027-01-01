// Campagna «250 amici per 250 anni» (2027): l'elenco pubblico degli amici, aggiornato a mano.
// Un nome per voce, «Nome Cognome», in ordine di adesione (il numero nell'elenco è l'ordine), solo con il consenso
// dato nel pagamento o nel modulo di adesione. Chi non vuole il nome compare come «Anonimo», al suo posto nell'ordine.
export const OBIETTIVO_AMICI = 250;
export const amici: string[] = ["Rita Barletta", "Laura Zini"];

// Il numero si mostra solo da 25 amici (un decimo dell'obiettivo): «0 su 250» è prova sociale al contrario (influence-psychology,
// riprova sociale negativa). Prima di allora le pagine parlano della campagna senza numeri.
export const SOGLIA_CONTATORE = 25;
export const mostraContatore = amici.length >= SOGLIA_CONTATORE;

// Il link di pagamento Stripe della campagna (creato il 22/12/2026): 20 € proposti e come minimo (30 € fino al 30/12/2026), con il campo facoltativo
// «Il mio nome (per l'elenco pubblico degli amici)»: chi lo scrive acconsente a pubblicarlo, chi lo lascia vuoto è «Anonimo»;
// dopo il pagamento torna a /sostienici/250-amici/grazie. La donazione libera è un altro link: donationHref in organization.ts.
export const membershipHref = "https://donate.stripe.com/4gMcN4dNs7QAgiKcvq04802";

<script lang="ts">
    import { organization } from "$lib/organization";
    import { legalSeat } from "$lib/locations";
</script>

<svelte:head>
    <title>Informativa sulla privacy — Filarmonica Stradella</title>
    <meta name="description" content="Quali dati personali tratta la Filarmonica Alessandro Stradella APS, perché, per quanto tempo e come esercitare i tuoi diritti." />
</svelte:head>

<!-- BOZZA da far verificare a un consulente privacy prima della pubblicazione. -->
<header>
    <h1>Informativa sulla privacy</h1>
    <p>Quali dati personali trattiamo quando visiti il sito, ci scrivi o chiedi di iscriverti, e come puoi controllarli.</p>
    <p><small>Informativa ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR). Ultimo aggiornamento: <time datetime="2026-12">dicembre 2026</time>.</small></p>
</header>

<section>
    <h2>Chi è il titolare</h2>
    <dl>
        <dt>Titolare del trattamento</dt>
        <dd>{organization.name}</dd>
        <dt>Sede legale</dt>
        <dd>{legalSeat.address.join(", ")}</dd>
        <dt>Codice fiscale</dt>
        <dd>{organization.taxCode}</dd>
        <dt>Contatto per la privacy</dt>
        <dd><a href="mailto:privacy@filarmonicastradella.it?subject=Privacy">privacy@filarmonicastradella.it</a></dd>
    </dl>
</section>

<section>
    <h2>Quali dati e perché</h2>
    <dl>
        <dt>Visita del sito</dt>
        <dd>
            Il servizio che ospita il sito registra i dati tecnici di ogni richiesta (indirizzo IP, pagina, data e ora, browser), per farlo funzionare e
            proteggerlo. Base giuridica: il nostro legittimo interesse (art. 6.1.f GDPR).
        </dd>
        <dt>Messaggi</dt>
        <dd>
            Se ci scrivi per email o con il modulo di contatto, anche per chiederci di suonare a un evento, usiamo i dati che ci dai (nome, indirizzo
            email, telefono, motivo, per gli eventi occasione, data e luogo, per suonare con noi strumento, livello e formazione, per le segnalazioni sul sito la pagina, il dispositivo e il browser, testo del messaggio) solo per risponderti: per email, con una telefonata,
            un SMS o un messaggio WhatsApp. Base giuridica: la tua richiesta (art. 6.1.b).
        </dd>
        <dt>Foto e video</dt>
        <dd>
            Se ci mandi foto o video con il modulo, usiamo i tuoi dati (nome, recapiti, occasione e data, la tua firma) per documentare che li
            hai fatti tu e che ce ne hai concesso l'uso, e il tuo nome come autore solo se lo autorizzi. Le persone che si riconoscono nelle foto
            pubblicate possono chiederne la rimozione. Base giuridica: la tua autorizzazione (art. 6.1.a e 6.1.b) e il nostro legittimo interesse
            a raccontare le nostre attività (art. 6.1.f).
        </dd>
        <dt>Richiesta di una ricevuta</dt>
        <dd>
            Se ci chiedi una ricevuta, usiamo per una donazione i dati del versamento (data, importo, modalità) e di chi ha donato (luogo e data di
            nascita, codice fiscale e residenza; per un ente denominazione, codice fiscale o partita IVA e sede), per la quota il nome del socio e
            l'anno, per emettere la ricevuta e tenere la contabilità. Base giuridica: la tua richiesta (art. 6.1.b) e gli obblighi di legge (art. 6.1.c).
        </dd>
        <dt>Richiesta di iscrizione</dt>
        <dd>
            Dati anagrafici, residenza e domicilio, recapiti e documento di identità; per i minori anche i dati del genitore. Servono a valutare la
            domanda e a tenere il libro dei soci. Base giuridica: il rapporto associativo (art. 6.1.b) e gli obblighi di legge (art. 6.1.c).
        </dd>
        <dt>Donazioni</dt>
        <dd>
            Se doni online, nome, indirizzo email, importo e, se lo indichi, codice fiscale; i dati della carta li tratta solo Stripe e noi non li
            vediamo. Se doni con un bonifico, i dati che compaiono nel versamento. Servono a registrare la donazione, a mandarti la ricevuta e, se
            hai dato il codice fiscale, la ricevuta per la detrazione. Base giuridica: gli obblighi contabili e fiscali (art. 6.1.c) e la tua
            richiesta di ricevuta (art. 6.1.b).
        </dd>
        <dt>Elenco degli amici</dt>
        <dd>
            Se aderisci ai <a href="/sostienici/250-amici">250 amici</a>, pubblichiamo sul sito il nome che scrivi per l'elenco al momento della
            donazione; se non lo scrivi compari come «Anonimo». Base giuridica: il tuo consenso (art. 6.1.a), che puoi revocare in qualsiasi
            momento: togliamo il nome dall'elenco.
        </dd>
        <dt>Consensi facoltativi</dt>
        <dd>
            Comunicazioni via email o messaggistica, uso delle immagini e pubblicazione del nome nell'elenco dei musicisti del sito (per i minori
            al massimo il nome proprio), solo se li accetti nel modulo di iscrizione e variazione. Base giuridica: il tuo consenso (art.
            6.1.a), che puoi revocare in qualsiasi momento.
        </dd>
    </dl>
    <p>
        I dati segnati come obbligatori nei moduli servono a risponderti o a valutare l'iscrizione: senza, non possiamo farlo. I consensi facoltativi non
        cambiano l'esito della domanda. Non prendiamo decisioni automatizzate e non facciamo profilazione.
    </p>
</section>

<section>
    <h2>Chi li riceve</h2>
    <p>
        All'interno dell'associazione solo le persone incaricate (consiglio direttivo, segreteria, tesoreria). All'esterno, i fornitori dei servizi che il
        sito usa, ciascuno per la sua parte:
    </p>
    <dl>
        <dt>GitHub</dt>
        <dd>ospita il sito.</dd>
        <dt>formsubmit.co</dt>
        <dd>inoltra via email all'associazione i dati dei moduli di contatto e di iscrizione.</dd>
        <dt>Google</dt>
        <dd>gestisce la posta dell'associazione: riceve le email che ci scrivi e i dati dei moduli, allegati compresi.</dd>
        <dt>Stripe</dt>
        <dd>gestisce i pagamenti delle donazioni online, con i dati della carta, come titolare autonomo per gli obblighi antiriciclaggio e antifrode.</dd>
        <dt>Instagram</dt>
        <dd>fornisce le foto della galleria, che il sito copia quando viene preparato: il tuo browser non si collega ai suoi server, se non quando apri un post su Instagram.</dd>
    </dl>
    <p>
        Se ti rispondiamo con WhatsApp, il tuo numero e i messaggi passano anche dai server di WhatsApp (Meta), secondo le sue condizioni.
    </p>
    <p>
        Il sito legge il calendario degli eventi da Google mentre viene preparato, non durante la tua visita: guardare il calendario non manda dati a Google. I dati
        non vengono venduti né diffusi, salvo i nomi pubblicati sul sito con il consenso di chi li porta.
    </p>
    <!-- SEGNAPOSTO: verificare per ciascun fornitore la sede e la base del trasferimento. -->
    <p>
        Alcuni fornitori hanno sede negli Stati Uniti. Il trasferimento avviene sulla base della decisione di adeguatezza UE-USA (Data Privacy Framework)
        o delle clausole contrattuali standard approvate dalla Commissione europea (artt. 45 e 46 GDPR).
    </p>
</section>

<section>
    <h2>Per quanto tempo</h2>
    <!-- SEGNAPOSTO: tempi di conservazione proposti, da decidere con il consiglio direttivo e il consulente. -->
    <dl>
        <dt>Messaggi</dt>
        <dd>il tempo necessario a rispondere, e comunque non oltre 12 mesi.</dd>
        <dt>Donazioni</dt>
        <dd>10 anni, come la documentazione contabile.</dd>
        <dt>Nome nell'elenco degli amici</dt>
        <dd>finché l'elenco è pubblicato o finché non revochi il consenso.</dd>
        <dt>Domande di iscrizione non accolte</dt>
        <dd>cancellate entro 3 mesi dalla decisione.</dd>
        <dt>Dati dei soci</dt>
        <dd>per tutta la durata dell'iscrizione e per i 10 anni successivi, come richiesto per i libri sociali e la documentazione contabile.</dd>
        <dt>Dati tecnici di navigazione</dt>
        <dd>secondo le regole del servizio che ospita il sito.</dd>
    </dl>
</section>

<section>
    <h2>I tuoi diritti</h2>
    <p>
        Puoi chiederci in qualsiasi momento di vedere i tuoi dati, correggerli, cancellarli, limitarne l'uso o riceverli in un formato leggibile, e puoi
        opporti al trattamento (artt. 15-22 GDPR). Puoi revocare un consenso quando vuoi: vale da quel momento in poi. Per cambiare i consensi c'è il
        <a href="/associazione/iscrizione?modo=variazione">modulo di iscrizione e variazione</a>; per tutto il resto scrivi a
        <a href="mailto:privacy@filarmonicastradella.it?subject=Esercizio%20dei%20diritti%20sui%20dati%20personali">privacy@filarmonicastradella.it</a>.
    </p>
    <p>
        Se ritieni che i tuoi dati siano trattati in modo scorretto, puoi presentare reclamo al
        <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</a>.
    </p>
</section>

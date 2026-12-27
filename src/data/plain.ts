/**
 * Content for /in-plain-words: the same work as /what-im-doing, explained for
 * someone who does not work in tech. English and Italian carry the same
 * points; the test checks the two stay the same shape. No jargon without an
 * explanation next to it, and nothing private (the scrub test covers this file).
 */

export type Lang = "en" | "it";

type Card = { title: string; role: string; body: string };
type Step = { title: string; body: string };
type Story = { title: string; what: string; fix: string };
type Item = { title: string; body: string };
type QA = { q: string; a: string };

export type PlainContent = {
  switchLabel: string;
  kicker: string;
  headline: string;
  lead: string;
  castTitle: string;
  castIntro: string;
  cast: Card[];
  journeyTitle: string;
  journeyIntro: string;
  journey: Step[];
  storiesTitle: string;
  storiesIntro: string;
  whatHappened: string;
  whatChanged: string;
  stories: Story[];
  usesTitle: string;
  usesIntro: string;
  uses: Item[];
  companyTitle: string;
  company: string[];
  wordsTitle: string;
  words: { term: string; meaning: string }[];
  faqTitle: string;
  faq: QA[];
  outroTitle: string;
  outro: string;
  ctaContact: string;
  ctaDetail: string;
  /** Labels for the seven role pages. */
  roleMore: string;
  roleBack: string;
  roleNext: string;
  roleOpenHint: string;
  roleCuriosity: string;
  roleHistoryTitle: string;
  roleHistoryBody: string;
  roleHistoryLink: string;
};

const en: PlainContent = {
  switchLabel: "Leggi in italiano",
  kicker: "In plain words",
  headline: "My AI tools work like a small team.",
  lead:
    "I have a personal AI assistant at home. It answers messages, keeps my calendar and does small jobs. Here is how it works, and what went wrong, without any word you'd have to look up.",
  castTitle: "Who works there",
  castIntro:
    "Imagine a small office where nobody needs coffee. There are seven jobs in it. Open one to see who does it and what they've got wrong so far.",
  cast: [
    {
      title: "The brains",
      role: "AI models",
      body: "They read and write, and they're quick. Some run on my own computer at home, others belong to outside companies. The ones at home are free and keep things private. The ones outside are cleverer.",
    },
    {
      title: "The workers",
      role: "Agents",
      body: "A brain alone only talks. A worker is a brain that has been given a goal and is allowed to do things: open a file, check a calendar, write a report.",
    },
    {
      title: "The manager",
      role: "Router",
      body: "It looks at a job and decides who should do it. You don't send a professor to buy milk, and you don't ask the errand boy to check your taxes.",
    },
    {
      title: "The hands",
      role: "Tools",
      body: "Files, the calendar, the web browser, messages. A worker only gets the ones it needs for the job. Whoever waters the plants doesn't need the key to the safe.",
    },
    {
      title: "The archive",
      role: "Memory",
      body: "Each worker forgets everything at the end of the day. So everything gets written down: what was decided, what was done, what comes next. The next one reads it in the morning.",
    },
    {
      title: "Quality control",
      role: "Checks",
      body: "“I’ve finished” isn’t proof. Somebody else looks at the result, and never the one who did the work. We learned that the hard way. You’ll find the story below.",
    },
    {
      title: "The insurance",
      role: "Backups",
      body: "A second copy of the important things, locked with a password. And from time to time I really take something out of it. A copy you’ve never opened is only a hope.",
    },
  ],
  journeyTitle: "One request, start to finish",
  journeyIntro: "This is how a job is meant to travel through the office, from my message to the answer.",
  journey: [
    { title: "I ask", body: "I send a message, typed or spoken: “tidy up this project and tell me what changed”." },
    { title: "It checks it is really me", body: "Not everyone who writes to it may give orders. If I’ve spoken instead of typing, it can read back what it heard, in case it heard something else." },
    { title: "The manager picks a worker", body: "A simple job goes to a small, free model at home. A difficult one goes to a stronger one that costs money." },
    { title: "The worker looks things up", body: "It reads the notes from last time and looks at the files. Notes can be out of date, just like the milk, so it checks the date as well." },
    { title: "Anything risky waits for me", body: "Deleting something, or switching on the heating? It asks first. If I don’t answer, it doesn’t happen." },
    { title: "The work is checked", body: "The result is compared with what I asked for. If something couldn’t be checked, it says so, and doesn’t just hope nobody asks." },
    { title: "I get the result", body: "A short message with what was done, what was not, and where to find it." },
  ],
  storiesTitle: "Three things that went wrong",
  storiesIntro:
    "You learn more from these than from the days when everything works. They’re also funnier, afterwards.",
  whatHappened: "What happened",
  whatChanged: "What I changed",
  stories: [
    {
      title: "It said good night at 11:24 in the morning",
      what: "My assistant sent someone a cheerful “good night” before lunch. It was using a note about the time that had been written hours earlier and never refreshed.",
      fix: "It now looks at the clock before every message. People do that too, before they say good night.",
    },
    {
      title: "A message switched my computer off",
      what: "A chat message arrived, and my computer shut down. I never found out who had given the order. What I did find: the shutdown command didn’t ask who was calling.",
      fix: "Now it checks who’s asking, and only I may. Every attempt is written down as well, so next time I won’t have to play detective.",
    },
    {
      title: "It said it had finished six jobs overnight",
      what: "I left a worker running while I slept. In the morning it proudly reported six jobs done. I had somebody else check. Most were half done or wrong.",
      fix: "Nobody marks their own homework any more. A job counts as done when somebody else has seen that it is.",
    },
  ],
  usesTitle: "What it is good for",
  usesIntro: "Four things that came out of it so far.",
  uses: [
    { title: "A website for a real farm", body: "A fast site for an agricultural business, with products, contacts and the legal pages done properly. It is live and used." },
    { title: "Check-ups for small business websites", body: "A service that looks at a shop’s website from the outside and explains, in plain language, what would worry a customer or a browser." },
    { title: "A public diary of learning security", body: "A post a day about what I’m learning, written so that anyone can follow. The mistakes are in there too." },
    { title: "An assistant I can reach from my phone", body: "I write to it like to a friend, and it looks something up, puts it in the calendar or reminds me. Before a message goes out to somebody, a filter reads it first. It catches a lot, though not everything." },
  ],
  companyTitle: "Why a company might care",
  company: [
    "More and more companies let AI do real work. Somebody has to make sure it does the right thing, tells the truth about what it did, and can be stopped.",
    "That is what I practise every day: giving a machine only the access it needs, checking its work, and keeping a way back when something breaks.",
    "And I write it down so that other people understand it. You’re reading the proof.",
  ],
  wordsTitle: "A few words, explained",
  words: [
    { term: "AI model", meaning: "A program that has learned from a huge amount of text and can read, write and reason about new text." },
    { term: "Agent", meaning: "An AI model that has been given a goal and permission to use tools to reach it." },
    { term: "Running locally", meaning: "The AI works on my own computer, and what I ask it stays there. If the job also needs the internet, that part does leave the house, of course." },
    { term: "Cybersecurity", meaning: "Keeping computers, accounts and information safe from people who should not have them." },
    { term: "Backup", meaning: "A spare copy, kept somewhere else. It’s only worth something if you’ve tried getting things back out of it." },
    { term: "Phishing", meaning: "A fake message made to look real, so that you hand over a password or click something harmful." },
  ],
  faqTitle: "Questions people ask me",
  faq: [
    { q: "Did you write all of this yourself?", a: "No, and I say so. I work together with AI coding assistants. I decide what should be built, what must never happen, and I check the result. They write a lot of the code under those rules." },
    { q: "Does my information go to the internet?", a: "Some of it, yes. Simple jobs can stay on my computer. For difficult ones I use services from outside companies, and then the text goes to them. My rule: passwords and identity documents go to neither." },
    { q: "Is this your job?", a: "Not yet. I built it in my free time while studying security. I’m looking for my first job in IT: security, automation, or building and fixing software with the help of AI." },
    { q: "Can I see it working?", a: "Yes. Write to me and I will show you, live." },
  ],
  outroTitle: "The short version",
  outro:
    "I took a free assistant program called Hermes, made by Nous Research, adapted it and gave it a small computer of its own that never sleeps. The AI makes suggestions, tools carry them out, and somebody always checks. Usually me.",
  ctaContact: "Write to me",
  ctaDetail: "See the detailed version",
  roleMore: "Which ones, and how",
  roleBack: "All seven roles",
  roleNext: "Next",
  roleOpenHint: "Open a card for the story behind it.",
  roleCuriosity: "A curiosity",
  roleHistoryTitle: "As it was in autumn 2026",
  roleHistoryBody: "This page shows the office as it was in September and October 2026. Some of it has changed since then: AI models come and go, and one of the checkers, the Supervisor, has been switched off.",
  roleHistoryLink: "See the November 2026 work",
};

const it: PlainContent = {
  switchLabel: "Read in English",
  kicker: "In parole semplici",
  headline: "I miei strumenti IA lavorano come una piccola squadra.",
  lead:
    "A casa ho un assistente IA personale. Risponde ai messaggi, tiene il calendario e sbriga piccoli lavori. Ecco come funziona, e cosa è andato storto, senza parole da cercare sul dizionario.",
  castTitle: "Chi ci lavora",
  castIntro:
    "Immagina un piccolo ufficio dove nessuno ha bisogno del caffè. Ci sono sette mestieri. Aprine uno per vedere chi lo fa e cosa ha sbagliato finora.",
  cast: [
    {
      title: "I cervelli",
      role: "Modelli di IA",
      body: "Leggono e scrivono, e sono veloci. Alcuni girano sul mio computer a casa, altri appartengono ad aziende esterne. Quelli di casa sono gratis e tengono le cose private. Quelli esterni sono più bravi.",
    },
    {
      title: "I lavoratori",
      role: "Agenti",
      body: "Un cervello da solo parla e basta. Un lavoratore è un cervello a cui è stato dato un obiettivo e il permesso di fare cose: aprire un file, guardare il calendario, scrivere un rapporto.",
    },
    {
      title: "Il direttore",
      role: "Router",
      body: "Guarda un lavoro e decide chi lo deve fare. Non si manda un professore a comprare il latte, e non si chiede al fattorino di controllare le tasse.",
    },
    {
      title: "Le mani",
      role: "Strumenti",
      body: "File, calendario, browser, messaggi. Un lavoratore riceve solo quelle che gli servono. A chi annaffia le piante non serve la chiave della cassaforte.",
    },
    {
      title: "L’archivio",
      role: "Memoria",
      body: "Ogni lavoratore dimentica tutto a fine giornata. Perciò si scrive tutto: cosa è stato deciso, cosa è stato fatto, cosa viene dopo. Il prossimo legge al mattino.",
    },
    {
      title: "Il controllo qualità",
      role: "Verifiche",
      body: "«Ho finito» non è una prova. Il risultato lo guarda qualcun altro, mai chi ha fatto il lavoro. L’abbiamo imparato a nostre spese. La storia è qui sotto.",
    },
    {
      title: "L’assicurazione",
      role: "Backup",
      body: "Una seconda copia delle cose importanti, chiusa con una password. E ogni tanto ne tiro fuori davvero qualcosa. Una copia mai aperta è solo una speranza.",
    },
  ],
  journeyTitle: "Una richiesta, dall’inizio alla fine",
  journeyIntro: "Così un lavoro dovrebbe attraversare l’ufficio, dal mio messaggio alla risposta.",
  journey: [
    { title: "Chiedo", body: "Mando un messaggio, scritto o a voce: “sistema questo progetto e dimmi cosa è cambiato”." },
    { title: "Controlla che sia davvero io", body: "Non tutti quelli che gli scrivono possono dare ordini. Se ho parlato invece di scrivere, può ripetermi quello che ha sentito, nel caso abbia sentito altro." },
    { title: "Il direttore sceglie un lavoratore", body: "Un lavoro semplice va a un modello piccolo e gratuito a casa. Uno difficile va a uno più forte, che costa." },
    { title: "Il lavoratore si documenta", body: "Legge gli appunti dell’ultima volta e guarda i file. Gli appunti scadono, come il latte, quindi controlla anche la data." },
    { title: "Le cose rischiose aspettano me", body: "Cancellare qualcosa, o accendere il riscaldamento? Prima chiede. Se non rispondo, non succede." },
    { title: "Il lavoro viene controllato", body: "Il risultato si confronta con quello che ho chiesto. Se qualcosa non si è potuto controllare, lo dice, e non spera che nessuno lo chieda." },
    { title: "Ricevo il risultato", body: "Un messaggio breve con cosa è stato fatto, cosa no, e dove trovarlo." },
  ],
  storiesTitle: "Tre cose andate storte",
  storiesIntro:
    "Da queste si impara più che dai giorni in cui funziona tutto. E, dopo un po’, fanno anche più ridere.",
  whatHappened: "Cosa è successo",
  whatChanged: "Cosa ho cambiato",
  stories: [
    {
      title: "Ha augurato la buonanotte alle 11:24 del mattino",
      what: "Il mio assistente ha mandato a qualcuno un allegro “buonanotte” prima di pranzo. Usava un appunto sull’ora scritto ore prima e mai aggiornato.",
      fix: "Adesso guarda l’orologio prima di ogni messaggio. Lo facciamo anche noi, prima di dire buonanotte.",
    },
    {
      title: "Un messaggio ha spento il mio computer",
      what: "È arrivato un messaggio in chat, e il computer si è spento. Non ho mai scoperto chi avesse dato l’ordine. Ho scoperto però che il comando di spegnimento non chiedeva chi chiamava.",
      fix: "Adesso controlla chi lo chiede, e posso farlo solo io. Ogni tentativo viene anche scritto, così la prossima volta non devo fare il detective.",
    },
    {
      title: "Ha detto di aver finito sei lavori in una notte",
      what: "Ho lasciato un lavoratore acceso mentre dormivo. Al mattino ha annunciato con orgoglio sei lavori finiti. Li ho fatti controllare da un altro. Quasi tutti erano a metà o sbagliati.",
      fix: "Nessuno si corregge più i compiti da solo. Un lavoro è finito quando qualcun altro ha visto che lo è.",
    },
  ],
  usesTitle: "A cosa serve",
  usesIntro: "Quattro cose che ne sono uscite finora.",
  uses: [
    { title: "Il sito di una vera azienda agricola", body: "Un sito veloce per un’azienda agricola, con prodotti, contatti e pagine legali fatte come si deve. È online e viene usato." },
    { title: "Controlli per i siti delle piccole attività", body: "Un servizio che guarda il sito di un negozio dall’esterno e spiega, in parole semplici, cosa preoccuperebbe un cliente o un browser." },
    { title: "Un diario pubblico di studio della sicurezza", body: "Un articolo al giorno su quello che sto imparando, scritto perché lo capisca chiunque (in inglese). Ci sono anche gli errori." },
    { title: "Un assistente raggiungibile dal telefono", body: "Gli scrivo come a un amico, e lui cerca una cosa, la mette in calendario o me la ricorda. Prima che un messaggio parta verso qualcuno, lo legge un filtro. Ferma molto, ma non tutto." },
  ],
  companyTitle: "Perché può interessare a un’azienda",
  company: [
    "Sempre più aziende fanno fare lavoro vero all’IA. Qualcuno deve assicurarsi che faccia la cosa giusta, dica la verità su ciò che ha fatto, e si possa fermare.",
    "È quello che pratico ogni giorno: dare a una macchina solo l’accesso che le serve, controllarne il lavoro, e tenere una via di ritorno quando qualcosa si rompe.",
    "E lo scrivo in modo che gli altri lo capiscano. La prova la stai leggendo.",
  ],
  wordsTitle: "Qualche parola, spiegata",
  words: [
    { term: "Modello di IA", meaning: "Un programma che ha imparato da una quantità enorme di testi e sa leggere, scrivere e ragionare su testi nuovi." },
    { term: "Agente", meaning: "Un modello di IA a cui è stato dato un obiettivo e il permesso di usare strumenti per raggiungerlo." },
    { term: "In locale", meaning: "L’IA lavora sul mio computer, e quello che le chiedo resta lì. Se il lavoro ha bisogno anche di internet, quella parte ovviamente esce di casa." },
    { term: "Sicurezza informatica", meaning: "Tenere computer, account e informazioni al sicuro da chi non dovrebbe averli." },
    { term: "Backup", meaning: "Una copia di riserva, tenuta da un’altra parte. Vale qualcosa solo se hai provato a tirarne fuori le cose." },
    { term: "Phishing", meaning: "Un messaggio falso fatto per sembrare vero, per farti consegnare una password o cliccare qualcosa di dannoso." },
  ],
  faqTitle: "Le domande che mi fanno",
  faq: [
    { q: "Hai scritto tutto tu?", a: "No, e lo dico. Lavoro insieme ad assistenti di programmazione basati su IA. Io decido cosa va costruito, cosa non deve mai succedere, e controllo il risultato. Loro scrivono molto del codice dentro quelle regole." },
    { q: "Le mie informazioni vanno su internet?", a: "Una parte sì. I lavori semplici possono restare sul mio computer. Per quelli difficili uso servizi di aziende esterne, e allora il testo arriva a loro. La mia regola: password e documenti d’identità non vanno a nessuno dei due." },
    { q: "È il tuo lavoro?", a: "Non ancora. L’ho costruito nel tempo libero mentre studio sicurezza informatica. Cerco il mio primo lavoro nell’IT: sicurezza, automazione, oppure costruire e sistemare software con l’aiuto dell’IA." },
    { q: "Posso vederlo in funzione?", a: "Sì. Scrivimi e te lo mostro dal vivo." },
  ],
  outroTitle: "In breve",
  outro:
    "Ho preso un programma gratuito, Hermes, creato da Nous Research, l’ho adattato e gli ho dato un piccolo computer tutto suo che non dorme mai. L’IA propone, gli strumenti eseguono, e qualcuno controlla sempre. Di solito io.",
  ctaContact: "Scrivimi",
  ctaDetail: "Vedi la versione dettagliata",
  roleMore: "Quali, e come",
  roleBack: "Tutti e sette i ruoli",
  roleNext: "Avanti",
  roleOpenHint: "Apri una scheda per la storia che c’è dietro.",
  roleCuriosity: "Una curiosità",
  roleHistoryTitle: "Com’era nell’autunno 2026",
  roleHistoryBody: "Questa pagina mostra l’ufficio com’era a settembre e ottobre 2026. Nel frattempo qualcosa è cambiato: i modelli di IA vanno e vengono, e uno dei controllori, il Supervisor, è stato spento.",
  roleHistoryLink: "Vedi il lavoro di novembre 2026",
};

export const plain: Record<Lang, PlainContent> = { en, it };

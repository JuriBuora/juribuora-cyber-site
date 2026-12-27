/**
 * Italian copy of the six English chapters.
 * Structure, routes and visuals are shared through doing.ts.
 */
import type { Lang } from "./plain";
import { jekyllSnapshot } from "./jekyllSnapshot.generated";

export type ChapterText = {
  kicker: string;
  headline: string;
  lead: string;
  benefits: string[];
  proof: { value: string; label: string; source: string }[];
  reading?: string[];
};

export const chaptersIt: Record<string, ChapterText> = {
  "hermes-ubuntu": {
    "kicker": "Linux · Assistente AI",
    "headline": "Il mio assistente AI ora vive su un server che non dorme mai.",
    "lead": "Hermes è il mio assistente AI personale. Gli scrivo dal telefono e lui cerca informazioni, tiene il calendario e sbriga piccoli lavori. Prima viveva sul mio portatile e dormiva ogni volta che dormiva il portatile. A ottobre 2026 l’ho spostato su un piccolo computer Linux a casa. Il programma è open source, di Nous Research; io l’ho adattato, ho aggiunto le mie estensioni e lo tengo in funzione.",
    "benefits": [
      "Spostare un servizio su una macchina nuova, comprese le cento piccole cose su cui contava senza dirlo.",
      "Controllare che sia davvero vivo e nella versione giusta, invece di fidarsi di una luce verde.",
      "Appunti che permettono a un’altra persona di subentrare."
    ],
    "proof": [
      {
        "value": "3 controlli",
        "label": "è acceso, è vivo, è la versione giusta? Tutti superati il 25 nov 2026",
        "source": "Il mio controllo del 25 novembre 2026: stato del servizio, ultimo segno di vita e impronte dei file che ho scelto"
      },
      {
        "value": "Open source",
        "label": "Hermes Agent, creato da Nous Research",
        "source": "Il programma di base non l’ho scritto io. Il trasloco, le estensioni e la manutenzione sono miei"
      },
      {
        "value": "15 secondi",
        "label": "per passare alla nuova versione principale il 26 dic 2026, dopo averla provata accanto alla vecchia",
        "source": "Registro del passaggio del 26 dicembre 2026. La prova aveva trovato tre guasti nati dall’unione delle due versioni, tutti corretti prima"
      }
    ],
    "reading": [
      "Come l’ho spostato"
    ]
  },
  "conversation-calendar": {
    "kicker": "WhatsApp · Calendario",
    "headline": "Trasforma le chat in appuntamenti, poi si controlla da solo.",
    "lead": "«Cena giovedì?» «Facciamo alle 8.» Quasi tutti gli appuntamenti nascono in chat, e poi nessuno li scrive. Il mio assistente sì. L’AI capisce la conversazione, poi del normale codice controlla ogni dettaglio: queste persone sono nella chat, quel giorno è stato davvero nominato, qualcuno ha detto di no?",
    "benefits": [
      "L’AI fa quello che le riesce bene, e l’ultima parola spetta a un codice semplice.",
      "Dopo aver scritto un evento lo rilegge, così «salvato» vuol dire salvato.",
      "Se la connessione cade a metà, non ti ritrovi con due cene."
    ],
    "proof": [
      {
        "value": "15 / 15",
        "label": "chat inventate capite correttamente",
        "source": "Prova del 25 novembre 2026 con conversazioni inventate. Quelle vere sono più confuse, perciò quel calendario lo riguardo ancora io"
      },
      {
        "value": "125",
        "label": "test automatici, tutti superati",
        "source": "Stesso giorno. Un primo appuntamento vero era stato scritto e riletto il 15 novembre 2026"
      }
    ],
    "reading": [
      "Come funziona",
      "L’assistente che risponde su WhatsApp",
      "Come ho attaccato il mio stesso chatbot",
      "Perché ogni risposta ha bisogno di un permesso"
    ]
  },
  "video-reliability": {
    "kicker": "Affidabilità · Video",
    "headline": "Un registratore che riguarda le proprie registrazioni.",
    "lead": "Un piccolo server a casa registra alcune telecamere di sicurezza. Una registrazione la guardi solo quando è successo qualcosa, ed è un brutto momento per scoprire che non si apre. Così ogni ora un secondo programma prende una registrazione recente di ogni telecamera e la riproduce dalla prima immagine all’ultima.",
    "benefits": [
      "I problemi si trovano in un giorno tranquillo, non in quello in cui serve il file.",
      "Se la registrazione smette di avanzare viene riavviata, anche quando il programma dice di essere acceso.",
      "«È rotto» e «il controllo non è finito» sono messaggi diversi, quindi ci sono meno falsi allarmi."
    ],
    "proof": [
      {
        "value": "Ogni ora",
        "label": "una registrazione recente di ogni telecamera viene riprodotta per intero",
        "source": "Il 25 novembre 2026 l’ultimo controllo aveva riprodotto le registrazioni fino in fondo. È un controllo a campione, non di tutto l’archivio"
      },
      {
        "value": "1 su 9.974",
        "label": "immagini danneggiate ha fatto scattare un falso allarme. Risolto",
        "source": "Uno dei tre falsi allarmi che ho corretto uno per uno, senza rendere il controllo meno severo"
      }
    ],
    "reading": [
      "Tutta la storia, falsi allarmi compresi"
    ]
  },
  "workstation-climate": {
    "kicker": "Casa smart · Prima si chiede",
    "headline": "La mia casa chiede prima di accendere il riscaldamento.",
    "lead": "Una delle prime versioni del controllo del riscaldamento mi contraddiceva: spegnevo a mano, e cinque minuti dopo era di nuovo acceso. Adesso può spegnere da sola, ma per accendere manda una domanda al mio telefono. Nessuna risposta entro 15 minuti vuol dire no. Il server ha le stesse buone maniere con il portatile che dorme: suona uno alla volta, e al massimo tre volte all’ora.",
    "benefits": [
      "Se nessuno risponde, non succede niente.",
      "I limiti impediscono ai programmi di riprovare la stessa cosa tutta la notte.",
      "I messaggi d’errore dicono cosa cambia per te: cosa non è successo, e se puoi riprovare senza rischi."
    ],
    "proof": [
      {
        "value": "15 min",
        "label": "senza risposta vuol dire no",
        "source": "Regola del controllo del riscaldamento. Al 25 novembre 2026 alcune domande erano scadute così, come previsto"
      },
      {
        "value": "3 all’ora",
        "label": "sveglie al massimo per il portatile, tutti i programmi insieme",
        "source": "Regola del «campanello» condiviso. L’intera catena, dal portatile che dorme al lavoro finito, non l’ho ancora vista funzionare senza di me"
      }
    ],
    "reading": [
      "Svegliare il portatile con educazione",
      "Altro sul riscaldamento",
      "La storia del riscaldamento, con le quattro ore sprecate"
    ]
  },
  "web-client-data": {
    "kicker": "Lavoro per altri · Web e dati",
    "headline": "Siti web, controlli e due database molto vecchi.",
    "lead": "Ho costruito il sito di un’azienda agricola e lo curo io. Porto avanti anche WebCheckup, che guarda dall’esterno il sito di una piccola attività e spiega in parole semplici cosa allontanerebbe un cliente. E a luglio 2026 ho studiato come una piccola attività potesse lasciare due vecchi database che poteva usare una sola persona alla volta.",
    "benefits": [
      "Pagine che funzionano sul telefono, si caricano in fretta e si fanno trovare.",
      "Problemi che puoi verificare da solo, dal più importante in giù.",
      "I vecchi dati si toccano solo in copia."
    ],
    "proof": [
      {
        "value": "37",
        "label": "sezioni nel rapporto sui database, con più opzioni e i loro costi",
        "source": "Consegnato a luglio 2026. Il cliente ne ha scelta una; il trasloco vero e proprio aspetta la sua revisione"
      },
      {
        "value": "10",
        "label": "fogli nel nuovo file delle ore",
        "source": "Consegnato a luglio 2026, con formule che nessuno può cancellare per sbaglio"
      }
    ],
    "reading": [
      "Il sito dell’azienda agricola",
      "Lo studio sui database"
    ]
  },
  "security-foresight": {
    "kicker": "Sicurezza · Controllare il mio lavoro",
    "headline": "Rompo i miei strumenti prima che lo faccia qualcun altro.",
    "lead": "Ho costruito uno strumento che fa leggere le pagine web alla mia AI, e le revisioni hanno trovato cinque modi per aggirarne le protezioni. Sono tutti e cinque chiusi, e il rapporto è su questo sito. Quello che va storto lo raccolgo in un elenco di 35 tipi di guasto. Prima di una modifica rischiosa lo ripasso, e un piccolo programma mi ferma se ho saltato un controllo.",
    "benefits": [
      "Qualcuno chiede «cosa può andare storto?» prima della modifica, non dopo.",
      "Le regole importanti sono costruite dentro, non solo scritte.",
      "Rapporti che un collega può seguire e contestare."
    ],
    "proof": [
      {
        "value": "5",
        "label": "modi per aggirare il mio strumento, trovati e chiusi",
        "source": "Rapporto di sicurezza su questo sito, luglio 2026: quattro giri di revisione, e un test permanente per ciascuno"
      },
      {
        "value": "35",
        "label": "modi in cui le cose si rompono, in un solo elenco",
        "source": "L’elenco Foresight. Ogni voce ha un esempio, segnato come vero o inventato"
      }
    ],
    "reading": [
      "Lo strumento per il browser e la sua falla"
    ]
  }
};

export const rolesIt = [
  {
    "title": "Operazioni IT junior",
    "body": "Tenere in funzione servizi Linux, accorgersi quando non lo sono, e scrivere le cose in modo che un altro possa subentrare."
  },
  {
    "title": "AI e automazione",
    "body": "Collegare gli strumenti che un’azienda ha già, controllare cosa ne esce, e decidere cosa la macchina non può fare."
  },
  {
    "title": "Analista di sicurezza junior",
    "body": "Leggere log e avvisi, distinguere un problema vero dal rumore, e spiegarlo a chi non lavora nella sicurezza."
  }
];

export const heroStatsIt = [
  { value: "Linux", label: "server che gestisco e curo" },
  { value: "API", label: "far parlare strumenti che non si conoscevano" },
  { value: jekyllSnapshot.posts.length.toLocaleString("it-IT"), label: "articoli pubblici sul blog" },
];

export type DoingUi = {
  kicker: string;
  headlineA: string;
  headlineB: string;
  lead: string;
  contact: string;
  seeProjects: string;
  pdf: string;
  pdfHref: string;
  plainA: string;
  plainLink: string;
  plainB: string;
  teamGets: string;
  fullStory: string;
  counted: string;
  fitKicker: string;
  fitTitle: string;
  fitBody: string;
  longTitle: string;
  longBody: string;
  openWorkstation: string;
  emailMe: string;
  detailNote: string;
};

export const doingUi: Record<Lang, DoingUi> = {
  en: {
    kicker: "What I'm doing",
    headlineA: "I build and operate Linux services,",
    headlineB: "automations and AI integrations.",
    lead: "Six real projects, each in a few sentences: what it does, what went wrong and how I know it works. I build with AI tools. What gets built and what counts as proof are my decisions.",
    contact: "Get in touch",
    seeProjects: "See the projects",
    pdf: "One-page PDF",
    pdfHref: "/juri-buora-one-pager.pdf",
    plainA: "Not in tech?",
    plainLink: "Read it in plain words",
    plainB: ", in English or Italian.",
    teamGets: "What a team gets",
    fullStory: "The full story",
    counted: "Where the numbers come from",
    fitKicker: "Where I fit",
    fitTitle: "A foot in the door.",
    fitBody: "I’m looking for my first job in IT: security, automation, or building and fixing software with the help of AI. Remotely, in the Ferrara area, or abroad for the right job. Running things at home isn’t the same as running them for a company, and I know that. What I can show you is what I’ve built, how I check it, and what I do when it breaks.",
    longTitle: "Want the long version?",
    longBody: "The workstation page has every project, including the ones I switched off and why. I’m also happy to show you any of it live.",
    openWorkstation: "Open the workstation",
    emailMe: "Email me",
    detailNote: "",
  },
  it: {
    kicker: "Cosa sto facendo",
    headlineA: "Costruisco e gestisco servizi Linux,",
    headlineB: "automazioni e integrazioni AI.",
    lead: "Sei progetti veri, ciascuno in poche frasi: cosa fa, cosa è andato storto e come so che funziona. Costruisco con strumenti AI. Cosa costruire e cosa conta come prova lo decido io.",
    contact: "Scrivimi",
    seeProjects: "Vedi i progetti",
    pdf: "PDF di una pagina",
    pdfHref: "/juri-buora-one-pager-it.pdf",
    plainA: "Non sei del settore?",
    plainLink: "Leggilo in parole semplici",
    plainB: ".",
    teamGets: "Cosa ottiene un team",
    fullStory: "La storia completa",
    counted: "Da dove vengono i numeri",
    fitKicker: "Dove posso essere utile",
    fitTitle: "Un piede dentro.",
    fitBody: "Cerco il mio primo lavoro nell’IT: sicurezza, automazione, oppure costruire e sistemare software con l’aiuto dell’AI. Da remoto, nella zona di Ferrara, o all’estero per il lavoro giusto. Far funzionare le cose a casa non è come farlo per un’azienda, e lo so. Quello che posso mostrarti è cosa ho costruito, come lo controllo, e cosa faccio quando si rompe.",
    longTitle: "Vuoi la versione lunga?",
    longBody: "La pagina della workstation contiene tutti i progetti, compresi quelli che ho spento e il perché. Te li mostro volentieri anche dal vivo.",
    openWorkstation: "Apri la workstation",
    emailMe: "Scrivimi",
    detailNote: "Le pagine dei progetti sono in inglese; cinque casi studio hanno anche la versione italiana.",
  },
};

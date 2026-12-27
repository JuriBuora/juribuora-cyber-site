import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import type { Lang } from "@/data/plain";

/**
 * The pictures beside each chapter of /what-im-doing. Every one carries a
 * visible caption saying whether it is an illustration, a paraphrase, or real
 * data, in both languages; a test counts those captions.
 */
type State = "ok" | "warn" | "fix";

const text = {
  en: {
    illustrative: "Illustrative example",
    report: {
      aria: "Example of a health check for a service, with five questions and their answers",
      title: "Is it all right?",
      rows: [
        ["Is it running?", "ok", "The service is active"],
        ["Is it alive?", "ok", "Last sign of life: a minute ago"],
        ["Is it the right version?", "ok", "Files match my originals"],
        ["Does it need the laptop?", "warn", "For a few jobs, still yes"],
        ["Is the backup recent?", "fix", "Nobody has looked in a while"],
      ] as [string, State, string][],
      state: { ok: "Good", warn: "Improve", fix: "Fix first" },
    },
    shapes: {
      aria: "Four of the 35 ways things break, from my checklist",
      title: "4 of the 35 ways things break",
      rows: [
        ["Two programs, one job", "The same person gets “good morning” twice"],
        ["It says “done”, and it isn't", "The command reports success, nothing changed"],
        ["Inside talk gets outside", "An error message lands in a customer's chat"],
        ["A backup nobody has tried", "The copy is there, but does it open?"],
      ],
      done: "what prevents it, and how I checked",
      caption: "From my real list, in simpler words",
    },
    pipeline: {
      aria: "Example: from chat to calendar in four steps, understand, check, write, read back.",
      steps: ["Understand", "Check", "Write", "Read back"],
      caught: "Questions before anything is written",
      stops: ["Are these people in the chat?", "Was that day really mentioned?", "Did anyone say no?"],
      caption: "Example, not a real conversation",
    },
    funnel: {
      aria: "Example of four questions about a recording, from is it running to does it play to the end",
      title: "Four questions, from easy to useful",
      rows: ["Is the recorder switched on?", "Is the file getting longer?", "Does the video open?", "Does it play to the last picture?"],
      caption: "Example, not a live display",
    },
    rebind: {
      aria: "Example: the home asks, I answer or not, and what happens then",
      steps: [
        ["1. It asks", "“It’s 17 degrees. Shall I turn on the heating?”"],
        ["2. I answer, or not", "Yes, no, or 15 minutes of silence."],
        ["3. Silence means no", "Nothing is switched on, and it doesn’t ask again and again."],
      ],
      caption: "Example with an invented message",
    },
    deliverables: {
      aria: "Five client deliverables: four shipped or delivered, the migration itself paused",
      title: "Deliverables",
      rows: [
        ["Farm website", "Online, code is public", "Shipped"],
        ["Database analysis", "Two legacy databases, on copies", "Delivered"],
        ["Migration report", "37 sections, costed options", "Delivered"],
        ["Timesheet workbook", "10 sheets, formulas locked", "Delivered"],
        ["Database migration", "Waiting for the client's review", "Paused"],
      ],
      caption: "Real deliverables and their status",
    },
  },
  it: {
    illustrative: "Esempio illustrativo",
    report: {
      aria: "Esempio di controllo di un servizio, con cinque domande e le risposte",
      title: "Va tutto bene?",
      rows: [
        ["È acceso?", "ok", "Il servizio è attivo"],
        ["È vivo?", "ok", "Ultimo segno di vita: un minuto fa"],
        ["È la versione giusta?", "ok", "I file sono uguali ai miei originali"],
        ["Gli serve il portatile?", "warn", "Per qualche lavoro ancora sì"],
        ["Il backup è recente?", "fix", "Nessuno guarda da un po’"],
      ] as [string, State, string][],
      state: { ok: "Bene", warn: "Da migliorare", fix: "Da sistemare subito" },
    },
    shapes: {
      aria: "Quattro dei 35 modi in cui le cose si rompono, dal mio elenco",
      title: "4 dei 35 modi in cui le cose si rompono",
      rows: [
        ["Due programmi, un solo compito", "La stessa persona riceve due «buongiorno»"],
        ["Dice «fatto», e non è vero", "Il comando segnala successo, niente è cambiato"],
        ["Le cose interne finiscono fuori", "Un messaggio d’errore arriva nella chat di un cliente"],
        ["Un backup mai provato", "La copia c’è, ma si apre?"],
      ],
      done: "cosa lo impedisce, e come l’ho controllato",
      caption: "Dal mio elenco vero, in parole più semplici",
    },
    pipeline: {
      aria: "Esempio: dalla chat al calendario in quattro passi, capire, controllare, scrivere, rileggere.",
      steps: ["Capisci", "Controlla", "Scrivi", "Rileggi"],
      caught: "Domande prima di scrivere qualcosa",
      stops: ["Queste persone sono nella chat?", "Quel giorno è stato davvero nominato?", "Qualcuno ha detto di no?"],
      caption: "Esempio, non una conversazione vera",
    },
    funnel: {
      aria: "Esempio di quattro domande su una registrazione, da è acceso a si vede fino in fondo",
      title: "Quattro domande, dalla facile all’utile",
      rows: ["Il registratore è acceso?", "Il file si allunga?", "Il video si apre?", "Si vede fino all’ultima immagine?"],
      caption: "Esempio, non uno schermo dal vivo",
    },
    rebind: {
      aria: "Esempio: la casa chiede, io rispondo o no, e cosa succede dopo",
      steps: [
        ["1. Chiede", "«Ci sono 17 gradi. Accendo il riscaldamento?»"],
        ["2. Rispondo, oppure no", "Sì, no, o 15 minuti di silenzio."],
        ["3. Il silenzio vuol dire no", "Non si accende niente, e non continua a chiedere."],
      ],
      caption: "Esempio con un messaggio inventato",
    },
    deliverables: {
      aria: "Cinque consegne per clienti: quattro pubblicate o consegnate, la migrazione in pausa",
      title: "Consegne",
      rows: [
        ["Sito dell’azienda agricola", "Online, codice pubblico", "Pubblicato"],
        ["Analisi dei database", "Due vecchi database, su copie", "Consegnata"],
        ["Rapporto di migrazione", "37 sezioni, opzioni con i costi", "Consegnato"],
        ["Foglio ore", "10 fogli, formule protette", "Consegnato"],
        ["Migrazione del database", "In attesa della revisione del cliente", "In pausa"],
      ],
      caption: "Consegne reali e il loro stato",
    },
  },
} as const;

type Props = { lang: Lang };

const frame = "rounded-3xl border border-border bg-card p-5 sm:p-6";
const label = "font-mono text-xs uppercase tracking-widest text-muted-foreground";
const Caption = ({ children }: { children: string }) => (
  <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{children}</p>
);

const stateStyle: Record<State, string> = {
  ok: "bg-primary/15 text-primary",
  warn: "bg-secondary text-secondary-foreground",
  fix: "bg-destructive/15 text-red-700 dark:text-red-300",
};

/* A service health check */
export const ReportMock = ({ lang }: Props) => {
  const t = text[lang].report;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <p className={label}>{t.title}</p>
        <ul className="mt-4 divide-y divide-border">
          {t.rows.map(([name, state, note]) => (
            <li key={name} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-card-foreground">{name}</p>
                <p className="text-xs text-muted-foreground">{note}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] ${stateStyle[state]}`}>
                {t.state[state]}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Caption>{text[lang].illustrative}</Caption>
    </figure>
  );
};

/* Foresight: real catalogue rows */
export const ShapesMock = ({ lang }: Props) => {
  const t = text[lang].shapes;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <p className={label}>{t.title}</p>
        <ul className="mt-4 space-y-3">
          {t.rows.map(([name, example]) => (
            <li key={name} className="rounded-2xl bg-background p-3">
              <p className="text-sm font-medium text-card-foreground">{name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{example}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                <Check className="h-3 w-3" aria-hidden="true" /> {t.done}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <Caption>{t.caption}</Caption>
    </figure>
  );
};

/* Safe messaging: the pipeline and what it stops */
export const PipelineMock = ({ lang }: Props) => {
  const t = text[lang].pipeline;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {t.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span
                className={
                  "rounded-full border px-3 py-1.5 " +
                  (i === 1 ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-foreground")
                }
              >
                {step}
              </span>
              {i < t.steps.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <p className={`mt-5 ${label}`}>{t.caught}</p>
        <ul className="mt-3 space-y-2">
          {t.stops.map((s) => (
            <li key={s} className="flex items-center gap-2 rounded-2xl bg-background p-3 text-sm text-card-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </div>
      <Caption>{t.caption}</Caption>
    </figure>
  );
};

/* Recordings: four questions */
export const FunnelMock = ({ lang }: Props) => {
  const t = text[lang].funnel;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <p className={label}>{t.title}</p>
        <ul className="mt-4 space-y-3">
          {t.rows.map((row, i) => (
            <li key={row} className="flex items-center gap-3 rounded-2xl bg-background p-3 text-sm text-card-foreground">
              <span className="font-mono text-primary" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{row}
            </li>
          ))}
        </ul>
      </div>
      <Caption>{t.caption}</Caption>
    </figure>
  );
};

/* The home asks first */
export const RebindMock = ({ lang }: Props) => {
  const t = text[lang].rebind;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <ol className="space-y-3">
          {t.steps.map(([title, body], i) => (
            <li
              key={title}
              className={"rounded-2xl p-3 " + (i === 1 ? "border border-primary/30 bg-primary/5" : "bg-background")}
            >
              <p className="flex items-center gap-2 text-sm font-medium text-card-foreground">
                {i === 1 && <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />}
                {title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </div>
      <Caption>{t.caption}</Caption>
    </figure>
  );
};

/* Client work: real deliverables and where each stands */
export const DeliverablesMock = ({ lang }: Props) => {
  const t = text[lang].deliverables;
  return (
    <figure>
      <div className={frame} role="img" aria-label={t.aria}>
        <p className={label}>{t.title}</p>
        <ul className="mt-4 divide-y divide-border">
          {t.rows.map(([name, note, state], i) => (
            <li key={name} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-card-foreground">{name}</p>
                <p className="text-xs text-muted-foreground">{note}</p>
              </div>
              <span
                className={
                  "shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] " +
                  (i < t.rows.length - 1 ? "bg-primary/15 text-primary" : "bg-secondary text-secondary-foreground")
                }
              >
                {state}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Caption>{t.caption}</Caption>
    </figure>
  );
};

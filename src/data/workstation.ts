/**
 * Content for /workstation. Every number here was read from a real repository
 * on `asOf`; the `source` string says how to reproduce it. Nothing in this
 * file may name a private contact, host, account, or credential — the scrub
 * test in workstation.test.ts enforces that.
 */

export const asOf = "27 Dec 2026";

export type Stat = {
  value: string;
  label: string;
  source: string;
};

export const stats: Stat[] = [
  {
    value: "2,705",
    label: "saved changes (commits) in 26 weeks",
    source: "git log HEAD counted by day written, private workstation repo, 28 Jun – 26 Dec 2026; a few percent are automatic daily tidy-ups",
  },
  {
    value: "35",
    label: "ways things break, on my checklist",
    source: "numbered rows in the foresight skill catalogue",
  },
  {
    value: "100+",
    label: "written recipes my AI assistants can follow",
    source: "folders in the shared skills library (own work plus vetted third-party)",
  },
  {
    value: "22",
    label: "extensions I added to my assistant",
    source: "custom plugin folders in the gateway's user plugin directory",
  },
  {
    value: "1,000",
    label: "handover notes, so work can stop and go on",
    source: "1,005 Markdown notes at the top of the workstation repo's handoff/ folder",
  },
];

/** Weekly commit counts in the workstation repo, ISO weeks 26–52 of 2026 (week 52 up to Saturday 26 December). */
export const weeklyCommits: { week: string; commits: number }[] = [
  { week: "W26", commits: 5 },
  { week: "W27", commits: 192 },
  { week: "W28", commits: 59 },
  { week: "W29", commits: 125 },
  { week: "W30", commits: 130 },
  { week: "W31", commits: 139 },
  { week: "W32", commits: 136 },
  { week: "W33", commits: 143 },
  { week: "W34", commits: 159 },
  { week: "W35", commits: 40 },
  { week: "W36", commits: 4 },
  { week: "W37", commits: 16 },
  { week: "W38", commits: 80 },
  { week: "W39", commits: 180 },
  { week: "W40", commits: 194 },
  { week: "W41", commits: 59 },
  { week: "W42", commits: 64 },
  { week: "W43", commits: 209 },
  { week: "W44", commits: 155 },
  { week: "W45", commits: 100 },
  { week: "W46", commits: 127 },
  { week: "W47", commits: 71 },
  { week: "W48", commits: 152 },
  { week: "W49", commits: 69 },
  { week: "W50", commits: 7 },
  { week: "W51", commits: 4 },
  { week: "W52", commits: 86 },
];

export const weeklyCommitsTotal = 2705;

export type Layer = {
  name: string;
  note: string;
  items: string[];
  tone: "plain" | "guard";
};

/** Top to bottom: what a request touches on its way through. */
export const architecture: Layer[] = [
  {
    name: "Interfaces",
    note: "Where I talk to it",
    items: ["Telegram", "Claude Code", "Codex", "Terminal"],
    tone: "plain",
  },
  {
    name: "The assistant",
    note: "The assistant itself, on a small server that's always on",
    items: ["Hermes Agent by Nous Research", "My own extensions", "Scheduled jobs"],
    tone: "plain",
  },
  {
    name: "Models",
    note: "The AI: some at home, some from outside companies",
    items: ["Ollama", "LM Studio", "Claude", "GPT"],
    tone: "plain",
  },
  {
    name: "Guardrails",
    note: "What it can't do, even if it wants to",
    items: ["Foresight gate", "Outbound content filter", "Approval queues", "Hard-stop boundary"],
    tone: "guard",
  },
  {
    name: "Memory and state",
    note: "What it writes down, because it forgets",
    items: ["Git everywhere", "Handoff notes", "Skills library", "Append-only history"],
    tone: "plain",
  },
];

export type CaseStudy = {
  id: string;
  /** Deep-dive page under /workstation/<slug>. */
  slug: string;
  kicker: string;
  title: string;
  problem: string;
  lesson: string;
  skills: string[];
  link?: { label: string; to: string; external?: boolean };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "foresight",
    slug: "foresight",
    kicker: "Release gate",
    title: "A checklist for everything that could go wrong",
    problem:
      "My assistant answers WhatsApp messages to real people. In two days it made about a dozen mistakes. It said good morning twice, it sent somebody technical details about itself, and it forgot a whole group chat. I only noticed by reading what people had already received.",
    lesson:
      "If a mistake would reach a person, make it impossible. Telling the machine to be careful isn't enough.",
    skills: ["Risk analysis", "Change control", "Defence in depth", "Verification design"],
  },
  {
    id: "fork",
    slug: "hermes-gateway",
    kicker: "Maintenance",
    title: "Catching up on 17,898 missed updates",
    problem:
      "My assistant is my own copy of an open-source program. The original kept getting better, and my copy didn't. Nothing warned me. When I wanted to add one small repair, I was 17,898 changes behind.",
    lesson:
      "A copy goes out of date without a sound. Look often, while the gap is still small.",
    skills: ["Git at scale", "Release engineering", "Rollback planning", "Incident learning"],
  },
  {
    id: "ubuntu",
    slug: "hermes-ubuntu",
    kicker: "Linux operations",
    title: "Moving my assistant to a server that never sleeps",
    problem: "My assistant lived on my laptop. When I closed the lid, it was asleep in a rucksack. I moved it to a small Linux computer that's always on, and had to find everything it had quietly relied on.",
    lesson: "Ask three questions, not one. Is it running? Is it alive? Is it the version I think it is?",
    skills: ["Linux", "systemd", "Dependency handling", "Runtime verification"],
  },
  {
    id: "webcheckup",
    slug: "webcheckup",
    kicker: "Product",
    title: "WebCheckup: a check-up for small business websites",
    problem:
      "Many small businesses don't know what a visitor sees on their website: a browser warning, say, or a page that's tiny on a phone. I look from the outside, like a customer would, and never try to break in. I wanted to find out if anybody would pay for that.",
    lesson:
      "If you write to a stranger, only say what they can check for themselves.",
    skills: ["Web security basics", "Product thinking", "Responsible outreach", "Bilingual copy"],
    link: { label: "Public site repository", to: "https://github.com/JuriBuora/webcheckup-online", external: true },
  },
  {
    id: "continuity",
    slug: "continuity",
    kicker: "Handover notes",
    title: "Stopping at any moment without losing the thread",
    problem:
      "I work with several AI assistants, and each one forgets everything at the end. Half-finished jobs were lying around all over the place. Now every bigger job ends with a note, like a nurse's at the end of a shift.",
    lesson:
      "If undoing is easy, you don't have to ask before every step.",
    skills: ["Git workflow", "Documentation", "Process design", "Operational hygiene"],
  },
];

export const proves = [
  {
    title: "Security judgement",
    body: "I ask what can go wrong before I build, and I put the lock on the door people really use.",
  },
  {
    title: "Operational discipline",
    body: "Everything's recorded, everything can be undone, and I check what's really running, not what the settings say.",
  },
  {
    title: "Fluent with AI tooling",
    body: "I know what AI models are good at, what they're bad at, and I count how often.",
  },
];

export const honestScope = [
  "I build with AI coding tools (Claude Code and Codex). They write much of the code. I decide what gets built, what it may not do, and when it's good enough.",
  "I do this alone, at home, in my free time. I use some of it every day, but it isn't the same as running systems for a company.",
  "Most of the code is private, because my personal data is in it. If you'd like to see where the numbers come from, I'll show you live.",
  "What you can open today: this site, the WebCheckup site, a farm's website, and my practice project for writing security alerts.",
];

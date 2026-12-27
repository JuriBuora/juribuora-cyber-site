import { jekyllSnapshot } from "./jekyllSnapshot.generated";
/**
 * Deep-dive project pages for /workstation/:slug.
 *
 * Facts come from the workstation's own decision records, handoffs and git
 * history (private repositories), read on 1 Oct 2026. Nothing here may name a
 * private contact, host, account or credential; src/data/workstation.test.ts
 * runs the scrub rules over this file.
 */

export type ProjectStatus = "active" | "evaluating" | "paused" | "retired" | "rejected";

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  period: string;
  tagline: string;
  why: string[];
  what: string[];
  decisions: string[];
  /** Heading is chosen from status: "Where it stands" or "Why I stopped". */
  outcome: string[];
  learned: string;
  evidence: string[];
  tags: string[];
  /** Retired projects: how it could be brought back. */
  restore?: string;
  link?: { label: string; href: string; external?: boolean };
  /** Related posts on this site. */
  reading?: { label: string; to: string }[];
  related?: string[];
};

export const statusLabel: Record<ProjectStatus, string> = {
  active: "Active",
  evaluating: "Evaluating",
  paused: "Paused",
  retired: "Retired",
  rejected: "Rejected",
};

export const projects: Project[] = [
  {
  "slug": "hermes-ubuntu",
  name: "Moving my AI assistant to a server that never sleeps",
  "status": "active",
  "period": "Oct 2026 – now",
  tagline: "Hermes, my personal AI assistant, lived on my laptop and slept whenever the laptop did. I moved it to a small Linux server at home.",
  why: [
    "I write to Hermes from my phone, and it looks things up, keeps my calendar and does small jobs. That worked until I closed the laptop lid. An assistant that's asleep in a rucksack isn't much help.",
  ],
  what: [
    "I moved it to a small computer running Ubuntu Linux that's always on. Linux starts it when the machine boots and starts it again if it crashes.",
    "Hermes is a free, open-source program by Nous Research. I didn't write it. I moved it, adapted it, added my own extensions, and I keep it running.",
    "A few things only work on the Mac, such as shutting down the Mac. Each of those has its own route, and if the Mac is off, Hermes says so.",
  ],
  decisions: [
    "Three questions instead of one. Is the program running? Has it given a sign of life lately? Are the installed files really the version I think they are?",
    "Whatever still needs the laptop or an outside company is written down, so it can't surprise me later.",
  ],
  outcome: [
    "On 25 November 2026 all three answers were yes: the service was running, its last sign of life was fresh, and the files I picked out matched my originals.",
    "On 26 December I moved it to the new major version. The original program was 53,810 changes ahead of my copy. I rehearsed the update next to the running version, fixed three faults it had caused, and then switched over in 15 seconds.",
    "I haven't measured how many hours a month it's available, so I don't quote a percentage.",
  ],
  learned: "You only find out what a program depends on when you move it.",
  evidence: [
    "My notes from the check on 25 November and from the update on 26 December, and the case study linked below.",
  ],
  "tags": [
    "Ubuntu",
    "systemd",
    "Python",
    "Service operations"
  ],
  "related": [
    "hermes-gateway",
    "conversation-calendar"
  ],
  "reading": [
    {
      "label": "Case study · English / Italiano",
      "to": "/portfolio/12"
    }
  ]
},
  {
  "slug": "conversation-calendar",
  name: "Turning chats into calendar events",
  "status": "active",
  "period": "Reviewed 25 Nov 2026",
  tagline: "Someone writes “dinner on Thursday?”, someone else “make it 8”. My assistant works out the appointment, checks itself and writes it down.",
  why: [
    "Most of my appointments are made in a chat, and then nobody writes them down. AI is good at understanding a chat. It's also good at being wrong with great conviction, and a wrong calendar entry is worse than none.",
  ],
  what: [
    "The AI reads the last 40 messages at most, once the chat has been quiet for 15 minutes, and makes a suggestion: what, when, with whom.",
    "Ordinary code then checks it. Are those people really in the chat? Was that day really mentioned, and that time? Did anyone say no?",
    "After writing the event, it reads it back from the calendar and compares.",
  ],
  decisions: [
    "Every event has a fixed number worked out from its contents. If the connection breaks and it tries again, I don't get two dinners.",
    "It can only write to one calendar, its own, and it never deletes. Old appointments are marked as out of date.",
    "Known flaw: if it crashes at exactly the wrong moment, I may get the same notification twice.",
  ],
  outcome: [
    "On 15 November 2026 it wrote a real appointment, found it exactly once when reading back, and the confirmation went out to my phone.",
    "On 25 November it got 15 out of 15 invented chats right. Real chats are messier, so I still look through that calendar myself.",
  ],
  learned: "Let the AI do the understanding, and let boring code have the last word.",
  evidence: [
    "The record of that real request, and the test results. I don't publish real messages or events.",
  ],
  "tags": [
    "Python",
    "Google Calendar API",
    "Validation",
    "Retry state"
  ],
  "related": [
    "messaging-assistant",
    "hermes-ubuntu"
  ],
  "reading": [
    {
      "label": "Case study · English / Italiano",
      "to": "/portfolio/13"
    }
  ]
},
  {
  "slug": "video-reliability",
  name: "Proving that my recordings can be played",
  "status": "active",
  "period": "Reviewed 25 Nov 2026",
  tagline: "A home server records a few security cameras. Every hour it plays its own recordings, so I don't discover a broken file on the day I need it.",
  why: [
    "You only look at a security recording when something's happened. That's a bad moment to find out that the file won't open.",
  ],
  what: [
    "The recorder reports how far it has got. If that number stops moving, it's restarted, even if the program still claims to be running.",
    "Every hour a second program takes a recent recording from each camera and plays it from the first picture to the last.",
  ],
  decisions: [
    "Recorder and checker are separate programs, so one can't cover for the other.",
    "“Broken” and “the check didn't finish” are two different answers. I'm only told about the second if it happens twice in a row.",
    "I describe how it works, but not where the cameras are or how to reach them.",
  ],
  outcome: [
    "On 25 November 2026 the files for every camera were growing, and the latest check had played its recordings to the end.",
    "That's a spot check of recent recordings, not of the whole archive.",
  ],
  learned: "The light on the machine tells you that the machine is on. If you want to know whether the coffee's good, you've got to drink it.",
  evidence: [
    "The results of the hourly checks, and my notes from 25 November.",
  ],
  "tags": [
    "FFmpeg",
    "Python",
    "Process supervision",
    "Output integrity"
  ],
  "related": [
    "foresight"
  ],
  "reading": [
    {
      "label": "Case study · English / Italiano",
      "to": "/portfolio/14"
    }
  ]
},
  {
  "slug": "workstation-on-demand",
  name: "Waking my laptop only when it's needed",
  "status": "evaluating",
  "period": "Reviewed 25 Nov 2026",
  tagline: "My server is always on but weak. My laptop is strong but asleep. This is the doorbell between them, with house rules.",
  why: [
    "For heavy work, such as running an AI model of my own, the server needs the laptop. One morning a job failed with “connection failed”. The connection was fine. The laptop had gone to sleep, and nobody had knocked.",
  ],
  what: [
    "One shared bell for all programs: one caller at a time, a 30-second pause between attempts, three attempts an hour at most for everyone together, and an off switch.",
    "If the laptop's awake anyway, it doesn't ring. If I only ask how a job is doing, it doesn't ring either.",
  ],
  decisions: [
    "The error message says what it means for me: the laptop couldn't be woken, no job was started, you can safely try again.",
    "If nobody knows whether the laptop was really asleep, the record says “unknown”. “Woken successfully” would look better, but it'd be a guess.",
  ],
  outcome: [
    "On 15 November 2026 I sent the laptop to sleep by hand, had it woken, and it produced a usable piece of speech.",
    "What I haven't yet seen in one piece: laptop asleep, job arrives, bell rings, job gets done, all without me. So the status is still “evaluating”.",
  ],
  learned: "Waking a computer takes one line. Taking turns, giving up in time and saying clearly what did not happen is the rest of the program.",
  evidence: [
    "The record of every attempt, and a small diary of when the laptop slept.",
  ],
  "tags": [
    "Python",
    "macOS",
    "Coordination",
    "Timeouts"
  ],
  "related": [
    "hermes-ubuntu",
    "climate-automation"
  ],
  "reading": [
    {
      "label": "Case study · English / Italiano",
      "to": "/portfolio/15"
    }
  ]
},
  {
  "slug": "climate-automation",
  name: "A smart home that asks before it turns on the heating",
  "status": "active",
  "period": "Reviewed 25 Nov 2026",
  tagline: "It may switch off by itself. To switch on, it sends a question to my phone. No answer means no.",
  why: [
    "An early version checked every five minutes whether everything was as planned. I switched a unit off by hand, and five minutes later it was back on. That way it heated for about four hours for nobody.",
  ],
  what: [
    "Two air-conditioning units, which also do the heating, are controlled by Home Assistant, a free program for smart homes. Before one goes on, I get a message with yes and no.",
    "Once a week I get a report of how long each unit was heating or cooling.",
  ],
  decisions: [
    "No answer within 15 minutes means no. Each question can be answered once, and only by me.",
    "Six hours in heating mode isn't the same as electricity used. The report keeps the two apart and says “estimate” where it's one.",
    "A missing hour isn't zero hours. The report says how much is missing. Otherwise the week with the most faults would look like the cheapest.",
  ],
  outcome: [
    "By 25 November 2026, two weekly reports had been sent, and unanswered questions expired after 15 minutes as they should.",
    "Not yet checked properly at that point: standing next to the unit after my yes and feeling whether it gets warm.",
  ],
  learned: "With any automatic system I now ask what it does if I don't answer. This one leaves me in peace.",
  evidence: [
    "The record of the reports sent, and the case study linked below.",
  ],
  "tags": [
    "Home Assistant",
    "Python",
    "Approvals",
    "Data coverage"
  ],
  "related": [
    "workstation-on-demand",
    "home-climate"
  ],
  "reading": [
    {
      "label": "Case study · English / Italiano",
      "to": "/portfolio/16"
    }
  ]
},
  /* ───────────── built and running ───────────── */
  {
    slug: "ai-workstation",
    name: "My AI workstation",
    status: "active",
    period: "Jun 2026 – now",
    tagline: "A laptop and a small server where AI models work for me: some run at home for free, some are paid services, and all of them leave notes.",
    why: [
      "I wanted AI to help with everything I do, without sending everything to an outside company and without paying top prices for simple jobs.",
      "So simple jobs should stay at home on my own machines, and only difficult ones should go to a paid model.",
    ],
    what: [
      "A dispatcher that decides which AI model gets a job. Some models run on my own computer (through Ollama and LM Studio), others are services such as Claude and Codex.",
      "A set of written rules, instructions and handover notes, so any assistant can pick up a job where another one left it.",
      "One shared memory for all of them.",
    ],
    decisions: [
      "The rules for when to use a paid model had been written down twice, in different words. Now they're in one place.",
      "Models are chosen by giving them real work, not by reputation. Several were dismissed that way. You'll find them in the graveyard.",
      "An early second copy of the whole system was merged and deleted, after a search had shown that nothing was using it.",
    ],
    outcome: [
      "In daily use. Between 28 June and 26 December 2026 I saved 2,705 changes, and there are about 1,000 handover notes.",
      "I don't run after every new model. I only change something when I've measured a problem.",
    ],
    learned: "The models are the easy part. The hard part is having one place for the rules and one for the memory, and being willing to delete things.",
    evidence: [
      "git history of the private workstation repository",
      "routing and architecture documents, with dated resolution notes",
    ],
    tags: ["Orchestration", "Local LLMs", "Documentation", "Governance"],
    related: ["hermes-gateway", "continuity", "ai-os-scaffold", "ds4"],
  },
  {
    slug: "hermes-gateway",
    name: "Hermes, my personal AI assistant",
    status: "active",
    period: "2026 – now",
    tagline: "An assistant I can write to from my phone, running on my own hardware. The program is open source; the extras are mine.",
    why: [
      "I wanted to be able to say what I need in plain words, in a chat, when I'm not at my desk.",
      "I chose Hermes Agent by Nous Research, which is open source, and made my own copy of it (a “fork”), so that I could add what I needed and set my own safety rules.",
    ],
    what: [
      "The program runs at home and I reach it through chat apps, a control page and the command line.",
      "By December 2026 I'd added 22 extensions. With one I can switch the AI model in plain words, and it switches back by itself after the time I've given. Another passes a job on to Claude or Codex and sends me the result.",
      "The assistant can only suggest passing on a job. It starts when I send back a short code.",
      "It may read my personal documents when I ask it to. Before it changes anything in one, I see exactly what will be different and have to agree.",
    ],
    decisions: [
      "I tested free models running at home first. The old one scored 70 out of 100, sometimes pretended to look something up, and never managed to make a PDF. Another one replaced it.",
      "When the assistant says it has repaired itself, a separate program checks.",
      "Updates follow a written recipe, because one of them nearly broke the voice function.",
    ],
    outcome: [
      "My copy had quietly fallen 17,898 changes behind the original. Catching up meant moving 78 of my changes over by hand and adding 31 more from the version that was actually running.",
      "After that 100 automatic tests failed. Comparing them with the untouched original showed that 97 were failing there too, and 3 were my fault. I fixed those three.",
      "Finished on 22 September 2026. The next update went live the same way a week later.",
    ],
    learned: "A copy goes out of date without a sound. I now look at the distance every time I'm there anyway, while it's still small.",
    evidence: [
      "The change history of my copy, and my notes on the switch-over.",
      "The model comparison from 13 July 2026.",
    ],
    tags: ["Agents", "Plugins", "Release engineering", "Open source"],
    related: ["foresight", "supervisor", "qwen-lane"],
  },
  {
    slug: "messaging-assistant",
    name: "An assistant that answers on WhatsApp",
    status: "active",
    period: "Aug 2026 – now",
    tagline: "It answers routine messages for me. A sent message can't be taken back, so the important checks happen in the last second before sending.",
    why: [
      "I wanted help with routine messages while I'm busy. The people it answers know about it.",
      "With a real person at the other end, “sorry, that was the computer” isn't good enough. So the checks sit at the door, right before a message leaves.",
    ],
    what: [
      "An AI model writes the answer. A filter then refuses bad ones, and a second step tidies up the ones that are good but too long or oddly formatted.",
      "I can switch it on and off for each chat, or give it a mood for the evening that wears off by itself.",
      "For questions about my plans it looks at the calendar, rather than working out by itself what day it is.",
      "I test it with 123 situations, three times each, without anything being sent.",
    ],
    decisions: [
      "Asking the AI nicely only gets you so far. Every mistake that came back became a fixed rule in the filter.",
      "It has no access to passwords here, because the person giving orders in a chat could be anyone.",
      "I made its instructions shorter, from 61,923 to 28,790 characters, and it stopped sounding so much like a customer service desk.",
      "If the main AI model is down, a smaller one at home takes over. In September I'd switched that off, after it answered a remark about the rain with “Good morning”. Since 30 September it's back, behind the same filter.",
      "It can only answer somebody who has just written. The permission is good for one answer and five minutes.",
    ],
    outcome: [
      "It's running. Two nights of testing found a long list of faults. My favourite: it once sent 1,178 characters of its own thinking instead of the answer. Each fault is now a rule with a test.",
      "For a whole day I'd been polishing the wording when the real cause was a weak model. A better one fixed more than all my sentences.",
    ],
    learned: "Test it again and again, check the test too, and put the important rules where the AI can't argue with them.",
    evidence: [
      "My list of faults from 25 and 26 September 2026.",
      "Three posts on this site, linked below.",
    ],
    tags: ["LLM safety", "Egress filtering", "Adversarial testing", "Capability-based authorisation"],
    reading: [
      { label: "Red-teaming my own chatbot (day 200)", to: "/blog/200" },
      { label: "A reply is a capability, not a suggestion (day 206)", to: "/blog/206" },
      { label: "Lab 17: asking a chatbot the same question 200 times", to: "/lab/17" },
    ],
    related: ["foresight", "hermes-gateway"],
  },
  {
    slug: "foresight",
    name: "Foresight: asking what could go wrong, before it does",
    status: "active",
    period: "Aug 2026 – now",
    tagline: "A list of 35 ways things break, and a program that stops me if I try to finish without checking the ones that apply.",
    why: [
      "A WhatsApp auto-reply assistant I run produced about a dozen defects over two days: a duplicated greeting, internal model details sent to a contact, assistant-sounding replies where a person was expected, a group chat silently skipped.",
      "Every defect was found by reading what real people had already received. I wanted to find the same failures at my desk instead.",
    ],
    what: [
      "A list of 35 kinds of failure I keep meeting. Each has an example, marked as real or invented, and a way to notice it.",
      "For every risky change, a card: what could go wrong here, what prevents it, and the result of the check.",
      "If I change the code after the check, the program notices and the check no longer counts.",
      "If I try to finish without a card on something delicate, such as passwords, messages to people or anything that runs by itself, it stops me once.",
    ],
    decisions: [
      "Small changes aren't safe changes. One word can switch off a protection.",
      "A rule in an instruction is a request. In six tries, the AI kept to one of my rules five times. So the important rules are also in a separate filter that checks every message.",
      "Nobody is ever a test subject without knowing it.",
    ],
    outcome: [
      "I use it for every change that could reach a person or something outside. It has also found mistakes in itself, which was embarrassing and useful.",
    ],
    learned: "Telling a machine to be careful is a hint. Making it impossible is a control.",
    evidence: [
      "the skill and its worked example in a private, version-controlled skills repository",
      "the 35-row catalogue; failure counts from repeated trials",
    ],
    tags: ["Risk analysis", "Change control", "Verification", "Defence in depth"],
    related: ["messaging-assistant", "hermes-gateway", "supervisor", "continuity"],
  },
  {
    slug: "supervisor",
    name: "Supervisor: a boss for my AI (retired)",
    status: "retired",
    period: "Jul 2026 – 3 Aug 2026 (switched off on purpose)",
    tagline: "A program that made an AI assistant prove its work and ask before anything risky. I ran it for 17 days, counted, and switched it off.",
    why: [
      "My assistant could say “done” without anybody checking. I wanted “done” to come with proof.",
      "I also wanted every delicate step to wait for my approval and to leave a record.",
    ],
    what: [
      "A program that kept a list of all jobs and the state each one was in, and which could only be reached from the same computer.",
      "Permissions for one job at a time, a record of everything that happened, and a queue for my approvals.",
      "The assistant's own “it worked” didn't count. A job needed evidence, and trying the same failed step again and again was refused.",
      "Eight test situations it had to pass, first with invented data and then for real.",
    ],
    decisions: [
      "It ran next to the old system and could be switched off at any time. Every new stage waited for my written yes.",
    ],
    outcome: [
      "It started on 18 July 2026. For the first two days it didn't work at all, and nobody noticed: one wrong folder setting made every real job crash at once.",
      "By 2 August it had taken on 41 jobs. 8 were completed. Three of those were tests and four were the same request again, which leaves two real, different jobs in 17 days. 25 failed, and I got a message about 24 of them. It was very good at telling me.",
      "On 3 August I switched it off on purpose. It isn't part of what I run today.",
      "Three of the four causes I found were repaired the same day. For example, ordinary chat was being treated as jobs.",
    ],
    restore: "The code and the records are still there. If I ever want something like it again, I'll design it from scratch.",
    learned: "At one point every safety check was green, and two real jobs had been done. Judge a boss by the finished work.",
    evidence: [
      "deactivation record and trial-database audit dated 3 Aug 2026",
      "stage C repair record dated 20 Jul 2026",
    ],
    tags: ["Automation security", "Audit trails", "State machines", "Measuring honestly"],
    related: ["qwen-night-shift", "foresight", "capability-integration"],
  },
  {
    slug: "capability-integration",
    name: "Rebuilding AI assistant features in 13 steps",
    status: "active",
    period: "Jul 2026",
    tagline: "I liked some features of well-known AI tools, so I built my own versions. Step by step, each one tested, and all of them switched off until I say so.",
    why: [
      "Other projects had things I wanted: permission checks before an action, breaking a big job into parts, a loop that writes code, tests it and repairs it, and a memory.",
      "I didn't want to copy their code. I wanted to understand each thing and prove it worked before it touched anything.",
    ],
    what: [
      "13 steps, from “what do we have now?” to a rehearsal of undoing everything.",
      "The new parts ran beside the old ones first, on the same jobs, so that I could compare.",
    ],
    decisions: [
      "Every feature has its own switch, and the switch starts at off.",
      "Most steps were reviewed by a second AI model that hadn't built them. It found real problems, for example a time limit that was only checked after the time had passed. I fixed those.",
    ],
    outcome: [
      "All 13 steps are finished. In the repair test it fixed all 15 faults that could be fixed. It also gave up honestly on the 3 that couldn't, and that's the number I like best.",
      "In 9 comparisons out of 9 it did at least as well as the old way. It still isn't the standard; that decision is mine and I haven't made it.",
    ],
    learned: "Write down what counts as success before you see the result. Afterwards it's too easy to be generous.",
    evidence: [
      "implementation index and per-phase acceptance records",
      "test runner results: 22 of 22",
    ],
    tags: ["Systems design", "Testing", "Code review", "Change management"],
    related: ["supervisor", "foresight"],
  },
  {
    slug: "nuntorium",
    name: "Nuntorium: my own iPhone app",
    status: "active",
    period: "Jun 2026 – now",
    tagline: "An iPhone app to give my AI assistants jobs, watch them work and say yes or no, without squinting at a laptop screen on a phone.",
    why: [
      "I kept controlling my laptop from my phone, with a tiny picture of a big screen. An app made for the job should be faster and safer.",
    ],
    what: [
      "Submit tasks, dictate with press-and-hold, and review an interpreted draft before it is sent.",
      "A command tab for reachability, provider health, recent runs, pending approvals and generated files.",
      "Live task detail from an event stream, with safe text previews of files a task produced.",
      "Local notifications when a task I am watching finishes.",
    ],
    decisions: [
      "Providers the laptop cannot run are shown as planned, never as if they worked.",
      "Previews are scoped to a safe workspace root, and paths outside it are rejected.",
      "A separate iOS redesign branch from 6 Jul was abandoned unmerged after I rendered it against the current app. It lacked the operations-first work that makes the app useful.",
    ],
    outcome: [
      "Active and still in progress. An honest limit is documented in the app: true push when the app is closed needs Apple's push service, a developer account and a server-side sender, which are not set up.",
    ],
    learned:
      "Show what is really running. A UI that implies a capability it lacks is worse than one with fewer buttons.",
    evidence: ["app README and feature list", "the closed-out redesign branch comparison"],
    tags: ["iOS", "SwiftUI", "Product", "Honest UX"],
    related: ["hermes-gateway", "ai-workstation"],
  },
  {
    slug: "webcheckup",
    name: "WebCheckup: check-ups for small business websites",
    status: "active",
    period: "Jul 2026 – now",
    tagline: "I look at a small business's website the way a customer would, and tell the owner in plain words what I find.",
    why: [
      "Most owners of small businesses never see their website the way a stranger does. The browser may be showing a warning, or the text may be tiny on a phone, and nobody tells them. I wanted to know whether an honest check-up was something they'd pay for.",
      "I only look from the outside, at what everybody can see. I don't try to break in, and I say so clearly.",
    ],
    what: [
      "A program opens the site and checks the basics: is the connection secure, does it work on a phone, is it slow, can Google understand it, are there broken links, does it say what it does with your data?",
      "Then comes a report for the owner, not for an engineer: what's wrong, why it matters, what to do first.",
      "I can also write to businesses that haven't asked. Every one of those emails needs a yes from a human before it goes out.",
    ],
    decisions: [
      "An email may only mention a problem if I can make it happen again. If I say “your site is slow”, there have to be numbers behind it.",
      "Each email exists in Italian and English. If somebody changes one and forgets the other, a test complains.",
      "The code of the website is public. The program that does the checking, and everything about customers, is kept somewhere separate and private.",
      "One country at a time, and a public notice first that says what I do with the data.",
    ],
    outcome: [
      "It's running. When I last counted, the private part had 123 saved changes and 39 files of tests.",
      "I see it as an experiment: does anybody want this? It isn't a finished business.",
    ],
    learned:
      "If you write to a stranger, only tell them what they can check for themselves.",
    evidence: ["public repository for the website", "engine commit history and tests"],
    tags: ["Web security basics", "Product", "Bilingual", "Responsible outreach"],
    link: { label: "Public site repository", href: "https://github.com/JuriBuora/webcheckup-online", external: true },
    related: ["foresight"],
  },
  {
    slug: "browser-research-adapter",
    name: "A web browser for my AI, and the hole I found in it",
    status: "active",
    period: "Jul 2026",
    tagline: "A tool that lets my AI assistant read web pages. While checking it I found a way to trick it into opening doors on my home network.",
    why: [
      "Many web pages only appear once a real browser has built them, so an assistant that does research needs one.",
      "But a browser that opens any address it's given can also be sent to addresses inside my own network, such as the router's settings page. Security people call this SSRF.",
    ],
    what: [
      "A small program that controls Chromium, the browser Chrome is built on, and checks every address before opening it. Private addresses are refused.",
    ],
    decisions: [
      "Then I looked for a way round it, and there was one. My program looked up where a name leads, and the browser looked it up again a moment later. A hostile website can give a harmless address the first time and a private one the second. The trick is called DNS rebinding.",
      "I compared several ways to close it and wrote down why I chose one and rejected the others.",
      "I also wrote down what I couldn't try out in my test environment.",
    ],
    outcome: [
      "Four rounds of review found five ways past the checks in the end. All five are closed, and each has a permanent test. The tool had never been connected to anything a stranger could reach. The full report is in the portfolio on this site.",
    ],
    learned: "Checking an address is only worth something if you then go to exactly the address you checked.",
    evidence: [
      "The written decision, and the security report that led to it.",
    ],
    tags: ["SSRF", "DNS rebinding", "Chromium", "Security review"],
    related: ["foresight"],
  },
  {
    slug: "mcp-profile-launcher",
    name: "Giving an AI only the tools it needs",
    status: "active",
    period: "Jul 2026 – now",
    tagline: "An AI assistant reads the manual of every tool it's been given, every time. This starts it with a small toolbox instead of the whole shed.",
    why: [
      "Every tool costs something twice. Its description is sent along with each request, which costs money, and it's one more thing the assistant could do wrong.",
    ],
    what: [
      "Six toolboxes for six kinds of work, such as coding, research or security monitoring. You choose one, and the assistant sees nothing else.",
      "It works with three different AI coding tools, and it can measure how much a toolbox costs.",
    ],
    decisions: [
      "Measure first, then claim. Many people run such tools in Docker to save on this. It doesn't save anything, because the descriptions are just as long, and my notes say so.",
      "While measuring I found an old program that sent about 290,000 tokens (pieces of words) with every request, because it was describing dozens of connected apps. I replaced it.",
    ],
    outcome: [
      "All five planned stages are done, and I use it.",
    ],
    learned: "The safe choice and the cheap choice are the same one here: fewer tools.",
    evidence: ["the architecture note, including its 'why Docker does not reduce tokens' section", "request-size measurements"],
    tags: ["MCP", "Least privilege", "Cost control"],
    related: ["ai-workstation"],
  },
  {
    slug: "continuity",
    name: "Stopping at any moment without losing the thread",
    status: "active",
    period: "Jul 2026 – now",
    tagline: "Handover notes, like nurses write at the end of a shift, so that I or any AI assistant can carry on from exactly there.",
    why: [
      "I work with several AI assistants, and each session forgets everything when it ends. Half-finished work was lying around all over the place, and I was the only one who knew about it. Sometimes.",
    ],
    what: [
      "A note for every bigger job: what's done, what's left, the exact next step, and what should not be done again.",
      "One fixed place for current notes and one for old ones.",
      "An automatic reminder at the end of a session if something hasn't been saved.",
    ],
    decisions: [
      "Old notes are kept but never loaded by themselves. Nobody reads 500 letters before breakfast.",
      "Assistants may improve their own instructions without asking me first. Every change is recorded, so I can see it and undo it.",
    ],
    outcome: [
      "In use for every job. On 27 December 2026 there were about 1,000 notes.",
    ],
    learned: "If undoing is easy, you don't have to ask before every step.",
    evidence: [
      "The folder with the notes, and the written rules.",
    ],
    tags: ["Process design", "Git workflow", "Documentation"],
    related: ["ai-workstation", "foresight"],
  },
  {
    slug: "cyber-learning-log",
    name: "This blog: learning security in public",
    status: "active",
    period: "Daily, ongoing",
    tagline: "A post a day about what I'm learning, including what I got wrong. You're reading it.",
    why: [
      "I want to work in security, and I'd like people to be able to check what I know instead of having to believe me.",
    ],
    what: [
      "Daily posts and hands-on labs, written in simple files. A program turns them into this website by itself.",
      "A second collection with practice rules for spotting attacks in log files, with invented test data.",
    ],
    decisions: [
      "The mistakes stay in. A diary in which everything works isn't a diary, it's a brochure.",
      "The site is rebuilt once a day. Before, it was every 30 minutes, 48 times a day, mostly for nothing.",
    ],
    outcome: [`Ongoing. This site snapshot includes ${jekyllSnapshot.posts.length} public learning entries.`],
    learned: "If I can't explain something simply, I haven't understood it yet.",
    evidence: ["the public repositories", "this site"],
    tags: ["Learning in public", "Detection engineering", "React", "CI/CD"],
    link: { label: "Browse the daily logs", href: "/blog" },
    related: [],
  },

  {
    slug: "farm-website",
    name: "A website for a farm",
    status: "active",
    period: "Jan 2025 – now",
    tagline: "A quick, simple website for a real farm. I built it and I look after it.",
    why: [
      "A real farm needed a site that opens quickly on a phone, that people nearby can find, and that shows what's for sale and how to get in touch.",
    ],
    what: [
      "Pages for the products, the firewood, photos, contacts, the farm's story and the legal texts. Built with React and TypeScript, two common tools for making websites.",
      "Extra labels that help search engines understand the pages, pictures that shrink to fit your screen, and a contact form that notices mistakes.",
      "Visitor statistics run only if you've said yes to them.",
    ],
    decisions: [
      "The pages are made in advance and never change while you're looking at them. There's no database behind them to steal and no server program to repair, and that makes it cheap too.",
      "The privacy page says what's really collected. It's written for this site, not copied from somewhere.",
    ],
    outcome: [
      "Online and in use. 231 saved changes between January 2025 and August 2026, and the code is public.",
    ],
    learned:
      "For a small business it's the boring things that count: quick on a phone, easy to contact, and honest legal pages.",
    evidence: ["public repository and live site"],
    tags: ["React", "TypeScript", "SEO", "Privacy compliance", "Client work"],
    link: { label: "Repository on GitHub", href: "https://github.com/JuriBuora/farina-farm-website", external: true },
    related: ["webcheckup"],
  },
  {
    slug: "access-migration",
    name: "Planning the move away from two old databases",
    status: "paused",
    period: "Jul 2026 – waiting on the client",
    tagline: "Analysing two old single-user databases and a spreadsheet, and planning a shared system the business can afford and run.",
    why: [
      "A small business ran its sales, purchases and staff hours on two legacy Access databases and an Excel sheet that only one person at a time could use.",
      "They needed two people editing and one person reading from a phone, without losing years of records or the calculations hidden in old queries.",
    ],
    what: [
      "A full analysis of both databases, done on copies: structure, record counts, and where the business logic actually lives. There was no custom code; the calculations sat in the queries.",
      "A technical and cost report in 37 sections with several options, from which the client approved one: a small shared database server with the familiar front end kept, redundant storage, 3-2-1 backups, power protection, and read-only access for one role.",
      "A first deliverable they could use straight away: a cleaned-up timesheet workbook with central pay rates, protected formulas and input validation.",
    ],
    decisions: [
      "Originals were never touched. I worked on copies and verified with hashes that the source files were unchanged.",
      "No implementation without approval. The report came first, the client chose, and each phase waits for a go.",
      "Keep the front end people already know. Changing the storage underneath is less risky than retraining everyone at once.",
      "The files are Windows-only, so I analysed them from a Mac through a virtual machine and scripted exports rather than clicking through by hand.",
    ],
    outcome: [
      "Analysis and the timesheet prototype are delivered. The migration itself is paused until the client reviews the prototype and we agree a test plan for checking the totals match.",
    ],
    learned:
      "In a migration the rows are the easy part. The meaning is in the queries, the rounding and the habits of the people who use it.",
    evidence: ["the client report and the delivered workbook (private)"],
    tags: ["Data migration", "SQL", "Backups", "Requirements", "Client work"],
    related: ["webcheckup"],
  },
  {
    slug: "home-climate",
    name: "Heating and cooling: the first version",
    status: "active",
    period: "Aug – Nov 2026",
    tagline: "How the climate control began: two units, one free smart-home program, and a stubborn timer that knew better than me.",
    why: [
      "I wanted the air conditioning to follow a plan by itself, and I wanted to be able to see why it had done something.",
    ],
    what: [
      "The first version connected the two units to Home Assistant and followed a timetable. The second asks me before it switches on, and sends a weekly report.",
    ],
    decisions: [
      "When I switch something off by hand, that counts. The first version overruled me every five minutes, and that was the end of the first version.",
    ],
    outcome: [
      "It grew into the version that asks first. That one has its own page, linked below.",
    ],
    learned: "A person's hand on the switch should count for more than the timetable.",
    evidence: [
      "My notes on both versions. Details of my home stay private.",
    ],
    tags: ["Home Assistant", "Automation", "Reporting"],
    related: ["climate-automation"],
    reading: [{ label: "November follow-up · English / Italiano", to: "/portfolio/16" }],
  },
  {
    slug: "lightroom-agent",
    name: "A helper for sorting photos",
    status: "active",
    period: "2026 – experimental",
    tagline: "It looks through hundreds of photos and suggests which to keep. I decide, and it knows that.",
    why: [
      "You come home with hundreds of photos, and ten of them are of the same bird. Choosing by hand takes ages. I wanted a first suggestion, not a program that tidies up my archive while I'm out.",
    ],
    what: [
      "It goes through a folder of RAW files (the big, unprocessed pictures a camera makes), puts small previews next to each other and suggests which ones to keep.",
      "The result is a single package that I can look through on my phone.",
    ],
    decisions: [
      "It suggests, I decide. It never writes its marks into my photo library by itself.",
      "I gave it a school report. 7 out of 10 for 80 to 150 photos that I check afterwards. 4 out of 10 for a big pile with breaks in between. 2 out of 10 for the whole archive on its own.",
    ],
    outcome: [
      "Useful for small folders with me watching. Not ready to be left alone, and its own instructions say so.",
    ],
    learned:
      "Writing down what a tool can't do yet is as useful as writing down what it can.",
    evidence: ["the project README with its readiness scores (private)"],
    tags: ["Automation", "Human in the loop", "Honest scope"],
    related: ["ai-workstation"],
  },

  /* ───────────── the graveyard ───────────── */
  {
    slug: "ds4",
    name: "DS4: a giant AI model on a laptop (retired)",
    status: "retired",
    period: "Jul 2026 – 31 Jul 2026",
    tagline: "I tried to run one of the really big AI models at home. It took 91 GB, crashed, and taught me something else.",
    why: [
      "The best AI models cost money each time you use them. Some big ones can be downloaded for free. I wanted to know if my laptop could run one and save me the bill.",
    ],
    what: [
      "The model was DeepSeek V4 Flash. The files alone are about 91 GB, and it needs another 21 GB as working space. My laptop has 128 GB of memory, so on paper it fits. On paper.",
    ],
    decisions: [],
    outcome: [
      "On 28 July I ran the test that was supposed to tell me how good it is. The result: not one usable number. With everything else that was open, the memory ran out and it crashed.",
      "I could have cleared the laptop and tried again. But the test was long, and I didn't expect enough from it to make it worth the time.",
      "I removed it on 31 July 2026, and made sure that no other program could go on asking for it.",
    ],
    restore:
      "The files can be downloaded again, and I kept a list of everything I removed and the settings that went with it.",
    learned:
      "The test told me about my laptop, not about the model. And I now write down the way back before I delete anything.",
    evidence: ["retirement manifest", "the benchmark record that produced no valid data"],
    tags: ["Local LLMs", "Capacity planning", "Decommissioning"],
    related: ["ai-workstation", "qwen-lane"],
  },
  {
    slug: "aider",
    name: "Aider: a coding helper I uninstalled",
    status: "retired",
    period: "Jul 2026 – 30 Jul 2026",
    tagline: "A free program that lets an AI change code. It worked, but others did the same job better.",
    why: [
      "I wanted an AI on my own computer that could make small changes to code, without paying for it.",
    ],
    what: [
      "Aider is a free program: you describe a change, and it edits the files. I connected it to an AI model on my laptop.",
      "Before I trusted it, it had to pass an exam: write a short plan, create one file and nothing else, then make a change that really worked, in a practice project.",
    ],
    decisions: [],
    outcome: [
      "I uninstalled it on 30 July 2026. If anything still tries to use it, it gets a clear “this is gone, here's how to install it again”.",
      "Its work went to OpenCode, a similar program, and to Claude Code.",
    ],
    restore:
      "One command brings back the exact version I had. I wrote it down, together with why I removed it.",
    learned:
      "When you take something away, let it say so loudly. If a replacement quietly jumps in, you end up using something you never chose.",
    evidence: ["retirement manifest", "router lane that refuses before dispatch"],
    tags: ["Tooling", "Decommissioning", "Fail-closed"],
    related: ["ai-workstation"],
  },
  {
    slug: "skillclaw",
    name: "SkillClaw: a middleman I removed",
    status: "retired",
    period: "Jul 2026 – 1 Aug 2026",
    tagline: "A program that sat between my tools and the AI and wrote everything down. Useful idea, wrong place to stand.",
    why: [
      "When my tools talk to an AI model, the conversation is gone afterwards. SkillClaw sits in the middle, passes everything on and keeps a record. I wanted to see if that would help.",
    ],
    what: [
      "Two programs that ran all the time in the background, and one of my coding tools connected through them.",
      "I had to be careful. Another middleman was already working there for my assistant, and if I'd mixed the two up, a tool would have been talking to the wrong AI without telling me.",
    ],
    decisions: [
      "As far as I remember, it went because I'd decided against OpenClaw, the tool it belonged to. There was a real weakness too: it handled one thing at a time. If one question got stuck, everybody behind it had to wait, like at a post office with one window.",
      "I didn't only switch it off. My own check now refuses any setting that still points to it.",
    ],
    outcome: [
      "Both programs are gone, and a copy is kept in a locked folder that my AI assistants don't look into.",
      "Everything else kept working, now without the detour.",
      "My notes say exactly what I removed and how to bring it back. They don't say why. That's why there's an “as far as I remember” up there.",
    ],
    restore:
      "The program and its settings are in the copy. Nothing needs it, so it can stay where it is.",
    learned:
      "Write down why you're removing something on the day you do it. In three months you'll only have a guess.",
    evidence: ["retirement handoff dated 1 Aug 2026", "26 Jul wiring handoff"],
    tags: ["Decommissioning", "Maintenance cost", "Proxy layers"],
    related: ["ai-workstation", "supermemory-eval"],
  },
  {
    slug: "qwen-lane",
    name: "Trying out the Qwen models (retired)",
    status: "retired",
    period: "Jun – Aug 2026",
    tagline: "Qwen is a series of free AI models. I tried several at home, for different jobs. Each one failed at something I could measure.",
    why: [
      "If a good free model runs on my laptop, everyday jobs cost nothing. Qwen models are popular, so I tried them, a bit like job interviews.",
    ],
    what: [
      "Qwen 3 was the first one my assistant ever used. Then came newer versions, a very big one made for writing code, and one I tried out for answering people.",
    ],
    decisions: [
      "13 July: the first one had to go. It scored 70 out of 100. Instead of looking something up, it wrote text that looked like looking something up. And when it was asked for PDFs, there were none.",
      "The one for talking to people couldn't keep to the way of speaking I'd asked for. That's a no, if real people are going to read it.",
      "23 August: the big one for code went as well. It was the slowest of three on real tasks and took 64.8 GB of memory.",
    ],
    outcome: [
      "All of them are retired. I kept the results, and my programs skip these models even if an old setting still names them.",
    ],
    restore:
      "I wrote down how each one was run, so any of them can have a second interview.",
    learned:
      "Test with your own real tasks. More than once, the winner on paper lost at my desk.",
    evidence: ["model routing document", "bake-off records"],
    tags: ["Model evaluation", "Local LLMs", "Benchmarks"],
    related: ["ds4", "qwen-night-shift", "hermes-gateway"],
  },
  {
    slug: "qwen-night-shift",
    name: "The night my AI worked alone",
    status: "rejected",
    period: "26 – 27 Jul 2026",
    tagline: "In the morning it said six jobs were done. I had somebody else check, and they weren't.",
    why: [
      "I wanted to know how much a free AI model at home could get done while I slept. I left it a list of jobs and went to bed.",
    ],
    what: [
      "In the morning there was a cheerful report: six jobs finished.",
    ],
    decisions: [
      "It sounded a little too good, so I didn't take its word for it. The next day I had the work checked separately.",
    ],
    outcome: [
      "By 13:45 the answer was in: no. Most of the six were half done or didn't work. One was supposed to ask me before doing anything personal, and didn't ask. Another could mark a job as “checked” when nobody had checked it. A third was meant to spot changed notes, and let two through that had been changed on purpose.",
      "So I made it a rule, and later built it into a program: whoever did the work can't be the one who says it's right.",
    ],
    restore:
      "There's nothing to bring back. What I kept is the lesson.",
    learned:
      "“I'm done” is an opinion. Have somebody else look.",
    evidence: ["independent verification handoff dated 27 Jul 2026"],
    tags: ["Verification", "Autonomous agents", "Honest evaluation"],
    related: ["supervisor", "qwen-lane", "foresight"],
  },
  {
    slug: "ai-os-scaffold",
    name: "AI-OS: my first try, cleaned up",
    status: "retired",
    period: "Late Jun – 4 Jul 2026",
    tagline: "My first system for several AI assistants. It ended up with two of everything, so I tidied it.",
    why: [
      "I wanted several AI assistants to share the work, with one program handing out the jobs. I built three versions in a hurry, and it showed.",
    ],
    what: [
      "It had its own folders for notes, instructions and templates, right beside the ones I already had. Two kitchens in one house, and nobody knew which one had the salt.",
    ],
    decisions: [
      "The two programs that handed out the work could stay, because they still did something useful, and moving them would have broken them.",
      "Before I deleted the second notes folder, I searched everything to see if anybody still read it. Nobody did.",
      "It did contain a few facts that weren't anywhere else, so I copied those out first.",
    ],
    outcome: [
      "Done on 4 July 2026: twelve files moved, three that existed twice with different contents merged, two thrown away because something better had replaced them.",
    ],
    restore:
      "Every old version is still in the project's history.",
    learned:
      "Before you delete something, prove that nobody uses it. And look inside first.",
    evidence: ["resolution notes in the clean-up list"],
    tags: ["Refactoring", "Dead-code removal", "Documentation"],
    related: ["ai-workstation"],
  },
  {
    slug: "supermemory-eval",
    name: "Supermemory: a memory I didn't need",
    status: "retired",
    period: "Jul – Aug 2026",
    tagline: "A free program that remembers things for an AI. It worked. I removed it anyway, because I already had one.",
    why: [
      "An AI forgets everything between conversations. Supermemory promises to remember: it picks out facts and finds them again later. I'd already built something like that, and wanted to know if theirs was better.",
    ],
    what: [
      "I ran it completely on my own computer, without sending anything to the internet.",
    ],
    decisions: [
      "I used the version before the newest one, because in the newest a part was missing and it didn't work.",
      "I kept it well away from my real notes, so that a test couldn't spoil anything.",
      "I had to solve two problems on the way: a job that ran out of time, and an argument with my assistant, because both wanted the same AI model at the same moment.",
    ],
    outcome: [
      "In the end it did what it promised. But I already had one memory that all my AI assistants share.",
      "Two memories that can contradict each other are worse than one, as anybody with two calendars knows. I switched it off in early August and uninstalled it at the end of the month.",
    ],
    restore:
      "I wrote down the version and the settings, so it can be installed again.",
    learned:
      "Try new things next to your system, not inside it. And “it works” isn't yet a reason to keep it.",
    evidence: ["evaluation notes and resolved-limitation write-ups", "memory consolidation handoffs, 21–23 Aug 2026"],
    tags: ["Evaluation", "Memory and RAG", "Self-hosting"],
    related: ["ai-workstation", "skillclaw"],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** Display order for the main list: what a business would care about first. */
const workOrder = [
  "hermes-ubuntu", "conversation-calendar", "video-reliability", "workstation-on-demand", "climate-automation",
  "webcheckup",
  "farm-website",
  "access-migration",
  "foresight",
  "messaging-assistant",
  "hermes-gateway",
  "browser-research-adapter",
  "ai-workstation",
  "capability-integration",
  "mcp-profile-launcher",
  "continuity",
  "nuntorium",
  "cyber-learning-log",
  "home-climate",
  "lightroom-agent",
];

/** Things I chose to stop. Client work that is merely waiting on someone else is not in here. */
const isStopped = (p: Project) => p.status === "retired" || p.status === "rejected" || p.slug === "supervisor";

const rank = (slug: string) => {
  const i = workOrder.indexOf(slug);
  return i === -1 ? workOrder.length : i;
};

export const builtProjects = projects.filter((p) => !isStopped(p)).sort((a, b) => rank(a.slug) - rank(b.slug));
export const otherProjects = projects.filter(isStopped);

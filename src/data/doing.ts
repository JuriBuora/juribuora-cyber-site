/**
 * What I'm working on, in words anyone can follow. Numbers come from the dated
 * case studies (portfolio 12-16) and report 4; each proof says where it was seen.
 */
import { jekyllSnapshot } from "./jekyllSnapshot.generated";

export type Chapter = {
  id: string;
  kicker: string;
  headline: string;
  lead: string;
  /** What a team or business gets from this kind of work. */
  benefits: string[];
  proof: { value: string; label: string; source: string }[];
  /** Deep-dive page under /workstation/<slug>. */
  slug: string;
  reading?: { label: string; to: string }[];
  visual: "report" | "shapes" | "pipeline" | "funnel" | "rebind" | "deliverables";
};

export const chapters: Chapter[] = [
  {
    "id": "hermes-ubuntu",
    "kicker": "Linux · AI assistant",
    "headline": "My AI assistant now lives on a server that never sleeps.",
    "lead": "Hermes is my personal AI assistant. I write to it from my phone, and it looks things up, keeps my calendar and does small jobs. It used to live on my laptop and slept whenever the laptop did. In October 2026 I moved it to a small Linux computer at home. The program itself is open source, by Nous Research; I adapted it, added my own extensions and keep it running.",
    "benefits": [
      "Moving a service to a new machine, including the hundred small things it had quietly relied on.",
      "Checking that it's really alive and really the right version, instead of trusting a green light.",
      "Notes that let another person take over."
    ],
    "proof": [
      {
        "value": "3 checks",
        "label": "is it running, is it alive, is it the right version? All passed on 25 Nov 2026",
        "source": "My check on 25 November 2026: service status, last sign of life, and file fingerprints for the files I picked out"
      },
      {
        "value": "Open source",
        "label": "Hermes Agent, made by Nous Research",
        "source": "I didn't write the core program. The move, the extensions and the upkeep are mine"
      },
      {
        "value": "15 seconds",
        "label": "to switch to the new major version on 26 Dec 2026, after rehearsing it next to the old one",
        "source": "Log of the switch on 26 December 2026. The rehearsal had found three faults caused by joining the two versions; all three were fixed first"
      }
    ],
    "slug": "hermes-ubuntu",
    "visual": "report",
    "reading": [
      {
        "label": "How I moved it",
        "to": "/portfolio/12"
      }
    ]
  },
  {
    "id": "conversation-calendar",
    "kicker": "WhatsApp · Calendar",
    "headline": "It turns chats into calendar events, then checks itself.",
    "lead": "“Dinner on Thursday?” “Make it 8.” Most appointments are made in a chat, and then nobody writes them down. My assistant does. The AI understands the conversation, and ordinary code then checks every detail: are these people in the chat, was that day really mentioned, did anyone say no?",
    "benefits": [
      "AI does what it's good at, and simple code has the last word.",
      "After writing an event it reads it back, so “saved” means saved.",
      "If the connection breaks halfway, you don't end up with two dinners."
    ],
    "proof": [
      {
        "value": "15 / 15",
        "label": "invented chats understood correctly",
        "source": "Test on 25 November 2026 with invented conversations. Real ones are messier, so I still look through that calendar myself"
      },
      {
        "value": "125",
        "label": "automatic tests, all passing",
        "source": "Same day. A first real appointment had been written and read back on 15 November 2026"
      }
    ],
    "slug": "conversation-calendar",
    "visual": "pipeline",
    "reading": [
      {
        "label": "How it works",
        "to": "/portfolio/13"
      },
      {
        "label": "The assistant that answers on WhatsApp",
        "to": "/workstation/messaging-assistant"
      },
      {
        "label": "How I attacked my own chatbot",
        "to": "/blog/200"
      },
      {
        "label": "Why every reply needs permission",
        "to": "/blog/206"
      }
    ]
  },
  {
    "id": "video-reliability",
    "kicker": "Reliability · Video",
    "headline": "A recorder that watches its own recordings.",
    "lead": "A small server at home records a few security cameras. You only look at a recording when something's happened, and that's a bad moment to find out that it won't play. So every hour a second program takes a recent recording from each camera and plays it from the first picture to the last.",
    "benefits": [
      "Problems are found on a quiet day, not on the day you need the file.",
      "If the recording stops moving, it's restarted, even when the program still says it's running.",
      "“It's broken” and “the check didn't finish” are different messages, so there are fewer false alarms."
    ],
    "proof": [
      {
        "value": "Every hour",
        "label": "a recent recording from each camera gets played in full",
        "source": "On 25 November 2026 the latest check had played its recordings to the end. It's a spot check, not the whole archive"
      },
      {
        "value": "1 in 9,974",
        "label": "damaged pictures once set off a false alarm. Fixed",
        "source": "One of three false alarms I repaired one by one, without making the check less strict"
      }
    ],
    "slug": "video-reliability",
    "visual": "funnel",
    "reading": [
      {
        "label": "The whole story, with the false alarms",
        "to": "/portfolio/14"
      }
    ]
  },
  {
    "id": "workstation-climate",
    "kicker": "Smart home · Asking first",
    "headline": "My home asks before it turns on the heating.",
    "lead": "An early version of my heating control overruled me: I switched a unit off by hand, and five minutes later it was back on. Now it may switch off by itself, but to switch on it sends a question to my phone. No answer within 15 minutes means no. My server has similar manners with my sleeping laptop: one ring at a time, and three an hour at most.",
    "benefits": [
      "If nobody answers, nothing happens.",
      "Limits stop programs from trying the same thing all night.",
      "Error messages say what it means for you: what didn't happen, and whether you can safely try again."
    ],
    "proof": [
      {
        "value": "15 min",
        "label": "without an answer means no",
        "source": "Rule of the heating control. By 25 November 2026 questions had expired like this, as they should"
      },
      {
        "value": "3 per hour",
        "label": "wake-up calls at most for the laptop, all programs together",
        "source": "Rule of the shared “doorbell”. I haven't yet seen the whole chain, from sleeping laptop to finished job, run without me"
      }
    ],
    "slug": "workstation-on-demand",
    "visual": "rebind",
    "reading": [
      {
        "label": "Waking the laptop politely",
        "to": "/portfolio/15"
      },
      {
        "label": "More about the heating",
        "to": "/workstation/climate-automation"
      },
      {
        "label": "The heating story, with the four wasted hours",
        "to": "/portfolio/16"
      }
    ]
  },
  {
    "id": "web-client-data",
    "kicker": "Work for others · Web and data",
    "headline": "Websites, website check-ups and two very old databases.",
    "lead": "I built a farm's website and look after it. I also run WebCheckup, which looks at a small business's website from outside and explains in plain words what would put a customer off. And in July 2026 I worked out how a small business could move away from two old databases that only one person at a time could use.",
    "benefits": [
      "Pages that work on a phone, load fast and can be found.",
      "Findings you can check yourself, with the most important first.",
      "Old data is only ever touched as a copy."
    ],
    "proof": [
      {
        "value": "37",
        "label": "sections in the database report, with several options and what they cost",
        "source": "Delivered in July 2026. The client chose one; the move itself is waiting for their review"
      },
      {
        "value": "10",
        "label": "sheets in the new timesheet workbook",
        "source": "Delivered in July 2026, with formulas nobody can overwrite by accident"
      }
    ],
    "slug": "webcheckup",
    "visual": "deliverables",
    "reading": [
      {
        "label": "The farm's website",
        "to": "/workstation/farm-website"
      },
      {
        "label": "The database study",
        "to": "/workstation/access-migration"
      }
    ]
  },
  {
    "id": "security-foresight",
    "kicker": "Security · Checking my own work",
    "headline": "I break my own tools before somebody else does.",
    "lead": "I built a tool that lets my AI read web pages, and then reviews found five ways past its protections. All five are closed, and the report is on this site. I collect what goes wrong in a list of 34 kinds of failure. Before a risky change I go through it, and a small program stops me if I've skipped a check.",
    "benefits": [
      "Somebody asks “what could go wrong?” before the change, not after.",
      "Important rules are built in, not just written down.",
      "Reports that a colleague can follow and disagree with."
    ],
    "proof": [
      {
        "value": "5",
        "label": "ways past my own browser tool, found and closed",
        "source": "Security report on this site, July 2026: four rounds of review, and a permanent test for each"
      },
      {
        "value": "34",
        "label": "ways things break, on one checklist",
        "source": "The Foresight list. Each entry has an example, marked as real or invented"
      }
    ],
    "slug": "foresight",
    "visual": "shapes",
    "reading": [
      {
        "label": "The browser tool and its hole",
        "to": "/workstation/browser-research-adapter"
      }
    ]
  }
];

export const roles = [
  {
    "title": "Junior IT operations",
    "body": "Keeping Linux services running, noticing when they aren't, and writing things down so the next person can take over."
  },
  {
    "title": "AI and automation",
    "body": "Connecting the tools a company already has, checking what comes out, and deciding what the machine isn't allowed to do."
  },
  {
    "title": "Junior security analyst",
    "body": "Reading logs and alerts, telling a real problem from noise, and explaining it to people who don't work in security."
  }
];

export const heroStats = [
  { value: "Linux", label: "servers I run and look after" },
  { value: "APIs", label: "connecting tools that never met" },
  { value: jekyllSnapshot.posts.length.toLocaleString("en-GB"), label: "public blog posts" },
];

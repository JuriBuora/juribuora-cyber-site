import type { ReactNode } from "react";
import BlogHeader from "@/components/BlogHeader";
import BlogFooter from "@/components/BlogFooter";
import ScrollToTop from "@/components/ScrollToTop";
import { Shield, Target, BookOpen, Terminal, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";
import { goalProgress } from "@/lib/goal";
import { usePosts } from "@/hooks/usePosts";

const linkClass = "text-primary underline underline-offset-4";

const story: { title: string; body: ReactNode }[] = [
  {
    title: "What I do",
    body: (
      <>
        <p>
          I learn by building things and then finding out why they don’t work. At home I run a small Linux server with a{" "}
          <Link to="/workstation/hermes-ubuntu" className={linkClass}>personal AI assistant</Link> on it. It answers
          WhatsApp messages for me and saves what matters in my calendar. It took me far longer to get working than I
          expected, and I learned more from that than from any course.
        </p>
        <p>
          I also built the{" "}
          <a href="https://www.aziendaagricolafarina.com/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            website for my sister’s farm business
          </a>
          , and{" "}
          <a href="https://www.webcheckup.online" target="_blank" rel="noopener noreferrer" className={linkClass}>
            WebCheckup
          </a>
          , which checks small businesses’ websites for problems. The rest is on{" "}
          <Link to="/what-im-doing" className={linkClass}>what I’m doing</Link> and in the{" "}
          <Link to="/portfolio" className={linkClass}>portfolio</Link>.
        </p>
      </>
    ),
  },
  {
    title: "How I work with AI",
    body: (
      <p>
        I start with an idea and use AI to research what’s possible and what others are doing. Then I plan, choose the
        features, and let AI build a working version. After that I test it thoroughly. “It says it worked” isn’t enough
        for me; I want to see it working.
      </p>
    ),
  },
  {
    title: "What I’m looking for",
    body: (
      <>
        <p>
          A first job where I can learn from people who are good at this. I really like building things, and finding and
          fixing bugs with AI’s help. Ethical hacking and red teaming are where I’d love to end up.
        </p>
        <p>
          I’m based in Italy. I’d happily work remotely, on site in the Ferrara area (Mesola, Ostellato, Bando and
          nearby), or move abroad for the right job. I’m an Italian and Australian citizen, so I don’t need a visa to
          work in the EU or Australia.
        </p>
      </>
    ),
  },
  {
    title: "Before this",
    body: (
      <p>
        Restaurants and bars in Italy, London, Perth, Mallorca, Florida and Sydney, then two years on drilling rigs in
        Western Australia.
      </p>
    ),
  },
];

const skills = [
  { category: "Networking", items: ["TCP/IP", "DNS", "HTTP/S", "Wireshark", "Nmap"] },
  { category: "Operating Systems", items: ["Linux CLI", "systemd", "Process Supervision", "File Systems"] },
  { category: "Security Concepts", items: ["Phishing Analysis", "Malware Families", "LOLBins", "APT Groups", "Email Security"] },
  { category: "Tools & Platforms", items: ["GitHub Actions", "FFmpeg", "Home Assistant", "Burp Suite", "SIEM Basics"] },
  { category: "Programming", items: ["Python", "TypeScript", "Bash", "SQL", "API Integration"] },
  { category: "AI & Automation Security", items: ["Agent Guardrails", "Output Filtering", "Adversarial Testing", "Least-Privilege Tooling"] },
  { category: "Documentation", items: ["Technical Writing", "Incident Reports", "Structured Logging"] },
];

const certifications: { name: string; status: string; detail?: string; icon: string }[] = [
  { name: "Google Cybersecurity Certificate", status: "In Progress", detail: "Five courses finished", icon: "📋" },
  { name: "TryHackMe Learning Paths", status: "Active", icon: "🔬" },
  { name: "CompTIA Security+", status: "Paused", detail: "Started, on hold while I do the Google certificate", icon: "🎯" },
];

const AboutPage = () => {
  usePageTitle("About");
  const { posts, labs } = usePosts();
  const goal = goalProgress(posts.length);
  const milestones = [
    { number: String(posts.length), label: "Days Logged" },
    { number: String(labs.length), label: "Labs Completed" },
    { number: String(goal.target), label: goal.reached ? `New Target (${goal.reached} Reached)` : "Day Goal" },
    { number: `${goal.percent}%`, label: "Progress" },
  ];
  return (
    <div className="min-h-screen bg-background">
      <ScrollToTop />
      <BlogHeader />
      <main>

      {/* Hero */}
      <section className="relative border-b border-border bg-card">
        <div className="container mx-auto px-4 py-16 max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Juri Buora
          </h1>
          <p className="font-mono text-sm text-primary mb-4">
            Security, automation and AI · looking for my first job in IT
          </p>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
            I’ve always loved computers, and hacking and security have always fascinated me. For years I was too busy
            with work to study them properly. Now I’m doing it, and this site is where I keep track.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-12 max-w-3xl space-y-10">
          {story.map((part) => (
            <div key={part.title}>
              <h2 className="text-xl font-bold text-foreground mb-3">{part.title}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">{part.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-10 max-w-3xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {milestones.map((m) => (
              <div key={m.label} className="text-center p-4 rounded-lg border border-border bg-card">
                <p className="text-2xl font-bold text-primary font-mono">{m.number}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
            My Approach
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="border border-border rounded-lg p-5 bg-card">
              <Target className="w-5 h-5 text-primary mb-3" />
              <h3 className="text-sm font-semibold text-card-foreground mb-1">Foundations First</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                First how networks, computers and websites work. Then how they’re attacked. In the other order it’s only tricks.
              </p>
            </div>
            <div className="border border-border rounded-lg p-5 bg-card">
              <Terminal className="w-5 h-5 text-primary mb-3" />
              <h3 className="text-sm font-semibold text-card-foreground mb-1">Hands-On Labs</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I try things out myself and look at what really happened. “The program said OK” doesn’t count.
              </p>
            </div>
            <div className="border border-border rounded-lg p-5 bg-card">
              <BookOpen className="w-5 h-5 text-primary mb-3" />
              <h3 className="text-sm font-semibold text-card-foreground mb-1">Public Documentation</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I publish what I learn, mistakes included. Private things about me and other people stay private.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
            Skills & Tools
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((group) => (
              <div key={group.category} className="border border-border rounded-lg p-5 bg-card">
                <h3 className="text-sm font-semibold text-card-foreground mb-3">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-6">
            Certifications & Learning
          </h2>
          <div className="space-y-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-4 border border-border rounded-lg p-4 bg-card"
              >
                <span className="text-2xl">{cert.icon}</span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-card-foreground">{cert.name}</h3>
                  {cert.detail && <p className="text-xs text-muted-foreground">{cert.detail}</p>}
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono ${
                    cert.status === "Active"
                      ? "bg-primary/10 text-primary"
                      : cert.status === "In Progress"
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container mx-auto px-4 py-16 max-w-3xl text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">Let's Connect</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Questions, corrections or a job? Write to me. I’m glad about all three.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:juribuora@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Get in Touch
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/juri-buora/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              LinkedIn Profile
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="/juri-buora-one-pager.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              One-page PDF
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="/juri-buora-one-pager-it.pdf"
              hrefLang="it"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              <span lang="it">PDF in italiano</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
      </main>

      <BlogFooter />
    </div>
  );
};

export default AboutPage;

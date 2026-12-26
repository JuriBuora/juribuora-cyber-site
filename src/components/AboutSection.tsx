import { Target, Eye, BookOpen, MessageSquare } from "lucide-react";

const items = [
  { icon: Target, title: "The Goal", text: "My first job in IT: security, automation, or building and fixing software with the help of AI. Red teaming is where I’d love to end up." },
  { icon: Eye, title: "The Approach", text: "Basics first, then try it, then explain it. If I can’t say it in simple words, I haven’t understood it yet." },
  { icon: BookOpen, title: "What You'll Find", text: "A short post a day, labs you can try yourself, security reports, and the bigger projects from start to finish. I build with AI tools, and I say so." },
  { icon: MessageSquare, title: "Feedback Welcome", text: "Did I get something wrong? Tell me. Being corrected early is better than being wrong with confidence for years." },
];

const AboutSection = () => {
  return (
    <section className="container mx-auto px-4 py-16 max-w-4xl">
      <h2 className="font-mono text-xs text-terminal-dim uppercase tracking-widest mb-8 text-center">
        About This Project
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="border border-border rounded-lg p-5 bg-card"
          >
            <item.icon className="w-5 h-5 text-primary mb-3" />
            <h3 className="text-sm font-semibold text-card-foreground mb-1">
              {item.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;

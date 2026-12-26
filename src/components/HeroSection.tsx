import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import heroBgWide from "@/assets/hero-bg-1600.webp";
import heroBgNarrow from "@/assets/hero-bg-800.webp";
import { usePosts } from "@/hooks/usePosts";
import { formatPostDate } from "@/lib/postDates";

const formatRange = (dates: string[]) => {
  if (dates.length === 0) return "";
  const sorted = [...dates].sort();
  const fmt = (d: string) =>
    formatPostDate(d, { month: "short", year: "numeric" });
  const first = fmt(sorted[0]);
  const last = fmt(sorted[sorted.length - 1]);
  return first === last ? first : `${first}–${last}`;
};

const HeroSection = () => {
  const { posts, labs } = usePosts();
  const range = formatRange([...posts, ...labs].map((p) => p.date));
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <picture>
        <source type="image/webp" srcSet={`${heroBgNarrow} 800w, ${heroBgWide} 1600w`} sizes="100vw" />
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="inline-block mb-4">
          <span className="font-mono text-sm text-terminal-green tracking-widest uppercase">
            ~/juri-buora
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
          Linux, automation{" "}
          <span className="text-primary text-glow">&amp;&nbsp;security</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          I’ve always loved computers, and now I’m properly studying security and writing about it every day.
          At home I run a small Linux server with a personal AI assistant on it, which breaks often enough to be
          a good teacher. I’m looking for my first job in IT: security, automation, or building and fixing
          software with the help of AI.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-4 text-sm">
          <Link to="/portfolio" className="rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">See what I’ve built</Link>
          <Link to="/what-im-doing" className="rounded-full border border-border px-5 py-2.5 text-foreground hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">What I’m doing · EN / IT</Link>
        </div>
        <div className="flex flex-wrap gap-3 justify-center font-mono text-sm text-terminal-dim">
          <span className="border border-border rounded px-3 py-1">{posts.length} daily posts</span>
          <span className="border border-border rounded px-3 py-1">{labs.length} labs</span>
          {range && <span className="border border-border rounded px-3 py-1">{range}</span>}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

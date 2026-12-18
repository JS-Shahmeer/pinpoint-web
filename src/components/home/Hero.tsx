import { hero } from "@/content/home";
import { Artwork } from "@/components/ui/Artwork";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="container-site pt-16 lg:pt-24">
      <div className="flex flex-col-reverse gap-8 xl:flex-row xl:items-end xl:justify-between">
        <Reveal>
          <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
            <span className="block">{hero.title[0]}</span>
            <span className="flex items-center gap-4">
              <Sparkle className="h-[0.5em] w-[0.5em] shrink-0 text-orange" />
              {hero.title[1]}
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.15} className="flex items-center gap-4 xl:flex-col xl:items-end xl:gap-3 xl:text-right">
          <div className="flex -space-x-3">
            {hero.avatars.map((a, i) => (
              <span
                key={a}
                className={`grid h-14 w-14 place-items-center rounded-full border-2 border-background text-sm font-semibold ${
                  i === 1 ? "bg-orange text-ink" : "bg-foreground text-background"
                }`}
              >
                {a}
              </span>
            ))}
          </div>
          <p className="text-sm leading-snug text-muted">
            {hero.trusted.label}
            <br />
            <span className="text-foreground underline decoration-line underline-offset-4">{hero.trusted.value}</span>
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-6">
        <Reveal delay={0.25} className="lg:col-span-4">
          <div className="flex h-full min-h-[26rem] flex-col items-center justify-between rounded-[2rem] bg-surface p-8 text-center lg:min-h-[36rem] lg:rounded-[3rem] lg:p-10">
            <div className="float aspect-square w-full max-w-[15rem] overflow-hidden rounded-full">
              <Artwork variant="orbs" tone="light" className="[&>rect:first-of-type]:fill-transparent" />
            </div>
            <div>
              <p className="mx-auto max-w-[16rem] text-xl leading-snug font-medium">{hero.feature.text}</p>
              <Button href={hero.feature.cta.href} icon={<ArrowUpRight />} className="mt-6">
                {hero.feature.cta.label}
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.35} className="lg:col-span-8">
          <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] bg-ink lg:min-h-[36rem] lg:rounded-[3rem] dark:ring-1 dark:ring-white/10">
            <HeroVisual />
            <div className="absolute top-6 left-6 max-w-[19rem] rounded-3xl border border-white/20 bg-white/10 p-6 text-paper backdrop-blur-xl lg:top-8 lg:left-8 lg:p-7">
              <p className="text-lg leading-snug">{hero.intro}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Animated gradient blobs standing in for the reference's hero video. */
function HeroVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="hero-blob absolute top-[10%] left-[35%] h-[70%] aspect-square rounded-full bg-orange blur-3xl" />
      <div className="hero-blob hero-blob--2 absolute right-[-10%] bottom-[-20%] h-[65%] aspect-square rounded-full bg-[#ffd9ce] blur-3xl" />
      <div className="hero-blob hero-blob--3 absolute bottom-[5%] left-[5%] h-[45%] aspect-square rounded-full bg-[#d9644a] blur-3xl" />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <svg viewBox="0 0 400 400" className="float absolute right-[8%] bottom-[10%] h-[45%] w-auto drop-shadow-2xl">
        <defs>
          <radialGradient id="hero-pin" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#ff957a" />
            <stop offset="100%" stopColor="#c4553c" />
          </radialGradient>
        </defs>
        <path d="M200 40c-75 0-136 58-136 131 0 95 136 189 136 189s136-94 136-189c0-73-61-131-136-131Z" fill="url(#hero-pin)" />
        <circle cx="200" cy="170" r="52" fill="#1e1d1d" />
      </svg>
    </div>
  );
}

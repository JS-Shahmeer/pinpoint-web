import { cta } from "@/content/home";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function ContactCta() {
  return (
    <section className="container-site py-10 lg:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-paper ring-1 ring-white/10 sm:px-12 lg:rounded-[3rem] lg:px-16 lg:py-24">
          <div aria-hidden="true" className="absolute inset-0">
            <div className="hero-blob absolute -top-1/3 right-[-10%] h-[140%] aspect-square rounded-full bg-orange/70 blur-3xl" />
            <div className="hero-blob hero-blob--2 absolute -bottom-1/2 right-[25%] h-full aspect-square rounded-full bg-[#d9644a]/60 blur-3xl" />
          </div>
          <svg viewBox="0 0 400 400" aria-hidden="true" className="float absolute right-[6%] bottom-[-8%] hidden h-[110%] w-auto md:block">
            <defs>
              <radialGradient id="cta-pin" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#ff957a" />
                <stop offset="100%" stopColor="#c4553c" />
              </radialGradient>
            </defs>
            <path d="M200 40c-75 0-136 58-136 131 0 95 136 189 136 189s136-94 136-189c0-73-61-131-136-131Z" fill="url(#cta-pin)" />
            <circle cx="200" cy="170" r="52" fill="#1e1d1d" />
          </svg>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
              {cta.title}
            </h2>
            <Button href={cta.button.href} variant="accent" icon={<ArrowUpRight />} className="mt-10">
              {cta.button.label}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

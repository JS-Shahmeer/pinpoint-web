import { serviceWords } from "@/content/home";
import { Marquee } from "@/components/motion/Marquee";

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-[0.55em] w-[0.55em] shrink-0 text-orange" aria-hidden="true">
      <path d="M12 1c.6 6 5 10.4 11 11-6 .6-10.4 5-11 11-.6-6-5-10.4-11-11 6-.6 10.4-5 11-11Z" />
    </svg>
  );
}

export function ServicesMarquee() {
  return (
    <section aria-label="What we do" className="py-20 lg:py-28">
      <Marquee duration={35} gap="gap-8 lg:gap-12">
        {serviceWords.map((w) => (
          <span key={w} className="font-display flex items-center gap-8 text-[clamp(3rem,8vw,7.5rem)] leading-none font-medium tracking-[-0.03em] whitespace-nowrap text-muted/70 lg:gap-12">
            {w}
            <Star />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

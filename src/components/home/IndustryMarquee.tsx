import { industryPhrase } from "@/content/home";
import { Marquee } from "@/components/motion/Marquee";

export function IndustryMarquee() {
  return (
    <section aria-label={industryPhrase} className="py-16 lg:py-24">
      <Marquee duration={30} reverse gap="gap-10">
        {[0, 1].map((i) => (
          <span key={i} className="font-display flex items-center gap-10 text-[clamp(3rem,8vw,7.5rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap">
            {industryPhrase}
            <span className="inline-block h-[0.35em] w-[0.35em] rounded-full bg-orange" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

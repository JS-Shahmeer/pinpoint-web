import { about } from "@/content/home";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { ScrollText } from "@/components/motion/ScrollText";
import { Reveal } from "@/components/motion/Reveal";

export function About() {
  return (
    <section className="container-site py-24 lg:py-40">
      <div className="lg:ml-[16.66%] lg:max-w-[58rem]">
        <ScrollText
          text={about.text}
          className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.25] font-medium tracking-[-0.02em]"
        />
        <Reveal className="mt-10">
          <Button href={about.cta.href} icon={<ArrowUpRight />}>
            {about.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

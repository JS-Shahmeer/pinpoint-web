import { team } from "@/content/home";
import { Artwork } from "@/components/ui/Artwork";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { Marquee } from "@/components/motion/Marquee";

export function TeamMarquee() {
  return (
    <section aria-label="Our team" className="flex flex-col gap-6 py-16 lg:py-24">
      {team.map((row, r) => (
        <Marquee key={r} reverse={r === 1} duration={50} gap="gap-6">
          {row.map((item, i) =>
            item.kind === "art" ? (
              <div key={i} className="h-60 w-80 shrink-0 overflow-hidden rounded-[2rem] lg:h-[22.5rem] lg:w-[30.5rem]">
                <Artwork variant={item.art} tone={item.tone} />
              </div>
            ) : (
              <div
                key={i}
                className="flex h-60 w-80 shrink-0 flex-col justify-end rounded-[2rem] bg-orange p-8 text-ink lg:h-[22.5rem] lg:w-[30.5rem] lg:p-10"
              >
                <p className="font-display max-w-[12rem] text-3xl leading-tight font-semibold">{item.title}</p>
                <Button href="/about" variant="solid" icon={<ArrowUpRight />} className="mt-6 w-fit">
                  Meet our team
                </Button>
              </div>
            ),
          )}
        </Marquee>
      ))}
    </section>
  );
}

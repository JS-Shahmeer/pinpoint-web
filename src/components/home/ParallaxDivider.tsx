import { Artwork } from "@/components/ui/Artwork";
import { Parallax } from "@/components/motion/Parallax";

export function ParallaxDivider() {
  return (
    <section aria-hidden="true" className="container-site">
      <Parallax offset={140} className="h-[22rem] rounded-[2rem] sm:h-[32rem] lg:h-[47.5rem] lg:rounded-[3rem]">
        <Artwork variant="mesh" tone="dark" className="h-full" />
      </Parallax>
    </section>
  );
}

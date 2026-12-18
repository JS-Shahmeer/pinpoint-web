import Link from "next/link";
import { projects } from "@/content/home";
import { Artwork } from "@/components/ui/Artwork";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/motion/Reveal";
import { RotatingBadge } from "@/components/motion/RotatingBadge";

export function CaseStudies() {
  return (
    <section aria-label="Case studies" className="container-site relative pb-16 lg:pb-24">
      {/* Desktop: two columns, the title heads the left one so the right starts higher */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-2">
        <div className="flex flex-col gap-24">
          <Intro />
          {projects.filter((_, i) => i % 2 === 1).map((p) => (
            <Reveal key={p.name}>
              <ProjectCard {...p} />
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col gap-24">
          {projects.filter((_, i) => i % 2 === 0).map((p) => (
            <Reveal key={p.name}>
              <ProjectCard {...p} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Mobile and tablet: single column in order */}
      <div className="flex flex-col gap-14 lg:hidden">
        <Intro />
        {projects.map((p) => (
          <Reveal key={p.name}>
            <ProjectCard {...p} />
          </Reveal>
        ))}
      </div>

      <div className="pointer-events-none sticky bottom-8 mt-10 hidden justify-end lg:flex">
        <RotatingBadge text="Let's start a new project" href="/contact" className="pointer-events-auto" />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <Reveal className="lg:pr-16">
      <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.03em]">
        Case studies
      </h2>
      <p className="mt-5 max-w-sm text-muted">A selection of projects where clear strategy met careful design and build.</p>
      <Button href="/portfolio" icon={<ArrowUpRight />} className="mt-8">
        All works
      </Button>
    </Reveal>
  );
}

function ProjectCard({ name, rest, tags, art, tone, href }: (typeof projects)[number]) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[627/600] overflow-hidden rounded-[2rem] lg:rounded-[3rem]">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <Artwork variant={art} tone={tone} />
        </div>
        <ul className="absolute bottom-6 left-6 flex flex-wrap gap-2 lg:bottom-8 lg:left-8">
          {tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <span className="absolute top-6 right-6 grid h-12 w-12 scale-75 place-items-center rounded-full bg-orange text-ink opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-5 px-2 text-xl leading-snug lg:px-10 lg:text-2xl">
        <span className="font-semibold">{name}</span> <span className="text-muted">{rest}</span>
      </p>
    </Link>
  );
}

import Link from "next/link";
import { insights } from "@/content/home";
import { Artwork } from "@/components/ui/Artwork";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/motion/Reveal";

export function Insights() {
  return (
    <section aria-labelledby="insights-heading" className="container-site py-16 lg:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-4">
          <h2 id="insights-heading" className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.03em]">
            {insights.title[0]}
            <br />
            {insights.title[1]}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="max-w-sm text-muted">{insights.text}</p>
        </Reveal>
        <Reveal delay={0.2} className="lg:col-span-4 lg:justify-self-end">
          <Button href={insights.cta.href} icon={<ArrowUpRight />}>
            {insights.cta.label}
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6">
        {insights.posts.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1}>
            <Link href={post.href} className="group block">
              <div className="relative aspect-[418/460] overflow-hidden rounded-[2rem] lg:rounded-[2.5rem]">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <Artwork variant={post.art} tone={post.tone} />
                </div>
                <ul className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-5 px-2 text-xl leading-snug font-medium transition-colors group-hover:text-orange lg:px-6 lg:text-2xl">
                {post.title}
              </h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

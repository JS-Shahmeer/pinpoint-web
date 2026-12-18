"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/home";
import { Artwork } from "@/components/ui/Artwork";
import { Tag } from "@/components/ui/Tag";

export function PinnedServices() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-heading" className="container-site pb-16 lg:pb-24">
      <h2 id="services-heading" className="sr-only">
        Our services
      </h2>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Sticky media (desktop) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[12vh] aspect-[4/5] max-h-[76vh] w-full overflow-hidden rounded-[3rem] bg-surface">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Artwork variant={services[active].art} tone="light" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute bottom-8 left-8 rounded-full bg-ink px-4 py-2 text-sm text-paper">
              {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {services.map((s, i) => (
            <ServiceItem key={s.title} index={i} active={active === i} onActive={setActive} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceItem({
  index,
  title,
  tags,
  text,
  art,
  active,
  onActive,
}: (typeof services)[number] & { index: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="flex flex-col justify-center py-10 lg:min-h-[76vh] lg:py-0">
      <div className="mb-8 aspect-[4/3] overflow-hidden rounded-[2rem] lg:hidden">
        <Artwork variant={art} tone="light" />
      </div>
      <div className={`transition-opacity duration-500 lg:opacity-25 ${active ? "lg:opacity-100" : ""}`}>
        <span className="text-sm text-orange">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.02em]">
          {title}
        </h3>
        <ul className="mt-6 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li key={t}>
              <Tag tone="outline">{t}</Tag>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-lg text-muted">{text}</p>
      </div>
    </div>
  );
}

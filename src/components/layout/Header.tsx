"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { ArrowUpRight, Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const ease = [0.76, 0, 0.24, 1] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="container-site relative z-50 flex items-center justify-between pt-6 lg:pt-10">
        <Logo />
        <div className="flex items-center gap-2 pr-14 sm:gap-3">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/contact" icon={<ArrowUpRight />}>
              Say Hello
            </Button>
          </div>
        </div>
      </header>

      {/* Floating menu button stays visible while scrolling, like the reference */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        className="fixed top-6 right-5 z-[70] grid h-11 w-11 place-items-center rounded-full bg-foreground text-background transition-colors hover:bg-orange hover:text-ink md:right-10 lg:top-10 lg:right-[3.75rem]"
      >
        <span className="relative block h-3 w-5">
          <span
            className={`absolute left-0 block h-[2px] w-5 rounded bg-current transition-all duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 block h-[2px] w-5 rounded bg-current transition-all duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <nav className="container-site flex flex-1 flex-col justify-center pt-24 pb-10">
              <ul className="space-y-1">
                {siteConfig.nav.map((item, i) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "110%" }}
                        transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={`font-display inline-block text-5xl leading-tight font-semibold tracking-tight transition-colors hover:text-orange sm:text-6xl lg:text-7xl ${active ? "text-orange" : ""}`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.div
              className="container-site flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a href={`mailto:${siteConfig.email}`} className="hover:text-orange">
                {siteConfig.email}
              </a>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {siteConfig.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-orange">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

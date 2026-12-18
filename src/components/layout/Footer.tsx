import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight } from "@/components/ui/Button";
import { NewsletterForm } from "./NewsletterForm";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="mt-auto pb-10 lg:pb-14">
      {/* Full-width brand word, as in the reference footer */}
      <div className="container-site overflow-hidden pt-20 lg:pt-28">
        <p
          aria-hidden="true"
          className="font-display text-center text-[19vw] leading-[0.85] font-semibold tracking-[-0.05em] select-none"
        >
          pinpoint<span className="text-orange">.</span>
        </p>
      </div>

      <div className="container-site mt-8 grid grid-cols-1 gap-4 lg:mt-12 lg:grid-cols-12">
        {/* Navigation card */}
        <div className="min-w-0 rounded-card bg-surface p-8 lg:col-span-5 lg:p-12">
          <ul className="space-y-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-4xl leading-tight font-semibold tracking-tight transition-colors hover:text-orange lg:text-5xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {siteConfig.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 lg:col-span-7">
          {/* Contact + newsletter card */}
          <div className="rounded-card bg-surface p-8 lg:p-12">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-display group inline-flex items-center gap-3 text-xl font-semibold tracking-tight break-all hover:text-orange sm:text-4xl sm:break-normal"
            >
              {siteConfig.email}
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mt-3 block text-lg text-muted hover:text-foreground">
              {siteConfig.phone}
            </a>
            <p className="mt-10 mb-3 text-sm text-muted">Subscribe to our insights:</p>
            <NewsletterForm />
          </div>

          {/* Socials card */}
          <div className="rounded-card bg-ink p-8 text-paper ring-1 ring-white/10 dark:bg-surface lg:p-12">
            <p className="text-sm text-white/60">Ecosystem</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-sm transition-colors hover:border-orange hover:bg-orange hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex items-center justify-between text-sm text-white/60">
              <span>© {year} {siteConfig.name}</span>
              <span>All rights reserved</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

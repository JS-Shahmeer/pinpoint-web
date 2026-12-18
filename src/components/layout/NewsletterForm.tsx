"use client";

import { useState, type FormEvent } from "react";

/** UI only for now: wire to a mailing provider in a later module. */
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) return <p className="text-sm font-medium text-orange">Done! Thanks for subscribing.</p>;

  return (
    <form onSubmit={onSubmit} className="flex max-w-md items-center gap-2 rounded-full border border-line p-1.5 pl-5">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email"
        className="min-w-0 flex-1 bg-transparent text-[0.95rem] outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        className="h-10 shrink-0 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-orange hover:text-ink"
      >
        Subscribe
      </button>
    </form>
  );
}

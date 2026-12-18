import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "outline" | "solid" | "accent";

const variants: Record<Variant, string> = {
  outline: "border border-foreground/80 text-foreground hover:bg-foreground hover:text-background",
  solid: "bg-foreground text-background hover:bg-orange hover:text-ink",
  accent: "bg-orange text-ink hover:bg-foreground hover:text-background",
};

/** Pill button with the reference's rolling-text hover effect. */
export function Button({
  href,
  children,
  variant = "outline",
  icon,
  className = "",
}: {
  href: string;
  children: string;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon}
    </Link>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

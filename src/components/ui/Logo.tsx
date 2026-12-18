import Link from "next/link";

/** Demo logo: a map-pin mark plus wordmark. Swap for the real logo later. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <circle cx="20" cy="20" r="20" fill="currentColor" />
      <path
        d="M20 9.5c-4.4 0-8 3.4-8 7.7 0 5.6 8 13.3 8 13.3s8-7.7 8-13.3c0-4.3-3.6-7.7-8-7.7Z"
        fill="#ff957a"
      />
      <circle cx="20" cy="17.2" r="3" fill="currentColor" className="text-background" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" aria-label="Pinpoint Web home" className="group flex items-center gap-3">
      <LogoMark className="h-10 w-10 text-foreground transition-transform duration-500 group-hover:rotate-[360deg]" />
      <span className="flex flex-col text-[0.95rem] leading-[1.1] font-medium">
        <span>pinpoint</span>
        <span className="text-muted">web</span>
      </span>
    </Link>
  );
}

import Link from "next/link";

/** Circular text that slowly rotates around a center mark. */
export function RotatingBadge({ text, href, className = "" }: { text: string; href: string; className?: string }) {
  const id = "badge-path";
  return (
    <Link href={href} aria-label={text} className={`group relative grid h-36 w-36 place-items-center ${className}`}>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-foreground text-[17px] font-medium tracking-[0.2em] uppercase">
          <textPath href={`#${id}`}>{`${text} • ${text} • `}</textPath>
        </text>
      </svg>
      <span className="grid h-16 w-16 place-items-center rounded-full bg-orange text-ink transition-transform duration-500 group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
        </svg>
      </span>
    </Link>
  );
}

export function Tag({ children, tone = "light" }: { children: string; tone?: "light" | "outline" }) {
  return (
    <span
      className={
        tone === "light"
          ? "inline-flex h-8 items-center rounded-full bg-paper px-3.5 text-[0.8rem] font-medium text-ink"
          : "inline-flex h-8 items-center rounded-full border border-line px-3.5 text-[0.8rem] text-muted"
      }
    >
      {children}
    </span>
  );
}

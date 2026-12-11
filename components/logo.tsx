import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" fill="var(--color-spark)" />
      <path d="M18.2 5.5 9.5 18h6.1l-1.8 8.5L22.5 14h-6.1l1.8-8.5Z" fill="var(--color-ink)" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5"
      aria-label="Sparkwize, go to homepage"
    >
      <LogoMark className="size-8 transition-transform duration-500 ease-out-expo group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.2rem] font-semibold tracking-tight">Sparkwize</span>
        <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-mist">
          24/7 Emergency Electrician
        </span>
      </span>
    </Link>
  );
}

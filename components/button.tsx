import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "spark" | "ghost-dark" | "ghost-light" | "ink";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-medium tracking-tight transition-[background-color,color,border-color,transform] duration-300 ease-out-expo active:scale-[0.97] whitespace-nowrap";

const variants: Record<Variant, string> = {
  spark: "bg-spark text-ink hover:bg-[#ffc24d]",
  ink: "bg-ink text-bone hover:bg-ink-3",
  "ghost-dark": "border border-white/20 text-bone hover:border-white/60 hover:bg-white/5",
  "ghost-light": "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink/5",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/**
 * Link styled as a button. External (tel:, https:) hrefs render a plain anchor;
 * internal routes use next/link for client-side transitions.
 */
export function ButtonLink({ href, variant = "spark", icon, children, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon ? (
        <span className="relative z-10 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
          {icon}
        </span>
      ) : null}
    </>
  );
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {inner}
    </a>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

type Crumb = { href: string; label: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href === "/" ? "" : c.href}`,
    })),
  };

  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mist">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-bone">
                    {c.label}
                  </span>
                ) : (
                  <Link href={c.href} className="transition-colors hover:text-spark">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal className="mt-10 max-w-4xl">
          <p className="eyebrow text-spark">{eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.75rem,7vw,6rem)]">{title}</h1>
          {intro ? <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
      <JsonLd data={breadcrumbSchema} />
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/lib/services";

export function ServiceCard({ service, index, priority = false }: { service: Service; index: number; priority?: boolean }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-ink-2 transition-colors duration-500 hover:border-spark/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority={priority}
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs text-bone">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-spark/12 text-spark">
            <Icon className="size-[18px]" aria-hidden="true" />
          </span>
          <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{service.title}</h3>
        </div>
        <p className="mt-4 flex-1 leading-relaxed text-mist">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
          Learn more
          <ArrowUpRight
            className="size-4 text-spark transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";

import { Reveal } from "@/components/reveal";
import { services } from "@/lib/services";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * An editorial index of services. On desktop, hovering or focusing a row swaps the
 * sticky preview image; on small screens the services become a swipeable card carousel.
 */
export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <>
    <MobileCarousel />
    <div className="hidden lg:grid lg:grid-cols-12 lg:gap-14">
      <ol className="lg:col-span-7">
        {services.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === active;
          return (
            <Reveal as="li" key={s.slug} delay={i * 0.05} className="border-t border-white/10 last:border-b">
              <Link
                href={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-5 gap-y-4 py-7 sm:gap-x-8 sm:py-8"
              >
                <span
                  className={`font-mono text-sm transition-colors duration-300 ${isActive ? "text-spark" : "text-mist"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`size-5 shrink-0 transition-colors duration-300 ${isActive ? "text-spark" : "text-mist"}`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold leading-tight tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                      {s.title}
                    </span>
                  </span>
                  <span className="mt-3 block max-w-lg text-[0.98rem] leading-relaxed text-mist">{s.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-bone">
                    Learn more
                    <span className="relative h-px w-6 overflow-hidden bg-white/20">
                      <span className="absolute inset-0 origin-left scale-x-0 bg-spark transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                    </span>
                  </span>
                </span>
                <span
                  className={`grid size-11 place-items-center rounded-full border transition-all duration-500 ease-out-expo ${
                    isActive
                      ? "border-spark bg-spark text-ink"
                      : "border-white/15 text-bone"
                  } group-hover:border-spark group-hover:bg-spark group-hover:text-ink`}
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-ink-2">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={current.slug}
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.8, ease }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="40vw"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent p-6 pt-24">
              <p className="font-display text-xl font-semibold tracking-tight">{current.title}</p>
              <p className="font-mono text-sm text-spark">
                {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

/**
 * Small-screen layout: a swipeable, snap-scrolling row of service cards with a peek of
 * the next card, a progress bar and a counter. Native scrolling keeps it fast and accessible.
 */
function MobileCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 16; // card width + gap-4
    setIndex(Math.min(services.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
  };

  const scrollTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (track && card) track.scrollTo({ left: i * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div className="lg:hidden">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-label="Our services"
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%]">
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-ink-2 active:border-spark/60"
              >
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 640px) 46vw, 82vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-2 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs text-bone">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </span>
                <span className="-mt-7 flex flex-1 flex-col px-5 pb-6">
                  <span className="relative grid size-12 place-items-center rounded-full border border-white/10 bg-ink text-spark">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mt-4 font-display text-[1.6rem] font-semibold leading-[1.1] tracking-tight">
                    {s.title}
                  </span>
                  <span className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-mist">{s.summary}</span>
                  <span className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium">
                    Learn more
                    <span className="grid size-9 place-items-center rounded-full bg-spark text-ink">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <div className="relative h-px flex-1 bg-white/15" aria-hidden="true">
          <motion.span
            className="absolute inset-y-0 left-0 -top-px h-[3px] rounded-full bg-spark"
            animate={{ width: `${((index + 1) / services.length) * 100}%` }}
            transition={{ duration: 0.5, ease }}
          />
        </div>
        <p className="font-mono text-sm text-mist" aria-live="polite">
          <span className="text-bone">{String(index + 1).padStart(2, "0")}</span> / {String(services.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollTo(Math.max(0, index - 1))}
            disabled={index === 0}
            aria-label="Previous service"
            className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors active:bg-white/10 disabled:opacity-30"
          >
            <ArrowUpRight className="size-4 -rotate-[135deg]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(Math.min(services.length - 1, index + 1))}
            disabled={index === services.length - 1}
            aria-label="Next service"
            className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors active:bg-white/10 disabled:opacity-30"
          >
            <ArrowUpRight className="size-4 rotate-45" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Link
        href="/services"
        className="mt-8 flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 font-medium transition-colors active:bg-white/5"
      >
        View all services <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

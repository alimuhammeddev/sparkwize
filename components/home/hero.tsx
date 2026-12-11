"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Phone } from "lucide-react";
import { useRef } from "react";

import { ButtonLink } from "@/components/button";
import { site } from "@/lib/site";
import heroImage from "@/public/images/hero-powercut.jpg";

const ease = [0.16, 1, 0.3, 1] as const;
const headline = ["When the lights", "go out, we", "show up."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Photography: Sparkwize's own hero image, parallaxed */}
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
        <Image
          src={heroImage}
          alt="A residential street at dusk, houses dark except for warm light glowing from a few windows"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[60%_center]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(10_13_18/0.94)_0%,rgb(10_13_18/0.78)_45%,rgb(10_13_18/0.25)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-center pb-28 pt-36 lg:pt-40">
        <div className="grid items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="eyebrow inline-flex items-center gap-3 text-bone/80"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-spark animate-pulse-ring" />
                <span className="relative size-2 rounded-full bg-spark" />
              </span>
              24hr Emergency Electrician · {site.area.primary}
            </motion.p>

            <h1 className="display mt-7 text-[clamp(2.9rem,8.2vw,7.4rem)]">
              {headline.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className={`block ${i === 2 ? "text-spark" : ""}`}
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.1 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.6 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-bone/75 sm:text-xl"
            >
              24/7 emergency electricians for {site.area.label}. Every call is answered by a qualified, insured
              electrician. No call centres. No runarounds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.72 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <ButtonLink href={site.phone.href} icon={<Phone className="size-4" aria-hidden="true" />}>
                Call now · {site.phone.display}
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="ghost-dark"
                icon={<ArrowDownRight className="size-4" aria-hidden="true" />}
              >
                Explore our services
              </ButtonLink>
            </motion.div>
          </div>

          <ResponseDial />
        </div>
      </div>

      <CurrentTrace />
    </section>
  );
}

/** A quiet "live" instrument: the published 45-minute average response. */
function ResponseDial() {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease, delay: 0.9 }}
      className="hidden rounded-3xl border border-white/12 bg-ink/85 p-6 lg:col-span-4 lg:block lg:justify-self-end xl:w-[22rem]"
    >
      <div className="flex items-center justify-between">
        <p className="eyebrow text-mist">Average response</p>
        <p className="eyebrow text-spark">Live 24/7</p>
      </div>
      <div className="mt-5 flex items-center gap-6">
        <svg viewBox="0 0 120 120" className="size-28 -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="6" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="var(--color-spark)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - 45 / 60) }}
            transition={{ duration: 2.2, ease, delay: 1.1 }}
          />
        </svg>
        <div>
          <p className="display text-6xl">
            45<span className="ml-1 font-mono text-base font-normal tracking-normal text-mist">min</span>
          </p>
          <p className="mt-2 text-sm leading-snug text-mist">From your call to our van at your door.</p>
        </div>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 text-sm">
        <li className="bg-ink-2 px-4 py-3">
          <span className="block text-bone">Fixed pricing</span>
          <span className="text-mist">No surprises</span>
        </li>
        <li className="bg-ink-2 px-4 py-3">
          <span className="block text-bone">Fully insured</span>
          <span className="text-mist">Every job</span>
        </li>
      </ul>
    </motion.div>
  );
}

/** An oscilloscope-style current line that draws itself and carries a travelling spark. */
function CurrentTrace() {
  const d =
    "M0 40 H280 L300 40 L310 14 L322 66 L334 6 L346 74 L356 40 H700 L716 40 L724 24 L734 56 L742 40 H1200";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-6 h-20 opacity-70">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <motion.path
          d={d}
          fill="none"
          stroke="rgb(255 178 30 / 0.35)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, ease, delay: 0.8 }}
        />
        <motion.circle
          r="3"
          fill="var(--color-spark)"
          initial={{ offsetDistance: "0%", opacity: 0 }}
          animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6, ease: "linear", repeat: Infinity, delay: 3.4, repeatDelay: 2 }}
          style={{ offsetPath: `path("${d}")` }}
        />
      </svg>
    </div>
  );
}

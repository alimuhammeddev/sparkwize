"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/reveal";
import { testimonials } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby="reviews-heading" className="bg-paper py-24 text-ink sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-spark-ink">Reviews</p>
            <h2 id="reviews-heading" className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              In our customers&apos; words.
            </h2>

            <div role="tablist" aria-label="Choose a review" className="mt-10 hidden flex-col lg:flex">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  role="tab"
                  id={`review-tab-${i}`}
                  aria-selected={i === index}
                  aria-controls="review-panel"
                  onClick={() => setIndex(i)}
                  className={`group flex items-center justify-between border-t border-ink/10 py-4 text-left transition-colors last:border-b ${
                    i === index ? "text-ink" : "text-slate hover:text-ink"
                  }`}
                >
                  <span>
                    <span className="block font-medium">{item.name}</span>
                    <span className="text-sm text-slate">{item.location}</span>
                  </span>
                  <span
                    className={`h-px bg-ink transition-all duration-500 ease-out-expo ${
                      i === index ? "w-10" : "w-0 group-hover:w-4"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <div
              id="review-panel"
              role="tabpanel"
              aria-labelledby={`review-tab-${index}`}
              aria-live="polite"
              className="relative min-h-[19rem] sm:min-h-[22rem]"
            >
              <span
                aria-hidden="true"
                className="display block select-none text-[7rem] leading-[0.6] text-spark-deep sm:text-[9rem]"
              >
                &ldquo;
              </span>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease }}
                >
                  <blockquote className="mt-2 font-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium leading-[1.2] tracking-tight">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-ink font-display font-semibold text-spark">
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="text-sm text-slate">{t.location}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-ink/10 pt-6">
              <p className="font-mono text-sm text-slate">
                {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous review"
                  className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next review"
                  className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

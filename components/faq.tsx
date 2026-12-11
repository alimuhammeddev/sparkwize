"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

type Item = { readonly q: string; readonly a: string };

export function FaqAccordion({ items, tone = "light" }: { items: readonly Item[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const border = tone === "light" ? "border-ink/12" : "border-white/10";
  const muted = tone === "light" ? "text-slate" : "text-mist";

  return (
    <div className={`border-b ${border}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${id}-q-${i}`;
        const panelId = `${id}-a-${i}`;
        return (
          <div key={item.q} className={`border-t ${border}`}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-medium tracking-tight sm:text-xl">{item.q}</span>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo ${
                    isOpen
                      ? "rotate-45 border-spark bg-spark text-ink"
                      : tone === "light"
                        ? "border-ink/15 group-hover:border-ink"
                        : "border-white/15 group-hover:border-white/50"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-2xl pb-7 pr-14 leading-relaxed ${muted}`}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts a number up once it scrolls into view. Non-numeric values render as-is. */
export function CountUp({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const target = Number(value);
  const numeric = Number.isFinite(target);

  useEffect(() => {
    const node = ref.current;
    if (!numeric || !inView || !node || reduce) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toString();
      },
    });
    return () => controls.stop();
  }, [inView, numeric, target, duration, reduce]);

  // Server and first paint render the real value, so the figure is never wrong without JS.
  return <span ref={ref}>{value}</span>;
}

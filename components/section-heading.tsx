import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "split";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, intro, tone = "dark", align = "left", as = "h2" }: Props) {
  const H = as;
  const muted = tone === "dark" ? "text-mist" : "text-slate";
  const eyebrowColour = tone === "dark" ? "text-spark" : "text-spark-ink";
  if (align === "split") {
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className={`eyebrow ${eyebrowColour}`}>{eyebrow}</p>
          <H className="display mt-5 text-[clamp(2.3rem,5vw,4.25rem)]">{title}</H>
        </Reveal>
        {intro ? (
          <Reveal delay={0.1} className={`max-w-md text-lg leading-relaxed lg:col-span-5 lg:justify-self-end ${muted}`}>
            {intro}
          </Reveal>
        ) : null}
      </div>
    );
  }
  return (
    <Reveal className="max-w-3xl">
      <p className={`eyebrow ${eyebrowColour}`}>{eyebrow}</p>
      <H className="display mt-5 text-[clamp(2.3rem,5vw,4.25rem)]">{title}</H>
      {intro ? <p className={`mt-6 max-w-xl text-lg leading-relaxed ${muted}`}>{intro}</p> : null}
    </Reveal>
  );
}

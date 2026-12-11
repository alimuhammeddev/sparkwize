import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { ImageReveal, Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import electrician from "@/public/images/electrician.jpg";
import fuseBox from "@/public/images/fuse-box.jpg";

const points = [
  "Every call answered by a qualified, insured electrician",
  "No call centres. No runarounds.",
  "Homes and businesses across Oxford and surrounding areas",
];

export function AboutSplit() {
  return (
    <section aria-labelledby="about-heading" className="bg-paper text-ink">
      <div className="container-x grid gap-14 pb-24 pt-8 sm:pb-32 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="relative lg:col-span-6">
          <ImageReveal className="relative aspect-[4/5] rounded-[20px] sm:aspect-[5/5] lg:aspect-[4/5]">
            <Image
              src={electrician}
              alt="Electrician wearing a hard hat and safety glasses standing beside an electrical meter"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[30%_center]"
            />
          </ImageReveal>
          <Reveal
            delay={0.3}
            className="absolute -bottom-8 right-4 w-44 overflow-hidden rounded-2xl border-[6px] border-paper sm:right-8 sm:w-56"
          >
            <div className="relative aspect-square">
              <Image
                src={fuseBox}
                alt="Neatly wired consumer unit with a row of circuit breakers"
                fill
                placeholder="blur"
                sizes="224px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow text-spark-ink">About Sparkwize</p>
            <h2 id="about-heading" className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              When you&apos;re in the dark, you need certainty.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-lg leading-relaxed text-slate">
              Sparkwize are licensed emergency electricians serving {site.area.label}, 24 hours a day, 365 days a
              year. From a total blackout to a tripping fuse box, we trace the fault and restore power fast, at a
              price that&apos;s fixed before we start.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3.5 border-t border-ink/10 pt-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-spark">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <ButtonLink href="/about" variant="ink" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
              More about us
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

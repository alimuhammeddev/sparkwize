"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { BadgePoundSterling, Phone, Sparkles, Timer } from "lucide-react";
import { useRef } from "react";

import { ImageReveal, Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { spotlessGuarantee } from "@/lib/site";
import interior from "@/public/images/interior.jpg";

const steps = [
  {
    icon: Phone,
    title: "An electrician answers",
    body: "Day or night, every call is answered by a qualified, insured electrician. No call centres. No runarounds.",
  },
  {
    icon: Timer,
    title: "We're at your door",
    body: "Our average response is 45 minutes, from your call to our van at your door. Nights, weekends and bank holidays.",
  },
  {
    icon: BadgePoundSterling,
    title: "A fixed price",
    body: "The price we quote is the price you pay. Always. No nasty surprises when the job is done.",
  },
  {
    icon: Sparkles,
    title: "Fixed, and left spotless",
    body: "We trace the fault and restore power fast, then leave the place spotless.",
  },
];

export function WhyChoose() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section aria-label="Why choose Sparkwize" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden="true" className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_25%,transparent_75%)]" />
      <div className="container-x relative">
        <SectionHeading
            eyebrow="Why choose Sparkwize"
            title={
              <>
                Certainty, from the
                <br className="hidden sm:block" /> moment you call.
              </>
            }
            intro="When you're in the dark, you need certainty. Here's what happens when you call Sparkwize."
            align="split"
          />

        <ol ref={ref} className="relative mt-16 grid gap-10 sm:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-px bg-white/10 lg:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-spark" />
          </div>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
                <div className="flex items-center gap-4">
                  <span className="relative grid size-11 place-items-center rounded-full border border-white/15 bg-ink text-spark">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="relative bg-ink pr-3 font-mono text-sm text-mist">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{step.body}</p>
              </Reveal>
            );
          })}
        </ol>

        <div className="mt-24 grid overflow-hidden rounded-[24px] border border-white/10 bg-ink-2 lg:grid-cols-2">
          <ImageReveal radius={0} className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[28rem]">
            <Image
              src={interior}
              alt="A calm, clean room with a pendant light over a table"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <Reveal>
              <p className="eyebrow text-spark">Our promise</p>
              <h3 className="display mt-5 text-[clamp(2rem,4vw,3.25rem)]">{spotlessGuarantee.title}</h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">{spotlessGuarantee.body}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

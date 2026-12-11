import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, BadgePoundSterling, Clock, Phone, ShieldCheck, Sparkles, Timer, Users } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { CountUp } from "@/components/count-up";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ImageReveal, Reveal } from "@/components/reveal";
import { commitments, site, spotlessGuarantee, testimonials } from "@/lib/site";
import commercial from "@/public/images/commercial.jpg";
import electrician from "@/public/images/electrician.jpg";
import wiring from "@/public/images/wiring-sockets.jpg";

export const metadata: Metadata = {
  title: "About Us | Licensed Emergency Electricians in Oxford",
  description:
    "Sparkwize are licensed, fully insured emergency electricians serving Oxford and surrounding areas 24/7. No call centres, fixed pricing and a Spotless Guarantee.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Sparkwize | Emergency Electricians in Oxford" },
};

const principles = [
  {
    icon: Users,
    title: "No call centres",
    body: "Every call is answered by a qualified, insured electrician. You talk to someone who understands the problem from the first minute.",
  },
  {
    icon: Timer,
    title: "Speed that matters",
    body: "Our average response is 45 minutes, from your call to our van at your door.",
  },
  {
    icon: BadgePoundSterling,
    title: "Fixed, transparent pricing",
    body: "The price we quote is the price you pay. Always.",
  },
  {
    icon: ShieldCheck,
    title: "Fully insured",
    body: "Every job covered. Every electrician certified.",
  },
  {
    icon: Clock,
    title: "Always available",
    body: "Nights, weekends, bank holidays. We answer.",
  },
  {
    icon: Sparkles,
    title: spotlessGuarantee.title,
    body: "If we leave a mark, we come back and fix it, free.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sparkwize"
        title={
          <>
            When the lights go out, <span className="text-spark">we show up.</span>
          </>
        }
        intro={`Sparkwize are licensed emergency electricians serving ${site.area.label}, 24 hours a day, 365 days a year.`}
        crumbs={[{ href: "/about", label: "About Us" }]}
      />

      <section className="bg-ink pb-24 sm:pb-32">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-12">
            <ImageReveal className="relative aspect-[4/3] sm:col-span-7 sm:aspect-auto sm:min-h-[30rem]">
              <Image
                src={electrician}
                alt="Electrician in a hard hat and safety glasses standing beside an electrical meter"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 640px) 58vw, 100vw"
                className="object-cover object-[30%_center]"
              />
            </ImageReveal>
            <div className="grid gap-4 sm:col-span-5">
              <ImageReveal delay={0.1} className="relative aspect-[4/3] sm:aspect-auto">
                <Image
                  src={wiring}
                  alt="Electrician wearing protective gloves testing equipment on a wall"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 40vw, 100vw"
                  className="object-cover"
                />
              </ImageReveal>
              <ImageReveal delay={0.2} className="relative aspect-[4/3] sm:aspect-auto">
                <Image
                  src={commercial}
                  alt="Open-plan workspace lit by pendant lights"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 40vw, 100vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="bg-paper py-24 text-ink sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-spark-ink">Who we are</p>
            <h2 id="story-heading" className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Certainty, when you&apos;re in the dark.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-slate lg:col-span-6 lg:col-start-7">
            <p>
              A power cut, a tripping fuse box or a scorched socket rarely happens at a convenient time. Sparkwize exists
              for exactly those moments: a 24/7 emergency electrician service for homes and businesses across{" "}
              {site.area.label}.
            </p>
            <p>
              When you call, you speak to a qualified, insured electrician, not a call centre. We get to you fast,
              trace the fault and restore power. The price we quote is the price you pay.
            </p>
            <p>
              Beyond emergencies, we handle fuse box and breaker repairs, faulty wiring and sockets, lighting failures,
              safety inspections including EICRs and PAT testing, and whole-house surge protection.
            </p>
            <div className="pt-4">
              <ButtonLink href="/services" variant="ink" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
                See our services
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="container-x mt-20">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
            {commitments.map((c) => (
              <li key={c.title} className="bg-paper p-6 sm:p-8">
                <p className="display flex items-baseline text-[clamp(2.25rem,4vw,3.5rem)]">
                  <CountUp value={c.value} />
                  {c.unit ? <span className="ml-1 font-mono text-sm font-normal tracking-normal text-slate">{c.unit}</span> : null}
                </p>
                <p className="mt-3 font-medium">{c.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-spark">How we work</p>
            <h2 id="principles-heading" className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Six things you can count on.
            </h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal as="li" key={p.title} delay={(i % 3) * 0.08} className="border-t border-white/10 pt-8">
                  <Icon className="size-6 text-spark" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{p.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-review-heading" className="bg-paper py-24 text-ink sm:py-28">
        <div className="container-x">
          <h2 id="about-review-heading" className="eyebrow text-spark-ink">
            What customers say
          </h2>
          <Reveal>
            <figure className="mt-8 max-w-5xl">
              <blockquote className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.15] tracking-tight">
                &ldquo;{testimonials[1].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 text-slate">
                <span className="font-semibold text-ink">{testimonials[1].name}</span> · {testimonials[1].location}
              </figcaption>
            </figure>
          </Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href={site.phone.href} variant="ink" icon={<Phone className="size-4" aria-hidden="true" />}>
              Call {site.phone.display}
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost-light" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
              Send an enquiry
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

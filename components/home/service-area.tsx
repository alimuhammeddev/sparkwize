import { MapPin, Phone } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

/**
 * Coverage panel. Sparkwize publishes its coverage as "Oxford and surrounding
 * areas", so that is exactly what we show: no invented town list.
 */
export function ServiceArea() {
  return (
    <section aria-labelledby="area-heading" className="bg-ink py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-spark">Service area</p>
            <h2 id="area-heading" className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Your emergency electrician in Oxford.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
              We cover {site.area.label}, around the clock. Homes and businesses: if the power has gone, we
              can help.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              <div className="bg-ink-2 p-5">
                <dt className="eyebrow text-mist">Coverage</dt>
                <dd className="mt-2 font-medium">Oxford &amp; surrounding areas</dd>
              </div>
              <div className="bg-ink-2 p-5">
                <dt className="eyebrow text-mist">Hours</dt>
                <dd className="mt-2 font-medium">24/7, 365 days a year</dd>
              </div>
            </dl>
            <p className="mt-6 text-[0.95rem] text-mist">Not sure if you&apos;re in our area? Call and ask. It takes a minute.</p>
            <div className="mt-6">
              <ButtonLink href={site.phone.href} icon={<Phone className="size-4" aria-hidden="true" />}>
                Call {site.phone.display}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <CoverageRadar />
        </Reveal>
      </div>
    </section>
  );
}

function CoverageRadar() {
  const rings = [60, 120, 180, 240];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg viewBox="0 0 520 520" className="h-full w-full" role="img" aria-label="Coverage centred on Oxford">
        <defs>
          <radialGradient id="sweep" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgb(255 178 30 / 0.16)" />
            <stop offset="100%" stopColor="rgb(255 178 30 / 0)" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="240" fill="url(#sweep)" />
        {rings.map((r) => (
          <circle key={r} cx="260" cy="260" r={r} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeDasharray="2 6" />
        ))}
        <line x1="20" y1="260" x2="500" y2="260" stroke="rgb(255 255 255 / 0.08)" />
        <line x1="260" y1="20" x2="260" y2="500" stroke="rgb(255 255 255 / 0.08)" />
        {/* Rotating sweep arm */}
        <g className="animate-[spin_9s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: "260px 260px" }}>
          <path d="M260 260 L260 20 A240 240 0 0 1 430 90 Z" fill="rgb(255 178 30 / 0.08)" />
          <line x1="260" y1="260" x2="260" y2="20" stroke="rgb(255 178 30 / 0.5)" />
        </g>
        <text x="268" y="36" fill="rgb(154 165 180)" fontSize="11" fontFamily="var(--font-mono)" letterSpacing="2">
          N
        </text>
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="relative flex size-5 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-spark animate-pulse-ring" />
          <span className="relative size-3 rounded-full bg-spark" />
        </span>
      </div>
      <div className="absolute left-1/2 top-[calc(50%+1.5rem)] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-ink px-4 py-2 text-sm">
        <MapPin className="size-3.5 text-spark" aria-hidden="true" />
        Oxford
      </div>
      <p className="eyebrow absolute bottom-[6%] left-1/2 -translate-x-1/2 whitespace-nowrap text-mist">
        &amp; surrounding areas
      </p>
    </div>
  );
}

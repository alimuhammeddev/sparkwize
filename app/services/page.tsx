import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrical Services in Oxford | Emergency, Repairs & Inspections",
  description:
    "Power outage response, fuse box and breaker repair, faulty wiring and sockets, lighting, EICR and PAT testing, and surge protection across Oxford. 24/7 from Sparkwize.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Electrical Services in Oxford | Sparkwize" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expert services"
        title={
          <>
            Every call answered by a <span className="text-spark">qualified electrician.</span>
          </>
        }
        intro="From a total blackout in the middle of the night to a planned safety inspection, here's how Sparkwize can help. No call centres. No runarounds."
        crumbs={[{ href: "/services", label: "Services" }]}
      >
        <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.phone.href} icon={<Phone className="size-4" aria-hidden="true" />}>
            Call {site.phone.display}
          </ButtonLink>
          <ButtonLink href={site.whatsapp.href} variant="ghost-dark" icon={<MessageCircle className="size-4" aria-hidden="true" />}>
            WhatsApp us
          </ButtonLink>
        </Reveal>
      </PageHero>

      <section aria-label="All services" className="bg-ink pb-24 sm:pb-32">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={s} index={i} priority={i < 3} />
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-16 grid gap-6 rounded-[22px] border border-white/10 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Not sure what you need?</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-mist">
                Describe the problem and a qualified electrician will tell you what&apos;s likely going on and what
                happens next. The price we quote is the price you pay.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <ButtonLink href="/contact" variant="ghost-dark">
                Send an enquiry
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

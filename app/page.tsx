import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq";
import { AboutSplit } from "@/components/home/about-split";
import { Hero } from "@/components/home/hero";
import { ServiceArea } from "@/components/home/service-area";
import { ServicesIndex } from "@/components/home/services-index";
import { Testimonials } from "@/components/home/testimonials";
import { TrustBand } from "@/components/home/trust-band";
import { WhyChoose } from "@/components/home/why-choose";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBand />
      <AboutSplit />

      <section aria-labelledby="services-heading" className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Expert services"
              title={<span id="services-heading">Six services. One number to call.</span>}
              intro="Every call is answered by a qualified, insured electrician. No call centres. No runarounds."
            />
            <Reveal delay={0.1} className="hidden shrink-0 lg:block">
              <ButtonLink href="/services" variant="ghost-dark" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
                All services
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-10 lg:mt-16">
            <ServicesIndex />
          </div>
        </div>
      </section>

      <WhyChoose />
      <Testimonials />
      <ServiceArea />

      <section aria-labelledby="faq-heading" className="bg-paper py-24 text-ink sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="FAQ"
                title={<span id="faq-heading">Good questions.</span>}
                intro="Straight answers about availability, pricing and what to expect."
                tone="light"
              />
            </div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}

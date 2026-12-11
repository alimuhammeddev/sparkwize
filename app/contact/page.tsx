import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | Call an Emergency Electrician in Oxford 24/7",
  description:
    "Call Sparkwize on 07717 455581 for a 24/7 emergency electrician in Oxford and surrounding areas, message us on WhatsApp, or send an enquiry online.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Sparkwize | 24/7 Emergency Electrician" },
};

const channels = [
  {
    icon: Phone,
    label: "Call 24/7",
    value: site.phone.display,
    note: "Fastest for emergencies. Answered by an electrician.",
    href: site.phone.href,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message us",
    note: "Send a photo of the problem.",
    href: site.whatsapp.href,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Power out? <span className="text-spark">Call now.</span>
          </>
        }
        intro="For emergencies, call. You'll speak directly to a qualified electrician, day or night. For non-urgent work and quotes, send us an enquiry below."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section aria-label="Contact details and enquiry form" className="bg-ink pb-24 sm:pb-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {channels.map((c, i) => {
              const Icon = c.icon;
              const external = c.href.startsWith("http");
              return (
                <Reveal key={c.label} delay={i * 0.08}>
                  <a
                    href={c.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group flex items-center gap-5 rounded-[22px] p-6 transition-colors duration-300 sm:p-7 ${
                      i === 0 ? "bg-spark text-ink hover:bg-[#ffc24d]" : "border border-white/12 hover:border-white/40"
                    }`}
                  >
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-full ${
                        i === 0 ? "bg-ink text-spark" : "bg-white/8 text-spark"
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className={`eyebrow block ${i === 0 ? "text-ink/70" : "text-mist"}`}>{c.label}</span>
                      <span className="mt-1 block font-display text-2xl font-semibold tracking-tight sm:text-3xl">{c.value}</span>
                      <span className={`mt-1 block text-sm ${i === 0 ? "text-ink/70" : "text-mist"}`}>{c.note}</span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              );
            })}

            <Reveal delay={0.16}>
              <dl className="grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10">
                <div className="flex gap-4 bg-ink-2 p-6">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-spark" aria-hidden="true" />
                  <div>
                    <dt className="eyebrow text-mist">Service area</dt>
                    <dd className="mt-1.5 font-medium">{site.area.label}</dd>
                  </div>
                </div>
                <div className="flex gap-4 bg-ink-2 p-6">
                  <Clock className="mt-0.5 size-5 shrink-0 text-spark" aria-hidden="true" />
                  <div>
                    <dt className="eyebrow text-mist">Hours</dt>
                    <dd className="mt-1.5 font-medium">24 hours a day, 365 days a year</dd>
                    <dd className="mt-1 text-sm text-mist">Including nights, weekends and bank holidays.</dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[22px] border border-white/10 p-6 text-[0.95rem] leading-relaxed text-mist">
                <p className="font-medium text-bone">Is the whole street dark?</p>
                <p className="mt-1.5">
                  It may be a network fault. In Great Britain, call <a href="tel:105" className="text-bone underline underline-offset-4">105</a>{" "}
                  to reach your local network operator. If it&apos;s just your property, call us.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

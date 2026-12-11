import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle, Phone, TriangleAlert } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ImageReveal, Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { getService, services } from "@/lib/services";
import { commitments, site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      url: `/services/${service.slug}`,
      title: `${service.title} | Sparkwize`,
      description: service.metaDescription,
      images: [{ url: service.image.src, width: service.image.width, height: service.image.height, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]).slice(0, 2);
  const Icon = service.icon;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    url: `${site.url}/services/${service.slug}`,
    areaServed: { "@type": "City", name: site.area.primary },
    provider: { "@id": `${site.url}/#business` },
  };

  return (
    <>
      <PageHero
        eyebrow={`Service ${String(index + 1).padStart(2, "0")} · ${site.area.primary}`}
        title={service.title}
        intro={service.summary}
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${service.slug}`, label: service.title },
        ]}
      >
        <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.phone.href} icon={<Phone className="size-4" aria-hidden="true" />}>
            Call now · {site.phone.display}
          </ButtonLink>
          <ButtonLink href={site.whatsapp.href} variant="ghost-dark" icon={<MessageCircle className="size-4" aria-hidden="true" />}>
            WhatsApp us
          </ButtonLink>
        </Reveal>
      </PageHero>

      <section className="bg-ink pb-24 sm:pb-32">
        <div className="container-x">
          <ImageReveal className="relative aspect-[16/10] sm:aspect-[21/9]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1312px) 1216px, 100vw"
              className="object-cover"
            />
          </ImageReveal>

          <div className="mt-20 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-spark">Overview</p>
                <h2 className="display mt-5 text-[clamp(2rem,4vw,3.25rem)]">How we help</h2>
                <p className="mt-6 text-lg leading-relaxed text-bone/80">{service.intro}</p>
              </Reveal>

              <Reveal delay={0.1} className="mt-14">
                <h3 className="font-display text-2xl font-semibold tracking-tight">What&apos;s included</h3>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 p-4">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-spark text-ink">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span className="text-bone/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1} className="mt-14">
                <h3 className="font-display text-2xl font-semibold tracking-tight">When to call us</h3>
                <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {service.signs.map((sign, i) => (
                    <div key={sign.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr]">
                      <dt className="font-mono text-sm text-spark">{String(i + 1).padStart(2, "0")}</dt>
                      <dd>
                        <p className="font-medium text-bone">{sign.title}</p>
                        <p className="mt-1.5 leading-relaxed text-mist">{sign.body}</p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              {service.safety ? (
                <Reveal delay={0.1} className="mt-10 flex gap-4 rounded-2xl bg-spark/10 p-6 text-bone/90">
                  <TriangleAlert className="mt-0.5 size-5 shrink-0 text-spark" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-bone">Safety note. </span>
                    {service.safety}
                  </p>
                </Reveal>
              ) : null}
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="space-y-4 lg:sticky lg:top-28">
                <div className="rounded-[22px] bg-spark p-7 text-ink">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-spark">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight">
                    Need help with {service.title.toLowerCase()} now?
                  </p>
                  <p className="mt-3 text-ink/75">Speak directly to a qualified electrician, 24/7.</p>
                  <a
                    href={site.phone.href}
                    className="mt-6 flex items-center justify-center gap-2.5 rounded-full bg-ink py-4 font-semibold text-bone transition-colors hover:bg-ink-3"
                  >
                    <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
                  </a>
                  <Link
                    href="/contact"
                    className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink/20 py-3.5 text-sm font-medium transition-colors hover:border-ink/60"
                  >
                    Or send an enquiry
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10">
                  {commitments.map((c) => (
                    <li key={c.title} className="bg-ink-2 p-5">
                      <p className="font-display text-2xl font-semibold tracking-tight">
                        {c.value}
                        {c.unit ? <span className="ml-0.5 font-mono text-xs font-normal text-mist">{c.unit}</span> : null}
                      </p>
                      <p className="mt-1 text-sm text-mist">{c.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-24 border-t border-white/10 pt-16">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[clamp(1.8rem,3.4vw,2.75rem)]">Related services</h2>
              <Link href="/services" className="group hidden items-center gap-2 text-sm font-medium text-mist hover:text-bone sm:inline-flex">
                All services
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {related.map((s) => (
                <li key={s.slug}>
                  <ServiceCard service={s} index={services.indexOf(s)} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={serviceSchema} />
    </>
  );
}

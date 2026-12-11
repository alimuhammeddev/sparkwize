import { MessageCircle, Phone } from "lucide-react";

import { ButtonLink } from "@/components/button";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Lights out? We're on our way.",
  body = "Call now and speak directly to a qualified electrician, day or night. Average response: 45 minutes.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-ink">
      <div className="relative overflow-hidden bg-spark text-ink">
        {/* Subtle line-art: a single circuit trace across the panel */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 hidden h-full w-full opacity-[0.14] lg:block"
        >
          <path
            d="M1220 30 H1080 L1050 60 H960 V110 M1220 170 H1110 L1080 140 H960 V110 M960 110 H900"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="960" cy="110" r="5" fill="currentColor" />
          <circle cx="900" cy="110" r="3" fill="currentColor" />
        </svg>

        <div className="container-x relative py-20 sm:py-28">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow">24/7 · {site.area.label}</p>
              <h2 id="cta-heading" className="display mt-5 text-[clamp(2.6rem,7vw,6.5rem)]">
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{body}</p>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <ButtonLink
                href={site.phone.href}
                variant="ink"
                className="w-full !py-5 text-lg sm:w-auto"
                icon={<Phone className="size-5" aria-hidden="true" />}
              >
                {site.phone.display}
              </ButtonLink>
              <ButtonLink
                href={site.whatsapp.href}
                variant="ghost-light"
                className="w-full sm:w-auto"
                icon={<MessageCircle className="size-4" aria-hidden="true" />}
              >
                Message us on WhatsApp
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

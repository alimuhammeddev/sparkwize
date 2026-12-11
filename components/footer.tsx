import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { Logo } from "@/components/logo";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="relative border-t border-white/8 bg-ink pb-28 pt-20 md:pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-mist">
              Licensed emergency electricians serving {site.area.label} 24/7, 365 days a year.
            </p>
            <a
              href={site.phone.href}
              className="group mt-8 inline-flex items-baseline gap-3 font-display text-3xl font-semibold tracking-tight text-bone transition-colors hover:text-spark"
            >
              {site.phone.display}
              <ArrowUpRight
                className="size-5 self-center text-spark transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow text-mist">Company</h2>
              <ul className="mt-5 space-y-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[0.95rem] text-bone/85 transition-colors hover:text-spark">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy" className="text-[0.95rem] text-bone/85 transition-colors hover:text-spark">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-mist">Services</h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="text-[0.95rem] text-bone/85 transition-colors hover:text-spark"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-mist">Get in touch</h2>
              <ul className="mt-5 space-y-4 text-[0.95rem] text-bone/85">
                <li>
                  <a href={site.phone.href} className="flex items-start gap-3 transition-colors hover:text-spark">
                    <Phone className="mt-0.5 size-4 shrink-0 text-spark" aria-hidden="true" />
                    {site.phone.international}
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 transition-colors hover:text-spark"
                  >
                    <MessageCircle className="mt-0.5 size-4 shrink-0 text-spark" aria-hidden="true" />
                    Message us on WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-spark" aria-hidden="true" />
                  {site.area.label}
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-spark" aria-hidden="true" />
                  24/7, including bank holidays
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div aria-hidden="true" className="mt-20 select-none overflow-hidden">
          <p className="display whitespace-nowrap text-[clamp(4rem,17vw,15rem)] leading-[0.8] text-white/[0.04]">
            Sparkwize
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/8 pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-bone">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-bone">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

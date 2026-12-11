import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";

import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-ink pb-20 pt-36">
      <div aria-hidden="true" className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x relative">
        <p className="eyebrow text-spark">Error 404</p>
        <h1 className="display mt-5 max-w-3xl text-[clamp(2.75rem,7vw,6rem)]">This circuit&apos;s dead.</h1>
        <p className="mt-6 max-w-lg text-lg text-mist">
          The page you&apos;re looking for doesn&apos;t exist or has moved. If you need an electrician, we&apos;re still
          here 24/7.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 px-6 py-3.5 font-medium transition-colors hover:border-white/60"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
          </Link>
          <a
            href={site.phone.href}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-spark px-6 py-3.5 font-medium text-ink transition-colors hover:bg-[#ffc24d]"
          >
            <Phone className="size-4" aria-hidden="true" /> Call {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

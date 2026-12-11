import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sparkwize collects, uses and protects personal information when you contact us or use this website.",
  alternates: { canonical: "/privacy" },
};

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        This website is operated by {site.legalName} (&ldquo;Sparkwize&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We
        are the data controller for personal information collected through this website and when you contact us. You
        can reach us by phone on <a href={site.phone.href}>{site.phone.international}</a>.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What information we collect",
    body: (
      <>
        <p>We only collect the information we need to respond to you and carry out work. This may include:</p>
        <ul>
          <li>your name, phone number and, if you provide it, your email address;</li>
          <li>your postcode or address, so we can reach you and confirm you are in our service area;</li>
          <li>details of the electrical problem or work you need, including any photos you choose to send;</li>
          <li>records of calls, messages and the work we carry out for you.</li>
        </ul>
        <p>
          When you submit our online enquiry form, the information you enter is sent to us so we can reply. We do not
          use advertising or tracking cookies on this website.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>respond to your call, message or enquiry;</li>
          <li>arrange, carry out and follow up on electrical work, including our Spotless Guarantee;</li>
          <li>provide quotes, invoices and any certificates or reports relating to the work;</li>
          <li>meet our legal, insurance and accounting obligations.</li>
        </ul>
        <p>We do not sell your personal information, and we do not use it for marketing without your consent.</p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    title: "Our lawful basis",
    body: (
      <p>
        Under UK data protection law (the UK GDPR and the Data Protection Act 2018), we process your information
        because it is necessary to take steps at your request before entering into a contract, or to perform a contract
        with you; because we have a legal obligation (for example, keeping financial records); or, where you have given
        it, with your consent, which you may withdraw at any time.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <p>
        We only share your information where needed to provide our service, for example with service providers who
        help us run our business (such as communications, IT and accounting providers), our insurers, or where we are
        required to by law. Messages sent via WhatsApp are also subject to WhatsApp&apos;s own privacy policy.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry details only as long as needed to respond and follow up. Records of work carried out, quotes
        and invoices are kept for as long as required for legal, insurance and accounting purposes.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>ask for a copy of the personal information we hold about you;</li>
          <li>ask us to correct information that is wrong or incomplete;</li>
          <li>ask us to delete your information, or restrict how we use it, in certain circumstances;</li>
          <li>object to our processing, and withdraw consent where we rely on it.</li>
        </ul>
        <p>
          To exercise any of these rights, please <Link href="/contact">contact us</Link>. If you are unhappy with how
          we have handled your information, you can complain to the Information Commissioner&apos;s Office (ICO) at{" "}
          <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
            ico.org.uk
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The latest version will always be published on this page.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How we collect, use and protect your personal information when you contact Sparkwize or use this website."
        crumbs={[{ href: "/privacy", label: "Privacy Policy" }]}
      />
      <section className="bg-paper py-20 text-ink sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-spark-ink">On this page</p>
              <ol className="mt-5 space-y-2.5 text-[0.95rem]">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-slate transition-colors hover:text-ink">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="max-w-3xl lg:col-span-8 lg:col-start-5">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-ink/10 py-10 first:border-t-0 first:pt-0">
                <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h2>
                <div className="mt-5 space-y-4 leading-relaxed text-slate [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {s.body}
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}

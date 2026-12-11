import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { commitments } from "@/lib/site";

/** Credibility at a glance: the four commitments Sparkwize publishes. */
export function TrustBand() {
  return (
    <section aria-labelledby="trust-heading" className="bg-paper text-ink">
      <div className="container-x py-16 sm:py-20">
        <h2 id="trust-heading" className="sr-only">
          Our commitments
        </h2>
        <ul className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:divide-x lg:divide-ink/10">
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <p className="display flex items-baseline text-[clamp(2.75rem,5.5vw,4.5rem)]">
                <CountUp value={c.value} />
                {c.unit ? (
                  <span className="ml-1 font-mono text-base font-normal tracking-normal text-slate">{c.unit}</span>
                ) : null}
              </p>
              <p className="mt-3 flex items-center gap-2 font-medium">
                <span className="h-px w-5 bg-spark-deep" aria-hidden="true" />
                {c.title}
              </p>
              <p className="mt-2 max-w-[16rem] text-[0.95rem] leading-relaxed text-slate">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

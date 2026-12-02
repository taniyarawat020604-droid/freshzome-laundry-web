import { testimonials } from "@/lib/site-config";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";

export function Testimonials() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="balance font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              What customers are saying
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/70">
              This section is ready for Freshzone&rsquo;s real customer
              reviews — shown here as sample placeholders until then.
            </p>
          </div>
        </Reveal>

        <RevealGroup
          stagger={0.1}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            <RevealItem key={i}>
              <figure className="flex h-full flex-col justify-between rounded-[1.5rem] border border-dashed border-ink/15 bg-ivory-deep p-7">
                <blockquote className="font-display text-[1.3rem] italic leading-snug text-ink/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <div className="text-sm font-semibold text-ink">{t.name}</div>
                  <div className="mt-0.5 text-xs font-medium text-sage-deep/80">
                    {t.detail}
                  </div>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

import { howItWorks } from "@/lib/site-config";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-navy py-24 text-ivory md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="balance font-display text-4xl leading-[1.08] sm:text-5xl">
              How it works
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ivory/70">
              A straightforward path from a phone call to fresh, ready-to-wear
              clothes.
            </p>
          </div>
        </Reveal>

        <RevealGroup
          stagger={0.14}
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {howItWorks.map((step, i) => (
            <RevealItem key={step.step} className="relative">
              <div className="font-display text-[3.25rem] leading-none text-sage">
                {step.step}
              </div>
              <h3 className="mt-4 text-[1.2rem] font-semibold text-ivory">
                {step.title}
              </h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-ivory/65">
                {step.description}
              </p>
              {i < howItWorks.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-gradient-to-r from-ivory/20 to-transparent lg:block" />
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

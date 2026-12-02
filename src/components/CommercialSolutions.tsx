import Image from "next/image";
import { commercialSolutions } from "@/lib/site-config";
import { images } from "@/lib/images";
import { Reveal } from "./ui/Reveal";

export function CommercialSolutions() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 text-ivory md:py-32">
      <div className="absolute inset-0">
        <Image
          src={images.commercialPrimary}
          alt="Commercial laundry equipment"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/95 to-navy-deep/70" />
      </div>

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="mb-5 text-[0.95rem] font-medium text-sky">For Businesses</p>
          <h2 className="balance font-display text-4xl leading-[1.08] sm:text-5xl">
            {commercialSolutions.heading}
          </h2>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ivory/70">
            {commercialSolutions.description}
          </p>
          <a
            href="#contact"
            className="mt-9 inline-block rounded-full bg-sage px-7 py-3.5 text-[0.98rem] font-semibold text-ivory shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sage-deep"
          >
            {commercialSolutions.ctaLabel}
          </a>
        </Reveal>

        <Reveal
          delay={0.1}
          className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[1.75rem] shadow-card lg:max-w-none"
        >
          <Image
            src={images.commercialSecondary}
            alt="Laundry equipment maintenance"
            fill
            sizes="(min-width: 1024px) 40vw, 85vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

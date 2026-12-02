import Image from "next/image";
import { images } from "@/lib/images";
import { Reveal } from "./ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden py-28 text-ivory md:py-36">
      <Image
        src={images.finalCta}
        alt="Freshly folded clothes"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-navy-deep/75" />

      <Reveal className="container-page relative text-center">
        <h2 className="balance mx-auto max-w-2xl font-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          Give your clothes the Freshzone treatment.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-ivory/75">
          Make laundry one less thing to worry about.
        </p>
        <a
          href="#contact"
          className="mt-9 inline-block rounded-full bg-ivory px-8 py-3.5 text-[0.98rem] font-semibold text-navy shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
        >
          Get in Touch
        </a>
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import { whyChoose } from "@/lib/site-config";
import { images } from "@/lib/images";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";

export function About() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] shadow-card lg:mx-0">
          <Image
            src={images.whyChoose}
            alt="Freshly cleaned fabrics, carefully folded"
            fill
            sizes="(min-width: 1024px) 40vw, 85vw"
            className="object-cover"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 text-[0.95rem] font-medium text-sage-deep">
              About Freshzone
            </p>
            <h2 className="balance font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              Why Delhi trusts Freshzone with their wardrobe
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink/70">
              Freshzone brings together everyday laundry, fine dry cleaning
              and specialised fabric care under one roof, run by people who
              understand what different fabrics actually need.
            </p>
          </Reveal>

          <RevealGroup stagger={0.1} className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2">
            {whyChoose.map((point) => (
              <RevealItem key={point.title} className="border-t border-ink/10 pt-5">
                <h3 className="text-[1.05rem] font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/65">
                  {point.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

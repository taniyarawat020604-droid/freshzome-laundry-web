"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site-config";
import { images } from "@/lib/images";
import { Reveal } from "./ui/Reveal";

export function Services() {
  return (
    <section id="services" className="bg-ivory py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="balance font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              Care for every fabric in your wardrobe
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/70">
              From everyday cottons to bridal embroidery, each garment is
              handled according to what it actually needs.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 0.08}>
              <ServiceCard
                name={service.name}
                description={service.description}
                image={images[service.image]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  name,
  description,
  image,
}: {
  name: string;
  description: string;
  image: string;
}) {
  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-ivory-deep"
    >
      <div className="relative w-full overflow-hidden aspect-[4/3]">
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="font-display text-[1.45rem] text-ink">{name}</h3>
        <p className="flex-1 text-[0.97rem] leading-relaxed text-ink/65">{description}</p>
        <a
          href="#contact"
          className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sage-deep"
        >
          Learn more
          <motion.span
            variants={{ rest: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }}
            transition={{ duration: 0.25 }}
            className="inline-flex"
          >
            <ArrowUpRight size={16} />
          </motion.span>
        </a>
      </div>
    </motion.article>
  );
}

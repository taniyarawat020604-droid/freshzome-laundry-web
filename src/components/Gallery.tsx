"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { Reveal } from "./ui/Reveal";

const aspects = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]"];

function splitColumns<T>(items: T[], columnCount: number) {
  const columns: T[][] = Array.from({ length: columnCount }, () => []);
  items.forEach((item, i) => columns[i % columnCount].push(item));
  return columns;
}

function GalleryColumn({ items, offset }: { items: string[]; offset: number }) {
  return (
    <div className="flex flex-1 flex-col gap-4">
      {items.map((src, i) => (
        <motion.div
          key={src}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`group relative overflow-hidden rounded-2xl ${aspects[(i + offset) % aspects.length]}`}
        >
          <Image
            src={src}
            alt="Laundry and fabric-care process"
            fill
            sizes="(min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </motion.div>
      ))}
    </div>
  );
}

export function Gallery() {
  const twoCol = splitColumns(images.gallery, 2);
  const threeCol = splitColumns(images.gallery, 3);

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="balance font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              A look inside the process
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/70">
              Illustrative photography of the laundry and fabric-care process
              — to be replaced with Freshzone&rsquo;s own photography.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex gap-4 sm:hidden">
          {twoCol.map((col, i) => (
            <GalleryColumn key={i} items={col} offset={i} />
          ))}
        </div>
        <div className="mt-12 hidden gap-4 sm:flex">
          {threeCol.map((col, i) => (
            <GalleryColumn key={i} items={col} offset={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

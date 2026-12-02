"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

const floatLabels = [
  { text: "Freshness Delivered", className: "left-[-6%] top-[12%] md:left-[-10%]" },
  { text: "Expert Fabric Care", className: "right-[-4%] top-[42%] md:right-[-8%]" },
  { text: "Everyday Convenience", className: "left-[2%] bottom-[6%] md:left-[-4%]" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pb-20 pt-32 md:pb-28 md:pt-40"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="relative z-10"
        >
          <motion.p variants={item} className="mb-6 text-[0.95rem] font-medium text-sage-deep">
            Laundry &amp; Dry Cleaning · Rohini &amp; Begumpur, Delhi
          </motion.p>

          <motion.h1
            variants={item}
            className="balance font-display text-[2.75rem] leading-[1.05] text-ink sm:text-[3.4rem] lg:text-[3.9rem]"
          >
            Your clothes deserve a{" "}
            <span className="italic text-sage-deep">fresher</span> life.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-[1.08rem] leading-relaxed text-ink/70"
          >
            Professional laundry and fabric care that keeps your wardrobe
            looking its best. Experience convenience, quality and care with
            Freshzone.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-navy px-7 py-3.5 text-[0.98rem] font-semibold text-ivory shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
            >
              Schedule a Pickup
            </a>
            <a
              href="#services"
              className="rounded-full border border-ink/15 px-7 py-3.5 text-[0.98rem] font-semibold text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-ink/5"
            >
              Explore Our Services
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src={images.hero}
              alt="Freshly laundered and neatly folded clothes"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>

          {floatLabels.map((label, i) => (
            <motion.div
              key={label.text}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 + i * 0.12 }}
              className={`absolute hidden rounded-full border border-ink/10 bg-ivory/95 px-4 py-2 text-sm font-medium text-ink shadow-soft backdrop-blur sm:block ${label.className}`}
            >
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
                className="inline-block"
              >
                {label.text}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

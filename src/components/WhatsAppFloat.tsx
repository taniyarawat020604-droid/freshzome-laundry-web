"use client";

import { motion } from "framer-motion";
import { business } from "@/lib/site-config";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

export function WhatsAppFloat() {
  const href = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Freshzone on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-sage text-ivory shadow-card"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </motion.a>
  );
}

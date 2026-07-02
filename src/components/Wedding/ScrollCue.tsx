"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

type ScrollCueProps = {
  dark?: boolean;
};

export default function ScrollCue({ dark = false }: ScrollCueProps) {
  return (
    <motion.div
      className={`flex flex-col items-center gap-1 text-xs tracking-[0.18em] ${
        dark ? "text-muted/75" : "text-white/90 text-shadow-soft"
      }`}
      animate={{ y: [0, 7, 0] }}
      transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
    >
      <span>اسحب للأسفل</span>
      <ChevronDown className={`h-5 w-5 ${dark ? "text-gold/75" : "text-white"}`} />
    </motion.div>
  );
}

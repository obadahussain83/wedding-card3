"use client";

import { motion } from "framer-motion";

export default function FloatingDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -right-16 top-12 h-72 w-72 rounded-full border border-gold/15 bg-white/25 blur-sm"
        animate={{ y: [0, 18, 0], opacity: [0.35, 0.62, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-20 bottom-16 h-80 w-80 rounded-full border border-blush/20 bg-champagne/30"
        animate={{ y: [0, -16, 0], x: [0, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="floral-corner absolute right-0 top-0 h-64 w-64 rotate-90 opacity-35"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="floral-corner absolute bottom-0 left-0 h-64 w-64 -rotate-90 opacity-30"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

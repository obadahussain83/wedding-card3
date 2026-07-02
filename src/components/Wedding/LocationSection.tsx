"use client";

import { motion } from "framer-motion";
import { LocationIcon, weddingConfig } from "@/data/weddingConfig";
import LuxuryFloralFrame from "./LuxuryFloralFrame";

export default function LocationSection() {
  return (
    <LuxuryFloralFrame variant="location" className="relative z-10 px-5 py-8">
      <div className="relative mx-auto flex h-full max-w-3xl flex-col items-center justify-center text-center">
        <motion.div initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.58 }}>
          <LocationIcon className="mx-auto h-16 w-16 text-gold drop-shadow" />
          <h2 className="mt-4 font-display text-5xl font-bold text-ink">موقع الحفل</h2>
        </motion.div>
        <motion.div
          className="mt-8 w-full max-w-md rounded-[28px] border border-white/50 bg-white/78 p-7 shadow-[0_22px_55px_rgba(42,32,36,.18)] backdrop-blur"
          initial={{ y: 24, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.62, delay: 0.08 }}
        >
          <div className="mx-auto mb-6 flex h-36 w-full items-center justify-center rounded-[24px] bg-[radial-gradient(circle_at_50%_45%,rgba(198,168,106,.2),transparent_7rem),linear-gradient(135deg,#fff,#f3e8e2)]">
            <LocationIcon className="h-12 w-12 text-gold-dark" />
          </div>
          <h3 className="font-display text-3xl font-bold text-ink">{weddingConfig.venueName}</h3>
          <p className="mt-2 text-lg leading-8 text-muted">{weddingConfig.venueAddress}</p>
          <a
            href={weddingConfig.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex rounded-full bg-gold px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(198,168,106,.28)]"
          >
            افتح الموقع على الخريطة
          </a>
        </motion.div>
      </div>
    </LuxuryFloralFrame>
  );
}

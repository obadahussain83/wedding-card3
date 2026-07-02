"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DiamondIcon, coupleNames, weddingConfig } from "@/data/weddingConfig";
import LuxuryFloralFrame from "./LuxuryFloralFrame";

export default function ShareSection() {
  const [message, setMessage] = useState("");

  const shareInvitation = async () => {
    const url = window.location.href;
    const shareData = { title: weddingConfig.shareTitle, text: weddingConfig.shareText, url };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(url);
    setMessage("تم نسخ رابط الدعوة");
    window.setTimeout(() => setMessage(""), 2600);
  };

  return (
    <LuxuryFloralFrame variant="share" className="relative z-10 overflow-hidden px-5 py-8">
      <motion.div
        className="relative mx-auto flex h-full max-w-3xl flex-col items-center justify-center text-center"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.62 }}
      >
        <DiamondIcon className="h-16 w-16 text-gold drop-shadow" />
        <p className="mt-7 text-2xl text-ink/75 text-shadow-soft">بحضوركم تكتمل فرحتنا</p>
        <h2 className="gold-text mt-5 font-display text-7xl font-bold leading-tight sm:text-8xl">{coupleNames}</h2>
        <button
          type="button"
          onClick={shareInvitation}
          className="mt-9 rounded-full bg-white/86 px-10 py-4 text-lg font-bold text-gold-dark shadow-[0_14px_34px_rgba(43,35,32,.12)] backdrop-blur transition active:scale-[0.98]"
        >
          مشاركة الدعوة
        </button>
        <p className="mt-4 min-h-7 text-base font-semibold text-muted text-shadow-soft" role="status">
          {message}
        </p>
      </motion.div>
    </LuxuryFloralFrame>
  );
}

"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { weddingConfig } from "@/data/weddingConfig";
import LuxuryFloralFrame from "./LuxuryFloralFrame";

export default function OpeningCard({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 650);
  };

  return (
    <LuxuryFloralFrame variant="cover" className="relative z-10">
    <motion.div className="full-page-section relative z-10"
      animate={opening ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
      transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
      <div className="invitation-content opening-content">
        <div className="royal-ornament">❦</div>
        <p className="welcome">{weddingConfig.introText}</p>
        <h1 className="opening-names">
          <span>{weddingConfig.groomName}</span>
          <em>♥</em>
          <span>{weddingConfig.brideName}</span>
        </h1>
        <button type="button" onClick={open} className="invitation-seal" aria-label="اضغط لفتح الدعوة">
          <small>❦</small><span>اضغط لفتح<br />الدعوة</span><small>❦</small>
        </button>
        <p className="opening-dua">{weddingConfig.mainDua}</p>
      </div>
    </motion.div>
    </LuxuryFloralFrame>
  );
}

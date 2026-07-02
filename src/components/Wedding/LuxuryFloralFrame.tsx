"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./LuxuryFloralFrame.module.css";

type FrameVariant = "cover" | "invitation" | "countdown" | "schedule" | "location" | "share";

export default function LuxuryFloralFrame({
  children, className = "", variant = "invitation"
}: { children: React.ReactNode; className?: string; variant?: FrameVariant }) {
  const flower = "/images/wedding/floral/luxury-cluster.png";
  const dense = variant === "cover";
  return (
    <section className={`${styles.frame} ${styles[variant]} ${className}`}>
      <div className={styles.sparkles} />
      <div className={`${styles.ornament} ${styles.top}`}>❦</div>
      <div className={`${styles.ornament} ${styles.bottom}`}>ـ ❧ ـ</div>
      <motion.div className={styles.flowers} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .9 }}>
        <Image className={`${styles.cluster} ${styles.bottomLeft}`} src={flower} alt="" width={1536} height={1024} priority={dense} />
        {(dense || variant === "invitation" || variant === "share") && <Image className={`${styles.cluster} ${styles.bottomRight}`} src={flower} alt="" width={1536} height={1024} priority={dense} />}
        {(dense || variant === "schedule" || variant === "location") && <Image className={`${styles.cluster} ${styles.topRight}`} src={flower} alt="" width={1536} height={1024} />}
        {dense && <Image className={`${styles.cluster} ${styles.topLeft}`} src={flower} alt="" width={1536} height={1024} />}
      </motion.div>
      <motion.div className={styles.content} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .62, delay: .08 }}>
        {children}
      </motion.div>
    </section>
  );
}

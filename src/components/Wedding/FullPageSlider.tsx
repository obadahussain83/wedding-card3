"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ScheduleTimeline from "./ScheduleTimeline";
import CountdownSection from "./CountdownSection";
import { weddingConfig } from "@/data/weddingConfig";

export default function FullPageSlider() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [page, setPage] = useState(0);
  const [locked, setLocked] = useState(false);
  const touchY = useRef<number | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  const move = (direction: number) => {
    if (!opened || locked) return;
    setPage(current => Math.max(0, Math.min(4, current + direction)));
    setLocked(true);
    window.setTimeout(() => setLocked(false), 750);
  };

  const openEnvelope = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => setOpened(true), 1250);
  };

  const pageStyle = (index: number) => ({
    transform: `translateY(${(index - page) * 100}%)`,
    visibility: Math.abs(index - page) > 1 ? "hidden" as const : "visible" as const
  });

  return (
    <main className={`reference-invite ${opening ? "is-opening" : ""} ${opened ? "is-opened" : ""}`}>
      <AnimatePresence>
        {loading && (
          <motion.div className="invite-loader" exit={{ opacity: 0 }} transition={{ duration: .55 }}>
            <span />
            <p>الصورة قيد التحضير</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!loading && !opened && (
          <motion.section
            className="envelope-cover"
            exit={{ opacity: 0 }}
            transition={{ duration: .85 }}
          >
            <div className="cover-paper cover-paper-left" />
            <div className="cover-paper cover-paper-right" />
            <button className="wax-seal" onClick={openEnvelope} aria-label="فتح الدعوة">
              <span>♡</span>
              <small>اضغط لفتح الدعوة</small>
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <div
        className="invite-pages"
        aria-hidden={!opened}
        onWheel={event => {
          if (Math.abs(event.deltaY) > 25) move(event.deltaY > 0 ? 1 : -1);
        }}
        onTouchStart={event => { touchY.current = event.touches[0]?.clientY ?? null; }}
        onTouchEnd={event => {
          if (touchY.current === null) return;
          const delta = touchY.current - (event.changedTouches[0]?.clientY ?? touchY.current);
          touchY.current = null;
          if (Math.abs(delta) > 45) move(delta > 0 ? 1 : -1);
        }}
      >
      <section className="aisle-hero slide-page" style={pageStyle(0)}>
        <div className="aisle-shade" />
        {opened && <div className="falling-petals" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => (
            <i key={index} style={{
              left: `${(index * 37 + 7) % 96}%`,
              animationDelay: `${(index % 9) * .28}s`,
              animationDuration: `${5 + (index % 5) * .65}s`
            }} />
          ))}
        </div>}
        <motion.div className="reference-copy" initial={{ opacity: 0 }} animate={{ opacity: loading ? 0 : 1 }} transition={{ duration: 1, delay: .15 }}>
          <p className="dua">{weddingConfig.mainDua}</p>
          <div className="thin-rule" />
          <span className="sparkle">✦</span>
          <p className="honor">تتشرف عائلتا</p>
          <div className="families">
            <p><b>{weddingConfig.groomFather}</b></p>
            <p><b>{weddingConfig.brideFather}</b></p>
          </div>
          <p className="invitation-line">بدعوتكم لحضور حفل زفاف نجليهما</p>
          <h1><span>{weddingConfig.groomName}</span><i>&amp;</i><span>{weddingConfig.brideName}</span></h1>
        </motion.div>
        <button type="button" onClick={() => move(1)} className="scroll-down">اسحب للأسفل<ChevronDown /></button>
      </section>

      <div className="slide-page" style={pageStyle(1)}><CountdownSection /></div>

      <div className="slide-page" style={pageStyle(2)}><ScheduleTimeline /></div>

      <section className="reference-location slide-page" style={pageStyle(3)}>
        <div className="location-card">
          <MapPin />
          <p>مكان الحفل</p>
          <h2>{weddingConfig.venueName}</h2>
          <span>{weddingConfig.venueAddress}</span>
          <a href={weddingConfig.mapUrl} target="_blank" rel="noreferrer">فتح الموقع على الخريطة</a>
        </div>
      </section>

      <section className="farewell-page slide-page" style={pageStyle(4)}>
        <div className="farewell-card">
          <div className="farewell-names">
            <span>{weddingConfig.groomName}</span><i>&amp;</i><span>{weddingConfig.brideName}</span>
          </div>
          <p>شكرًا لمشاركتكم معنا هذه الفرحة</p>
          <div className="farewell-rings" aria-hidden="true"><i /><i /><span>♢</span></div>
          <small>ننتظركم بكل الحب</small>
        </div>
      </section>
      </div>
    </main>
  );
}

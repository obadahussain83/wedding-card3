"use client";

import { Gem } from "lucide-react";
import { useEffect, useState } from "react";
import { weddingConfig } from "@/data/weddingConfig";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(): TimeLeft {
  const diff = Math.max(new Date(weddingConfig.weddingDate).getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState<TimeLeft | null>(null);
  useEffect(() => {
    setTime(getTimeLeft());
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const items = [
    ["يوم", time?.days],
    ["ساعة", time?.hours],
    ["دقيقة", time?.minutes],
    ["ثانية", time?.seconds]
  ];

  return (
    <section className="countdown-page">
      <div className="countdown-content">
        <p className="countdown-kicker">موعدنا يقترب</p>
        <h2>العدّ التنازلي</h2>
        <p className="countdown-subtitle">لحظات تفصلنا عن اللقاء</p>
        <div className="countdown-boxes">
          {items.map(([label, value]) => (
            <div className="countdown-box" key={label}>
              <strong>{value === undefined ? "--" : String(value).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="rings-art" aria-hidden="true">
          <i /><i /><Gem />
        </div>
      </div>
    </section>
  );
}

"use client";

import { MapPin } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export default function ScheduleTimeline() {
  return (
    <section id="program" className="reference-program">
      <h2>برنامج الحفل</h2>
      <div className="timeline">
        {weddingConfig.schedule.map((event, index) => {
          const Icon = event.icon;
          return (
            <article key={event.title} className={index % 2 ? "left" : "right"}>
              <span className="dot" />
              <Icon className="event-icon" strokeWidth={1.2} />
              <small>{event.date}</small>
              <h3>{event.title}</h3>
              <p>{event.place}</p>
              <b>{event.time}</b>
              <a href={weddingConfig.mapUrl} target="_blank" rel="noreferrer">الموقع <MapPin /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

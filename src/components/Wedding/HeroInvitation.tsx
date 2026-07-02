"use client";

import { weddingConfig } from "@/data/weddingConfig";
import LuxuryFloralFrame from "./LuxuryFloralFrame";
import ScrollCue from "./ScrollCue";

export default function HeroInvitation() {
  return (
    <LuxuryFloralFrame variant="invitation" className="relative z-10">
      <div className="invitation-content hero-content">
        <p className="hero-dua">{weddingConfig.mainDua}</p>
        <div className="mini-divider"><i /></div>
        <p className="families-title">❧ تتشرف عائلتا ❧</p>
        <div className="parents">
          <p>{weddingConfig.groomFather} و {weddingConfig.groomMother}</p>
          <p>{weddingConfig.brideFather} و {weddingConfig.brideMother}</p>
        </div>
        <p className="invite-line">بدعوتكم لحضور حفل زفاف نجليهما</p>
        <div className="couple-line">
          <strong>{weddingConfig.groomName}</strong><span>&amp;</span><strong>{weddingConfig.brideName}</strong>
        </div>
        <div className="flourish">〰 ♥ 〰</div>
      </div>
      <div className="hero-scroll"><ScrollCue dark /></div>
    </LuxuryFloralFrame>
  );
}

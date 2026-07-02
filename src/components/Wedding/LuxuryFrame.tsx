export default function LuxuryFrame({ oval = false }: { oval?: boolean }) {
  return (
    <>
      <div className={`luxury-frame ${oval ? "luxury-frame--oval" : ""}`} aria-hidden="true" />
      <svg className="botanical botanical--left" viewBox="0 0 240 420" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M18 415C48 326 72 259 115 192C146 144 166 93 178 14" />
          <path d="M67 307C30 298 14 272 8 240M86 270c44-4 70-28 91-60M112 196c-35-8-55-32-64-67M139 151c36-12 57-38 72-70" />
        </g>
        <g fill="currentColor" opacity=".16">
          <ellipse cx="40" cy="287" rx="20" ry="43" transform="rotate(-45 40 287)" />
          <ellipse cx="135" cy="241" rx="21" ry="48" transform="rotate(48 135 241)" />
          <ellipse cx="76" cy="158" rx="19" ry="46" transform="rotate(-38 76 158)" />
          <ellipse cx="177" cy="111" rx="19" ry="43" transform="rotate(42 177 111)" />
        </g>
      </svg>
      <svg className="botanical botanical--right" viewBox="0 0 240 420" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M18 415C48 326 72 259 115 192C146 144 166 93 178 14" />
          <path d="M67 307C30 298 14 272 8 240M86 270c44-4 70-28 91-60M112 196c-35-8-55-32-64-67M139 151c36-12 57-38 72-70" />
        </g>
        <g fill="currentColor" opacity=".16">
          <ellipse cx="40" cy="287" rx="20" ry="43" transform="rotate(-45 40 287)" />
          <ellipse cx="135" cy="241" rx="21" ry="48" transform="rotate(48 135 241)" />
          <ellipse cx="76" cy="158" rx="19" ry="46" transform="rotate(-38 76 158)" />
          <ellipse cx="177" cy="111" rx="19" ry="43" transform="rotate(42 177 111)" />
        </g>
      </svg>
      <div className="peony peony--left" aria-hidden="true"><i /><i /><i /><i /><b /></div>
      <div className="peony peony--right" aria-hidden="true"><i /><i /><i /><i /><b /></div>
    </>
  );
}

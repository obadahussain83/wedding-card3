"use client";

type SideDotsProps = {
  labels: string[];
  activeIndex: number;
  onNavigate: (index: number) => void;
  visible: boolean;
};

export default function SideDots({ labels, activeIndex, onNavigate, visible }: SideDotsProps) {
  if (!visible) return null;

  return (
    <nav className="fixed left-3 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3" aria-label="أقسام الدعوة">
      {labels.map((label, index) => (
        <button
          key={label}
          type="button"
          title={label}
          aria-label={label}
          aria-current={activeIndex === index ? "true" : undefined}
          onClick={() => onNavigate(index)}
          className={`rounded-full border border-gold/25 transition-all duration-300 ${
            activeIndex === index
              ? "h-9 w-2.5 bg-gold/80 shadow-[0_0_18px_rgba(198,168,106,.35)]"
              : "h-2.5 w-2.5 bg-white/65 shadow-[0_4px_14px_rgba(43,35,32,.08)]"
          }`}
        />
      ))}
    </nav>
  );
}

/** Vault door as a fine line drawing, for dark green surfaces. Decorative only. */
export function VaultIllustration({ className }: { className?: string }) {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2;
    const inner = i % 5 === 0 ? 132 : 140;
    return {
      x1: (200 + Math.cos(a) * inner).toFixed(2),
      y1: (200 + Math.sin(a) * inner).toFixed(2),
      x2: (200 + Math.cos(a) * 148).toFixed(2),
      y2: (200 + Math.sin(a) * 148).toFixed(2),
      major: i % 5 === 0,
    };
  });
  const spokes = [0, 60, 120];
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="14" width="372" height="372" rx="30" className="stroke-ivory/25" strokeWidth="1.25" />
      <rect x="30" y="30" width="340" height="340" rx="20" className="stroke-ivory/10" strokeWidth="1" />
      <circle cx="200" cy="200" r="160" className="stroke-ivory/35" strokeWidth="1.25" />
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} className={t.major ? "stroke-gold" : "stroke-ivory/30"} strokeWidth="1.25" strokeLinecap="round" />
      ))}
      <circle cx="200" cy="200" r="112" className="stroke-ivory/20" strokeWidth="1" />
      <circle cx="200" cy="200" r="84" className="stroke-gold/70" strokeWidth="1.25" strokeDasharray="2 9" strokeLinecap="round" />
      {spokes.map((deg) => (
        <line key={deg} x1="120" y1="200" x2="280" y2="200" className="stroke-ivory/70" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${deg} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="30" className="fill-forest stroke-gold" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="5" className="fill-gold" />
      <path d="M372 150v36M372 214v36" className="stroke-gold" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

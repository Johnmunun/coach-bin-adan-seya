// Bord ondulé entre deux sections : la couleur est celle de la section précédente.
export default function WaveEdge({ className }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -top-0.5 h-[clamp(1.5rem,4vw,3.75rem)] w-full ${className}`}>
      <path fill="currentColor" d="M0 0H1440V22C1300 66 1150 62 960 34C760 4 610 2 420 30C250 55 110 52 0 26Z" />
    </svg>
  );
}

import { useId } from 'react';

/**
 * Original abstract illustration (inline SVG, no external assets): a video
 * frame, an audio waveform and content tiles. Not a product screenshot.
 */
export function MediaToolkitIllustration({ alt }: { alt: string }) {
  const titleId = useId();
  const bars = [18, 34, 52, 30, 62, 44, 70, 38, 56, 26, 48, 64, 32, 20];
  return (
    <svg viewBox="0 0 480 360" role="img" aria-labelledby={titleId} className="h-auto w-full">
      <title id={titleId}>{alt}</title>
      <rect x="0" y="0" width="480" height="360" rx="28" className="fill-accent" />
      <circle cx="420" cy="52" r="70" className="fill-primary/10" />
      <circle cx="40" cy="330" r="90" className="fill-primary/10" />

      {/* Video frame */}
      <rect x="40" y="40" width="270" height="170" rx="18" className="fill-card stroke-border" strokeWidth="2" />
      <rect x="56" y="56" width="238" height="120" rx="10" className="fill-primary/15" />
      <circle cx="175" cy="116" r="30" className="fill-primary" />
      <path d="M166 101 L192 116 L166 131 Z" className="fill-primary-foreground" />
      <rect x="56" y="188" width="238" height="8" rx="4" className="fill-muted" />
      <rect x="56" y="188" width="96" height="8" rx="4" className="fill-primary" />

      {/* Content tiles */}
      <rect x="330" y="40" width="110" height="78" rx="14" className="fill-card stroke-border" strokeWidth="2" />
      <rect x="344" y="54" width="82" height="34" rx="6" className="fill-primary/20" />
      <rect x="344" y="96" width="56" height="8" rx="4" className="fill-muted-foreground/40" />
      <rect x="330" y="132" width="110" height="78" rx="14" className="fill-card stroke-border" strokeWidth="2" />
      <circle cx="362" cy="166" r="16" className="fill-primary/25" />
      <rect x="386" y="156" width="40" height="8" rx="4" className="fill-muted-foreground/40" />
      <rect x="386" y="172" width="28" height="8" rx="4" className="fill-muted-foreground/30" />

      {/* Audio waveform */}
      <rect x="40" y="232" width="400" height="88" rx="18" className="fill-card stroke-border" strokeWidth="2" />
      <circle cx="78" cy="276" r="18" className="fill-primary" />
      <rect x="72" y="266" width="4" height="20" rx="2" className="fill-primary-foreground" />
      <rect x="80" y="266" width="4" height="20" rx="2" className="fill-primary-foreground" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={116 + i * 22}
          y={276 - h / 2}
          width="10"
          height={h}
          rx="5"
          className={i < 6 ? 'fill-primary' : 'fill-primary/30'}
        />
      ))}
    </svg>
  );
}

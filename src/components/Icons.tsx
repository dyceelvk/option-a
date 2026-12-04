interface GlyphProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function AiGlyph({ size = 18, className = "", strokeWidth = 1.7 }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`ai-glyph ${className}`}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="3.2" className="ai-core" fill="currentColor" stroke="none" />
      <g className="ai-orbit ai-orbit-one">
        <ellipse cx="24" cy="24" rx="18" ry="8.5" transform="rotate(-32 24 24)" />
        <circle cx="39.5" cy="15.2" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <g className="ai-orbit ai-orbit-two">
        <ellipse cx="24" cy="24" rx="18" ry="8.5" transform="rotate(58 24 24)" />
        <circle cx="10.2" cy="34.4" r="1.8" fill="currentColor" stroke="none" />
      </g>
      <path d="M17.5 8.5c3.8-2.4 8.7-2.4 12.6 0M17.5 39.5c3.8 2.4 8.7 2.4 12.6 0" className="ai-brackets" opacity=".55" />
    </svg>
  );
}

export function RobotGlyph({ size = 22, className = "", strokeWidth = 1.6 }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`robot-glyph ${className}`}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 8v5" />
      <circle cx="24" cy="6" r="2.4" className="robot-antenna" fill="currentColor" stroke="none" />
      <rect x="9" y="14" width="30" height="24" rx="8" />
      <path d="M9 23h30" className="robot-visor-line" opacity=".45" />
      <rect x="14" y="19" width="20" height="9" rx="4.5" fill="currentColor" fillOpacity=".08" />
      <circle cx="18.5" cy="23.5" r="1.8" className="robot-eye" fill="currentColor" stroke="none" />
      <circle cx="29.5" cy="23.5" r="1.8" className="robot-eye" fill="currentColor" stroke="none" />
      <path d="M18 33h12" />
      <path d="M5 22v8M43 22v8" />
      <path d="M17 42h14" className="robot-scan" opacity=".5" />
    </svg>
  );
}

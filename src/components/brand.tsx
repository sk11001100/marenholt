import { crestStrokes, crestViewBox, wordmarkHairline, wordmarkLetters, wordmarkWidth } from "@/lib/brand";

export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox={crestViewBox} fill="currentColor" className={className} aria-hidden="true">
      {crestStrokes.map((stroke) => (
        <polygon key={stroke.centre} points={stroke.points} />
      ))}
    </svg>
  );
}

/** An empty title hides it from screen readers, for when the link around it already says the name. */
export function Wordmark({ className, title = "Marenholt" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={`0 0 ${wordmarkWidth} 100`} fill="currentColor" className={className} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      {wordmarkLetters.map(({ letter, x, parts, line }) => (
        <g key={letter + x} transform={`translate(${x} 0)`}>
          {parts.map((d) => (
            <path key={d} d={d} fillRule="evenodd" />
          ))}
          {line ? <path d={line} fill="none" stroke="currentColor" strokeWidth={wordmarkHairline} /> : null}
        </g>
      ))}
    </svg>
  );
}

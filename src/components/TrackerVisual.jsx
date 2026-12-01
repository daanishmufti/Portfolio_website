/*
 * Animated diagram of the Laptop Screen Tracker: edge lines settle onto a
 * tilted laptop screen, corner brackets lock on, glare passes and the partial
 * lock holds, then the rectified, OCR-ready view appears beside it.
 * Drawn diagram, not a capture of the running app.
 */
function TrackerVisual() {
  return (
    <figure className="tracker" aria-label="Diagram: screen edges detected, locked, and rectified for OCR">
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="tv-glare" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="tv-screen">
            <path d="M70 92 L300 62 L318 252 L84 268 Z" />
          </clipPath>
        </defs>

        {/* laptop body */}
        <path className="tv-base" d="M60 286 L330 266 L372 300 L94 322 Z" />
        <path className="tv-bezel" d="M58 82 L310 50 L330 262 L72 280 Z" />
        <path className="tv-screen" d="M70 92 L300 62 L318 252 L84 268 Z" />

        {/* on-screen content */}
        <g clipPath="url(#tv-screen)" className="tv-content">
          <path d="M96 116 L220 101" />
          <path d="M98 136 L260 116" />
          <path d="M100 156 L238 138" />
          <path d="M102 176 L268 156" />
          <path d="M104 196 L210 184" />
          <path d="M106 216 L252 198" />
          <rect className="tv-glare" x="-160" y="40" width="120" height="260" fill="url(#tv-glare)" transform="skewX(-18)" />
        </g>

        {/* edge map */}
        <g className="tv-edges">
          <path d="M70 92 L300 62" />
          <path d="M300 62 L318 252" />
          <path d="M318 252 L84 268" />
          <path d="M84 268 L70 92" />
        </g>

        {/* corner brackets */}
        <g className="tv-corners">
          <path className="c1" d="M70 116 L70 92 L94 89" />
          <path className="c2" d="M276 65 L300 62 L302 86" />
          <path className="c3" d="M316 228 L318 252 L294 254" />
          <path className="c4" d="M108 266 L84 268 L82 244" />
        </g>

        {/* arrow */}
        <path className="tv-arrow" d="M362 170 L404 170 M394 160 L406 170 L394 180" />

        {/* rectified, OCR-ready output */}
        <g className="tv-out">
          <rect x="424" y="88" width="180" height="164" rx="6" />
          <path d="M440 112 H560" />
          <path d="M440 132 H588" />
          <path d="M440 152 H570" />
          <path d="M440 172 H590" />
          <path d="M440 192 H530" />
          <path d="M440 212 H576" />
        </g>

        <text className="tv-label tv-label-lock" x="70" y="40">Edges locked</text>
        <text className="tv-label tv-label-partial" x="70" y="40">Partial lock: glare</text>
        <text className="tv-label tv-label-out" x="424" y="276">Aligned, OCR-ready</text>
      </svg>
      <figcaption>Diagram of the pipeline</figcaption>
    </figure>
  )
}

export default TrackerVisual

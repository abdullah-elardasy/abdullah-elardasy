/**
 * BotanicalLineart Component
 * Delicate monochrome botanical SVG illustrations (lineart only, no fills)
 * Adapts stroke color based on background: sage on cream, cream on sage
 */

export default function BotanicalLineart({ variant = 'branch', position = 'top-right', background = 'cream', className = '' }) {
  // Determine stroke color and opacity based on background
  const strokeColor = background === 'cream' ? '#6E725A' : '#F8F5F0'
  const opacity = background === 'cream' ? '0.4' : '0.35'

  const botanicals = {
    // Delicate olive branch
    branch: (
      <svg viewBox="0 0 200 200" fill="none" className={className}>
        <path
          d="M100 20 Q 105 40, 110 60 Q 115 80, 120 100 Q 125 120, 130 140 Q 135 160, 140 180"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <ellipse cx="105" cy="45" rx="8" ry="3" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="115" cy="65" rx="10" ry="4" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="125" cy="85" rx="9" ry="3.5" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="98" cy="55" rx="7" ry="3" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="108" cy="75" rx="11" ry="4" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="118" cy="95" rx="8" ry="3" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="128" cy="115" rx="10" ry="3.5" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="92" cy="105" rx="9" ry="3.5" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="122" cy="135" rx="11" ry="4" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="132" cy="155" rx="8" ry="3" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
      </svg>
    ),

    // Simple leaves cluster
    leaves: (
      <svg viewBox="0 0 120 120" fill="none" className={className}>
        <path
          d="M60 60 Q 50 50, 40 45"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <path
          d="M60 60 Q 70 50, 80 45"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <path
          d="M60 60 Q 55 70, 50 80"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <ellipse cx="40" cy="40" rx="12" ry="5" transform="rotate(-35 40 40)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="80" cy="40" rx="12" ry="5" transform="rotate(35 80 40)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="50" cy="85" rx="10" ry="4" transform="rotate(10 50 85)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
      </svg>
    ),

    // Horizontal divider with center ornament
    divider: (
      <svg viewBox="0 0 400 20" fill="none" className={className} preserveAspectRatio="none">
        <line x1="10" y1="10" x2="170" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" opacity={opacity} />
        <line x1="230" y1="10" x2="390" y2="10" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" opacity={opacity} />
        <circle cx="200" cy="10" r="3" stroke={strokeColor} strokeWidth="1.5" opacity={opacity} fill="none" />
        <circle cx="200" cy="10" r="6" stroke={strokeColor} strokeWidth="1.5" opacity={opacity} fill="none" />
        <ellipse cx="185" cy="10" rx="8" ry="3" stroke={strokeColor} strokeWidth="1.5" opacity={opacity} fill="none" />
        <ellipse cx="215" cy="10" rx="8" ry="3" stroke={strokeColor} strokeWidth="1.5" opacity={opacity} fill="none" />
      </svg>
    ),

    // Corner ornament
    corner: (
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <path
          d="M10 10 Q 20 10, 30 15 Q 40 20, 50 30 Q 60 40, 70 50"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <ellipse cx="25" cy="12" rx="6" ry="2.5" transform="rotate(10 25 12)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="45" cy="22" rx="7" ry="3" transform="rotate(25 45 22)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="65" cy="45" rx="6" ry="2.5" transform="rotate(45 65 45)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
      </svg>
    ),

    // Minimal stem
    stem: (
      <svg viewBox="0 0 60 150" fill="none" className={className}>
        <path
          d="M30 10 L 30 140"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={opacity}
        />
        <ellipse cx="22" cy="40" rx="8" ry="3" transform="rotate(-20 22 40)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="38" cy="70" rx="9" ry="3.5" transform="rotate(20 38 70)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
        <ellipse cx="20" cy="100" rx="7" ry="3" transform="rotate(-15 20 100)" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} fill="none" />
      </svg>
    )
  }

  return (
    <div 
      className={`pointer-events-none select-none absolute z-0 ${
        position === 'top-right' ? 'top-0 right-0' :
        position === 'top-left' ? 'top-0 left-0' :
        position === 'bottom-right' ? 'bottom-0 right-0' :
        position === 'bottom-left' ? 'bottom-0 left-0' :
        position === 'top-center' ? 'top-0 left-1/2 -translate-x-1/2' :
        position === 'center' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' :
        ''
      }`}
    >
      {botanicals[variant] || botanicals.branch}
    </div>
  )
}

/**
 * BotanicalLineart Component
 * Renders custom botanical SVG illustrations from public/ folder
 * Supports tone adaptation for cream vs sage backgrounds
 */

export default function BotanicalLineart({ 
  variant = 1, 
  tone = 'cream', 
  position = 'top-right', 
  className = '' 
}) {
  // Determine filter based on tone
  // cream tone: natural olive-sage color from SVG with opacity
  // sage tone: invert to cream color with brightness adjustment
  const filterClass = tone === 'sage' 
    ? 'brightness-0 invert opacity-25 sm:opacity-30' 
    : 'opacity-35 sm:opacity-45'

  // Build SVG path
  const svgPath = `${import.meta.env.BASE_URL}lineart-${variant}.svg`

  // Position classes
  const positionClasses = {
    'top-right': 'top-4 right-4 sm:top-8 sm:right-10',
    'top-left': 'top-6 left-4 sm:left-10',
    'bottom-right': 'bottom-4 right-4 sm:bottom-8 sm:right-10',
    'bottom-left': 'bottom-4 left-4 sm:bottom-8 sm:left-10',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'custom': '' // For custom positioning via className
  }

  return (
    <img
      src={svgPath}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none object-contain absolute z-0 ${filterClass} ${positionClasses[position] || positionClasses['top-right']} ${className}`}
    />
  )
}

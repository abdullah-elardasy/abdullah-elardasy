import { Leaf } from 'lucide-react'

/**
 * Auto-Typography Cover Component
 * Generates beautiful book-style cover for writings without cover images
 * @param {string} title - The title of the work
 * @param {string} category - Category/genre tag
 * @param {string} theme - 'light' or 'dark' (defaults to light)
 */
export default function AutoTypographyCover({ title, category, theme = 'light' }) {
  const isDark = theme === 'dark'
  
  return (
    <div className={`relative w-full h-full flex items-center justify-center p-6 ${
      isDark ? 'bg-olive' : 'bg-sand'
    }`}>
      {/* Ornamental Border Frame */}
      <div className={`absolute inset-4 border-2 ${
        isDark ? 'border-cream/30' : 'border-olive/20'
      } rounded-lg`} />
      
      {/* Top Left Botanical Ornament */}
      <div className="absolute top-6 left-6">
        <Leaf 
          size={20} 
          className={isDark ? 'text-cream/40' : 'text-olive-muted/40'} 
        />
      </div>
      
      {/* Bottom Right Botanical Ornament (Rotated) */}
      <div className="absolute bottom-6 right-6 rotate-180">
        <Leaf 
          size={20} 
          className={isDark ? 'text-cream/40' : 'text-olive-muted/40'} 
        />
      </div>
      
      {/* Title Content */}
      <div className="relative z-10 text-center px-4">
        {category && (
          <div className={`text-[10px] font-medium tracking-[0.2em] uppercase mb-4 ${
            isDark ? 'text-cream/60' : 'text-olive-muted/70'
          }`}>
            {category}
          </div>
        )}
        <h3 className={`font-serif text-lg sm:text-xl font-semibold leading-tight ${
          isDark ? 'text-cream' : 'text-olive'
        }`}>
          {title}
        </h3>
      </div>
      
      {/* Bottom Author Signature */}
      <div className={`absolute bottom-8 left-0 right-0 text-center text-[9px] tracking-wider ${
        isDark ? 'text-cream/50' : 'text-olive-muted/50'
      }`}>
        ABDULLAH ELARDASY
      </div>
    </div>
  )
}

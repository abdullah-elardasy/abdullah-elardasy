import { useState } from 'react'
import { Type, Palette } from 'lucide-react'

/**
 * Reading Controls Component
 * Inline horizontal control bar for adjusting font size and reading theme
 */
export default function ReadingControls({ onFontSizeChange, onThemeChange }) {
  const [fontSize, setFontSize] = useState('medium') // small, medium, large, xlarge
  const [theme, setTheme] = useState('cream') // cream, sepia, dark

  const handleFontSize = (size) => {
    setFontSize(size)
    if (onFontSizeChange) onFontSizeChange(size)
  }

  const handleTheme = (newTheme) => {
    setTheme(newTheme)
    if (onThemeChange) onThemeChange(newTheme)
  }

  return (
    <div className="bg-sand/50 border border-border rounded-2xl p-4 mb-8">
      {/* Desktop: Single Row | Mobile: Max 2 Rows */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Font Size Control */}
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2 text-xs font-medium text-olive uppercase tracking-wider flex-shrink-0">
            <Type size={14} />
            <span className="hidden sm:inline">Ukuran</span>
          </div>
          <div className="flex gap-2">
            {['small', 'medium', 'large', 'xlarge'].map((size) => (
              <button
                key={size}
                onClick={() => handleFontSize(size)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  fontSize === size
                    ? 'bg-olive text-cream'
                    : 'bg-cream text-olive hover:bg-olive/10 border border-border'
                }`}
              >
                {size === 'small' && 'A-'}
                {size === 'medium' && 'A'}
                {size === 'large' && 'A+'}
                {size === 'xlarge' && 'A++'}
              </button>
            ))}
          </div>
        </div>

        {/* Divider (hidden on mobile) */}
        <div className="hidden sm:block w-px h-6 bg-border" />

        {/* Theme Control */}
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2 text-xs font-medium text-olive uppercase tracking-wider flex-shrink-0">
            <Palette size={14} />
            <span className="hidden sm:inline">Tema</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleTheme('cream')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                theme === 'cream'
                  ? 'bg-olive text-cream'
                  : 'bg-[#fcf0e2] text-olive hover:bg-olive/10 border border-border'
              }`}
            >
              Krem
            </button>
            <button
              onClick={() => handleTheme('sepia')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                theme === 'sepia'
                  ? 'bg-olive text-cream'
                  : 'bg-[#f3e4c8] text-olive hover:bg-olive/10 border border-border'
              }`}
            >
              Sepia
            </button>
            <button
              onClick={() => handleTheme('dark')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-olive text-cream'
                  : 'bg-[#1c1c16] text-cream hover:bg-olive/10 border border-border'
              }`}
            >
              Gelap
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

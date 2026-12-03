import { useState, useEffect } from 'react'
import { Type, Palette } from 'lucide-react'

/**
 * Reading Controls Component
 * Sticky control bar for adjusting font size and reading theme
 */
export default function ReadingControls({ onFontSizeChange, onThemeChange }) {
  const [fontSize, setFontSize] = useState('medium') // small, medium, large, xlarge
  const [theme, setTheme] = useState('cream') // cream, sepia, dark
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show controls after scrolling 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleFontSize = (size) => {
    setFontSize(size)
    if (onFontSizeChange) onFontSizeChange(size)
  }

  const handleTheme = (newTheme) => {
    setTheme(newTheme)
    if (onThemeChange) onThemeChange(newTheme)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-8 right-8 z-40 bg-sand border border-border rounded-2xl shadow-xl p-4 space-y-4 max-w-xs">
      {/* Font Size Control */}
      <div>
        <div className="flex items-center space-x-2 mb-3 text-xs font-medium text-olive uppercase tracking-wider">
          <Type size={14} />
          <span>Ukuran Huruf</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['small', 'medium', 'large', 'xlarge'].map((size) => (
            <button
              key={size}
              onClick={() => handleFontSize(size)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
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

      {/* Theme Control */}
      <div>
        <div className="flex items-center space-x-2 mb-3 text-xs font-medium text-olive uppercase tracking-wider">
          <Palette size={14} />
          <span>Tema Latar</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleTheme('cream')}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              theme === 'cream'
                ? 'bg-olive text-cream'
                : 'bg-[#fcf0e2] text-olive hover:bg-olive/10 border border-border'
            }`}
          >
            Krem
          </button>
          <button
            onClick={() => handleTheme('sepia')}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              theme === 'sepia'
                ? 'bg-olive text-cream'
                : 'bg-[#f3e4c8] text-olive hover:bg-olive/10 border border-border'
            }`}
          >
            Sepia
          </button>
          <button
            onClick={() => handleTheme('dark')}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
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
  )
}

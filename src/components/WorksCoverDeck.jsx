import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function WorksCoverDeck({ works = [], posts = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const autoSlideRef = useRef(null)

  // Combine works and posts for the deck, prefer works first
  const deckItems = [
    ...works.slice(0, 3),
    ...posts.slice(0, 4 - works.length)
  ].slice(0, 4)

  // Auto-cycle every 1.2 seconds (pauses on hover)
  useEffect(() => {
    if (!isHovered && deckItems.length > 1) {
      autoSlideRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % deckItems.length)
      }, 1200)
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current)
      }
    }
  }, [isHovered, deckItems.length])

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % deckItems.length)
  }

  const goToPrevious = () => {
    setCurrentIndex(prev => 
      prev === 0 ? deckItems.length - 1 : prev - 1
    )
  }

  // Touch swipe handlers
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      goToNext()
    } else if (isRightSwipe) {
      goToPrevious()
    }

    setTouchStart(0)
    setTouchEnd(0)
  }

  if (deckItems.length === 0) {
    // Fallback: show generic literary cover
    return (
      <div className="relative w-full aspect-[3/4]">
        <div className="absolute inset-0 bg-gradient-to-br from-espresso to-olive rounded-2xl shadow-xl p-8 flex flex-col justify-between">
          <div className="text-cream/90 text-xs tracking-[0.2em] uppercase">
            Karya Literasi
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-cream mb-2">
              Koleksi Tulisan
            </h3>
            <p className="text-cream/70 text-sm">
              Eksplorasi mendalam tentang kehidupan dan kemanusiaan
            </p>
          </div>
          <div className="font-serif text-lg text-cream/90">
            Elardasy.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="relative w-full aspect-[3/4] cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={goToNext}
    >
      {/* Stacked Deck */}
      <div className="relative w-full h-full">
        {deckItems.map((item, index) => {
          const offset = index - currentIndex
          const isActive = index === currentIndex
          const isPrev = offset === -1 || (currentIndex === 0 && index === deckItems.length - 1)
          const isNext = offset === 1 || (currentIndex === deckItems.length - 1 && index === 0)

          return (
            <div
              key={item.id}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                isActive
                  ? 'z-30 opacity-100 scale-100 rotate-0'
                  : isPrev
                  ? 'z-20 opacity-40 scale-95 -rotate-3'
                  : isNext
                  ? 'z-10 opacity-30 scale-90 rotate-3'
                  : 'z-0 opacity-0 scale-85'
              }`}
            >
              {item.cover_url || item.cover_image ? (
                // Real cover image
                <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl border border-border">
                  <img
                    src={item.cover_url || item.cover_image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                // Literary typographic cover
                <div className="w-full h-full bg-gradient-to-br from-espresso via-olive to-espresso rounded-2xl shadow-xl p-8 flex flex-col justify-between border border-cream/20">
                  <div className="text-cream/90 text-xs tracking-[0.2em] uppercase">
                    {item.category || 'Karya Literasi'}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-cream mb-2 leading-tight">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-cream/70 text-sm line-clamp-3">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="font-serif text-lg text-cream/90">
                    Elardasy.
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Navigation Controls (hover only) */}
      {deckItems.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation()
              goToPrevious()
            }}
            className={`absolute left-2 top-1/2 -translate-y-1/2 z-40 bg-cream/80 hover:bg-cream text-espresso rounded-full p-2 transition-all ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Cover sebelumnya"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              goToNext()
            }}
            className={`absolute right-2 top-1/2 -translate-y-1/2 z-40 bg-cream/80 hover:bg-cream text-espresso rounded-full p-2 transition-all ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Cover berikutnya"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Dot Indicators */}
      {deckItems.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-2">
          {deckItems.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation()
                setCurrentIndex(index)
              }}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'w-6 h-1.5 bg-cream'
                  : 'w-1.5 h-1.5 bg-cream/40 hover:bg-cream/60'
              }`}
              aria-label={`Ke cover ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

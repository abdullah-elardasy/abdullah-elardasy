import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import profile from '../data/profile'

export default function WorksCoverDeck() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [imageErrors, setImageErrors] = useState({})
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const autoSlideRef = useRef(null)

  const books = profile.featuredBooks

  // Auto-cycle every 1.5 seconds (pauses on hover)
  useEffect(() => {
    if (!isHovered && books.length > 1) {
      autoSlideRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % books.length)
      }, 1500)
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current)
      }
    }
  }, [isHovered, books.length])

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % books.length)
  }

  const goToPrevious = () => {
    setCurrentIndex(prev => 
      prev === 0 ? books.length - 1 : prev - 1
    )
  }

  const handleImageError = (index) => {
    setImageErrors(prev => ({ ...prev, [index]: true }))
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

  return (
    <div 
      className="relative w-[175px] sm:w-[205px] lg:w-[265px] xl:w-[285px] aspect-[3/4] cursor-pointer -ml-8 sm:-ml-10 lg:ml-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={goToNext}
    >
      {/* Fanned Book Stack */}
      <div className="relative w-full h-full">
        {books.map((book, index) => {
          // Calculate position in fan: 0 = front, 1 = second, 2 = third
          const position = (index - currentIndex + books.length) % books.length
          
          const styles = {
            0: 'z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100', // Front
            1: 'z-20 translate-x-4 sm:translate-x-6 lg:translate-x-7 translate-y-1.5 sm:translate-y-2 rotate-[3.5deg] scale-[0.96] opacity-90', // Second
            2: 'z-10 translate-x-8 sm:translate-x-12 lg:translate-x-14 translate-y-3 sm:translate-y-4 rotate-[7deg] scale-[0.92] opacity-75' // Third
          }

          return (
            <div
              key={book.id}
              className={`absolute inset-0 transition-all duration-700 ease-out ${styles[position] || 'opacity-0 scale-85'}`}
            >
              {imageErrors[index] ? (
                // Fallback typographic cover
                <div className="w-full h-full bg-gradient-to-br from-espresso via-olive to-espresso rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col justify-between border border-cream/20">
                  <div>
                    <div className="text-cream/90 text-xs tracking-[0.2em] uppercase mb-2">
                      {book.type}
                    </div>
                    <div className="text-cream/60 text-xs">
                      {book.year} • {book.publisher}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-cream mb-2 sm:mb-3 leading-tight">
                      {book.title}
                    </h3>
                    <p className="text-cream/70 text-xs sm:text-sm line-clamp-3">
                      {book.synopsis}
                    </p>
                  </div>
                  <div className="font-serif text-base sm:text-lg text-cream/90">
                    {profile.author?.brand || "Elardasy."}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-border">
                  <img
                    src={`${import.meta.env.BASE_URL}${book.coverFile}`}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(index)}
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Navigation Controls (hover only) */}
      {books.length > 1 && (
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
      {books.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-2">
          {books.map((_, index) => (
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
              aria-label={`Ke buku ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

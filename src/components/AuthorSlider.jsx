import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Build clean image URLs without double slashes
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const authorPhotos = [
  { src: `${base}/author-1.jpg`, alt: 'Abdullah Elardasy - Foto 1', fallback: 'AE • Foto 1' },
  { src: `${base}/author-2.jpg`, alt: 'Abdullah Elardasy - Foto 2', fallback: 'AE • Foto 2' },
  { src: `${base}/author-3.jpg`, alt: 'Abdullah Elardasy - Foto 3', fallback: 'AE • Foto 3' }
]

export default function AuthorSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [imageErrors, setImageErrors] = useState({})
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const autoSlideRef = useRef(null)

  // Auto-slide every 5 seconds (pauses on hover)
  useEffect(() => {
    if (!isHovered) {
      autoSlideRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % authorPhotos.length)
      }, 5000)
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current)
      }
    }
  }, [isHovered])

  const goToPrevious = () => {
    setCurrentIndex(prev => 
      prev === 0 ? authorPhotos.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % authorPhotos.length)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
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
      className="relative w-full h-full rounded-2xl overflow-hidden shadow-sm border border-[#E5E0D8] bg-[#E8ECE9]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Image Container */}
      <div className="relative w-full h-full">
        {authorPhotos.map((photo, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-500 ease-out ${
              index === currentIndex
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95'
            }`}
          >
            {imageErrors[index] ? (
              // Fallback placeholder
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-sage/10 to-peach/10">
                <div className="text-center">
                  <div className="text-6xl font-serif font-normal text-sage mb-2">
                    {photo.fallback.split('•')[0].trim()}
                  </div>
                  <div className="text-sm text-slate">
                    {photo.fallback.split('•')[1]?.trim()}
                  </div>
                </div>
              </div>
            ) : (
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
                onError={() => handleImageError(index)}
                loading="lazy"
              />
            )}
          </div>
        ))}
      </div>

      {/* Previous Button */}
      <button
        onClick={goToPrevious}
        aria-label="Foto sebelumnya"
        className={`absolute left-3 top-1/2 -translate-y-1/2 bg-cream/80 hover:bg-sage/90 text-charcoal hover:text-white backdrop-blur-sm rounded-full p-2 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0 md:opacity-0'
        } hover:opacity-100 focus:opacity-100`}
      >
        <ChevronLeft size={20} />
      </button>

      {/* Next Button */}
      <button
        onClick={goToNext}
        aria-label="Foto berikutnya"
        className={`absolute right-3 top-1/2 -translate-y-1/2 bg-cream/80 hover:bg-sage/90 text-charcoal hover:text-white backdrop-blur-sm rounded-full p-2 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0 md:opacity-0'
        } hover:opacity-100 focus:opacity-100`}
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2">
        {authorPhotos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Ke foto ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-2 bg-sage'
                : 'w-2 h-2 bg-cream/60 hover:bg-cream/80'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

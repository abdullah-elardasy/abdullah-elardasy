import { useState, useRef } from 'react'
import { Download, Quote, Leaf } from 'lucide-react'
import html2canvas from 'html2canvas'

/**
 * Quote Card Component
 * Generates beautiful quote card images for sharing
 */
export default function QuoteCard({ quote, postTitle, onClose }) {
  const [generating, setGenerating] = useState(false)
  const cardRef = useRef(null)

  const handleDownload = async () => {
    if (!cardRef.current) return
    
    setGenerating(true)
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#fcf0e2',
        scale: 2, // Higher quality
      })
      
      const link = document.createElement('a')
      link.download = `kutipan-${postTitle.slice(0, 20).replace(/\s+/g, '-')}.png`
      link.href = canvas.toDataURL()
      link.click()
    } catch (error) {
      console.error('Error generating quote card:', error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-olive/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-cream rounded-3xl p-6 max-w-2xl w-full">
        <h3 className="font-serif text-2xl font-semibold text-olive mb-6">
          Kartu Kutipan
        </h3>
        
        {/* Quote Card Preview */}
        <div ref={cardRef} className="bg-sand border-2 border-olive/20 rounded-2xl p-12 mb-6 relative">
          {/* Top Left Ornament */}
          <div className="absolute top-6 left-6 opacity-40">
            <Leaf size={24} className="text-olive-muted" />
          </div>
          
          {/* Bottom Right Ornament */}
          <div className="absolute bottom-6 right-6 opacity-40 rotate-180">
            <Leaf size={24} className="text-olive-muted" />
          </div>
          
          {/* Quote Icon */}
          <div className="mb-6 flex justify-center">
            <Quote size={32} className="text-olive-muted/60" />
          </div>
          
          {/* Quote Text */}
          <blockquote className="font-reading text-lg md:text-xl text-olive text-center leading-relaxed mb-8 italic">
            "{quote}"
          </blockquote>
          
          {/* Attribution */}
          <div className="text-center space-y-2">
            <div className="text-sm text-olive-muted font-medium">
              Dari: <span className="italic">{postTitle}</span>
            </div>
            <div className="text-xs text-olive-muted tracking-wider">
              — Abdullah Elardasy
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex justify-between gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 border-2 border-olive text-olive rounded-full font-medium hover:bg-olive/5 transition-all"
          >
            Tutup
          </button>
          <button
            onClick={handleDownload}
            disabled={generating}
            className="flex items-center space-x-2 px-6 py-3 bg-olive text-cream rounded-full font-medium hover:bg-olive/90 transition-all disabled:opacity-50"
          >
            <Download size={18} />
            <span>{generating ? 'Membuat...' : 'Unduh Gambar'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

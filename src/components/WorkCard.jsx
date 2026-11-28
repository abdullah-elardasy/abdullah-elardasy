import { BookOpen, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function WorkCard({ work }) {
  const [showExcerpt, setShowExcerpt] = useState(false)

  const handleGetWork = () => {
    if (work.external_link) {
      window.open(work.external_link, '_blank', 'noopener,noreferrer')
    } else {
      window.open(
        `https://wa.me/6285704530262?text=Hello%20Abdullah%2C%20I'm%20interested%20in%20"${encodeURIComponent(work.title)}"`,
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  return (
    <>
      <div className="bg-ivory rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {work.cover_url && (
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={work.cover_url}
              alt={work.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-sage text-white">
              {work.type}
            </span>
            {work.year && (
              <span className="text-sm text-slate font-medium">{work.year}</span>
            )}
          </div>

          <h3 className="text-2xl font-serif font-semibold text-charcoal mb-3">
            {work.title}
          </h3>

          <p className="text-slate leading-relaxed mb-4 line-clamp-3">
            {work.synopsis}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            {work.sample_chapter && (
              <button
                onClick={() => setShowExcerpt(true)}
                className="flex items-center justify-center space-x-2 px-4 py-2 border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-lg font-medium transition-colors"
              >
                <BookOpen size={18} />
                <span>Baca Cuplikan</span>
              </button>
            )}
            
            <button
              onClick={handleGetWork}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-lg font-medium transition-colors"
            >
              <ExternalLink size={18} />
              <span>Dapatkan Karya</span>
            </button>
          </div>
        </div>
      </div>

      {/* Excerpt Modal */}
      {showExcerpt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/50 backdrop-blur-sm">
          <div className="bg-cream rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-cream border-b border-sage/20 p-6 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-serif font-normal text-charcoal mb-1">
                  {work.title}
                </h2>
                <p className="text-sm text-slate">Cuplikan Bacaan</p>
              </div>
              <button
                onClick={() => setShowExcerpt(false)}
                className="text-slate hover:text-charcoal transition-colors p-2"
              >
                <span className="text-2xl">&times;</span>
              </button>
            </div>
            
            <div className="p-6 sm:p-8">
              <div className="prose-reading whitespace-pre-wrap">
                {work.sample_chapter}
              </div>
              
              <div className="mt-8 p-6 bg-mist rounded-lg text-center">
                <p className="text-slate mb-4">Tertarik dengan cuplikan ini?</p>
                <button
                  onClick={handleGetWork}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-sage hover:bg-sage-dark text-white rounded-lg font-medium transition-colors"
                >
                  <ExternalLink size={18} />
                  <span>Dapatkan Karya Lengkap</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

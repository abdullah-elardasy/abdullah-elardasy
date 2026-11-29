import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { BookOpen, FileText, Calendar, ArrowRight } from 'lucide-react'
import { formatDate } from '../lib/utils'
import BotanicalLineart from '../components/BotanicalLineart'

export default function Works() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorks()
  }, [])

  async function fetchWorks() {
    try {
      const { data, error } = await supabase
        .from('works')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setWorks(data || [])
    } catch (error) {
      console.error('Error fetching works:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream py-16 relative overflow-hidden">
      <BotanicalLineart variant="leaves" position="top-right" background="cream" className="w-28 h-28 sm:w-36 sm:h-36" />
      <BotanicalLineart variant="stem" position="bottom-left" background="cream" className="w-24 h-24 sm:w-32 sm:h-32" />
      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
              PORTOFOLIO KARYA
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso mb-6">
            Karya Panjang
          </h1>
          <BotanicalLineart variant="divider" position="top-center" background="cream" className="w-full max-w-xs h-4 mx-auto mb-6" />
          <p className="text-lg text-espresso/70 max-w-2xl mx-auto leading-relaxed">
            Naskah, manuskrip, dan karya literasi panjang yang dikurasi dengan cermat dan penuh makna.
          </p>
        </div>

        {/* Works Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-olive border-t-transparent"></div>
            <p className="mt-4 text-espresso/60">Memuat karya...</p>
          </div>
        ) : works.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {works.map((work) => (
              <div
                key={work.id}
                className="bg-sand border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-all"
              >
                {/* Cover Image */}
                {work.cover_url && (
                  <div className="aspect-[16/10] overflow-hidden bg-olive/5">
                    <img
                      src={work.cover_url}
                      alt={work.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-8">
                  {/* Title */}
                  <h2 className="font-serif text-2xl font-semibold text-espresso mb-4">
                    {work.title}
                  </h2>

                  {/* Description */}
                  <p className="text-espresso/70 leading-relaxed mb-6">
                    {work.description}
                  </p>

                  {/* Meta Information */}
                  <div className="space-y-3 mb-6">
                    {work.year && (
                      <div className="flex items-center space-x-3 text-sm text-espresso/60">
                        <Calendar size={16} />
                        <span>Tahun: {work.year}</span>
                      </div>
                    )}
                    {work.status && (
                      <div className="flex items-center space-x-3 text-sm">
                        <FileText size={16} className="text-espresso/60" />
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          work.status === 'published' 
                            ? 'bg-olive/10 text-olive'
                            : work.status === 'in_progress'
                            ? 'bg-espresso/10 text-espresso'
                            : 'bg-sand text-espresso/60'
                        }`}>
                          {work.status === 'published' && 'Telah Diterbitkan'}
                          {work.status === 'in_progress' && 'Sedang Dikerjakan'}
                          {work.status === 'draft' && 'Draf'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Sample Chapter */}
                  {work.sample_chapter && (
                    <div className="border-t border-border pt-6">
                      <h3 className="font-serif text-lg font-semibold text-espresso mb-3 flex items-center space-x-2">
                        <BookOpen size={18} />
                        <span>Kutipan</span>
                      </h3>
                      <div className="bg-cream/50 rounded-2xl p-5 max-h-64 overflow-y-auto">
                        <p className="font-reading text-espresso/80 text-sm leading-relaxed whitespace-pre-wrap">
                          {work.sample_chapter}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  {work.link && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-olive hover:text-olive/80 font-medium transition-colors group"
                      >
                        <span>Lihat Selengkapnya</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sand mb-4">
              <BookOpen size={32} className="text-olive" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-espresso mb-2">
              Belum Ada Karya
            </h3>
            <p className="text-espresso/60">
              Karya-karya panjang sedang dalam proses kurasi.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-olive text-cream rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
            Kolaborasi Literasi
          </h2>
          <p className="text-cream/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tertarik untuk berkolaborasi dalam proyek literasi atau mendiskusikan karya? Mari terhubung dan ciptakan sesuatu yang bermakna bersama.
          </p>
          <a
            href="https://wa.me/6285704530262?text=Halo,%20saya%20tertarik%20untuk%20berkolaborasi..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-cream text-olive rounded-full px-8 py-3 font-medium hover:bg-cream/90 transition-all"
          >
            <span>Hubungi Saya</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  )
}

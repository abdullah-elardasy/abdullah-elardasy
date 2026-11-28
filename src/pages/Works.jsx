import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import WorkCard from '../components/WorkCard'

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
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-normal text-charcoal mb-4">
            Karya Literasi
          </h1>
          <p className="text-lg text-slate max-w-2xl mx-auto">
            Koleksi buku, antologi, dan fiksi berseri yang telah dipublikasikan
          </p>
        </div>

        {/* Works Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-ivory rounded-xl p-6 animate-pulse">
                <div className="aspect-[3/4] bg-mist rounded mb-4"></div>
                <div className="h-6 bg-mist rounded mb-2"></div>
                <div className="h-4 bg-mist rounded"></div>
              </div>
            ))}
          </div>
        ) : works.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.map(work => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-slate mb-2">Belum ada karya tersedia</p>
            <p className="text-slate">Nantikan publikasi baru segera</p>
          </div>
        )}
      </div>
    </div>
  )
}

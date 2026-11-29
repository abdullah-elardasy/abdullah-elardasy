import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Clock, Calendar, ArrowRight } from 'lucide-react'
import { formatDate } from '../lib/utils'

const categories = ['Semua', 'Cerpen', 'Esai', 'Puisi', 'Catatan', 'Ulasan Buku']

export default function Writings() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    if (selectedCategory === 'Semua') {
      setFilteredPosts(posts)
    } else {
      setFilteredPosts(posts.filter(post => post.category === selectedCategory))
    }
  }, [selectedCategory, posts])

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
      setFilteredPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream py-16">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
              KOLEKSI TULISAN
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso mb-6">
            Ruang Tulisan
          </h1>
          <p className="text-lg text-espresso/70 max-w-2xl mx-auto leading-relaxed">
            Cerpen, esai, puisi, dan catatan reflektif yang menyelami keindahan dan kedalaman rasa manusia.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-espresso text-cream shadow-md'
                  : 'bg-sand text-espresso hover:bg-sand/80 border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-olive border-t-transparent"></div>
            <p className="mt-4 text-espresso/60">Memuat tulisan...</p>
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/writings/${post.slug}`}
                className="group bg-sand border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-all"
              >
                {/* Cover Image */}
                {post.cover_url && (
                  <div className="aspect-[16/10] overflow-hidden bg-olive/5">
                    <img
                      src={post.cover_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-7">
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-olive/10 text-olive text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                    <span className="flex items-center space-x-1 text-xs text-espresso/60">
                      <Clock size={14} />
                      <span>{post.reading_time} menit</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-serif text-xl font-semibold text-espresso mb-3 group-hover:text-olive transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  {post.excerpt && (
                    <p className="text-espresso/70 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="flex items-center space-x-1 text-xs text-espresso/60">
                      <Calendar size={14} />
                      <span>{formatDate(post.written_date || post.created_at)}</span>
                    </span>
                    <div className="w-8 h-8 rounded-full bg-espresso/5 group-hover:bg-olive/10 flex items-center justify-center transition-colors">
                      <ArrowRight size={16} className="text-espresso group-hover:text-olive transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sand mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-espresso mb-2">
              Belum Ada Tulisan
            </h3>
            <p className="text-espresso/60">
              {selectedCategory === 'Semua' 
                ? 'Belum ada tulisan yang dipublikasikan.' 
                : `Belum ada tulisan dalam kategori ${selectedCategory}.`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

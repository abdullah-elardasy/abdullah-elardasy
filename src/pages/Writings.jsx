import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Clock, Calendar, ArrowRight, Search, Star } from 'lucide-react'
import { formatDate, calculateReadingTime } from '../lib/utils'
import BotanicalLineart from '../components/BotanicalLineart'
import AutoTypographyCover from '../components/AutoTypographyCover'

const categories = ['Semua', 'Cerpen', 'Esai', 'Puisi', 'Catatan', 'Ulasan Buku']

const genres = [
  'Semua',
  'Drama',
  'Realistik',
  'Fantasi',
  'Romantis',
  'Horor',
  'Misteri/Detektif',
  'Fiksi Ilmiah (Sci-Fi)',
  'Sejarah',
  'Inspiratif & Religi',
  'Komedi/Anekdot'
]

// LOCKED Featured writings (will get star badge)
const FEATURED_SLUGS = ['sunan-kaliotek', 'cahaya-dari-bintang-yang-mati', 'bangkitnya-penyair-tua']

export default function Writings() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedGenre, setSelectedGenre] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest') // newest, oldest, title-asc, title-desc, duration-short, duration-long
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    let filtered = posts
    
    // Filter by category
    if (selectedCategory !== 'Semua') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }
    
    // Filter by genre (support multi-genre per post)
    if (selectedGenre !== 'Semua') {
      filtered = filtered.filter(post => {
        if (!post.genres || post.genres.length === 0) return false
        return post.genres.includes(selectedGenre)
      })
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(query) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(query)) ||
        (post.content && post.content.toLowerCase().includes(query))
      )
    }
    
    // Sort posts
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          // Sort by written_date DESC, then created_at DESC as fallback
          const dateA_newest = new Date(a.written_date || a.created_at)
          const dateB_newest = new Date(b.written_date || b.created_at)
          if (dateB_newest.getTime() !== dateA_newest.getTime()) {
            return dateB_newest - dateA_newest
          }
          // Fallback to created_at if written_date is the same
          return new Date(b.created_at) - new Date(a.created_at)
          
        case 'oldest':
          // Sort by written_date ASC, then created_at ASC as fallback
          const dateA_oldest = new Date(a.written_date || a.created_at)
          const dateB_oldest = new Date(b.written_date || b.created_at)
          if (dateA_oldest.getTime() !== dateB_oldest.getTime()) {
            return dateA_oldest - dateB_oldest
          }
          // Fallback to created_at if written_date is the same
          return new Date(a.created_at) - new Date(b.created_at)
          
        case 'title-asc':
          return a.title.localeCompare(b.title, 'id')
        case 'title-desc':
          return b.title.localeCompare(a.title, 'id')
        case 'duration-short':
          return (a.reading_time || 0) - (b.reading_time || 0)
        case 'duration-long':
          return (b.reading_time || 0) - (a.reading_time || 0)
        default:
          return 0
      }
    })
    
    setFilteredPosts(filtered)
  }, [selectedCategory, selectedGenre, searchQuery, sortBy, posts])

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (error) throw error
      
      // Calculate accurate reading time for each post from FULL CONTENT
      const postsWithReadingTime = (data || []).map(post => ({
        ...post,
        reading_time: calculateReadingTime(post.content || '', 190)
      }))
      
      setPosts(postsWithReadingTime)
      setFilteredPosts(postsWithReadingTime)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const isFeatured = (slug) => FEATURED_SLUGS.includes(slug)

  return (
    <div className="min-h-screen bg-cream py-16 relative overflow-hidden">
      <BotanicalLineart variant={7} tone="cream" position="top-right" className="w-24 sm:w-32" />
      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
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
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-olive text-cream shadow-md'
                  : 'bg-sand text-olive hover:bg-sand/80 border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Genre Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                selectedGenre === genre
                  ? 'bg-olive-muted text-cream'
                  : 'bg-sand/50 text-olive-muted hover:bg-sand border border-border'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Search & Sort Row */}
        <div className="max-w-4xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
          {/* Instant Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-olive/40" size={20} />
            <input
              type="text"
              placeholder="Cari tulisan berdasarkan judul, konten, atau kata kunci..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-sand border border-border rounded-2xl text-olive placeholder:text-olive/40 focus:outline-none focus:ring-2 focus:ring-olive-muted/30 focus:border-olive-muted transition-all"
            />
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3.5 bg-sand border border-border rounded-2xl text-olive font-medium focus:outline-none focus:ring-2 focus:ring-olive-muted/30 focus:border-olive-muted transition-all cursor-pointer"
          >
            <option value="newest">Terbaru</option>
            <option value="oldest">Terlama</option>
            <option value="title-asc">Judul (A–Z)</option>
            <option value="title-desc">Judul (Z–A)</option>
            <option value="duration-short">Durasi (Terpendek)</option>
            <option value="duration-long">Durasi (Terpanjang)</option>
          </select>
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-olive border-t-transparent"></div>
            <p className="mt-4 text-olive/60">Memuat tulisan...</p>
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/writings/${post.slug}`}
                className="group bg-sand border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-all flex flex-col"
              >
                {/* Cover Image or Auto-Typography Cover */}
                <div className="aspect-[4/3] overflow-hidden bg-olive/5 relative">
                  {post.cover_url ? (
                    <img
                      src={post.cover_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <AutoTypographyCover 
                      title={post.title} 
                      category={post.category}
                      theme={post.id % 2 === 0 ? 'dark' : 'light'}
                    />
                  )}
                  
                  {/* Featured Badge */}
                  {isFeatured(post.slug) && (
                    <div className="absolute top-3 right-3 bg-olive text-cream px-3 py-1.5 rounded-full text-xs font-medium flex items-center space-x-1 shadow-md">
                      <Star size={14} fill="currentColor" />
                      <span>Karya Unggulan</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-7 flex-1 flex flex-col">
                  {/* Category Badge & Reading Time */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-olive/10 text-olive text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                    <span className="flex items-center space-x-1 text-xs text-olive/60">
                      <Clock size={14} />
                      <span>{post.reading_time} menit</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-serif text-xl font-semibold text-olive mb-3 group-hover:text-olive-muted transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  {post.excerpt && (
                    <p className="text-olive/70 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                  )}

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="flex items-center space-x-1 text-xs text-olive/60">
                      <Calendar size={14} />
                      <span>{formatDate(post.written_date || post.created_at)}</span>
                    </span>
                    <div className="w-8 h-8 rounded-full bg-olive/5 group-hover:bg-olive/10 flex items-center justify-center transition-colors">
                      <ArrowRight size={16} className="text-olive group-hover:text-olive-muted transition-colors" />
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
            <h3 className="font-serif text-xl font-semibold text-olive mb-2">
              Belum Ada Tulisan
            </h3>
            <p className="text-olive/60">
              {selectedCategory === 'Semua' && selectedGenre === 'Semua'
                ? 'Belum ada tulisan yang dipublikasikan.' 
                : `Belum ada tulisan yang sesuai dengan filter ini.`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

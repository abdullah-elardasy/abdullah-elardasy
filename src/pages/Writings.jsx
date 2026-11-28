import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Search } from 'lucide-react'
import PostCard from '../components/PostCard'

const categories = ['Semua', 'Cerpen', 'Esai', 'Puisi', 'Catatan', 'Ulasan Buku']

export default function Writings() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, selectedCategory, searchQuery])

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  function filterPosts() {
    let filtered = posts

    // Filter by category
    if (selectedCategory !== 'Semua') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
      )
    }

    setFilteredPosts(filtered)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-normal text-charcoal mb-4">
            Ruang Tulisan
          </h1>
          <p className="text-lg text-slate max-w-2xl mx-auto">
            Jelajahi koleksi cerita, esai, puisi, dan refleksi
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate" size={20} />
            <input
              type="text"
              placeholder="Cari berdasarkan judul atau isi tulisan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-mist focus:border-sage focus:outline-none bg-ivory transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-sage text-white'
                  : 'bg-ivory text-charcoal hover:bg-mist border border-mist'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-ivory rounded-xl p-6 animate-pulse">
                <div className="h-4 bg-mist rounded mb-4"></div>
                <div className="h-6 bg-mist rounded mb-2"></div>
                <div className="h-4 bg-mist rounded"></div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-slate mb-2">Belum ada tulisan ditemukan</p>
            <p className="text-slate">
              {searchQuery ? 'Coba sesuaikan kata kunci pencarian' : 'Nantikan konten baru segera'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Instagram, MessageCircle, BookOpen, PenTool } from 'lucide-react'
import PostCard from '../components/PostCard'
import WorkCard from '../components/WorkCard'
import AuthorSlider from '../components/AuthorSlider'

export default function Home() {
  const [recentPosts, setRecentPosts] = useState([])
  const [featuredWorks, setFeaturedWorks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [])

  async function fetchContent() {
    try {
      // Fetch recent published posts
      const { data: posts } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .limit(4)

      // Fetch featured works
      const { data: works } = await supabase
        .from('works')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(2)

      setRecentPosts(posts || [])
      setFeaturedWorks(works || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const scrollToWritings = (e) => {
    e.preventDefault()
    const writingsSection = document.getElementById('latest-writings')
    if (writingsSection) {
      writingsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-mist to-cream py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Author Portrait */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-sage/20 p-2">
                  <AuthorSlider />
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center lg:text-left space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-charcoal leading-tight">
                Abdullah Elardasy
              </h1>
              <p className="text-lg sm:text-xl text-slate leading-relaxed max-w-2xl">
                Merangkai kisah yang menyelami kedalaman rasa manusia dan keindahan sunyi dalam keseharian. Ruang berbagi cerita, esai reflektif, dan catatan perjalanan literasi.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="#latest-writings"
                  onClick={scrollToWritings}
                  className="inline-flex items-center justify-center space-x-2 px-8 py-3 bg-sage hover:bg-sage-dark text-white rounded-full font-medium transition-colors shadow-sm"
                >
                  <PenTool size={20} />
                  <span>Mulai Membaca</span>
                </a>
                <Link
                  to="/works"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-3 border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-full font-medium transition-colors"
                >
                  <BookOpen size={20} />
                  <span>Lihat Karya</span>
                </Link>
              </div>

              <div className="flex items-center space-x-6 justify-center lg:justify-start pt-4">
                <a
                  href="https://instagram.com/abdullah_elardasy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-slate hover:text-sage transition-colors group"
                >
                  <Instagram className="group-hover:scale-110 transition-transform" size={20} />
                  <span>@abdullah_elardasy</span>
                </a>
                <a
                  href="https://wa.me/6285704530262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-slate hover:text-sage transition-colors group"
                >
                  <MessageCircle className="group-hover:scale-110 transition-transform" size={20} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Writings */}
      <section id="latest-writings" className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-charcoal">
              Tulisan Terbaru
            </h2>
            <Link
              to="/writings"
              className="text-sage hover:text-sage-dark font-medium transition-colors"
            >
              Lihat Semua →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-ivory rounded-xl p-6 animate-pulse">
                  <div className="h-4 bg-mist rounded mb-4"></div>
                  <div className="h-6 bg-mist rounded mb-2"></div>
                  <div className="h-4 bg-mist rounded"></div>
                </div>
              ))}
            </div>
          ) : recentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate">
              <p>Belum ada tulisan dipublikasikan. Nantikan segera!</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Works */}
      {featuredWorks.length > 0 && (
        <section className="py-16 sm:py-20 bg-mist">
          <div className="max-w-5xl mx-auto px-5">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-charcoal">
                Karya Pilihan
              </h2>
              <Link
                to="/works"
                className="text-sage hover:text-sage-dark font-medium transition-colors"
              >
                Lihat Semua →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredWorks.map(work => (
                <WorkCard key={work.id} work={work} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Author Spotlight & CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5">
          <div className="bg-gradient-to-br from-sage/10 to-peach/10 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-charcoal mb-6">
              Tentang Penulis
            </h2>
            <p className="text-lg text-slate leading-relaxed mb-8 max-w-2xl mx-auto">
              Abdullah Elardasy merangkai fiksi literasi dan esai yang menangkap kompleksitas halus dari ikatan manusia. Dengan fokus pada keaslian emosional dan prosa liris, setiap karya mengundang pembaca ke dalam dunia yang dihadirkan dengan penuh perhatian.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-full font-medium transition-colors"
              >
                Baca Biografi Lengkap
              </Link>
              <a
                href="https://wa.me/6285704530262?text=Halo%20Abdullah%2C%20saya%20baru%20saja%20mengunjungi%20website%20penulis%20Anda..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-8 py-3 bg-sage hover:bg-sage-dark text-white rounded-full font-medium transition-colors"
              >
                <MessageCircle size={20} />
                <span>Mari Berdiskusi & Berkolaborasi</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { calculateReadingTime } from '../lib/utils'
import { Instagram, MessageCircle, BookOpen, PenTool, ArrowRight, Feather, FileText, Heart } from 'lucide-react'
import AuthorSlider from '../components/AuthorSlider'
import WorksCoverDeck from '../components/WorksCoverDeck'
import BotanicalLineart from '../components/BotanicalLineart'
import profile from '../data/profile'

export default function Home() {
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [rotatingWord, setRotatingWord] = useState(profile.hero?.rotatingWords?.[0] || "Rasa.")

  // Define LOCKED featured writings (only these 3 will show in hero)
  const FEATURED_SLUGS = ['sunan-kaliotek', 'cahaya-dari-bintang-yang-mati', 'bangkitnya-penyair-tua']

  useEffect(() => {
    fetchContent()
  }, [])

  // Rotate hero word every 1.5 seconds
  useEffect(() => {
    const words = profile.hero?.rotatingWords || ["Rasa.", "Makna.", "Sunyi."]
    const interval = setInterval(() => {
      setRotatingWord(prev => {
        const currentIndex = words.indexOf(prev)
        const nextIndex = (currentIndex + 1) % words.length
        return words[nextIndex]
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  async function fetchContent() {
    try {
      // Fetch ONLY the 3 featured posts in specific order
      const { data: posts } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .in('slug', FEATURED_SLUGS)

      // Calculate reading time from full content for each post
      const postsWithReadingTime = (posts || []).map(post => ({
        ...post,
        reading_time: calculateReadingTime(post.content || '', 190)
      }))

      // Sort posts to match the FEATURED_SLUGS order
      const sortedPosts = FEATURED_SLUGS.map(slug => 
        postsWithReadingTime.find(post => post.slug === slug)
      ).filter(Boolean) // Remove nulls if any slug doesn't exist

      setRecentPosts(sortedPosts)
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-cream py-12 sm:py-16 lg:py-24 relative overflow-hidden">
        <BotanicalLineart variant={1} tone="cream" position="top-right" className="w-24 sm:w-36" />
        
        <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 items-center">
            {/* Child 1: Text Content (Eyebrow, Headline, Description, CTAs) */}
            <div className="space-y-6 sm:space-y-8 lg:col-start-1 lg:row-start-1">
              {/* Eyebrow */}
              <div className="inline-block">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
                  {profile.author?.roleEyebrow || "PENULIS • SASTRA & REFLEKSI"}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-espresso leading-[1.1] tracking-tight">
                {profile.hero?.headlinePrefix || "Merangkai Kisah yang Menyelami Kedalaman"}{' '}
                <span className="text-olive italic inline-block min-w-[120px] sm:min-w-[160px] transition-all duration-300">
                  {rotatingWord}
                </span>
              </h1>

              {/* Intro Text */}
              <p className="text-base sm:text-lg text-espresso/70 leading-relaxed">
                {profile.hero?.subheadline || "Ruang berbagi cerita, esai reflektif, dan catatan perjalanan literasi."}
              </p>

              {/* CTA Buttons - Single Row Compact */}
              <div className="flex flex-row items-center gap-2.5">
                <Link
                  to="/writings"
                  className="inline-flex items-center space-x-1.5 sm:space-x-2 bg-olive text-cream rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium hover:bg-[#585C47] transition-all whitespace-nowrap"
                >
                  <span>Mulai Membaca</span>
                  <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                </Link>
                <Link
                  to="/works"
                  className="inline-flex items-center space-x-1.5 sm:space-x-2 border-2 border-espresso text-espresso rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium hover:bg-espresso hover:text-cream transition-all whitespace-nowrap"
                >
                  <span>Lihat Karya</span>
                  <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                </Link>
              </div>
            </div>

            {/* Child 2: Book Cover Deck */}
            <div className="mt-9 mb-8 lg:my-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 flex justify-center items-center">
              <WorksCoverDeck />
            </div>

            {/* Child 3: Stats Cards */}
            <div className="lg:col-start-1 lg:row-start-2 lg:mt-8">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {(profile.hero?.stats || []).map((stat, index) => (
                  <div key={index} className="text-center p-3 sm:p-4 bg-sand/50 rounded-2xl border border-border">
                    <div className="font-serif text-xl sm:text-2xl font-semibold text-espresso">{stat.value}</div>
                    <div className="text-[10px] sm:text-xs text-espresso/60 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Olive Sage Band - About Profile */}
      <section className="bg-olive text-cream py-20 mt-16 relative overflow-hidden">
        <BotanicalLineart variant={2} tone="sage" position="top-right" className="w-24 sm:w-36" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Portrait */}
            <div className="relative">
              <div className="rounded-[28px] overflow-hidden shadow-lg border border-cream/20">
                <div className="w-full aspect-square">
                  <AuthorSlider />
                </div>
              </div>
            </div>

            {/* Right - Profile Content */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
                  Tentang Elardasy
                </h2>
                <p className="text-cream/90 leading-relaxed">
                  Ruang kata dan cerita yang mengeksplorasi kedalaman rasa manusia, identitas, dan keindahan sunyi.
                </p>
              </div>

              {/* Core Pillars */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Feather className="mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-medium mb-1">Cerpen & Fiksi Sejarah</h3>
                    <p className="text-sm text-cream/80">Narasi yang menenun kisah kehidupan dan masa lalu</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <FileText className="mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-medium mb-1">Esai Reflektif & Tasawwuf</h3>
                    <p className="text-sm text-cream/80">Pemikiran mendalam tentang spiritualitas dan kehidupan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <PenTool className="mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-medium mb-1">Puisi & Catatan Sunyi</h3>
                    <p className="text-sm text-cream/80">Ekspresi liris dari pengalaman dan perenungan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <BookOpen className="mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-medium mb-1">Naskah & Manuskrip</h3>
                    <p className="text-sm text-cream/80">Karya panjang yang dikurasi dengan hati-hati</p>
                  </div>
                </div>
              </div>

              {/* Mission Card */}
              <div className="bg-cream text-espresso rounded-2xl p-5 shadow-lg">
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold">Misi:</span> Menjembatani momen kesendirian dengan pengalaman bersama melalui kekuatan cerita yang menerangi yang terabaikan dan memberi suara pada yang tak terucapkan.
                </p>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-cream hover:text-cream/80 transition-colors"
              >
                <span className="font-medium">Selengkapnya Tentang Saya</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ruang & Fokus Karya Cards */}
      <section className="bg-cream py-20 relative overflow-hidden">
        <BotanicalLineart variant={3} tone="cream" position="top-left" className="w-20 sm:w-32" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso mb-4">
              Ruang Kata & Karya
            </h2>
            <p className="text-espresso/70 max-w-2xl mx-auto">
              Jelajahi berbagai bentuk ekspresi literasi dan kreativitas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Writings */}
            <div className="bg-sand border border-border rounded-3xl p-7 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 rounded-full bg-olive/10 flex items-center justify-center mb-5 group-hover:bg-olive/20 transition-colors">
                <Feather className="text-olive" size={24} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                Ruang Tulisan
              </h3>
              <p className="text-espresso/70 mb-6 leading-relaxed">
                Cerpen, esai, puisi, dan catatan reflektif yang menyelami keindahan dan kedalaman rasa.
              </p>
              <Link
                to="/writings"
                className="inline-flex items-center space-x-2 text-olive hover:text-olive/80 font-medium transition-colors"
              >
                <span>Jelajahi Tulisan</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Card 2 - Works */}
            <div className="bg-sand border border-border rounded-3xl p-7 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 rounded-full bg-olive/10 flex items-center justify-center mb-5 group-hover:bg-olive/20 transition-colors">
                <BookOpen className="text-olive" size={24} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                Karya Panjang
              </h3>
              <p className="text-espresso/70 mb-6 leading-relaxed">
                Naskah, manuskrip, dan karya literasi panjang yang dikurasi dengan cermat dan penuh makna.
              </p>
              <Link
                to="/works"
                className="inline-flex items-center space-x-2 text-olive hover:text-olive/80 font-medium transition-colors"
              >
                <span>Lihat Karya</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Card 3 - About */}
            <div className="bg-sand border border-border rounded-3xl p-7 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 rounded-full bg-olive/10 flex items-center justify-center mb-5 group-hover:bg-olive/20 transition-colors">
                <Heart className="text-olive" size={24} />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                Filosofi & Visi
              </h3>
              <p className="text-espresso/70 mb-6 leading-relaxed">
                Pelajari lebih dalam tentang perjalanan, filosofi menulis, dan visi di balik setiap karya.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-olive hover:text-olive/80 font-medium transition-colors"
              >
                <span>Kenali Lebih Jauh</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Olive Sage Featured Writings Band */}
      <section className="bg-olive text-cream py-20 relative overflow-hidden">
        <BotanicalLineart variant={4} tone="sage" position="bottom-right" className="w-24 sm:w-36" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Intro */}
            <div className="lg:col-span-4 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Tulisan Pilihan.
              </h2>
              <p className="text-cream/80 leading-relaxed">
                Eksplorasi mendalam tentang kehidupan, spiritualitas, dan keindahan dalam kesederhanaan.
              </p>
              {/* Mobile: Hide the duplicate link, show only bottom CTA */}
              <Link
                to="/writings"
                className="hidden lg:inline-flex items-center space-x-2 text-cream hover:text-cream/80 transition-colors font-medium"
              >
                <span>Lihat Semua Tulisan</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Cards - Deeper Sage Surface */}
            <div className="lg:col-span-8 space-y-6">
              {loading ? (
                <div className="text-cream/60">Memuat tulisan...</div>
              ) : recentPosts.length > 0 ? (
                recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/writings/${post.slug}`}
                    className="block bg-[#5C604A]/90 border border-cream/20 rounded-2xl p-6 hover:bg-[#525642] transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-medium tracking-wider uppercase text-cream/60">
                        {post.category}
                      </span>
                      <span className="text-xs text-cream/60">{post.reading_time} menit</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-cream mb-2 group-hover:text-cream/90 transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-cream/70 text-sm leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </Link>
                ))
              ) : (
                <p className="text-cream/60">Belum ada tulisan tersedia.</p>
              )}
            </div>
          </div>

          {/* CTA - Olive Button */}
          <div className="text-center mt-12">
            <Link
              to="/writings"
              className="inline-flex items-center space-x-2 bg-cream text-olive rounded-full px-8 py-3 font-medium hover:bg-cream/90 transition-all"
            >
              <span>Lihat Semua Tulisan</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Olive Closing Banner */}
      <section className="bg-cream py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 relative z-10">
          <div className="bg-olive text-cream rounded-3xl p-10 sm:p-16 text-center shadow-xl relative overflow-hidden">
            <BotanicalLineart variant={6} tone="sage" position="custom" className="absolute top-4 right-4 w-24 sm:w-32" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-6">
              Mari Terhubung & Berbagi Cerita
            </h2>
            <p className="text-cream/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Bagikan kesan Anda, diskusikan karya, atau ajukan kolaborasi literasi. Setiap percakapan bermakna dimulai dari satu langkah sederhana.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://instagram.com/abdullah_elardasy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-cream text-olive rounded-full px-6 py-3 font-medium hover:bg-cream/90 transition-all"
              >
                <Instagram size={20} />
                <span>Instagram</span>
              </a>
              <a
                href="https://wa.me/6285704530262?text=Halo,%20saya%20ingin%20terhubung..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 border-2 border-cream text-cream rounded-full px-6 py-3 font-medium hover:bg-cream/10 transition-all"
              >
                <MessageCircle size={20} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

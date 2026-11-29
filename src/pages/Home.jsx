import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Instagram, MessageCircle, BookOpen, PenTool, ArrowRight, Feather, FileText, Heart } from 'lucide-react'
import AuthorSlider from '../components/AuthorSlider'
import WorksCoverDeck from '../components/WorksCoverDeck'
import BotanicalLineart from '../components/BotanicalLineart'
import profile from '../data/profile'

export default function Home() {
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [rotatingWord, setRotatingWord] = useState(profile.hero?.rotatingWords?.[0] || "Rasa.")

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
      const { data: posts } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .limit(3)

      setRecentPosts(posts || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Eyebrow */}
              <div className="inline-block">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
                  {profile.author?.roleEyebrow || "PENULIS • SASTRA & REFLEKSI"}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-espresso leading-[1.1] tracking-tight">
                {profile.hero?.headlinePrefix || "Merangkai Kisah yang Menyelami Kedalaman"}{' '}
                <span className="text-olive italic inline-block min-w-[160px] transition-all duration-300">
                  {rotatingWord}
                </span>
              </h1>

              {/* Intro Text */}
              <p className="text-lg text-espresso/70 leading-relaxed">
                {profile.hero?.subheadline || "Ruang berbagi cerita, esai reflektif, dan catatan perjalanan literasi."}
              </p>

              {/* CTA Buttons - Olive Sage Primary */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/writings"
                  className="inline-flex items-center space-x-2 bg-olive text-cream rounded-full px-6 py-3 font-medium hover:bg-[#585C47] transition-all"
                >
                  <span>Mulai Membaca</span>
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/works"
                  className="inline-flex items-center space-x-2 border-2 border-espresso text-espresso rounded-full px-6 py-3 font-medium hover:bg-espresso hover:text-cream transition-all"
                >
                  <span>Lihat Karya</span>
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4 pt-4">
                <a
                  href={profile.author?.instagramUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-espresso/60 hover:text-espresso transition-colors"
                >
                  <Instagram size={20} />
                  <span className="text-sm">{profile.author?.instagram || "@abdullah_elardasy"}</span>
                </a>
                <span className="text-espresso/30">•</span>
                <a
                  href={profile.author?.whatsappUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-espresso/60 hover:text-espresso transition-colors"
                >
                  <MessageCircle size={20} />
                  <span className="text-sm">WhatsApp</span>
                </a>
              </div>

              {/* Mini Metrics - Using profile stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {(profile.hero?.stats || []).map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-sand/50 rounded-2xl border border-border">
                    <div className="font-serif text-2xl font-semibold text-espresso">{stat.value}</div>
                    <div className="text-xs text-espresso/60 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Works Cover Deck */}
            <div className="relative flex justify-center lg:justify-end">
              <BotanicalLineart variant="leaves" position="top-left" background="cream" className="w-24 h-24 opacity-30" />
              <div className="w-full max-w-sm">
                <WorksCoverDeck />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Olive Sage Band - About Profile */}
      <section className="bg-olive text-cream py-20 mt-16 relative overflow-hidden">
        <BotanicalLineart variant="corner" position="top-left" background="olive" className="w-40 h-40 opacity-30" />
        <BotanicalLineart variant="stem" position="bottom-right" background="olive" className="w-32 h-32 opacity-20" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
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
      <section className="bg-cream py-20 relative">
        <BotanicalLineart variant="divider" position="top-center" background="cream" className="w-64 h-16 opacity-40" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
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
        <BotanicalLineart variant="branch" position="top-right" background="olive" className="w-32 h-32 opacity-30" />
        <BotanicalLineart variant="leaves" position="bottom-left" background="olive" className="w-28 h-28 opacity-20" />
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Intro */}
            <div className="lg:col-span-4 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Tulisan Pilihan.
              </h2>
              <p className="text-cream/80 leading-relaxed">
                Eksplorasi mendalam tentang kehidupan, spiritualitas, dan keindahan dalam kesederhanaan.
              </p>
              <Link
                to="/writings"
                className="inline-flex items-center space-x-2 text-cream hover:text-cream/80 transition-colors font-medium"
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
      <section className="bg-cream py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="bg-olive text-cream rounded-3xl p-10 sm:p-16 text-center shadow-xl">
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

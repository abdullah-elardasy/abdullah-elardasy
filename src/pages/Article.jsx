import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { formatDate, getInitials, getAvatarColor, copyToClipboard, shareToWhatsApp, shareToTwitter, shouldDisplayExcerpt } from '../lib/utils'
import { formatArticleContent } from '../utils/formatContent'
import { Clock, Calendar, ArrowLeft, Share2, MessageCircle, Instagram, Copy, Check, Heart, ChevronUp, PenTool, ArrowRight } from 'lucide-react'
import Toast from '../components/Toast'
import BotanicalLineart from '../components/BotanicalLineart'
import ReadingControls from '../components/ReadingControls'

export default function Article() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [relatedPosts, setRelatedPosts] = useState([])
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [readerName, setReaderName] = useState('')
  const [commentContent, setCommentContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)
  const [copied, setCopied] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const [likes, setLikes] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [fontSize, setFontSize] = useState('medium')
  const [theme, setTheme] = useState('cream')

  useEffect(() => {
    fetchPost()
  }, [slug])

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollTop = window.scrollY
      
      // Calculate reading progress percentage
      const scrollableHeight = documentHeight - windowHeight
      const progress = scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0
      
      setReadingProgress(Math.min(progress, 100))
      
      // Show back to top button after scrolling 500px
      setShowBackToTop(scrollTop > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  async function fetchPost() {
    try {
      const { data: postData, error: postError} = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single()

      if (postError) throw postError
      setPost(postData)
      
      // Set initial likes from post data
      setLikes(postData.likes || 0)
      
      // Check if user has liked (using localStorage)
      const likedPosts = JSON.parse(localStorage.getItem('liked_posts') || '[]')
      setHasLiked(likedPosts.includes(postData.id))

      // Fetch comments
      const { data: commentsData } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', postData.id)
        .order('created_at', { ascending: false })

      setComments(commentsData || [])
      
      // Fetch related posts (same category, exclude current)
      const { data: relatedData } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .eq('category', postData.category)
        .neq('id', postData.id)
        .limit(2)
      
      setRelatedPosts(relatedData || [])
    } catch (error) {
      console.error('Error fetching post:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmitComment(e) {
    e.preventDefault()
    if (!readerName.trim() || !commentContent.trim()) return

    setSubmitting(true)
    try {
      const { data, error } = await supabase
        .from('comments')
        .insert([
          {
            post_id: post.id,
            reader_name: readerName.trim(),
            content: commentContent.trim()
          }
        ])
        .select()
        .single()

      if (error) throw error

      setComments([data, ...comments])
      setReaderName('')
      setCommentContent('')
      setToast({ message: 'Komentar berhasil dikirim!', type: 'success' })
    } catch (error) {
      console.error('Error posting comment:', error)
      setToast({ message: 'Gagal mengirim komentar', type: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  async function handleCopyLink() {
    const url = window.location.href
    const success = await copyToClipboard(url)
    if (success) {
      setCopied(true)
      setToast({ message: 'Tautan berhasil disalin!', type: 'success' })
      setTimeout(() => setCopied(false), 2000)
    }
  }

  async function handleLike() {
    if (hasLiked) return
    
    try {
      const newLikes = likes + 1
      setLikes(newLikes)
      setHasLiked(true)
      
      // Save to localStorage
      const likedPosts = JSON.parse(localStorage.getItem('liked_posts') || '[]')
      likedPosts.push(post.id)
      localStorage.setItem('liked_posts', JSON.stringify(likedPosts))
      
      // Update in database (optional - could be done server-side)
      await supabase
        .from('posts')
        .update({ likes: newLikes })
        .eq('id', post.id)
      
      setToast({ message: 'Terima kasih! 💚', type: 'success' })
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function getFontSizeClass() {
    switch (fontSize) {
      case 'small': return 'text-[15px] md:text-[16px]'
      case 'medium': return 'text-[17px] md:text-[18px]'
      case 'large': return 'text-[19px] md:text-[20px]'
      case 'xlarge': return 'text-[21px] md:text-[22px]'
      default: return 'text-[17px] md:text-[18px]'
    }
  }

  function getThemeClass() {
    switch (theme) {
      case 'cream': return 'bg-cream'
      case 'sepia': return 'bg-[#f3e4c8]'
      case 'dark': return 'bg-[#1c1c16] text-cream'
      default: return 'bg-cream'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream py-12">
        <div className="max-w-[680px] mx-auto px-5">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-sand rounded w-3/4"></div>
            <div className="h-4 bg-sand rounded w-1/2"></div>
            <div className="h-64 bg-sand rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-cream py-12 flex items-center justify-center">
        <div className="text-center px-5">
          <h1 className="font-serif text-3xl font-semibold text-espresso mb-4">Tulisan Tidak Ditemukan</h1>
          <Link to="/writings" className="text-olive hover:text-olive/80 inline-flex items-center space-x-2">
            <ArrowLeft size={18} />
            <span>Kembali ke Ruang Tulisan</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-sand/50 z-50">
        <div
          className="h-full bg-olive transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="min-h-screen bg-cream relative overflow-hidden">
        {/* Desktop margin botanical decoration */}
        <BotanicalLineart variant={6} tone="cream" position="custom" className="absolute top-24 right-8 w-28 opacity-35 hidden lg:block" />
        
      <article className="max-w-[680px] mx-auto px-5 py-12 md:py-16 relative z-10">
        {/* Back Link */}
        <Link
          to="/writings"
          className="inline-flex items-center space-x-2 text-espresso/60 hover:text-espresso transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Kembali ke Ruang Tulisan</span>
        </Link>

        {/* Cover Image */}
        {post.cover_url && (
          <div className="mb-8 rounded-3xl overflow-hidden shadow-md">
            <img
              src={post.cover_url}
              alt={post.title}
              className="w-full object-cover"
            />
          </div>
        )}

        {/* Category Badge */}
        <div className="mb-4">
          <span className="inline-block px-4 py-1.5 bg-olive/10 text-olive text-xs font-medium rounded-full">
            {post.category}
          </span>
        </div>

        {/* Article Title */}
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-espresso mb-6">
          {post.title}
        </h1>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-espresso/60 mb-8">
          <span className="flex items-center space-x-1.5">
            <Calendar size={16} />
            <span>{formatDate(post.written_date || post.created_at)}</span>
          </span>
          <span className="text-espresso/30">•</span>
          <span className="flex items-center space-x-1.5">
            <Clock size={16} />
            <span>{post.reading_time} menit membaca</span>
          </span>
        </div>

        {/* Botanical Divider Below Metadata - Rotated Horizontal Sprig */}
        <div className="flex justify-center mb-10">
          <BotanicalLineart variant={8} tone="cream" position="custom" className="w-14 opacity-45 rotate-90" />
        </div>

        {/* Excerpt - Only show if exists and meaningfully different from content start */}
        {post.excerpt && post.excerpt.trim() && shouldDisplayExcerpt(post.excerpt, post.content) && (
          <div className="bg-sand/50 border-l-4 border-olive rounded-r-2xl p-6 mb-10">
            <p className="font-reading text-lg text-espresso/80 leading-relaxed italic">
              {post.excerpt}
            </p>
          </div>
        )}

        {/* Article Content - CRITICAL: DO NOT MODIFY formatArticleContent or .article-content CSS */}
        <div
          className="article-content font-reading text-[17px] md:text-[18px] leading-[1.85] text-espresso"
          dangerouslySetInnerHTML={{ __html: formatArticleContent(post.content, post.title) }}
        />

        {/* Botanical Divider After Content - Centered Horizontal Sprig */}
        <div className="flex justify-center mt-12 mb-8">
          <BotanicalLineart variant={8} tone="cream" position="custom" className="w-14 opacity-45 rotate-90" />
        </div>

        {/* Share Bar */}
        <div className="pt-8 mb-12">
          <p className="text-sm text-espresso/60 mb-4">Bagikan tulisan ini:</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => shareToWhatsApp(post.title, window.location.href)}
              className="flex items-center space-x-2 px-4 py-2 bg-olive hover:bg-olive/90 text-cream rounded-full transition-colors text-sm font-medium"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={() => shareToTwitter(post.title, window.location.href)}
              className="flex items-center space-x-2 px-4 py-2 bg-espresso hover:bg-espresso/90 text-cream rounded-full transition-colors text-sm font-medium"
            >
              <Share2 size={18} />
              <span>Twitter</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream rounded-full transition-colors text-sm font-medium"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Tersalin!' : 'Salin Tautan'}</span>
            </button>
          </div>
        </div>

        {/* Author CTA Card */}
        <div className="bg-sand border border-border rounded-3xl p-8 mb-12">
          <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
            Terhubung dengan Penulis
          </h3>
          <p className="text-espresso/70 mb-6 leading-relaxed">
            Menikmati bacaan ini? Bagikan kesan Anda atau ikuti untuk konten literasi lainnya.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 bg-cream hover:bg-espresso/5 text-espresso rounded-full transition-colors border border-border font-medium text-sm"
            >
              <Instagram size={18} />
              <span>@abdullah_elardasy</span>
            </a>
            <a
              href={`https://wa.me/6285704530262?text=Saya%20baru%20saja%20membaca%20"${encodeURIComponent(post.title)}"%20di%20website%20Anda...`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 bg-olive hover:bg-olive/90 text-cream rounded-full transition-colors font-medium text-sm"
            >
              <MessageCircle size={18} />
              <span>Kirim Pesan</span>
            </a>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-border pt-12">
          <h3 className="font-serif text-2xl font-semibold text-espresso mb-6">
            Komentar Pembaca ({comments.length})
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleSubmitComment} className="bg-sand border border-border rounded-3xl p-6 mb-8">
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-espresso mb-2">
                Nama Anda
              </label>
              <input
                type="text"
                id="name"
                value={readerName}
                onChange={(e) => setReaderName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-border bg-cream focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20 transition-all"
                placeholder="Tulis nama Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-espresso mb-2">
                Komentar / Kesan
              </label>
              <textarea
                id="comment"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-2xl border border-border bg-cream focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20 transition-all resize-none"
                placeholder="Tulis komentar atau kesan Anda..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-espresso hover:bg-espresso/90 disabled:bg-espresso/50 text-cream rounded-full font-medium transition-colors"
            >
              {submitting ? 'Mengirim...' : 'Kirim Komentar'}
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map(comment => (
              <div key={comment.id} className="bg-sand border border-border rounded-3xl p-6">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full ${getAvatarColor(comment.reader_name)} flex items-center justify-center text-cream font-semibold flex-shrink-0`}>
                    {getInitials(comment.reader_name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-espresso">{comment.reader_name}</h4>
                      <span className="text-sm text-espresso/60">{formatDate(comment.created_at)}</span>
                    </div>
                    <p className="text-espresso/70 leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {comments.length === 0 && (
              <div className="text-center py-12 bg-sand/50 border border-border rounded-3xl">
                <p className="text-espresso/60">
                  Belum ada komentar. Jadilah yang pertama berbagi kesan!
                </p>
              </div>
            )}
          </div>
        </div>
      </article>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { formatDate, getInitials, getAvatarColor, copyToClipboard, shareToWhatsApp, shareToTwitter, shouldDisplayExcerpt, calculateReadingTime } from '../lib/utils'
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
      
      // Calculate reading time from full content
      const readingTime = calculateReadingTime(postData.content || '', 190)
      
      setPost({
        ...postData,
        reading_time: readingTime
      })
      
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
      
      // Calculate reading time for related posts too
      const relatedWithReadingTime = (relatedData || []).map(post => ({
        ...post,
        reading_time: calculateReadingTime(post.content || '', 190)
      }))
      
      setRelatedPosts(relatedWithReadingTime)
    } catch (error) {
      console.error('Error fetching post:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmitComment(e) {
    e.preventDefault()
    if (!readerName.trim() || !commentContent.trim()) return

    // Basic profanity filter
    const badWords = ['anjing', 'babi', 'tolol', 'bodoh', 'bangsat', 'kontol', 'memek', 'ngentot']
    const hasBlockedWord = badWords.some(word => 
      commentContent.toLowerCase().includes(word)
    )
    
    if (hasBlockedWord) {
      setToast({ message: 'Komentar mengandung kata yang tidak pantas. Mohon gunakan bahasa yang sopan.', type: 'error' })
      return
    }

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
          className="h-full bg-olive-muted transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className={`min-h-screen ${getThemeClass()} relative overflow-hidden transition-colors duration-300`}>
        {/* Desktop margin botanical decoration */}
        <BotanicalLineart variant={6} tone="cream" position="custom" className="absolute top-24 right-8 w-28 opacity-35 hidden lg:block" />
        
      <article className="max-w-[680px] mx-auto px-5 py-12 md:py-16 relative z-10">
        {/* Back Link */}
        <Link
          to="/writings"
          className={`inline-flex items-center space-x-2 transition-colors mb-8 ${
            theme === 'dark' ? 'text-cream/60 hover:text-cream' : 'text-olive/60 hover:text-olive'
          }`}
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
        <h1 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6 ${
          theme === 'dark' ? 'text-cream' : 'text-olive'
        }`}>
          {post.title}
        </h1>

        {/* Metadata Row */}
        <div className={`flex flex-wrap items-center gap-4 text-sm mb-8 ${
          theme === 'dark' ? 'text-cream/60' : 'text-olive/60'
        }`}>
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
        <div className="flex justify-center mb-8">
          <BotanicalLineart 
            variant={8} 
            tone={theme === 'dark' ? 'sage' : 'cream'} 
            position="custom" 
            className="w-14 opacity-45 rotate-90" 
          />
        </div>

        {/* Reading Controls - Inline Horizontal Bar */}
        <ReadingControls 
          onFontSizeChange={setFontSize} 
          onThemeChange={setTheme} 
        />

        {/* Excerpt - Only show if exists and meaningfully different from content start */}
        {post.excerpt && post.excerpt.trim() && shouldDisplayExcerpt(post.excerpt, post.content) && (
          <div className={`border-l-4 rounded-r-2xl p-6 mb-10 ${
            theme === 'dark' 
              ? 'bg-olive-muted/20 border-cream/30'
              : 'bg-sand/50 border-olive'
          }`}>
            <p className={`font-reading text-lg leading-relaxed italic ${
              theme === 'dark' ? 'text-cream/80' : 'text-olive/80'
            }`}>
              {post.excerpt}
            </p>
          </div>
        )}

        {/* Article Content - CRITICAL: DO NOT MODIFY formatArticleContent or .article-content CSS */}
        <div
          className={`article-content font-reading ${getFontSizeClass()} leading-[1.85] ${
            theme === 'dark' ? 'text-cream' : 'text-olive'
          } transition-all duration-300`}
          dangerouslySetInnerHTML={{ __html: formatArticleContent(post.content, post.title) }}
        />

        {/* Author's Note */}
        {post.author_note && (
          <div className={`${
            theme === 'dark' ? 'bg-olive-muted/20 border-cream/30' : 'bg-sand/50 border-olive-muted'
          } border-l-4 rounded-r-2xl p-6 my-10`}>
            <div className="flex items-start space-x-3 mb-3">
              <PenTool size={20} className={theme === 'dark' ? 'text-cream/70 mt-1' : 'text-olive-muted mt-1'} />
              <h3 className={`font-serif text-lg font-semibold ${
                theme === 'dark' ? 'text-cream' : 'text-olive'
              }`}>
                Catatan di Balik Naskah
              </h3>
            </div>
            <p className={`leading-relaxed italic ${
              theme === 'dark' ? 'text-cream/80' : 'text-olive/80'
            }`}>
              {post.author_note}
            </p>
          </div>
        )}

        {/* Botanical Divider After Content - Centered Horizontal Sprig */}
        <div className="flex justify-center mt-12 mb-8">
          <BotanicalLineart 
            variant={8} 
            tone={theme === 'dark' ? 'sage' : 'cream'} 
            position="custom" 
            className="w-14 opacity-45 rotate-90" 
          />
        </div>

        {/* Like & Share Section */}
        <div className={`border-t border-b py-8 mb-12 space-y-6 ${
          theme === 'dark' ? 'border-cream/20' : 'border-border'
        }`}>
          {/* Like Button */}
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={handleLike}
              disabled={hasLiked}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                hasLiked 
                  ? theme === 'dark'
                    ? 'bg-cream/20 text-cream cursor-not-allowed'
                    : 'bg-olive/20 text-olive cursor-not-allowed'
                  : theme === 'dark'
                    ? 'bg-cream hover:bg-cream/90 text-olive'
                    : 'bg-olive hover:bg-olive/90 text-cream'
              }`}
            >
              <Heart size={20} fill={hasLiked ? 'currentColor' : 'none'} />
              <span>{hasLiked ? 'Disukai' : 'Suka'}</span>
              {likes > 0 && <span className="ml-1">({likes})</span>}
            </button>
          </div>

          {/* Share Buttons */}
          <div>
            <p className={`text-sm mb-4 text-center ${
              theme === 'dark' ? 'text-cream/60' : 'text-olive/60'
            }`}>
              Bagikan tulisan ini:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => shareToWhatsApp(post.title, window.location.href)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors text-sm font-medium ${
                  theme === 'dark'
                    ? 'bg-cream hover:bg-cream/90 text-olive'
                    : 'bg-olive hover:bg-olive/90 text-cream'
                }`}
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </button>
              <button
                onClick={() => shareToTwitter(post.title, window.location.href)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors text-sm font-medium ${
                  theme === 'dark'
                    ? 'bg-cream hover:bg-cream/90 text-olive'
                    : 'bg-olive hover:bg-olive/90 text-cream'
                }`}
              >
                <Share2 size={18} />
                <span>Twitter</span>
              </button>
              <button
                onClick={handleCopyLink}
                className={`flex items-center space-x-2 px-4 py-2 border-2 rounded-full transition-colors text-sm font-medium ${
                  theme === 'dark'
                    ? 'border-cream text-cream hover:bg-cream/10'
                    : 'border-olive text-olive hover:bg-olive/10'
                }`}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? 'Tersalin!' : 'Salin Tautan'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Author CTA Card */}
        <div className={`border rounded-3xl p-8 mb-12 ${
          theme === 'dark' 
            ? 'bg-olive-muted/20 border-cream/20'
            : 'bg-sand border-border'
        }`}>
          <h3 className={`font-serif text-2xl font-semibold mb-3 ${
            theme === 'dark' ? 'text-cream' : 'text-olive'
          }`}>
            Terhubung dengan Penulis
          </h3>
          <p className={`mb-6 leading-relaxed ${
            theme === 'dark' ? 'text-cream/70' : 'text-olive/70'
          }`}>
            Menikmati bacaan ini? Bagikan kesan Anda atau ikuti untuk konten literasi lainnya.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full transition-colors border font-medium text-sm ${
                theme === 'dark'
                  ? 'bg-olive-muted/20 hover:bg-olive-muted/30 text-cream border-cream/20'
                  : 'bg-cream hover:bg-olive/5 text-olive border-border'
              }`}
            >
              <Instagram size={18} />
              <span>@abdullah_elardasy</span>
            </a>
            <a
              href={`https://wa.me/6285704530262?text=Saya%20baru%20saja%20membaca%20"${encodeURIComponent(post.title)}"%20di%20website%20Anda...`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full transition-colors font-medium text-sm ${
                theme === 'dark'
                  ? 'bg-cream hover:bg-cream/90 text-olive'
                  : 'bg-olive hover:bg-olive/90 text-cream'
              }`}
            >
              <MessageCircle size={18} />
              <span>Kirim Pesan</span>
            </a>
          </div>
        </div>

        {/* Baca Selanjutnya - Recommendations */}
        {relatedPosts.length > 0 && (
          <div className="mb-12">
            <h3 className={`font-serif text-2xl font-semibold mb-6 ${
              theme === 'dark' ? 'text-cream' : 'text-olive'
            }`}>
              Baca Selanjutnya
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/writings/${related.slug}`}
                  className={`group rounded-2xl p-6 hover:shadow-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-olive-muted/20 border border-cream/20'
                      : 'bg-sand border border-border'
                  }`}
                >
                  <span className={`text-xs font-medium uppercase tracking-wider ${
                    theme === 'dark' ? 'text-cream/60' : 'text-olive-muted'
                  }`}>
                    {related.category}
                  </span>
                  <h4 className={`font-serif text-lg font-semibold mt-2 mb-2 transition-colors ${
                    theme === 'dark'
                      ? 'text-cream group-hover:text-cream/80'
                      : 'text-olive group-hover:text-olive-muted'
                  }`}>
                    {related.title}
                  </h4>
                  {related.excerpt && (
                    <p className={`text-sm line-clamp-2 mb-3 ${
                      theme === 'dark' ? 'text-cream/70' : 'text-olive/70'
                    }`}>
                      {related.excerpt}
                    </p>
                  )}
                  <div className={`flex items-center text-xs ${
                    theme === 'dark' ? 'text-cream/60' : 'text-olive/60'
                  }`}>
                    <Clock size={14} className="mr-1" />
                    <span>{related.reading_time} menit</span>
                    <ArrowRight 
                      size={14} 
                      className={`ml-auto group-hover:translate-x-1 transition-transform ${
                        theme === 'dark' ? 'text-cream/60' : 'text-olive/60'
                      }`} 
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Comments Section */}
        <div className={`border-t pt-12 ${
          theme === 'dark' ? 'border-cream/20' : 'border-border'
        }`}>
          <h3 className={`font-serif text-2xl font-semibold mb-6 ${
            theme === 'dark' ? 'text-cream' : 'text-olive'
          }`}>
            Komentar Pembaca ({comments.length})
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleSubmitComment} className={`border rounded-3xl p-6 mb-8 ${
            theme === 'dark' 
              ? 'bg-olive-muted/20 border-cream/20'
              : 'bg-sand border-border'
          }`}>
            <div className="mb-4">
              <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-cream' : 'text-olive'
              }`}>
                Nama Anda
              </label>
              <input
                type="text"
                id="name"
                value={readerName}
                onChange={(e) => setReaderName(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl border transition-all focus:outline-none focus:ring-2 ${
                  theme === 'dark'
                    ? 'border-cream/20 bg-[#1c1c16] text-cream focus:border-cream focus:ring-cream/20'
                    : 'border-border bg-cream text-olive focus:border-olive focus:ring-olive/20'
                }`}
                placeholder="Tulis nama Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="comment" className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-cream' : 'text-olive'
              }`}>
                Komentar / Kesan
              </label>
              <textarea
                id="comment"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 rounded-2xl border transition-all resize-none focus:outline-none focus:ring-2 ${
                  theme === 'dark'
                    ? 'border-cream/20 bg-[#1c1c16] text-cream focus:border-cream focus:ring-cream/20'
                    : 'border-border bg-cream text-olive focus:border-olive focus:ring-olive/20'
                }`}
                placeholder="Tulis komentar atau kesan Anda..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-cream hover:bg-cream/90 disabled:bg-cream/50 text-olive'
                  : 'bg-olive hover:bg-olive/90 disabled:bg-olive/50 text-cream'
              }`}
            >
              {submitting ? 'Mengirim...' : 'Kirim Komentar'}
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map(comment => (
              <div key={comment.id} className={`border rounded-3xl p-6 ${
                theme === 'dark'
                  ? 'bg-olive-muted/20 border-cream/20'
                  : 'bg-sand border-border'
              }`}>
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full ${getAvatarColor(comment.reader_name)} flex items-center justify-center text-cream font-semibold flex-shrink-0`}>
                    {getInitials(comment.reader_name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`font-semibold ${
                        theme === 'dark' ? 'text-cream' : 'text-olive'
                      }`}>{comment.reader_name}</h4>
                      <span className={`text-sm ${
                        theme === 'dark' ? 'text-cream/60' : 'text-olive/60'
                      }`}>{formatDate(comment.created_at)}</span>
                    </div>
                    <p className={`leading-relaxed whitespace-pre-wrap ${
                      theme === 'dark' ? 'text-cream/70' : 'text-olive/70'
                    }`}>{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {comments.length === 0 && (
              <div className={`text-center py-12 border rounded-3xl ${
                theme === 'dark'
                  ? 'bg-olive-muted/10 border-cream/20'
                  : 'bg-sand/50 border-border'
              }`}>
                <p className={theme === 'dark' ? 'text-cream/60' : 'text-olive/60'}>
                  Belum ada komentar. Jadilah yang pertama berbagi kesan!
                </p>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full shadow-xl transition-all flex items-center justify-center ${
            theme === 'dark'
              ? 'bg-cream hover:bg-cream/90 text-olive'
              : 'bg-olive hover:bg-olive/90 text-cream'
          }`}
          aria-label="Kembali ke atas"
        >
          <ChevronUp size={24} />
        </button>
      )}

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

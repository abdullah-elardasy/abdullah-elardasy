import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { formatDate, getInitials, getAvatarColor, copyToClipboard, shareToWhatsApp, shareToTwitter, shouldDisplayExcerpt } from '../lib/utils'
import { formatArticleContent } from '../utils/formatContent'
import { Clock, Calendar, ArrowLeft, Share2, MessageCircle, Instagram, Copy, Check } from 'lucide-react'
import Toast from '../components/Toast'

export default function Article() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [readerName, setReaderName] = useState('')
  const [commentContent, setCommentContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [slug])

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

      // Fetch comments
      const { data: commentsData } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', postData.id)
        .order('created_at', { ascending: false })

      setComments(commentsData || [])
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

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-[680px] mx-auto px-5">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-mist rounded w-3/4"></div>
            <div className="h-4 bg-mist rounded w-1/2"></div>
            <div className="h-64 bg-mist rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <div className="text-center px-5">
          <h1 className="text-3xl font-serif font-normal text-[#2B2D2F] mb-4">Tulisan Tidak Ditemukan</h1>
          <Link to="/writings" className="text-sage hover:text-sage-dark">
            ← Kembali ke Ruang Tulisan
          </Link>
        </div>
      </div>
    )
  }

  const categoryColors = {
    'Cerpen': 'bg-sage text-white',
    'Esai': 'bg-rose text-white',
    'Puisi': 'bg-peach text-charcoal',
    'Catatan': 'bg-sage-dark text-white',
    'Ulasan Buku': 'bg-mist text-charcoal border border-sage',
  }

  return (
    <div className="min-h-screen bg-cream">
      <article className="max-w-[680px] mx-auto px-5 py-12 md:py-16">
        {/* Back Link */}
        <Link
          to="/writings"
          className="inline-flex items-center space-x-2 text-[#6C757D] hover:text-sage transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Kembali ke Ruang Tulisan</span>
        </Link>

        {/* Cover Image */}
        {post.cover_url && (
          <div className="mb-8 rounded-xl overflow-hidden">
            <img
              src={post.cover_url}
              alt={post.title}
              className="w-full object-cover"
            />
          </div>
        )}

        {/* Article Title */}
        <h1 className="font-serif font-normal text-3xl md:text-4xl leading-snug text-[#2B2D2F] mb-4">
          {post.title}
        </h1>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#6C757D] mb-8 pb-6 border-b border-[#E5E0D8]">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[post.category]}`}>
            {post.category}
          </span>
          <span className="flex items-center space-x-1">
            <Calendar size={14} />
            <span>{formatDate(post.created_at)}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Clock size={14} />
            <span>{post.reading_time} menit</span>
          </span>
        </div>

        {/* Excerpt - Only show if meaningfully different from content start */}
        {shouldDisplayExcerpt(post.excerpt, post.content) && (
          <p className="text-lg md:text-xl text-[#6C757D] leading-relaxed italic border-l-2 border-sage pl-4 mb-10">
            {post.excerpt}
          </p>
        )}

        {/* Article Content */}
        <div
          className="article-content max-w-[680px] mx-auto px-5 font-serif text-[17px] md:text-[18px] leading-[1.85] text-[#2B2D2F] text-left"
          dangerouslySetInnerHTML={{ __html: formatArticleContent(post.content, post.title) }}
        />

        {/* Share Bar */}
        <div className="border-t border-[#E5E0D8] mt-12 pt-8 mb-12">
          <p className="text-sm text-[#6C757D] mb-4">Bagikan tulisan ini:</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => shareToWhatsApp(post.title, window.location.href)}
              className="flex items-center space-x-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={() => shareToTwitter(post.title, window.location.href)}
              className="flex items-center space-x-2 px-4 py-2 bg-charcoal hover:bg-charcoal/80 text-white rounded-lg transition-colors"
            >
              <Share2 size={18} />
              <span>Twitter</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-lg transition-colors"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Tersalin!' : 'Salin Tautan'}</span>
            </button>
          </div>
        </div>

        {/* Author CTA Card */}
        <div className="bg-gradient-to-br from-sage/10 to-peach/10 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-serif font-normal text-[#2B2D2F] mb-3">
            Terhubung dengan Penulis
          </h3>
          <p className="text-[#6C757D] mb-6">
            Menikmati bacaan ini? Bagikan kesan Anda atau ikuti untuk konten literasi lainnya.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2 bg-ivory hover:bg-mist text-charcoal rounded-lg transition-colors"
            >
              <Instagram size={18} />
              <span>@abdullah_elardasy</span>
            </a>
            <a
              href={`https://wa.me/6285704530262?text=Saya%20baru%20saja%20membaca%20"${encodeURIComponent(post.title)}"%20di%20website%20Anda...`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2 bg-sage hover:bg-sage-dark text-white rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
              <span>Kirim Pesan</span>
            </a>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-[#E5E0D8] pt-12">
          <h3 className="text-2xl font-serif font-normal text-[#2B2D2F] mb-6">
            Komentar Pembaca ({comments.length})
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleSubmitComment} className="bg-ivory rounded-xl p-6 mb-8">
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-[#2B2D2F] mb-2">
                Nama Anda
              </label>
              <input
                type="text"
                id="name"
                value={readerName}
                onChange={(e) => setReaderName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                placeholder="Tulis nama Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-[#2B2D2F] mb-2">
                Komentar / Kesan
              </label>
              <textarea
                id="comment"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors resize-none"
                placeholder="Tulis komentar atau kesan Anda..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-sage hover:bg-sage-dark disabled:bg-slate text-white rounded-lg font-medium transition-colors"
            >
              {submitting ? 'Mengirim...' : 'Kirim Komentar'}
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map(comment => (
              <div key={comment.id} className="bg-ivory rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full ${getAvatarColor(comment.reader_name)} flex items-center justify-center text-white font-semibold flex-shrink-0`}>
                    {getInitials(comment.reader_name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-[#2B2D2F]">{comment.reader_name}</h4>
                      <span className="text-sm text-[#6C757D]">{formatDate(comment.created_at)}</span>
                    </div>
                    <p className="text-[#6C757D] leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {comments.length === 0 && (
              <p className="text-center text-[#6C757D] py-8">
                Belum ada komentar. Jadilah yang pertama berbagi kesan!
              </p>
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
  )
}

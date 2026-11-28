import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Trash2 } from 'lucide-react'
import { formatDate, getInitials, getAvatarColor } from '../../lib/utils'
import Toast from '../Toast'

export default function ManageComments() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchComments()
  }, [])

  async function fetchComments() {
    try {
      // Fetch comments with post titles
      const { data: commentsData, error: commentsError } = await supabase
        .from('comments')
        .select('*, posts(title, slug)')
        .order('created_at', { ascending: false })

      if (commentsError) throw commentsError

      setComments(commentsData || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
      setToast({ message: 'Gagal memuat komentar', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(comment) {
    if (!confirm('Yakin ingin menghapus komentar ini?')) return

    try {
      const { error } = await supabase
        .from('comments')
        .delete()
        .eq('id', comment.id)

      if (error) throw error

      setComments(comments.filter(c => c.id !== comment.id))
      setToast({ message: 'Komentar berhasil dihapus', type: 'success' })
    } catch (error) {
      console.error('Error deleting comment:', error)
      setToast({ message: 'Gagal menghapus komentar', type: 'error' })
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-normal text-charcoal">Moderasi Komentar</h2>
        <p className="text-slate text-sm">Kelola komentar pembaca dan umpan balik</p>
      </div>

      {loading ? (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Memuat komentar...</p>
        </div>
      ) : comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment.id} className="bg-ivory rounded-xl p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full ${getAvatarColor(comment.reader_name)} flex items-center justify-center text-white font-semibold flex-shrink-0`}>
                  {getInitials(comment.reader_name)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-charcoal">{comment.reader_name}</h4>
                      <div className="flex items-center space-x-2 text-sm text-slate mt-1">
                        <span>pada</span>
                        {comment.posts && (
                          <a
                            href={`/writings/${comment.posts.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sage hover:underline"
                          >
                            {comment.posts.title}
                          </a>
                        )}
                        <span>•</span>
                        <span>{formatDate(comment.created_at)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(comment)}
                      className="p-2 text-slate hover:text-rose hover:bg-rose/10 rounded-lg transition-colors flex-shrink-0"
                      title="Hapus komentar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <p className="text-slate leading-relaxed whitespace-pre-wrap">
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Belum ada komentar</p>
        </div>
      )}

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

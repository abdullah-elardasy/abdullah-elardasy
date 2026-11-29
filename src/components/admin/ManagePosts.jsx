import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Plus, Edit2, Trash2, Eye } from 'lucide-react'
import { formatDate } from '../../lib/utils'
import PostEditor from './PostEditor'
import Toast from '../Toast'

export default function ManagePosts() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showEditor, setShowEditor] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, statusFilter])

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
      setToast({ message: 'Gagal memuat tulisan', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  function filterPosts() {
    if (statusFilter === 'all') {
      setFilteredPosts(posts)
    } else {
      setFilteredPosts(posts.filter(post => post.status === statusFilter))
    }
  }

  function handleCreate() {
    setEditingPost(null)
    setShowEditor(true)
  }

  function handleEdit(post) {
    setEditingPost(post)
    setShowEditor(true)
  }

  async function handleDelete(post) {
    if (!confirm(`Yakin ingin menghapus "${post.title}"?`)) return

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', post.id)

      if (error) throw error

      setPosts(posts.filter(p => p.id !== post.id))
      setToast({ message: 'Tulisan berhasil dihapus', type: 'success' })
    } catch (error) {
      console.error('Error deleting post:', error)
      setToast({ message: 'Gagal menghapus tulisan', type: 'error' })
    }
  }

  function handleEditorClose(savedPost) {
    setShowEditor(false)
    setEditingPost(null)
    if (savedPost) {
      fetchPosts()
      setToast({ message: 'Tulisan berhasil disimpan!', type: 'success' })
    }
  }

  if (showEditor) {
    return <PostEditor post={editingPost} onClose={handleEditorClose} />
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-serif font-normal text-charcoal">Kelola Tulisan</h2>
          <p className="text-slate text-sm">Buat dan edit artikel blog Anda</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center space-x-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={18} />
          <span>+ Tulisan Baru</span>
        </button>
      </div>

      {/* Status Filter */}
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            statusFilter === 'all'
              ? 'bg-sage text-white'
              : 'bg-ivory text-charcoal hover:bg-mist'
          }`}
        >
          Semua ({posts.length})
        </button>
        <button
          onClick={() => setStatusFilter('published')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            statusFilter === 'published'
              ? 'bg-sage text-white'
              : 'bg-ivory text-charcoal hover:bg-mist'
          }`}
        >
          Terbit ({posts.filter(p => p.status === 'published').length})
        </button>
        <button
          onClick={() => setStatusFilter('draft')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            statusFilter === 'draft'
              ? 'bg-sage text-white'
              : 'bg-ivory text-charcoal hover:bg-mist'
          }`}
        >
          Draf ({posts.filter(p => p.status === 'draft').length})
        </button>
      </div>

      {/* Posts Table */}
      {loading ? (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Memuat tulisan...</p>
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="bg-ivory rounded-xl overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-mist border-b border-sage/10">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-charcoal">Judul</th>
                <th className="text-left px-6 py-4 font-semibold text-charcoal">Kategori</th>
                <th className="text-left px-6 py-4 font-semibold text-charcoal">Status</th>
                <th className="text-left px-6 py-4 font-semibold text-charcoal">Tanggal</th>
                <th className="text-right px-6 py-4 font-semibold text-charcoal">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mist">
              {filteredPosts.map(post => (
                <tr key={post.id} className="hover:bg-cream transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-charcoal">{post.title}</div>
                    <div className="text-sm text-slate">{post.slug}</div>
                  </td>
                  <td className="px-6 py-4 text-slate">{post.category}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      post.status === 'published'
                        ? 'bg-sage text-white'
                        : 'bg-slate text-white'
                    }`}>
                      {post.status === 'published' ? 'Terbit' : 'Draf'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate">
                    {formatDate(post.written_date || post.created_at)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end space-x-2">
                      {post.status === 'published' && (
                        <a
                          href={`/writings/${post.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate hover:text-sage hover:bg-mist rounded-lg transition-colors"
                          title="Lihat"
                        >
                          <Eye size={18} />
                        </a>
                      )}
                      <button
                        onClick={() => handleEdit(post)}
                        className="p-2 text-slate hover:text-sage hover:bg-mist rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(post)}
                        className="p-2 text-slate hover:text-rose hover:bg-rose/10 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Tidak ada tulisan ditemukan</p>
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

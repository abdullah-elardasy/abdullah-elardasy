import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import { formatDate } from '../../lib/utils'
import WorkEditor from './WorkEditor'
import Toast from '../Toast'

export default function ManageWorks() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showEditor, setShowEditor] = useState(false)
  const [editingWork, setEditingWork] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchWorks()
  }, [])

  async function fetchWorks() {
    try {
      const { data, error } = await supabase
        .from('works')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setWorks(data || [])
    } catch (error) {
      console.error('Error fetching works:', error)
      setToast({ message: 'Gagal memuat karya', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  function handleCreate() {
    setEditingWork(null)
    setShowEditor(true)
  }

  function handleEdit(work) {
    setEditingWork(work)
    setShowEditor(true)
  }

  async function handleDelete(work) {
    if (!confirm(`Yakin ingin menghapus "${work.title}"?`)) return

    try {
      const { error } = await supabase
        .from('works')
        .delete()
        .eq('id', work.id)

      if (error) throw error

      setWorks(works.filter(w => w.id !== work.id))
      setToast({ message: 'Karya berhasil dihapus', type: 'success' })
    } catch (error) {
      console.error('Error deleting work:', error)
      setToast({ message: 'Gagal menghapus karya', type: 'error' })
    }
  }

  function handleEditorClose(savedWork) {
    setShowEditor(false)
    setEditingWork(null)
    if (savedWork) {
      fetchWorks()
      setToast({ message: 'Karya berhasil disimpan!', type: 'success' })
    }
  }

  if (showEditor) {
    return <WorkEditor work={editingWork} onClose={handleEditorClose} />
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-serif font-normal text-charcoal">Kelola Karya</h2>
          <p className="text-slate text-sm">Buat dan edit buku, antologi, dan proyek Anda</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center space-x-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={18} />
          <span>+ Karya Baru</span>
        </button>
      </div>

      {/* Works Grid */}
      {loading ? (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Memuat karya...</p>
        </div>
      ) : works.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map(work => (
            <div key={work.id} className="bg-ivory rounded-xl overflow-hidden shadow-sm">
              {work.cover_url && (
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={work.cover_url}
                    alt={work.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-sage text-white">
                    {work.type}
                  </span>
                  {work.year && (
                    <span className="text-sm text-slate font-medium">{work.year}</span>
                  )}
                </div>

                <h3 className="text-xl font-serif font-normal text-charcoal mb-2">
                  {work.title}
                </h3>

                <p className="text-sm text-slate mb-4 line-clamp-2">
                  {work.synopsis}
                </p>

                <div className="text-xs text-slate mb-4">
                  Dibuat: {formatDate(work.created_at)}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEdit(work)}
                    className="flex items-center space-x-1 px-3 py-2 text-sage hover:bg-sage hover:text-white rounded-lg transition-colors flex-1 justify-center"
                  >
                    <Edit2 size={16} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(work)}
                    className="flex items-center space-x-1 px-3 py-2 text-rose hover:bg-rose hover:text-white rounded-lg transition-colors flex-1 justify-center"
                  >
                    <Trash2 size={16} />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-ivory rounded-xl p-8 text-center">
          <p className="text-slate">Tidak ada karya ditemukan</p>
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

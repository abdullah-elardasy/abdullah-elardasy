import { useState, useRef } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { X, Upload } from 'lucide-react'

const workTypes = ['Buku Solo', 'Antologi', 'Fiksi Berseri', 'Novela', 'Koleksi']

export default function WorkEditor({ work, onClose }) {
  const [title, setTitle] = useState(work?.title || '')
  const [type, setType] = useState(work?.type || 'Buku Solo')
  const [year, setYear] = useState(work?.year || '')
  const [synopsis, setSynopsis] = useState(work?.synopsis || '')
  const [sampleChapter, setSampleChapter] = useState(work?.sample_chapter || '')
  const [coverUrl, setCoverUrl] = useState(work?.cover_url || '')
  const [externalLink, setExternalLink] = useState(work?.external_link || '')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const fileInputRef = useRef(null)

  async function handleCoverUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `work-covers/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('author-assets')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from('author-assets')
        .getPublicUrl(filePath)

      setCoverUrl(data.publicUrl)
    } catch (error) {
      console.error('Error uploading cover:', error)
      alert('Gagal mengunggah gambar sampul')
    } finally {
      setUploading(false)
    }
  }

  async function handleSave() {
    if (!title.trim() || !synopsis.trim()) {
      alert('Mohon lengkapi semua kolom yang wajib diisi')
      return
    }

    setSaving(true)
    try {
      const workData = {
        title: title.trim(),
        type,
        year: year.trim() || null,
        synopsis: synopsis.trim(),
        sample_chapter: sampleChapter.trim() || null,
        cover_url: coverUrl || null,
        external_link: externalLink.trim() || null
      }

      if (work) {
        // Update existing work
        const { error } = await supabase
          .from('works')
          .update(workData)
          .eq('id', work.id)

        if (error) throw error
      } else {
        // Create new work
        const { error } = await supabase
          .from('works')
          .insert([workData])

        if (error) throw error
      }

      onClose(true)
    } catch (error) {
      console.error('Error saving work:', error)
      alert('Gagal menyimpan karya: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto bg-cream rounded-xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-sage/20">
            <h2 className="text-2xl font-serif font-normal text-charcoal">
              {work ? 'Edit Karya' : 'Buat Karya Baru'}
            </h2>
            <button
              onClick={() => onClose(false)}
              className="p-2 text-slate hover:text-charcoal hover:bg-mist rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                placeholder="Enter work title"
              />
            </div>

            {/* Type & Year */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Type *
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                >
                  {workTypes.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Year
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                  placeholder="2024"
                />
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Synopsis *
              </label>
              <textarea
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors resize-none"
                placeholder="Brief description of the work"
              />
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Cover Image
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center space-x-2 px-4 py-2 bg-mist hover:bg-sage hover:text-white disabled:bg-slate disabled:text-white text-charcoal rounded-lg font-medium transition-colors"
                >
                  <Upload size={18} />
                  <span>{uploading ? 'Uploading...' : 'Upload Cover'}</span>
                </button>
                {coverUrl && (
                  <div className="flex items-center space-x-2">
                    <img src={coverUrl} alt="Cover preview" className="h-16 w-12 object-cover rounded" />
                    <button
                      onClick={() => setCoverUrl('')}
                      className="text-sm text-rose hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="hidden"
              />
            </div>

            {/* Sample Chapter */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Sample Chapter / Excerpt
              </label>
              <textarea
                value={sampleChapter}
                onChange={(e) => setSampleChapter(e.target.value)}
                rows={10}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors resize-none font-serif"
                placeholder="Paste a sample chapter or excerpt for readers to preview..."
              />
            </div>

            {/* External Link */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                External Link (Purchase / Reading Link)
              </label>
              <input
                type="url"
                value={externalLink}
                onChange={(e) => setExternalLink(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                placeholder="https://example.com/book"
              />
              <p className="text-xs text-slate mt-1">
                If not provided, the "Get This Work" button will link to WhatsApp
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-4 p-6 border-t border-sage/20">
            <button
              onClick={() => onClose(false)}
              className="px-6 py-2 text-slate hover:text-charcoal hover:bg-mist rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2 bg-sage hover:bg-sage-dark disabled:bg-slate text-white rounded-lg font-medium transition-colors"
            >
              {saving ? 'Saving...' : 'Save Work'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

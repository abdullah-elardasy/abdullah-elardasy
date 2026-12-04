import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { generateSlug, calculateReadingTime, readFileContent } from '../../lib/utils'
import { formatArticleContent } from '../../utils/formatContent'
import { X, Upload, FileText } from 'lucide-react'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'

const categories = ['Cerpen', 'Esai', 'Puisi', 'Catatan', 'Ulasan Buku']

const genres = [
  'Drama',
  'Realistik',
  'Fantasi',
  'Romantis',
  'Horor',
  'Misteri/Detektif',
  'Fiksi Ilmiah (Sci-Fi)',
  'Sejarah',
  'Inspiratif & Religi',
  'Komedi/Anekdot'
]

export default function PostEditor({ post, onClose }) {
  const [title, setTitle] = useState(post?.title || '')
  const [slug, setSlug] = useState(post?.slug || '')
  const [category, setCategory] = useState(post?.category || 'Esai')
  const [selectedGenres, setSelectedGenres] = useState(post?.genres || [])
  const [excerpt, setExcerpt] = useState(post?.excerpt || '')
  const [content, setContent] = useState(post?.content || '')
  const [authorNote, setAuthorNote] = useState(post?.author_note || '')
  const [coverUrl, setCoverUrl] = useState(post?.cover_url || '')
  const [status, setStatus] = useState(post?.status || 'draft')
  const [writtenDate, setWrittenDate] = useState(post?.written_date ? post.written_date.slice(0, 10) : '')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const fileInputRef = useRef(null)
  const importInputRef = useRef(null)

  // Auto-generate slug when title changes
  useEffect(() => {
    if (!post && title) {
      setSlug(generateSlug(title))
    }
  }, [title, post])

  function toggleGenre(genre) {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    )
  }

  async function handleCoverUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `covers/${fileName}`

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

  async function handleImportFile(e) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const fileContent = await readFileContent(file)
      
      // Extract title from filename (remove extension)
      const fileName = file.name.replace(/\.(txt|md)$/, '')
      
      if (!title) {
        setTitle(fileName)
      }
      
      // Convert plain text to properly formatted HTML paragraphs
      // Uses formatArticleContent to handle broken line wraps and clean text
      const htmlContent = formatArticleContent(fileContent, fileName)
      
      // Set content with HTML formatting
      setContent(htmlContent)
      
      // Generate excerpt from first 200 characters
      if (!excerpt) {
        const plainText = fileContent.replace(/<[^>]*>/g, '').trim()
        setExcerpt(plainText.substring(0, 200) + (plainText.length > 200 ? '...' : ''))
      }
    } catch (error) {
      console.error('Error importing file:', error)
      alert('Gagal mengimpor file')
    }
  }

  async function handleSave() {
    if (!title.trim() || !slug.trim() || !content.trim()) {
      alert('Mohon lengkapi semua kolom yang wajib diisi')
      return
    }

    setSaving(true)
    try {
      // Calculate reading time from FULL content
      const readingTime = calculateReadingTime(content, 190)
      
      const postData = {
        title: title.trim(),
        slug: slug.trim(),
        category,
        genres: selectedGenres, // Save as array
        excerpt: excerpt.trim(),
        content: content.trim(),
        author_note: authorNote.trim() || null,
        cover_url: coverUrl || null,
        reading_time: readingTime,
        status,
        written_date: writtenDate ? writtenDate : null,
        updated_at: new Date().toISOString()
      }

      if (post) {
        // Update existing post
        const { error } = await supabase
          .from('posts')
          .update(postData)
          .eq('id', post.id)

        if (error) throw error
      } else {
        // Create new post
        const { error } = await supabase
          .from('posts')
          .insert([postData])

        if (error) throw error
      }

      onClose(true)
    } catch (error) {
      console.error('Error saving post:', error)
      alert('Gagal menyimpan tulisan: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote', 'code-block'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link'],
      ['clean']
    ]
  }

  return (
    <div className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-5xl mx-auto bg-cream rounded-xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-sage/20">
            <h2 className="text-2xl font-serif font-normal text-charcoal">
              {post ? 'Edit Tulisan' : 'Buat Tulisan Baru'}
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
            {/* Import File Button */}
            <div className="flex justify-end">
              <button
                onClick={() => importInputRef.current?.click()}
                className="flex items-center space-x-2 px-4 py-2 border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-lg font-medium transition-colors"
              >
                <FileText size={18} />
                <span>Import dari File (.txt / .md)</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept=".txt,.md"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Judul *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                placeholder="Masukkan judul tulisan"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Slug URL *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors font-mono text-sm"
                placeholder="slug-url-ramah"
              />
            </div>

            {/* Category & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Kategori *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Status *
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
                >
                  <option value="draft">Draf</option>
                  <option value="published">Terbit</option>
                </select>
              </div>
            </div>

            {/* Genre Multi-Select */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Genre (Pilih Semua yang Sesuai)
              </label>
              <div className="flex flex-wrap gap-2">
                {genres.map(genre => (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => toggleGenre(genre)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedGenres.includes(genre)
                        ? 'bg-sage text-white'
                        : 'bg-mist text-charcoal hover:bg-sage/20 border border-sage/20'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate mt-2">
                {selectedGenres.length > 0 
                  ? `Terpilih: ${selectedGenres.join(', ')}`
                  : 'Belum ada genre yang dipilih'}
              </p>
            </div>

            {/* Written Date */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Tanggal Naskah Selesai
              </label>
              <input
                type="date"
                value={writtenDate}
                onChange={(e) => setWrittenDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors"
              />
              <p className="text-xs text-slate mt-1">
                Opsional. Jika kosong, akan menggunakan tanggal upload.
              </p>
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Ringkasan Singkat (2 baris)
              </label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors resize-none"
                placeholder="Ringkasan singkat untuk pratinjau"
              />
            </div>

            {/* Author's Note */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Catatan di Balik Naskah (Opsional)
              </label>
              <textarea
                value={authorNote}
                onChange={(e) => setAuthorNote(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border-2 border-mist focus:border-sage focus:outline-none transition-colors resize-none"
                placeholder="Ceritakan proses kreatif atau latar belakang penulisan karya ini..."
              />
              <p className="text-xs text-slate mt-1">
                Catatan ini akan ditampilkan di akhir artikel dengan box khusus.
              </p>
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Gambar Sampul
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center space-x-2 px-4 py-2 bg-mist hover:bg-sage hover:text-white disabled:bg-slate disabled:text-white text-charcoal rounded-lg font-medium transition-colors"
                >
                  <Upload size={18} />
                  <span>{uploading ? 'Mengunggah...' : 'Unggah Sampul'}</span>
                </button>
                {coverUrl && (
                  <div className="flex items-center space-x-2">
                    <img src={coverUrl} alt="Cover preview" className="h-12 w-12 object-cover rounded" />
                    <button
                      onClick={() => setCoverUrl('')}
                      className="text-sm text-rose hover:underline"
                    >
                      Hapus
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

            {/* Content Editor */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Isi Tulisan *
              </label>
              <div className="bg-ivory rounded-lg overflow-hidden border-2 border-mist">
                <ReactQuill
                  theme="snow"
                  value={content}
                  onChange={setContent}
                  modules={quillModules}
                  placeholder="Tulis konten Anda di sini..."
                />
              </div>
              <p className="text-xs text-slate mt-2">
                Estimasi waktu baca: {calculateReadingTime(content)} menit
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-4 p-6 border-t border-sage/20">
            <button
              onClick={() => onClose(false)}
              className="px-6 py-2 text-slate hover:text-charcoal hover:bg-mist rounded-lg font-medium transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2 bg-sage hover:bg-sage-dark disabled:bg-slate text-white rounded-lg font-medium transition-colors"
            >
              {saving ? 'Menyimpan...' : 'Simpan Tulisan'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

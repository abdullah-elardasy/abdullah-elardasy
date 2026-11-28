import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { LogOut, FileText, BookOpen, MessageSquare } from 'lucide-react'
import ManagePosts from '../components/admin/ManagePosts'
import ManageWorks from '../components/admin/ManageWorks'
import ManageComments from '../components/admin/ManageComments'

export default function Admin() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('posts')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  async function checkAuth() {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        navigate('/login')
        return
      }

      setUser(session.user)
    } catch (error) {
      console.error('Auth error:', error)
      navigate('/login')
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate">Loading...</div>
      </div>
    )
  }

  const tabs = [
    { id: 'posts', label: 'Kelola Tulisan', icon: FileText },
    { id: 'works', label: 'Kelola Karya', icon: BookOpen },
    { id: 'comments', label: 'Moderasi Komentar', icon: MessageSquare }
  ]

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-ivory border-b border-mist shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-serif font-normal text-charcoal">
                Ruang Penulis
              </h1>
              <p className="text-sm text-slate">Selamat datang kembali, {user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 text-slate hover:text-charcoal hover:bg-mist rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-ivory border-b border-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'border-sage text-sage'
                      : 'border-transparent text-slate hover:text-charcoal'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'posts' && <ManagePosts />}
        {activeTab === 'works' && <ManageWorks />}
        {activeTab === 'comments' && <ManageComments />}
      </div>
    </div>
  )
}

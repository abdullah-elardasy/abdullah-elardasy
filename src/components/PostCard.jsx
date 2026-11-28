import { Link } from 'react-router-dom'
import { Clock, Calendar } from 'lucide-react'
import { formatDate } from '../lib/utils'

export default function PostCard({ post }) {
  const categoryColors = {
    'Cerpen': 'bg-sage text-white',
    'Esai': 'bg-rose text-white',
    'Puisi': 'bg-peach text-charcoal',
    'Catatan': 'bg-sage-dark text-white',
    'Ulasan Buku': 'bg-mist text-charcoal border border-sage',
  }

  return (
    <Link
      to={`/writings/${post.slug}`}
      className="block bg-ivory rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
    >
      {post.cover_url && (
        <div className="aspect-video overflow-hidden">
          <img
            src={post.cover_url}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[post.category] || 'bg-mist text-charcoal'}`}>
            {post.category}
          </span>
          <div className="flex items-center space-x-4 text-xs text-slate">
            <span className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{formatDate(post.created_at)}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{post.reading_time} menit</span>
            </span>
          </div>
        </div>

        <h3 className="text-xl font-serif font-normal text-charcoal mb-2 group-hover:text-sage transition-colors">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-slate line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
        )}
      </div>
    </Link>
  )
}

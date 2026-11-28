import { Instagram, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-mist border-t border-sage/10 mt-20">
      <div className="max-w-5xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Literary Quote */}
          <div className="text-center md:text-left">
            <p className="font-serif italic text-slate text-lg">
              "Kata adalah suara hati."
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-charcoal hover:text-sage transition-colors group"
            >
              <Instagram className="group-hover:scale-110 transition-transform" size={24} />
              <span className="font-medium">@abdullah_elardasy</span>
            </a>
            <a
              href="https://wa.me/6285704530262"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-charcoal hover:text-sage transition-colors group"
            >
              <MessageCircle className="group-hover:scale-110 transition-transform" size={24} />
              <span className="font-medium">WhatsApp</span>
            </a>
          </div>

          {/* Admin Link */}
          <div className="text-center md:text-right">
            <Link
              to="/login"
              className="text-sm text-slate hover:text-sage transition-colors"
            >
              Ruang Penulis
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-sage/10 text-center text-slate text-sm">
          <p>© {new Date().getFullYear()} Abdullah Elardasy. Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}

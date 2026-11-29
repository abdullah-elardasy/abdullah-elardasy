import { Link } from 'react-router-dom'
import { Instagram, MessageCircle, Heart } from 'lucide-react'
import profile from '../data/profile'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-serif text-2xl font-semibold">
                {profile.author?.nameBrand || "Elardasy."}
              </span>
            </Link>
            <p className="text-cream/70 leading-relaxed mb-6">
              {profile.bio?.tagline || "Ruang berbagi cerita dan refleksi literasi"}
            </p>
            <div className="flex items-center space-x-4">
              <a
                href={profile.author?.instagramUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={profile.author?.whatsappUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigasi</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-cream/70 hover:text-cream transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/writings" className="text-cream/70 hover:text-cream transition-colors">
                  Ruang Tulisan
                </Link>
              </li>
              <li>
                <Link to="/works" className="text-cream/70 hover:text-cream transition-colors">
                  Karya
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream/70 hover:text-cream transition-colors">
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Terhubung</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={profile.author?.instagramUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors"
                >
                  {profile.author?.instagram || "@abdullah_elardasy"}
                </a>
              </li>
              <li>
                <a
                  href={profile.author?.whatsappUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-cream/60">
          <p className="flex items-center space-x-2">
            <span>© {currentYear} {profile.author?.name || "Abdullah Elardasy"}. Dibuat dengan</span>
            <Heart size={14} className="fill-current" />
          </p>
          <p>
            {profile.author?.instagram || "@abdullah_elardasy"}
          </p>
        </div>
      </div>
    </footer>
  )
}

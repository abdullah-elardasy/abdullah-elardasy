import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import profile from '../data/profile'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Beranda' },
    { path: '/writings', label: 'Ruang Tulisan' },
    { path: '/works', label: 'Karya' },
    { path: '/about', label: 'Tentang' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm' : 'bg-cream/90 backdrop-blur-md'
    } border-b border-border`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-semibold text-espresso tracking-tight">
              {profile.author?.nameBrand || "Elardasy."}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                  isActive(link.path)
                    ? 'bg-espresso/5 text-espresso'
                    : 'text-espresso/70 hover:text-espresso hover:bg-espresso/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button - Olive Sage */}
          <div className="hidden md:block">
            <a
              href={profile.author?.whatsappUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-olive text-cream rounded-full px-5 py-2.5 text-sm font-medium hover:bg-[#585C47] transition-all"
            >
              <span>Terhubung</span>
              <span>→</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-espresso hover:bg-espresso/5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-xl transition-all ${
                    isActive(link.path)
                      ? 'bg-espresso text-cream'
                      : 'text-espresso/70 hover:bg-espresso/5 hover:text-espresso'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={profile.author?.whatsappUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-olive text-cream rounded-xl px-4 py-3 text-base font-medium mt-2 hover:bg-[#585C47] transition-all"
              >
                <span>Terhubung</span>
                <span>→</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

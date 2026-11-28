import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-ivory border-b border-mist sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Name */}
          <Link 
            to="/" 
            className="text-xl sm:text-2xl font-serif font-normal text-charcoal hover:text-sage transition-colors"
          >
            Abdullah Elardasy
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-charcoal hover:text-sage font-medium">
              Beranda
            </Link>
            <Link to="/writings" className="text-charcoal hover:text-sage font-medium">
              Ruang Tulisan
            </Link>
            <Link to="/works" className="text-charcoal hover:text-sage font-medium">
              Karya
            </Link>
            <Link to="/about" className="text-charcoal hover:text-sage font-medium">
              Tentang
            </Link>
            <a
              href="https://wa.me/6285704530262?text=Halo%20Abdullah%2C%20saya%20baru%20saja%20mengunjungi%20website%20penulis%20Anda..."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sage hover:bg-sage-dark text-white px-5 py-2 rounded-full font-medium transition-colors"
            >
              Terhubung
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-mist transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-mist">
            <Link
              to="/"
              className="block px-3 py-2 rounded-lg hover:bg-mist text-charcoal font-medium"
              onClick={() => setIsOpen(false)}
            >
              Beranda
            </Link>
            <Link
              to="/writings"
              className="block px-3 py-2 rounded-lg hover:bg-mist text-charcoal font-medium"
              onClick={() => setIsOpen(false)}
            >
              Ruang Tulisan
            </Link>
            <Link
              to="/works"
              className="block px-3 py-2 rounded-lg hover:bg-mist text-charcoal font-medium"
              onClick={() => setIsOpen(false)}
            >
              Karya
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-lg hover:bg-mist text-charcoal font-medium"
              onClick={() => setIsOpen(false)}
            >
              Tentang
            </Link>
            <a
              href="https://wa.me/6285704530262?text=Halo%20Abdullah%2C%20saya%20baru%20saja%20mengunjungi%20website%20penulis%20Anda..."
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-sage hover:bg-sage-dark text-white px-5 py-2 rounded-full font-medium transition-colors"
            >
              Terhubung
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

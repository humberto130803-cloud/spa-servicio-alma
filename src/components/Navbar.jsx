import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#preguntas', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#2A1D37]/95 backdrop-blur-md shadow-lg shadow-[#1a0d2a]/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C3A8D1] to-[#9B7BB0] flex items-center justify-center shadow-md">
            <span className="text-white text-sm font-bold" style={{ fontFamily: 'Cinzel, serif' }}>S</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-[#EDE0F5] text-sm font-medium leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
              Servicio para el Alma
            </p>
            <p className="text-[#C3A8D1] text-[10px] tracking-widest uppercase">Centro de Meditación</p>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#EDE0F5]/80 hover:text-[#D4A85B] text-sm tracking-wide transition-colors duration-200"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#C3A8D1] to-[#9B7BB0] text-white px-5 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#C3A8D1]/30 transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Reservar
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[#EDE0F5] p-2"
          aria-label="Toggle menu"
        >
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#2A1D37]/97 backdrop-blur-md border-t border-[#C3A8D1]/20"
          >
            <div className="px-5 py-6 flex flex-col gap-5">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[#EDE0F5]/80 hover:text-[#D4A85B] text-base tracking-wide transition-colors"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#C3A8D1] to-[#9B7BB0] text-white px-5 py-3 rounded-full text-sm font-medium text-center mt-2"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Reservar sesión
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

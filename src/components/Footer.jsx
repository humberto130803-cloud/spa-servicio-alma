import { motion } from 'framer-motion'
import { FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#preguntas', label: 'FAQ' },
]

export default function Footer() {
  return (
    <footer className="bg-[#2A1D37] text-[#EDE0F5] py-14 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C3A8D1] to-[#9B7BB0] flex items-center justify-center">
                <span className="text-white font-bold" style={{ fontFamily: 'Cinzel, serif' }}>S</span>
              </div>
              <div>
                <p className="text-[#EDE0F5] font-semibold text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                  Servicio para el Alma
                </p>
                <p className="text-[#C3A8D1] text-[10px] tracking-widest uppercase">Centro de Meditación</p>
              </div>
            </div>
            <p className="text-[#EDE0F5]/60 text-sm leading-relaxed mb-5">
              {siteConfig.description}
            </p>
            <p className="text-[#D4A85B] text-sm italic" style={{ fontFamily: 'Cinzel, serif' }}>
              "Encuentra la paz que siempre has tenido dentro."
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4
              className="text-[#EDE0F5] font-semibold text-sm mb-5 tracking-widest uppercase"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[#EDE0F5]/60 hover:text-[#D4A85B] text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4
              className="text-[#EDE0F5] font-semibold text-sm mb-5 tracking-widest uppercase"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Contacto
            </h4>
            <div className="space-y-4">
              <a
                href={siteConfig.whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <FaWhatsapp className="text-[#25D366] text-lg mt-0.5 flex-shrink-0" />
                <span className="text-[#EDE0F5]/60 text-sm group-hover:text-[#25D366] transition-colors">
                  WhatsApp: +507 {siteConfig.phone}
                </span>
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-start gap-3 group"
              >
                <FaPhone className="text-[#C3A8D1] text-sm mt-1 flex-shrink-0" />
                <span className="text-[#EDE0F5]/60 text-sm group-hover:text-[#C3A8D1] transition-colors">
                  {siteConfig.phone}
                </span>
              </a>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#D4A85B] text-sm mt-1 flex-shrink-0" />
                <span className="text-[#EDE0F5]/60 text-sm">{siteConfig.address}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C3A8D1]/15 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#EDE0F5]/30 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} SPA Servicio para el Alma · Todos los derechos reservados
          </p>
          <p className="text-[#EDE0F5]/30 text-xs text-center sm:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A85B] hover:text-[#E8C98A] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

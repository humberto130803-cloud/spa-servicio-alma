import { motion } from 'framer-motion'
import { FaGift } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="bg-[#F5ECD7] py-16 px-5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#3D2B4F] to-[#5C3D7A] rounded-3xl overflow-hidden p-10 sm:p-14 text-center shadow-2xl"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#C3A8D1]/10 -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#D4A85B]/8 translate-y-1/2 -translate-x-1/3" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#D4A85B]/20 border border-[#D4A85B]/40 px-4 py-2 rounded-full mb-6">
              <FaGift className="text-[#D4A85B] text-sm" />
              <span className="text-[#D4A85B] text-xs tracking-widest uppercase font-medium" style={{ fontFamily: 'Cinzel, serif' }}>
                {siteConfig.promo.title}
              </span>
            </div>

            <h2
              className="text-[#FDFAF4] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {siteConfig.promo.subtitle}
            </h2>

            <p className="text-[#EDE0F5]/75 text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-9">
              {siteConfig.promo.description}
            </p>

            <a
              href={siteConfig.whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#D4A85B] to-[#E8C98A] text-[#2A1D37] px-10 py-4 rounded-full font-bold text-base hover:shadow-xl hover:shadow-[#D4A85B]/40 hover:scale-105 transition-all duration-300"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {siteConfig.promo.cta}
            </a>

            <p className="text-[#EDE0F5]/40 text-xs mt-5">
              * Oferta sujeta a disponibilidad. Válida para nuevos clientes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

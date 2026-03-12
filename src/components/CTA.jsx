import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-20 px-5 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2A1D37]/90 via-[#3D2B4F]/85 to-[#2A1D37]/90" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[#D4A85B] text-sm tracking-[0.3em] uppercase font-medium mb-4"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Da el primer paso
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[#FDFAF4] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Tu transformación
          <span className="block text-[#C3A8D1] mt-1">comienza hoy</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-[#EDE0F5]/80 text-base leading-relaxed mb-10 max-w-xl mx-auto"
        >
          No esperes más para encontrar la paz que mereces. Escríbenos por WhatsApp y agenda tu
          primera sesión. Estamos aquí para acompañarte en cada paso de tu camino interior.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#1ebe59] hover:shadow-2xl hover:shadow-[#25D366]/40 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <FaWhatsapp className="text-xl" />
            Escríbenos por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center justify-center gap-2 border border-[#EDE0F5]/50 text-[#EDE0F5] px-8 py-4 rounded-full font-medium hover:bg-[#EDE0F5]/10 transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Llamar: {siteConfig.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}

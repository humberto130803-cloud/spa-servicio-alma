import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1545389336-cf090694435e?w=1920&q=85&fit=crop)',
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2A1D37]/80 via-[#3D2B4F]/60 to-[#2A1D37]/85" />

      {/* Subtle floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#C3A8D1]/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-[#D4A85B]/8 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[#D4A85B] text-sm tracking-[0.3em] uppercase mb-5 font-medium"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Centro de Meditación · Panamá
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#FDFAF4] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Servicio para
          <span className="block text-[#C3A8D1] mt-1">el Alma</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D4A85B] to-transparent mx-auto mb-7"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-[#EDE0F5]/85 text-base sm:text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          {siteConfig.tagline}. Un espacio sagrado donde encontrarás la calma que tu ser necesita.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#C3A8D1] to-[#9B7BB0] text-white px-8 py-4 rounded-full font-semibold text-base hover:shadow-2xl hover:shadow-[#C3A8D1]/40 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Reserva tu sesión
          </a>
          <a
            href="#servicios"
            className="border border-[#EDE0F5]/50 text-[#EDE0F5] px-8 py-4 rounded-full font-medium text-base hover:bg-[#EDE0F5]/10 hover:border-[#EDE0F5] transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Nuestros servicios
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#C3A8D1]/60 text-xs tracking-widest">Explorar</span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-[#C3A8D1]/60 to-transparent animate-bounce mx-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

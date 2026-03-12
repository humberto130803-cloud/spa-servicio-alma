import { motion } from 'framer-motion'
import {
  FaSpa, FaBrain, FaLeaf, FaUsers, FaHandHoldingHeart, FaWind, FaCompass, FaFeather
} from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaSpa, FaBrain, FaLeaf, FaUsers, FaHandHoldingHeart, FaWind, FaCompass, FaFeather,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 px-5 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-[#2A1D37]/88" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-[#D4A85B] text-sm tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Lo que ofrecemos
          </p>
          <h2
            className="text-[#FDFAF4] text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Nuestros <span className="text-[#C3A8D1]">Servicios</span>
          </h2>
          <div className="w-14 h-0.5 bg-gradient-to-r from-transparent via-[#D4A85B] to-transparent mx-auto mt-5" />
          <p className="text-[#EDE0F5]/70 mt-5 max-w-xl mx-auto leading-relaxed">
            Cada servicio está diseñado para nutrir tu cuerpo, calmar tu mente y elevar tu espíritu.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white/5 backdrop-blur-sm border border-[#C3A8D1]/20 rounded-2xl p-6 hover:bg-[#C3A8D1]/10 hover:border-[#C3A8D1]/50 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C3A8D1]/30 to-[#9B7BB0]/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-[#D4A85B] text-xl" />
                </div>
                <h3
                  className="text-[#EDE0F5] font-semibold text-base mb-3 leading-tight"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {s.title}
                </h3>
                <p className="text-[#EDE0F5]/60 text-sm leading-relaxed">
                  {s.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#C3A8D1] to-[#9B7BB0] text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-[#C3A8D1]/30 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Agenda una sesión hoy
          </a>
        </motion.div>
      </div>
    </section>
  )
}

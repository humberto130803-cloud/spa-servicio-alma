import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section
      id="testimonios"
      className="relative py-20 px-5 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1477322524744-0eece9e79640?w=1920&q=80&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5ECD7]/95 via-[#EDE0F5]/90 to-[#F5ECD7]/95" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-[#9B7BB0] text-sm tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Voces de nuestra comunidad
          </p>
          <h2
            className="text-[#3D2B4F] text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Lo que dicen <span className="text-[#C3A8D1]">nuestros clientes</span>
          </h2>
          <div className="w-14 h-0.5 bg-[#D4A85B] mx-auto mt-5" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {siteConfig.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg shadow-[#C3A8D1]/20 hover:shadow-xl hover:shadow-[#C3A8D1]/30 transition-all duration-300 relative"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, s) => (
                  <FaStar key={s} className="text-[#D4A85B] text-sm" />
                ))}
              </div>

              <FaQuoteLeft className="text-[#C3A8D1]/40 text-3xl mb-4" />

              <p className="text-[#7A6255] leading-relaxed text-sm mb-6 italic">
                {t.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-[#F5ECD7]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C3A8D1] to-[#9B7BB0] flex items-center justify-center">
                  <span className="text-white font-bold text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                    {t.author[0]}
                  </span>
                </div>
                <div>
                  <p className="text-[#3D2B4F] font-semibold text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                    {t.author}
                  </p>
                  <p className="text-[#9B7BB0] text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-[#9B7BB0] text-xs mt-10 italic"
        >
          * Testimonios de muestra. Contáctanos para conocer experiencias reales de nuestros clientes.
        </motion.p>
      </div>
    </section>
  )
}

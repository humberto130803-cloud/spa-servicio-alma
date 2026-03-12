import { motion } from 'framer-motion'
import { FaClock, FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Schedule() {
  return (
    <section id="horarios" className="bg-[#FDFAF4] py-20 px-5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p
            className="text-[#9B7BB0] text-sm tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Disponibilidad
          </p>
          <h2
            className="text-[#3D2B4F] text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Horarios de <span className="text-[#C3A8D1]">Atención</span>
          </h2>
          <div className="w-14 h-0.5 bg-[#D4A85B] mx-auto mt-5" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Schedule table */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-lg shadow-[#C3A8D1]/15 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#3D2B4F] to-[#5C3D7A] p-6 flex items-center gap-3">
              <FaClock className="text-[#D4A85B] text-xl" />
              <h3
                className="text-[#FDFAF4] font-semibold text-lg"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Horario Semanal
              </h3>
            </div>
            <div className="divide-y divide-[#F5ECD7]">
              {siteConfig.hours.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start justify-between gap-4 px-6 py-5"
                >
                  <span
                    className="text-[#3D2B4F] font-semibold text-sm flex-shrink-0"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {h.day}
                  </span>
                  <span className="text-[#9B7BB0] text-sm text-right">
                    {h.time}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="bg-[#F5ECD7]/50 px-6 py-4">
              <p className="text-[#9B7BB0] text-xs italic">
                * Los horarios pueden variar. Confirma disponibilidad por WhatsApp.
              </p>
            </div>
          </motion.div>

          {/* WhatsApp contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-gradient-to-br from-[#3D2B4F] to-[#5C3D7A] rounded-3xl p-8 text-white">
              <h3
                className="text-[#EDE0F5] text-xl font-semibold mb-4"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                ¿Quieres reservar?
              </h3>
              <p className="text-[#EDE0F5]/75 text-sm leading-relaxed mb-7">
                Contáctanos directamente por WhatsApp para confirmar disponibilidad, resolver
                dudas y agendar tu sesión. Respondemos con prontitud.
              </p>
              <a
                href={siteConfig.whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-2xl font-semibold hover:bg-[#1ebe59] transition-colors duration-300 shadow-lg shadow-[#25D366]/30"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                <FaWhatsapp className="text-2xl" />
                Escríbenos ahora
              </a>
              <p className="text-[#EDE0F5]/50 text-xs text-center mt-4">
                +507 {siteConfig.phone}
              </p>
            </div>

            <div className="bg-[#EDE0F5] rounded-3xl p-7">
              <p
                className="text-[#3D2B4F] font-semibold mb-2"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Ubicación
              </p>
              <p className="text-[#7A6255] text-sm leading-relaxed">
                {siteConfig.address}
              </p>
              <div className="mt-4 w-8 h-0.5 bg-[#D4A85B]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

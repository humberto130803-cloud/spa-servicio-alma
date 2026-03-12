import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border border-[#EDE0F5] rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-[#FDFAF4] transition-colors duration-200"
      >
        <span
          className="text-[#3D2B4F] font-medium text-sm leading-snug"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {q}
        </span>
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#C3A8D1]/20 flex items-center justify-center">
          {open ? (
            <FaMinus className="text-[#9B7BB0] text-xs" />
          ) : (
            <FaPlus className="text-[#9B7BB0] text-xs" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 bg-white">
              <p className="text-[#7A6255] text-sm leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="preguntas" className="bg-[#F5ECD7] py-20 px-5">
      <div className="max-w-3xl mx-auto">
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
            Resolvemos tus dudas
          </p>
          <h2
            className="text-[#3D2B4F] text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Preguntas <span className="text-[#C3A8D1]">Frecuentes</span>
          </h2>
          <div className="w-14 h-0.5 bg-[#D4A85B] mx-auto mt-5" />
        </motion.div>

        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#7A6255] text-sm mb-4">
            ¿Tienes otra pregunta? Con gusto te respondemos.
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#3D2B4F] text-[#EDE0F5] px-7 py-3 rounded-full text-sm font-medium hover:bg-[#C3A8D1] hover:text-white transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Escríbenos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}

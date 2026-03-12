import { motion } from 'framer-motion'
import { FaHeart, FaShieldAlt, FaStar, FaLeaf } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = { FaHeart, FaShieldAlt, FaStar, FaLeaf }

export default function TrustBar() {
  return (
    <section className="bg-[#3D2B4F] py-10 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trustItems.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#C3A8D1]/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-[#D4A85B] text-lg" />
                </div>
                <span
                  className="text-[#EDE0F5]/90 text-sm font-medium"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {item.text}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

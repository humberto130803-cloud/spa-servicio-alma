import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="nosotros" className="bg-[#FDFAF4] py-20 px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=85&fit=crop"
                alt="Meditación en paz"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B4F]/40 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl bg-[#C3A8D1]/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-20 h-20 rounded-2xl bg-[#D4A85B]/15 -z-10" />

            {/* Floating quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-4 left-6 right-10 bg-white rounded-2xl p-5 shadow-xl"
            >
              <p className="text-[#4A3728] text-sm leading-relaxed italic" style={{ fontFamily: 'Cinzel, serif' }}>
                "La paz no se encuentra en el exterior.<br/>Vive dentro de ti."
              </p>
              <div className="w-8 h-0.5 bg-[#D4A85B] mt-3" />
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="pt-8 lg:pt-0"
          >
            <p
              className="text-[#9B7BB0] text-sm tracking-[0.3em] uppercase font-medium mb-4"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Nuestra historia
            </p>
            <h2
              className="text-[#3D2B4F] text-3xl sm:text-4xl font-bold leading-snug mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Un espacio creado con
              <span className="text-[#C3A8D1]"> amor y propósito</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#D4A85B] mb-7" />

            <div className="space-y-5 text-[#7A6255] leading-relaxed">
              <p>
                SPA Servicio para el Alma nació del profundo deseo de crear un refugio donde cada persona pudiera
                reconectarse con su esencia más pura, lejos del ritmo acelerado de la vida moderna.
              </p>
              <p>
                Creemos que el bienestar verdadero trasciende lo físico. Nuestro centro es un espacio sagrado donde
                el cuerpo, la mente y el espíritu se unen en armonía, guiados por facilitadores comprometidos con
                tu transformación personal.
              </p>
              <p>
                Desde meditación guiada hasta terapias energéticas, cada servicio que ofrecemos está diseñado con
                un propósito: ayudarte a encontrar esa paz interior que ya existe dentro de ti.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-6">
              {[
                { num: '100%', label: 'Dedicación a tu bienestar' },
                { num: '8+', label: 'Modalidades de terapia' },
                { num: '∞', label: 'Posibilidades de crecimiento' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <p
                    className="text-3xl font-bold text-[#3D2B4F]"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {s.num}
                  </p>
                  <p className="text-[#9B7BB0] text-xs mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="https://wa.me/50760681693?text=Hola%2C%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20el%20centro"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="inline-block mt-9 bg-[#3D2B4F] text-[#EDE0F5] px-7 py-3 rounded-full font-medium hover:bg-[#C3A8D1] hover:text-white transition-all duration-300"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Conoce más sobre nosotros
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

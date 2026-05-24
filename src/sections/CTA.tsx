'use client'

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="bg-black text-white py-32">
      <div className="max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="gradient-bg border border-white/10 rounded-[40px] p-16 text-center shadow-2xl"
        >

          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Contáctanos
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Lleva tus ideas textiles al siguiente nivel
          </h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Trabajamos confecciones personalizadas, uniformes,
            arreglos y producción textil con acabados profesionales
            y atención totalmente personalizada.
          </p>

          <a
            href="https://wa.me/51999999999"
            target="_blank"
            className="inline-block bg-yellow-400 text-black px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition duration-300"
          >
            Solicitar Cotización
          </a>

        </motion.div>
      </div>
    </section>
  )
}
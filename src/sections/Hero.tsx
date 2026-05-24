'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
export default function Hero() {
  return (
    <section
      id="inicio"
     className="min-h-screen gradient-bg text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Taller Profesional de Confecciones
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Confección profesional con tradición familiar
          </h1>

          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            En TALLER DE CONFECCIONES FAMILY OBREGON trabajamos
con pasión y compromiso ofreciendo confección de prendas,
uniformes, arreglos y producción textil con acabados
profesionales y atención personalizada para cada cliente.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="https://wa.me/51926055479"
              target="_blank"
              className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
            >
              Contactar
            </a>

            <a
              href="#servicios"
              className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
            >
              Ver Servicios
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <Image
  src="/papa.jpg"
  alt="Taller"
  width={700}
  height={700}
  className="rounded-3xl shadow-2xl object-cover"
/>
        </motion.div>

      </div>
    </section>
  )
}
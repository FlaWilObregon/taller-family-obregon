'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="nosotros"
      className="bg-zinc-950 text-white py-32"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image
  src="/familia.jpg"
  alt="Nosotros"
  width={700}
  height={700}
  className="rounded-3xl shadow-2xl object-cover"
/>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Nosotros
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Tradición familiar en confección profesional
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            TALLER DE CONFECCIONES FAMILY OBREGON es un negocio
familiar dedicado a la confección textil profesional.
Trabajamos unidos padres, madres, hermanos y familiares,
manteniendo siempre el compromiso de brindar productos
de calidad y atención responsable a cada cliente.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Realizamos confecciones, uniformes, arreglos y producción
            textil para clientes particulares y negocios, manteniendo
            siempre altos estándares de calidad y responsabilidad.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
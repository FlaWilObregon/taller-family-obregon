'use client'

import { motion } from 'framer-motion'
import {
  Shirt,
  Scissors,
  Briefcase,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    icon: Shirt,
    title: 'Confección de Prendas',
    description:
      'Diseño y confección personalizada para todo tipo de prendas.'
  },

  {
    icon: Briefcase,
    title: 'Uniformes',
    description:
      'Uniformes empresariales, escolares e industriales.'
  },

  {
    icon: Scissors,
    title: 'Arreglos y Composturas',
    description:
      'Ajustes, reparaciones y modificaciones profesionales.'
  },

  {
    icon: Sparkles,
    title: 'Diseños Personalizados',
    description:
      'Producción textil con acabados modernos y exclusivos.'
  },
]

export default function Services() {
  return (
    <section
      id="servicios"
      className="bg-black text-white py-32"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Servicios
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Soluciones textiles profesionales
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
                className="bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-yellow-400 hover:-translate-y-2 transition duration-300 shadow-xl"            >
              <service.icon
                size={50}
                className="text-yellow-400 mb-6"
              />

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}
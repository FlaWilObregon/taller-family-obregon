'use client'

import { motion } from 'framer-motion'

const stats = [
  {
    number: '10+',
    label: 'Años de experiencia',
  },

  {
    number: '500+',
    label: 'Clientes satisfechos',
  },

  {
    number: '1000+',
    label: 'Prendas confeccionadas',
  },

  {
    number: '100%',
    label: 'Compromiso y calidad',
  },
]

export default function Stats() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-zinc-900 border border-white/10 rounded-3xl p-10 text-center"
            >
              <h2 className="text-5xl font-bold text-yellow-400 mb-4">
                {stat.number}
              </h2>

              <p className="text-gray-400">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}
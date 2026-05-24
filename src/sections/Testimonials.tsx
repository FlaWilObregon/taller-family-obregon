'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'María López',
    text: 'Excelente trabajo, muy buena calidad y atención personalizada.'
  },

  {
    name: 'Carlos Ramos',
    text: 'Los uniformes quedaron perfectos y entregaron a tiempo.'
  },

  {
    name: 'Ana Torres',
    text: 'Muy recomendados, trabajan con responsabilidad y profesionalismo.'
  },
]

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 text-white py-32">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Testimonios
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-black border border-white/10 rounded-3xl p-8"
            >
              <p className="text-gray-300 leading-relaxed mb-6">
                “{testimonial.text}”
              </p>

              <h3 className="text-yellow-400 font-semibold">
                {testimonial.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}
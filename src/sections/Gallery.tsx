'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
const images = [
  '/familia.jpg',
  '/2.jpg',
  '/3.jpg',
  '/4.jpg',
  '/5.jpg',
  '/papa.jpg',
]

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="bg-zinc-950 text-white py-32"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            Galería
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Nuestros trabajos
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl"
            >
              <Image
  src={image}
  alt="Trabajo"
  width={600}
  height={400}
  className="w-full h-[400px] object-cover hover:scale-110 transition duration-700"
/>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}
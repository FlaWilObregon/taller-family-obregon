'use client'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <div className="flex items-center gap-4">
  <Image
    src="/LOGO.png"
    alt="Logo"
    width={55}
    height={55}
    className="rounded-full"
  />

  <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide">
    FAMILY OBREGON
  </h1>
</div>

        <nav className="hidden md:flex gap-8 text-white">
          <a href="#inicio" className="hover:text-yellow-400 transition">
            Inicio
          </a>

          <a href="#nosotros" className="hover:text-yellow-400 transition">
            Nosotros
          </a>

          <a href="#servicios" className="hover:text-yellow-400 transition">
            Servicios
          </a>

          <a href="#galeria" className="hover:text-yellow-400 transition">
            Galería
          </a>

          <a href="#contacto" className="hover:text-yellow-400 transition">
            Contacto
          </a>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {open && (
        <div className="md:hidden bg-black text-white px-6 pb-6 flex flex-col gap-4">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#galeria">Galería</a>
          <a href="#contacto">Contacto</a>
        </div>
      )}
    </header>
  )
}
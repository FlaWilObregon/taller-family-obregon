import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsappButton from '@/components/WhatsappButton'

import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Services from '@/sections/Services'
import Gallery from '@/sections/Gallery'
import Stats from '@/sections/Stats'
import Testimonials from '@/sections/Testimonials'
import CTA from '@/sections/CTA'
export default function Home() {
  return (
    <main className="bg-black overflow-hidden">
      <Navbar />

      <Hero />

      <About />

      <Stats />

      <Services />

      <Gallery />

      <Testimonials />

      <CTA />

      <Footer />

      <WhatsappButton />
    </main>
  )
}
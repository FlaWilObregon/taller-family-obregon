export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-black border-t border-white/10 text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        <div>
          <h2 className="text-3xl font-bold mb-4">
            FAMILY OBREGON
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Taller familiar especializado en confección,
            uniformes y producción textil profesional.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Servicios
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Confección de prendas</li>
            <li>Uniformes</li>
            <li>Arreglos</li>
            <li>Diseños personalizados</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contacto
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>📍 📍 Pasaje Santa Rosa N° 109, Pueblo Azapampa, Chilca - Huancayo</li>
            <li>📞 +51 926055479</li>
            <li>✉️ confecciones@gmail.com</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500">
        © 2026 FAMILY OBREGON — Todos los derechos reservados
      </div>
    </footer>
  )
}
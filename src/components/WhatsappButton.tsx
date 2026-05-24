import { MessageCircle } from 'lucide-react'

export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/51926055479"
      target="_blank"
      className="fixed bottom-6 right-6 bg-green-500 hover:scale-110 transition text-white p-4 rounded-full shadow-2xl z-50"
    >
      <MessageCircle size={32} />
    </a>
  )
}
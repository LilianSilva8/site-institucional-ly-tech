import { MessageCircle } from "lucide-react"

import { WHATSAPP_URL } from "@/lib/whatsapp"

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Ly Tech pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6"
    >
      <MessageCircle aria-hidden="true" strokeWidth={2.2} />
      <span className="sr-only">Falar com a Ly Tech pelo WhatsApp</span>
    </a>
  )
}

export const WHATSAPP_NUMBER = "5511925301973"

export const WHATSAPP_DEFAULT_MESSAGE = "Olá! Gostaria de solicitar um orçamento para um projeto."

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE,
)}`

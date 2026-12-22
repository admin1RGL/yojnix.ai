const number = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
const message = 'Hello, I would like to know more about the Yojnix pilot.'

/** Null when no number is configured, so callers can hide their WhatsApp row. */
export const whatsappUrl: string | null = number
  ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  : null

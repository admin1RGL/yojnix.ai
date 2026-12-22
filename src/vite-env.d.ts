/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where the invite form POSTs its JSON. Empty: open the visitor's email app instead. */
  readonly VITE_FORM_ENDPOINT?: string
  /** Country code and number. Empty: every WhatsApp link is hidden. */
  readonly VITE_WHATSAPP_NUMBER?: string
}

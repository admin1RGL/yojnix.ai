import { useEffect, useRef } from 'react'
import { whatsappUrl } from '../lib/whatsapp'

export default function InviteThanks({ email, estate }: { email: string; estate: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => ref.current?.focus(), [])

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="min-w-0 flex-[1_1_380px] rounded-[16px] bg-white p-9 text-ink focus-visible:outline-marigold motion-safe:animate-rise"
    >
      <p className="eyebrow mb-2.5 text-[13px]">Request received</p>
      <p className="font-serif text-[40px] font-bold leading-[1.1] text-rust">
        Thank you. Your plant is on our list.
      </p>
      <p className="mt-4 break-words text-[17px] leading-[1.6] text-body">
        We'll write to {email} within two working days.
        {estate && ` We have noted ${estate} as your estate.`}
      </p>
      {whatsappUrl && (
        <p className="mt-[18px] text-[15px] text-body">
          Can't wait?{' '}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener"
            className="font-semibold text-navy underline"
          >
            Message us on WhatsApp
          </a>
        </p>
      )}
    </div>
  )
}

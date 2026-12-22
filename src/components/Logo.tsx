export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-navy">
      <svg viewBox="0 0 32 32" className={small ? 'h-5 w-5' : 'h-7 w-7'} aria-hidden="true">
        <path d="M3 4h7.5L19 17v11h-6.5V18.5z" fill="currentColor" />
        <path d="M21.5 4H29l-7.6 11.6-3.8-5.7z" className="fill-marigold" />
      </svg>
      <span className={`font-semibold tracking-[0.14em] ${small ? 'text-sm' : 'text-lg'}`}>
        YOJNIX™
      </span>
    </span>
  )
}

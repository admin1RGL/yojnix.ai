export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo-mark.png" alt="" className={`w-auto ${small ? 'h-7' : 'h-10'}`} />
      <img
        src="/logo-wordmark.png"
        alt="Yojnix"
        className={`w-auto ${small ? 'h-[15px]' : 'h-[22px]'}`}
      />
      <span
        className={`-ml-1.5 self-start font-semibold text-navy ${small ? 'text-[10px]' : 'text-[13px]'}`}
      >
        ™
      </span>
    </span>
  )
}

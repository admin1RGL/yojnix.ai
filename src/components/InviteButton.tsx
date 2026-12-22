const variants = {
  outline: 'border border-ink px-5 py-3 text-[15px] text-ink hover:bg-ink hover:text-cream',
  solid: 'bg-navy px-7 py-4 text-[16px] text-white hover:bg-navy-hover',
}

interface Props {
  variant: keyof typeof variants
  label?: string
  className?: string
}

/** Smooth scrolling comes from `scroll-behavior` in index.css. */
export default function InviteButton({
  variant,
  label = 'Request an invite',
  className = '',
}: Props) {
  return (
    <a href="#invite" className={`pill ${variants[variant]} ${className}`}>
      {label}
    </a>
  )
}

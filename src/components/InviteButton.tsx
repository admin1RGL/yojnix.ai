const variants = {
  outline: 'border border-ink text-ink hover:bg-ink hover:text-cream',
  solid: 'bg-navy text-white hover:bg-navy/90',
}

/** Smooth scrolling comes from `scroll-behavior` in index.css. */
export default function InviteButton({ variant }: { variant: keyof typeof variants }) {
  return (
    <a href="#invite" className={`pill whitespace-nowrap ${variants[variant]}`}>
      Request an invite
    </a>
  )
}

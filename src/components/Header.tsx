import InviteButton from './InviteButton'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="container-page flex flex-wrap items-center justify-between gap-4 py-6">
      <a href="#top" aria-label="Yojnix home">
        <Logo />
      </a>
      <InviteButton variant="outline" />
    </header>
  )
}

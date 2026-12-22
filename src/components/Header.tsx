import InviteButton from './InviteButton'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="container-page flex items-center justify-between gap-4 py-5">
      <Logo />
      <InviteButton variant="outline" />
    </header>
  )
}

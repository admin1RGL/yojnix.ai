import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-[14px] text-muted">
      <Logo small />
      <p>
        Procurement, planned. · Yojnix™ is a trademark. ·{' '}
        <a href="mailto:admin@yojnix.ai" className="underline">
          admin@yojnix.ai
        </a>
      </p>
      <p className="basis-full text-[15px] font-semibold">
        <a href="/yojnix-treds.pdf" className="text-navy underline">
          For partners and investors: how Yojnix gets suppliers paid in days (PDF) →
        </a>
      </p>
      <p className="basis-full text-[13px] leading-[1.6]">
        Privacy: we use your email only to contact you about the Yojnix pilot. We never sell or share
        it. Write to admin@yojnix.ai and we will delete it.
      </p>
    </footer>
  )
}

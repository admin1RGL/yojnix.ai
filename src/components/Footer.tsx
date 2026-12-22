import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="container-page py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Logo small />
        <p className="text-[13px] leading-relaxed text-label">
          Procurement, planned. · Yojnix™ is a trademark. ·{' '}
          <a href="mailto:admin@yojnix.ai" className="text-navy underline underline-offset-2">
            admin@yojnix.ai
          </a>
        </p>
      </div>
      <p className="mt-8">
        <a
          href="/yojnix-partners.pdf"
          className="text-[15px] font-semibold text-navy underline underline-offset-4"
        >
          For partners and investors: how Yojnix gets suppliers paid in days (PDF) →
        </a>
      </p>
      <p className="mt-6 text-[11px] leading-relaxed text-label">
        Privacy: we use your email only to contact you about the Yojnix pilot. We never sell or share
        it. Write to admin@yojnix.ai and we will delete it.
      </p>
    </footer>
  )
}

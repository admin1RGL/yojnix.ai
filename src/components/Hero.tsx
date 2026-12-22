import InviteButton from './InviteButton'
import LippanArt from './LippanArt'

export default function Hero() {
  return (
    <section
      id="top"
      className="container-page flex flex-wrap items-center gap-14 pb-20 pt-12"
    >
      <div className="min-w-0 flex-[1_1_560px]">
        <p className="eyebrow mb-6">Coming in 2027 · By invitation</p>
        <h1 className="font-serif text-[84px] font-bold leading-[0.98] tracking-[-0.01em] text-rust phone:text-[52px]">
          Some traditions are worth keeping.
          <br />
          Some aren't.
        </h1>
        <p className="mt-8 max-w-[540px] text-[21px] leading-[1.6] text-body">
          Our art forms have lasted centuries. So have the ways our factories buy. We're keeping
          only one of them.
        </p>
        <InviteButton variant="solid" className="mt-9" />
      </div>

      <figure className="min-w-0 max-w-[440px] flex-[1_1_360px]">
        <LippanArt />
        <figcaption className="mt-3.5 text-[14px] text-muted">
          Lippan, Gujarat. Small mirrors set in clay, catching the light together. Touch it and see.
        </figcaption>
      </figure>
    </section>
  )
}

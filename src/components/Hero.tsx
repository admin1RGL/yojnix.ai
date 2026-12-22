import InviteButton from './InviteButton'

export default function Hero() {
  return (
    <section className="container-page">
      <div className="grid items-center gap-12 border-b border-divider pb-16 pt-10 md:grid-cols-2 md:pb-20 md:pt-14">
        <div>
          <p className="eyebrow text-label">Coming in 2027 · By invitation</p>
          <h1 className="mt-5 font-serif text-[clamp(2.5rem,11vw,3.5rem)] font-medium leading-[1.05] text-rust md:text-[clamp(2.5rem,5vw,3.5rem)]">
            <span className="block">Some traditions are </span>
            <span className="block">worth keeping. </span>
            <span className="block">Some aren’t.</span>
          </h1>
          <p className="mb-8 mt-6 max-w-[420px] text-base leading-relaxed text-body">
            Our art forms have lasted centuries. So have the ways our factories buy. We’re keeping
            only one of them.
          </p>
          <InviteButton variant="solid" />
        </div>

        <figure className="w-full max-w-[360px] md:justify-self-center lg:justify-self-end">
          <div className="border-[10px] border-forest bg-cream p-[3px]">
            <img
              src="/art/hero-lippan.svg"
              alt="Lippan art, Gujarat: white geometric diamonds set with small round mirrors on tan clay"
              width={400}
              height={400}
              className="block aspect-square w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-[11px] leading-normal text-label">
            Lippan, Gujarat. Small mirrors set in clay, catching the light together.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

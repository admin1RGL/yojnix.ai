export default function FounderLetter() {
  return (
    <section className="bg-sand py-16 md:py-24" aria-labelledby="founder-heading">
      <div className="container-page grid items-center gap-10 md:grid-cols-[300px_minmax(0,560px)] md:justify-center md:gap-14 lg:gap-24">
        <img
          src="/founder.jpg"
          alt="Sachin Sharma, founder of Yojnix™"
          width={800}
          height={880}
          loading="lazy"
          className="aspect-[300/330] w-full max-w-[300px] rounded-[4px] object-cover"
        />

        <div>
          <p className="eyebrow font-medium text-forest">From the founder’s desk</p>
          <h2
            id="founder-heading"
            className="mt-4 font-serif text-[32px] font-medium leading-[1.12] text-rust md:text-4xl"
          >
            More than thirty years of buying taught me one thing.
          </h2>

          <div className="mt-7 space-y-5 text-[17px] leading-[1.6] text-body">
            <p className="font-semibold text-ink">Dear plant head,</p>
            <p>
              I have spent more than thirty years in procurement for Indian factories. Along the way
              I have seen how often small and mid-sized plants pay more for everyday items, not for
              lack of effort, but simply because each one buys on its own.
            </p>
            <p>
              Our art forms know better. A Warli circle, a Kolam at the doorstep, a Lippan wall: none
              of them is one big piece. Each is many small ones, placed with care, that become
              something larger together.
            </p>
            <p>
              Yojnix™ is what I wish I had through all those years. I won’t tell you everything yet.
              But if you run a plant and you’re tired of small-order prices, I would like to meet
              you.
            </p>
          </div>

          <p className="mt-7 text-sm text-body">With warm regards,</p>
          <p className="mt-3 font-script text-[36px] leading-tight text-navy" aria-hidden="true">
            Sachin Sharma
          </p>
          <p className="mt-2 text-sm text-body">
            <strong className="font-semibold text-ink">Sachin Sharma</strong> · Founder, Yojnix™
          </p>

          <div className="mt-8 border-t border-ink/15 pt-6">
            <h3 className="eyebrow text-label">About Sachin</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-body">
              For more than thirty years, Sachin Sharma has stood where Indian factories meet their
              suppliers: in consumer product packaging, in FMCG and in tobacco, leading procurement
              worth more than US$100 million a year. Like a Kolam redrawn at the doorstep each
              morning, one lesson kept returning: the buyer who stands alone pays more than it
              should. He trained as a production engineer at Pune University, earned an MBA in supply
              chain management from Stratford University, and kept learning at IIM Lucknow and
              Cornell. He founded Yojnix™ on a simple belief. The best price should not depend on how
              big you are.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function FounderLetter() {
  return (
    <section
      id="founder"
      className="border-t border-line bg-sand"
      aria-labelledby="founder-heading"
    >
      <div className="container-page flex max-w-[1148px] flex-wrap items-center gap-14 py-[88px]">
        <img
          src="/founder.jpg"
          alt="Sachin Sharma, founder of Yojnix"
          loading="lazy"
          className="block aspect-[4/5] w-[340px] min-w-[260px] flex-[0_1_340px] rounded-[8px] object-cover shadow-portrait"
        />

        <div className="min-w-0 flex-[1_1_480px]">
          <p className="eyebrow mb-[18px]">From the founder's desk</p>
          <h2
            id="founder-heading"
            className="heading text-[46px] leading-[1.08] text-rust phone:text-[38px]"
          >
            Nearly three decades of buying taught me one thing.
          </h2>

          <div className="mt-6 flex flex-col gap-4 text-[18px] leading-[1.7] text-body">
            <p className="font-semibold text-ink">Dear Leader,</p>
            <p>
              Across nearly three decades in Indian procurement, spanning packaging, FMCG, and direct
              materials, one pattern has stood out: even the most disciplined operations can only
              negotiate within the market depth available to them.
            </p>
            <p>
              A Warli circle, a Kolam, a Lippan wall: many independent marks, placed with care,
              forming a larger whole without losing their own line.
            </p>
            <p>
              Yojnix™ is the quiet architecture I wish I had, pairing AI-assisted discovery with
              hard boundaries so every bid and decision stays yours. I won’t share the mechanics
              here, but if you want a private briefing, I’d welcome the conversation.
            </p>
          </div>

          <p className="mt-6 font-script text-[68px] leading-[1.1] text-navy" aria-hidden="true">
            — Sachin
          </p>
          <p className="text-[15px] text-muted">
            <strong className="font-bold text-ink">Sachin Sharma</strong> · Founder, Yojnix™
          </p>

          <div className="mt-7 border-t border-line pt-6">
            <h3 className="eyebrow mb-2 text-[13px]">About Sachin</h3>
            <p className="text-[16px] leading-[1.7] text-body">
              Across nearly three decades of his professional career, Sachin has operated where Indian
              manufacturing meets global supply chains—spanning consumer packaging, FMCG, and
              tobacco, and directing more than US$100 million in annual procurement. Like a kolam
              redrawn at the doorstep each morning, one conviction stayed constant: the buyer who
              stands alone pays more than they should. A production engineer from Pune University
              with a master’s in supply chain management from Stratford University, he is an alumnus
              of the COO Executive Programme at IIM Lucknow and the CXO Leadership Programme at
              Cornell University. He founded Yojnix™ on a single premise: AI-enabled discovery—and
              the resilience to sustain it—should never depend on your size.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

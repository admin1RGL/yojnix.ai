const faqs = [
  {
    question: 'Does it cost anything to join the pilot?',
    answer:
      'There is no fee to join. Yojnix is paid only from savings it actually delivers to your plant.',
  },
  {
    question: 'Does Yojnix buy or sell goods?',
    answer:
      'No. Yojnix never buys, stocks or sells anything. Your plant orders from and pays its suppliers directly, as it does today.',
  },
  {
    question: 'Will other plants see my prices or volumes?',
    answer:
      'No. Your volumes, prices and suppliers are never shown to other plants. That is the first rule Yojnix is built around.',
  },
  {
    question: 'Who can join?',
    answer:
      'Small and mid-sized manufacturing plants in Indian industrial estates. The first pilot runs in 2027 in one estate, and others will follow.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="border-t border-line" aria-labelledby="faq-heading">
      <div className="container-page max-w-[948px] py-20">
        <p className="eyebrow mb-[18px]">A few honest answers</p>
        <h2
          id="faq-heading"
          className="heading mb-7 text-[46px] leading-[1.08] text-rust phone:text-[38px]"
        >
          What we can tell you now.
        </h2>
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group border-t border-line py-1 last:border-b">
            <summary className="flex min-h-[84px] cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-[27px] font-bold after:flex-none after:font-sans after:text-[28px] after:font-normal after:text-rust after:content-['+'] focus-visible:outline-offset-4 group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
              {question}
            </summary>
            <p className="mb-[22px] text-[18px] leading-[1.7] text-body">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

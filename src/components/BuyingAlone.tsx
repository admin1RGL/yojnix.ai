import { useState } from 'react'

const items = [
  'Bearings',
  'Gloves and safety gear',
  'Lubricants and oils',
  'Filters',
  'Fasteners',
  'Belts and chains',
  'Cutting tools',
  'Packaging material',
  'Electrical spares',
  'Maintenance and calibration services',
]

function summary(count: number): string {
  if (count === 0) return 'Tap the ones you buy on your own.'
  if (count === items.length) return 'All ten. Every one of them, alone.'
  return `You buy ${count} of these on your own.`
}

export default function BuyingAlone() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (item: string) =>
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((other) => other !== item) : [...prev, item],
    )

  return (
    <section id="alone" className="border-t border-line bg-sand" aria-labelledby="alone-heading">
      <div className="container-page py-[72px]">
        <p className="eyebrow mb-[18px]">Be honest</p>
        <h2
          id="alone-heading"
          className="heading max-w-[820px] text-[46px] leading-[1.08] phone:text-[38px]"
        >
          Which of these does your plant still buy on its own?
        </h2>
        <div
          role="group"
          aria-label="Items your plant buys on its own"
          className="mt-8 flex flex-wrap gap-3"
        >
          {items.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={selected.includes(item)}
              onClick={() => toggle(item)}
              className="min-h-[44px] rounded-full border border-clay bg-white px-[18px] py-[11px] text-[15px] font-medium text-ink focus-visible:outline-offset-2 focus-visible:outline-marigold aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
            >
              {item}
            </button>
          ))}
        </div>
        <p
          aria-live="polite"
          className="mt-7 font-serif text-[32px] font-bold leading-[1.2] text-rust"
        >
          {summary(selected.length)}
        </p>
        <p className="mt-2 text-[16px] text-body">
          {selected.length === 0
            ? 'Nothing you tap here leaves this page.'
            : 'Each one could be bought better together.'}
        </p>
      </div>
    </section>
  )
}

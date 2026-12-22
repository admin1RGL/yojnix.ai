import { useState } from 'react'
import type { ArtForm } from '../data/artForms'

const backColours = ['bg-forest', 'bg-rust', 'bg-navy']

export default function ArtCard({ art, index }: { art: ArtForm; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const label = `${art.name} · ${art.state}`

  return (
    <li className="flex flex-col gap-3">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${flipped ? 'Turn back: ' : 'Show the buying habit behind '}${label}`}
        onClick={() => setFlipped(!flipped)}
        className="group block aspect-square w-full overflow-hidden rounded-[6px] bg-sand text-left"
      >
        <img
          src={`/art/${art.slug}.jpg`}
          alt={art.alt}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-300 ease-[ease] group-hover:scale-[1.03] motion-reduce:transition-none ${
            flipped ? 'hidden' : 'block'
          }`}
        />
        {flipped && (
          <span
            className={`flex h-full w-full flex-col justify-between p-7 text-white motion-safe:animate-flipin phone:p-3.5 ${
              backColours[index % backColours.length]
            }`}
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-marigold phone:text-[10px]">
              The buying habit
            </span>
            <span className="font-serif text-[27px] font-semibold leading-[1.2] phone:text-[16px]">
              {art.habit}
            </span>
            <span className="text-[13px] text-cream phone:text-[10px]">Tap to turn back</span>
          </span>
        )}
      </button>
      <p className="eyebrow text-[12px] tracking-[0.12em]">{label}</p>
      <h3 className="font-serif text-[27px] font-bold leading-[1.1] text-rust phone:text-[20px]">
        {art.title}
      </h3>
    </li>
  )
}

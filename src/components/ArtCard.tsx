import type { ArtForm } from '../data/artForms'
import { useInView } from '../lib/useInView'

export default function ArtCard({ art, index }: { art: ArtForm; index: number }) {
  const { ref, inView } = useInView<HTMLLIElement>()

  return (
    <li
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
        inView ? '' : 'motion-safe:translate-y-4 motion-safe:opacity-0'
      }`}
    >
      <img
        src={`/art/${art.slug}.svg`}
        alt={`${art.name} art, ${art.state}`}
        width={400}
        height={400}
        loading="lazy"
        className="aspect-square w-full rounded-[4px] object-cover"
      />
      <p className="eyebrow mt-4 text-label max-sm:text-[10px] max-sm:tracking-[0.08em]">
        {art.name} · {art.state}
      </p>
      <h3 className="mt-2 font-serif text-[19px] font-semibold leading-[1.15] text-rust sm:text-[22px]">
        {art.title}
      </h3>
      <p className="mt-2 text-[13px] leading-normal text-body">{art.description}</p>
    </li>
  )
}

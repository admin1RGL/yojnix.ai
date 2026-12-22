import { artForms } from '../data/artForms'
import ArtCard from './ArtCard'

export default function ArtGrid() {
  return (
    <section className="container-page py-16 md:py-20" aria-labelledby="art-heading">
      <h2
        id="art-heading"
        className="font-serif text-[32px] font-medium leading-[1.1] text-ink md:text-[40px]"
      >
        Twelve art forms we love. Twelve <br className="hidden sm:block" />
        buying habits we don’t.
      </h2>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        {artForms.map((art, i) => (
          <ArtCard key={art.slug} art={art} index={i} />
        ))}
      </ul>
    </section>
  )
}

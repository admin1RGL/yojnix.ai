import { artForms } from '../data/artForms'
import ArtCard from './ArtCard'

export default function ArtGrid() {
  return (
    <section className="border-t border-line" aria-labelledby="art-heading">
      <div className="container-page py-20">
        <h2 id="art-heading" className="heading max-w-[820px]">
          Twelve art forms we love. Twelve buying habits we don't.
        </h2>
        <p className="mt-[18px] text-[18px] leading-[1.6] text-body">
          Tap any picture to see the buying habit behind it.
        </p>
        <ul className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-7 gap-y-9 phone:grid-cols-2 phone:gap-x-3.5 phone:gap-y-6">
          {artForms.map((art, i) => (
            <ArtCard key={art.slug} art={art} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}

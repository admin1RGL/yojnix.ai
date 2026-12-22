import { useState } from 'react'
import { useInView } from '../lib/useInView'

const dots = [
  [120, 52], [86, 86], [120, 86], [154, 86], [52, 120], [86, 120], [120, 120],
  [154, 120], [188, 120], [86, 154], [120, 154], [154, 154], [120, 188],
]
const rings = [
  [120, 52], [86, 86], [154, 86], [52, 120], [188, 120], [86, 154], [154, 154], [120, 188],
]
const petals = [
  'M120 41 C98 22 106 8 120 8 C134 8 142 22 120 41',
  'M199 120 C218 98 232 106 232 120 C232 134 218 142 199 120',
  'M120 199 C142 218 134 232 120 232 C106 232 98 218 120 199',
  'M41 120 C22 142 8 134 8 120 C8 106 22 98 41 120',
]

/** Every line has pathLength 1, so one dash of length 1 can draw it from end to end. */
function KolamDrawing({ drawing }: { drawing: boolean }) {
  const line = (animation: string) => ({
    pathLength: 1,
    className: `[stroke-dasharray:1] ${drawing ? animation : ''}`,
  })

  return (
    <svg
      viewBox="0 0 240 240"
      width="100%"
      height="100%"
      role="img"
      aria-label="A Kolam: thirteen dots joined by looping lines into one pattern"
      className="inline align-baseline"
    >
      <g
        fill="none"
        className="stroke-cream"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          {...line('motion-safe:animate-draw-1')}
          x="56.5"
          y="56.5"
          width="127"
          height="127"
          rx="26"
          transform="rotate(45 120 120)"
        />
        <path
          {...line('motion-safe:animate-draw-2')}
          d="M120 52 Q120 120 188 120 Q120 120 120 188 Q120 120 52 120 Q120 120 120 52"
        />
        {rings.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} {...line('motion-safe:animate-draw-3')} cx={cx} cy={cy} r="12" />
        ))}
        {petals.map((d) => (
          <path key={d} {...line('motion-safe:animate-draw-4')} d={d} />
        ))}
      </g>
      <g className="fill-marigold">
        {dots.map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4"
            className={`origin-center [transform-box:fill-box] ${drawing ? 'motion-safe:animate-pop' : ''}`}
          />
        ))}
      </g>
    </svg>
  )
}

export default function Kolam() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [redraws, setRedraws] = useState(0)

  return (
    <section id="kolam" className="border-t border-line" aria-labelledby="kolam-heading">
      <div className="container-page flex max-w-[1148px] flex-wrap items-center gap-14 py-20">
        <div
          ref={ref}
          className="aspect-square min-w-[240px] max-w-[320px] flex-[0_1_320px] rounded-[12px] bg-rust p-5"
        >
          {/* A new key remounts the drawing, which restarts its animations. */}
          <KolamDrawing key={redraws} drawing={inView || redraws > 0} />
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="eyebrow mb-[18px]">Kolam · Tamil Nadu</p>
          <h2 id="kolam-heading" className="heading text-rust">
            Many small dots.
            <br />
            One unbroken line.
          </h2>
          <p className="mt-[22px] max-w-[520px] text-[19px] leading-[1.65] text-body">
            Every morning, a Kolam is drawn fresh at the doorstep. Alone, each dot is easy to miss.
            Joined by one line, they become something nobody walks past.
          </p>
          <button
            type="button"
            onClick={() => setRedraws((n) => n + 1)}
            className="pill mt-[26px] border border-ink px-[22px] py-3 text-[15px] hover:bg-ink hover:text-cream"
          >
            Draw it again
          </button>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'

/** Position over the picture, and the delay that makes the mirrors catch the light in turn. */
const mirrors = [
  'left-[19.7%] top-[16.7%] ![animation-delay:0s]',
  'left-[80.3%] top-[16.7%] ![animation-delay:.12s]',
  'left-[50%] top-[21.3%] ![animation-delay:.24s]',
  'left-[18%] top-[50.1%] ![animation-delay:.36s]',
  'left-[82%] top-[50.1%] ![animation-delay:.48s]',
  'left-[50%] top-[49.4%] w-[15%] ![animation-delay:.6s]',
  'left-[50%] top-[78.9%] ![animation-delay:.72s]',
  'left-[19.7%] top-[83.1%] ![animation-delay:.84s]',
  'left-[80.3%] top-[83.1%] ![animation-delay:.96s]',
]
const DEBOUNCE_MS = 1400

export default function LippanArt() {
  const [shines, setShines] = useState(0)
  const lastShine = useRef(-Infinity)

  function shine() {
    const now = performance.now()
    if (now - lastShine.current < DEBOUNCE_MS) return
    lastShine.current = now
    setShines((n) => n + 1)
  }

  return (
    <button
      type="button"
      aria-label="Make the mirrors catch the light"
      onClick={shine}
      onMouseEnter={shine}
      className="relative block w-full rounded-[10px]"
    >
      <img
        src="/hero-lippan.jpg"
        alt="Lippan-style mud relief with small mirrors"
        className="block h-auto w-full rounded-[10px] bg-forest p-3.5 shadow-art"
      />
      {/* A new key remounts the mirrors, which restarts the glint. */}
      <span key={shines} className="pointer-events-none absolute inset-3.5" aria-hidden="true">
        {mirrors.map((mirror) => (
          <span
            key={mirror}
            className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-mirror opacity-0 ${
              mirror.includes('w-[') ? '' : 'w-[7%]'
            } ${shines ? 'motion-safe:animate-glint' : 'motion-safe:animate-twinkle'} ${mirror}`}
          />
        ))}
      </span>
    </button>
  )
}

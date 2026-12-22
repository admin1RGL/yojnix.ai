import { useRef, useState, type FormEvent } from 'react'
import { submitInvite } from '../lib/submitInvite'
import { whatsappUrl } from '../lib/whatsapp'
import InviteThanks from './InviteThanks'
import WhatsAppIcon from './WhatsAppIcon'

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const ESTATES = ['IMT Manesar', 'Sahibabad', 'Bhiwadi', 'Noida', 'Chakan, Pune', 'Sriperumbudur']
const LONGEST_ESTATE = ESTATES.reduce((a, b) => (b.length > a.length ? b : a))

const EMAIL_ERROR = 'Please enter your work email, like name@company.com.'
const SEND_ERROR =
  'Sorry, that did not go through. Please try again or write to admin@yojnix.ai.'

const labelClass = 'text-[14px] font-semibold text-white'
const inputClass =
  'w-full rounded-full bg-white px-[18px] py-[15px] text-[16px] text-ink placeholder:text-[#757575] focus-visible:outline-marigold'

type Status = 'idle' | 'sending' | 'done'

export default function InviteForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [email, setEmail] = useState('')
  const [estate, setEstate] = useState('')
  const [error, setError] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)

  const trimmedEmail = email.trim()
  const trimmedEstate = estate.trim()
  const emailInvalid = error === EMAIL_ERROR

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const website = String(new FormData(event.currentTarget).get('website') ?? '')

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError(EMAIL_ERROR)
      emailRef.current?.focus()
      return
    }

    setError('')
    setStatus('sending')
    try {
      await submitInvite({ email: trimmedEmail, estate: trimmedEstate, website })
      setStatus('done')
    } catch (err) {
      console.error(err)
      setStatus('idle')
      setError(SEND_ERROR)
    }
  }

  return (
    <section id="invite" className="bg-forest text-white" aria-labelledby="invite-heading">
      <div className="container-page flex flex-wrap items-center gap-12 py-24">
        <div className="min-w-0 flex-[1_1_520px]">
          <h2
            id="invite-heading"
            className="heading text-[64px] leading-none phone:text-[38px]"
          >
            We're not saying how.
            <br />
            <span className="text-marigold">Not yet.</span>
          </h2>
          <p className="mt-6 max-w-[520px] text-[19px] leading-[1.6] text-mist">
            In 2027, a handful of manufacturers in one industrial estate will try it first. They will
            see the results before anyone else, and help shape what comes next. Should your plant be
            one of them?
          </p>
        </div>

        {status === 'done' ? (
          <InviteThanks email={trimmedEmail} estate={trimmedEstate} />
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="flex min-w-0 flex-[1_1_380px] flex-col gap-3"
          >
            <label htmlFor="email" className={labelClass}>
              Work email
            </label>
            <input
              ref={emailRef}
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setError('')
              }}
              aria-invalid={emailInvalid}
              aria-describedby={emailInvalid ? 'invite-error' : undefined}
              className={inputClass}
            />

            <label htmlFor="estate" className={labelClass}>
              Industrial estate or city
            </label>
            <div role="group" aria-label="Choose an industrial estate" className="flex flex-wrap gap-2">
              {ESTATES.map((name) => {
                const pressed = trimmedEstate === name
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setEstate(pressed ? '' : name)}
                    className="min-h-[40px] rounded-full border border-white/60 px-3.5 py-[9px] text-[14px] font-medium text-white focus-visible:outline-offset-2 focus-visible:outline-marigold aria-pressed:border-marigold aria-pressed:bg-marigold aria-pressed:text-navy"
                  >
                    {name}
                  </button>
                )
              })}
            </div>
            <input
              id="estate"
              type="text"
              placeholder="Or type your estate or city"
              value={estate}
              onChange={(event) => setEstate(event.target.value)}
              className={inputClass}
            />

            {/* Honeypot: see submitInvite.ts. */}
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {error && (
              <p id="invite-error" role="alert" className="text-[14px] font-semibold text-white">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="pill bg-marigold px-6 py-[15px] text-[16px] text-navy focus-visible:outline-white"
            >
              {status === 'sending' ? 'Sending…' : 'Request an invite'}
            </button>
            {/* The hidden copy holds the line's space, so choosing an estate does not shift the form. */}
            <div className="mt-0.5 grid grid-cols-1 break-words text-[16px] font-semibold text-marigold">
              <p aria-hidden="true" className="invisible col-start-1 row-start-1">
                Be among the first plants in {LONGEST_ESTATE}.
              </p>
              {trimmedEstate && (
                <p className="col-start-1 row-start-1 min-w-0">
                  Be among the first plants in {trimmedEstate}.
                </p>
              )}
            </div>
            <p className="mt-1 text-[13px] text-mist">
              We will write only about the pilot, and never share your email.
            </p>
            {whatsappUrl && (
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <span className="text-[14px] text-mist">Prefer WhatsApp?</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full border border-white/70 px-[22px] py-3.5 text-[16px] font-semibold text-white hover:bg-white/[.12] focus-visible:outline-marigold"
                >
                  <WhatsAppIcon />
                  Message us on WhatsApp
                </a>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

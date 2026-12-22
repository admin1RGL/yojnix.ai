import { useEffect, useRef, useState, type FormEvent } from 'react'
import { submitInvite } from '../lib/submitInvite'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const inputClass =
  'mt-2 block w-full rounded-full border-0 bg-white px-5 py-3 text-base text-ink placeholder:text-label focus-visible:outline-marigold sm:text-sm'

type Status = 'idle' | 'sending' | 'done'

export default function InviteForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [emailError, setEmailError] = useState('')
  const [sendError, setSendError] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)
  const thanksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'done') thanksRef.current?.focus()
  }, [status])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const location = String(form.get('location') ?? '').trim()
    const website = String(form.get('website') ?? '')

    setSendError('')
    if (!EMAIL_PATTERN.test(email)) {
      setEmailError('Please enter a valid work email.')
      emailRef.current?.focus()
      return
    }

    setEmailError('')
    setStatus('sending')
    try {
      await submitInvite({ email, location, website })
      setStatus('done')
    } catch (err) {
      console.error(err)
      setStatus('idle')
      setSendError('Something went wrong. Please try again, or write to admin@yojnix.ai.')
    }
  }

  return (
    <section id="invite" className="bg-forest py-16 md:py-20" aria-labelledby="invite-heading">
      <div className="container-page grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div>
          <h2
            id="invite-heading"
            className="font-serif text-4xl font-medium leading-[1.08] text-white lg:text-[44px]"
          >
            <span className="block">We’re not saying how. </span>
            <span className="block text-marigold">Not yet.</span>
          </h2>
          <p className="mt-6 max-w-[480px] text-base leading-relaxed text-cream/85">
            In 2027, a handful of manufacturers in one industrial estate will try it first. They will
            see the results before anyone else, and help shape what comes next. Should your plant be
            one of them?
          </p>
        </div>

        {status === 'done' ? (
          <div ref={thanksRef} tabIndex={-1} role="status" className="w-full max-w-[480px] outline-none md:justify-self-end">
            <p className="font-serif text-[32px] font-medium leading-tight text-marigold">
              Thank you.
            </p>
            <p className="mt-3 text-base leading-relaxed text-cream/85">
              We have your request, and we’ll write to you about the pilot.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="w-full max-w-[480px] md:justify-self-end">
            <label htmlFor="email" className="block text-[13px] font-semibold text-white">
              Work email
            </label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              aria-invalid={emailError !== ''}
              aria-describedby={emailError ? 'email-error' : undefined}
              onChange={() => setEmailError('')}
              className={inputClass}
            />
            {emailError && (
              <p id="email-error" role="alert" className="mt-2 text-[13px] text-marigold">
                {emailError}
              </p>
            )}

            <label htmlFor="location" className="mt-5 block text-[13px] font-semibold text-white">
              Industrial estate or city
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. IMT Manesar"
              className={inputClass}
            />

            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="pill mt-6 w-full bg-marigold py-4 text-ink hover:bg-marigold/90 focus-visible:outline-white disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : 'Request an invite'}
            </button>
            {sendError && (
              <p role="alert" className="mt-3 text-[13px] text-marigold">
                {sendError}
              </p>
            )}
            <p className="mt-4 text-xs leading-normal text-cream/70">
              We will write only about the pilot, and never share your email.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

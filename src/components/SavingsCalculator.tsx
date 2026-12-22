import { useState } from 'react'
import { DEFAULT_STEP, formatLakh, SPEND_STEPS, yearlySavings } from '../lib/savings'
import InviteButton from './InviteButton'

export default function SavingsCalculator() {
  const [step, setStep] = useState(DEFAULT_STEP)
  const monthly = SPEND_STEPS[step]
  const { low, high } = yearlySavings(monthly)

  return (
    <section id="cost" className="border-t border-line" aria-labelledby="cost-heading">
      <div className="container-page flex flex-wrap items-center gap-14 py-20">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="eyebrow mb-[18px]">A quick question</p>
          <h2 id="cost-heading" className="heading">
            What is buying alone costing your plant?
          </h2>
          <p className="mt-5 max-w-[480px] text-[18px] leading-[1.6] text-body">
            Move the slider to your monthly spend on spares, consumables and other indirect items.
          </p>
        </div>

        <div className="min-w-0 flex-[1_1_520px] rounded-[16px] border border-line bg-white p-9 shadow-card">
          <label htmlFor="spend" className="block text-[15px] font-semibold">
            Monthly indirect and MRO spend:{' '}
            <span className="text-navy">{formatLakh(monthly)}</span>
          </label>
          <input
            id="spend"
            type="range"
            min={0}
            max={SPEND_STEPS.length - 1}
            step={1}
            value={step}
            onChange={(event) => setStep(event.target.valueAsNumber)}
            aria-valuetext={`${formatLakh(monthly)} a month`}
            className="spend"
          />
          <div className="flex justify-between text-[13px] text-muted">
            <span>₹2 lakh</span>
            <span>₹2 crore</span>
          </div>
          <p className="mt-7 text-[15px] text-body">Plants like yours could be leaving</p>
          <p className="mt-1.5 font-serif text-[54px] font-bold leading-[1.05] text-rust phone:text-[40px]">
            {formatLakh(low)} to {formatLakh(high)}
          </p>
          <p className="mt-1.5 text-[15px] text-body">on the table every year.</p>
          <InviteButton
            variant="solid"
            label="Find out how"
            className="mt-6 !px-[26px] !py-[15px]"
          />
          <p className="mt-[18px] text-[13px] leading-[1.5] text-muted">
            An estimate of 5–10% of yearly spend, from our pooling simulations. Your plant's real
            figure will come from the pilot. Nothing you enter here leaves this page.
          </p>
        </div>
      </div>
    </section>
  )
}

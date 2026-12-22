import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DEFAULT_STEP, formatLakh, SPEND_STEPS, yearlySavings } from './savings.ts'

const range = (monthly: number) => {
  const { low, high } = yearlySavings(monthly)
  return `${formatLakh(low)} to ${formatLakh(high)}`
}

test('formats lakh below 100 and crore from 100 up, to one decimal', () => {
  assert.equal(formatLakh(2), '₹2 lakh')
  assert.equal(formatLakh(7.5), '₹7.5 lakh')
  assert.equal(formatLakh(4.44), '₹4.4 lakh')
  assert.equal(formatLakh(99.9), '₹99.9 lakh')
  assert.equal(formatLakh(100), '₹1 crore')
  assert.equal(formatLakh(200), '₹2 crore')
})

test('savings are 5% to 10% of twelve months of spend', () => {
  assert.deepEqual(yearlySavings(10), { low: 6, high: 12 })
})

test('ranges read correctly across the slider', () => {
  assert.equal(range(SPEND_STEPS[0]), '₹1.2 lakh to ₹2.4 lakh')
  assert.equal(range(SPEND_STEPS[DEFAULT_STEP]), '₹6 lakh to ₹12 lakh')
  assert.equal(range(100), '₹60 lakh to ₹1.2 crore')
  assert.equal(range(SPEND_STEPS[SPEND_STEPS.length - 1]), '₹1.2 crore to ₹2.4 crore')
})

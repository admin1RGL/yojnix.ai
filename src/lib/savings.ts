/** Monthly spend for each slider position, in lakh rupees. */
export const SPEND_STEPS = [2, 3, 5, 7.5, 10, 15, 20, 30, 50, 75, 100, 150, 200]
export const DEFAULT_STEP = 4

const LOW_PERCENT = 5
const HIGH_PERCENT = 10

const oneDecimal = (n: number) => String(Math.round(n * 10) / 10)

/** Formats an amount given in lakh: "₹7.5 lakh", or "₹1.2 crore" from 100 lakh up. */
export function formatLakh(lakh: number): string {
  return lakh >= 100 ? `₹${oneDecimal(lakh / 100)} crore` : `₹${oneDecimal(lakh)} lakh`
}

/** Yearly savings range, in lakh, for a monthly spend in lakh. */
export function yearlySavings(monthlyLakh: number): { low: number; high: number } {
  const yearly = monthlyLakh * 12
  return { low: (yearly * LOW_PERCENT) / 100, high: (yearly * HIGH_PERCENT) / 100 }
}

export interface ArtForm {
  /** Image is loaded from /public/art/{slug}.jpg */
  slug: string
  name: string
  state: string
  /** Describes the picture. */
  alt: string
  title: string
  /** The buying habit shown on the back of the card. */
  habit: string
}

export const artForms: ArtForm[] = [
  {
    slug: 'warli',
    name: 'Warli',
    state: 'Maharashtra',
    alt: 'Warli-style dancers in a circle',
    title: 'Everyone dances in a circle. Nobody buys in one.',
    habit:
      'Factories in the same estate buy the same gloves and spares, one small order at a time.',
  },
  {
    slug: 'madhubani',
    name: 'Madhubani',
    state: 'Bihar',
    alt: 'Madhubani-style fish',
    title: 'The big fish get the best price.',
    habit:
      'Volume discounts go to the largest buyers. Smaller plants pay more for the same part.',
  },
  {
    slug: 'gond',
    name: 'Gond',
    state: 'Madhya Pradesh',
    alt: 'Gond-style tree and bird in dots and dashes',
    title: 'A thousand dots. No picture.',
    habit:
      'Small purchases are spread across hundreds of POs that nobody ever looks at together.',
  },
  {
    slug: 'kalamkari',
    name: 'Kalamkari',
    state: 'Andhra Pradesh',
    alt: 'Kalamkari-style flowering plant',
    title: 'Still done by hand.',
    habit: 'Quotes go out by email, phone and WhatsApp, and come back in a dozen formats.',
  },
  {
    slug: 'pattachitra',
    name: 'Pattachitra',
    state: 'Odisha',
    alt: 'Pattachitra-style lamp with ornate border',
    title: 'Framed by the same borders.',
    habit:
      'The same three suppliers, year after year, because finding new ones takes too long.',
  },
  {
    slug: 'pichwai',
    name: 'Pichwai',
    state: 'Rajasthan',
    alt: 'Pichwai-style lotus pond',
    title: 'Same pond. Different prices.',
    habit: 'Two plants a kilometre apart pay different prices for the same bearing.',
  },
  {
    slug: 'kerala-mural',
    name: 'Kerala mural',
    state: 'Kerala',
    alt: 'Kerala mural-style tree and bird',
    title: 'A lamp that waits to be lit.',
    habit:
      'Small suppliers wait 60, 90, even 120 days to be paid, and quietly price that wait into every quote.',
  },
  {
    slug: 'phad',
    name: 'Phad',
    state: 'Rajasthan',
    alt: 'Phad-style scroll with sun and figures',
    title: 'A very long scroll.',
    habit:
      'Rounds of approvals and weeks of waiting for an order worth a few thousand rupees.',
  },
  {
    slug: 'saura',
    name: 'Saura',
    state: 'Odisha',
    alt: 'Saura-style figures framed like a window',
    title: 'A window with no view.',
    habit: 'No benchmark to tell you whether the price you pay is a fair one.',
  },
  {
    slug: 'mandana',
    name: 'Mandana',
    state: 'Rajasthan',
    alt: 'Mandana-style white pattern on red',
    title: 'Redrawn every season.',
    habit:
      'Every new supplier means new forms, new checks and new risk, for every plant, every time.',
  },
  {
    slug: 'kolam',
    name: 'Kolam',
    state: 'Tamil Nadu',
    alt: 'Kolam-style loops around dots',
    title: 'The same doorstep, every morning.',
    habit: 'Suppliers chase small enquiries one by one, and quietly price in the effort.',
  },
  {
    slug: 'lippan',
    name: 'Lippan',
    state: 'Gujarat',
    alt: 'Lippan-style mud relief with mirrors',
    title: 'Every mirror gives something away.',
    habit:
      'Buy alongside others and they see your volumes, your prices, your suppliers. So nobody does.',
  },
]

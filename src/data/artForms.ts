export interface ArtForm {
  /** Image is loaded from /public/art/{slug}.svg */
  slug: string
  name: string
  state: string
  title: string
  description: string
}

export const artForms: ArtForm[] = [
  {
    slug: 'warli',
    name: 'Warli',
    state: 'Maharashtra',
    title: 'Everyone dances in a circle. Nobody buys in one.',
    description:
      'Factories in the same estate buy the same gloves and spares, one small order at a time.',
  },
  {
    slug: 'madhubani',
    name: 'Madhubani',
    state: 'Bihar',
    title: 'The big fish get the best price.',
    description:
      'Volume discounts go to the largest buyers. Smaller plants pay more for the same part.',
  },
  {
    slug: 'gond',
    name: 'Gond',
    state: 'Madhya Pradesh',
    title: 'A thousand dots. No picture.',
    description:
      'Small purchases are spread across hundreds of POs that nobody ever looks at together.',
  },
  {
    slug: 'kalamkari',
    name: 'Kalamkari',
    state: 'Andhra Pradesh',
    title: 'Still done by hand.',
    description: 'Quotes go out by email, phone and WhatsApp, and come back in a dozen formats.',
  },
  {
    slug: 'pattachitra',
    name: 'Pattachitra',
    state: 'Odisha',
    title: 'Framed by the same borders.',
    description:
      'The same three suppliers, year after year, because finding new ones takes too long.',
  },
  {
    slug: 'pichwai',
    name: 'Pichwai',
    state: 'Rajasthan',
    title: 'Same pond. Different prices.',
    description: 'Two plants a kilometre apart pay different prices for the same bearing.',
  },
  {
    slug: 'kerala-mural',
    name: 'Kerala mural',
    state: 'Kerala',
    title: 'Colours that won’t sit still.',
    description: 'Steel, rubber and oil prices move faster than a quote stays valid.',
  },
  {
    slug: 'phad',
    name: 'Phad',
    state: 'Rajasthan',
    title: 'A very long scroll.',
    description:
      'Rounds of approvals and weeks of waiting for an order worth a few thousand rupees.',
  },
  {
    slug: 'saura',
    name: 'Saura',
    state: 'Odisha',
    title: 'A window with no view.',
    description: 'No benchmark to tell you whether the price you pay is a fair one.',
  },
  {
    slug: 'mandana',
    name: 'Mandana',
    state: 'Rajasthan',
    title: 'Redrawn every season.',
    description: 'The same negotiation, with the same supplier, all over again every year.',
  },
  {
    slug: 'kolam',
    name: 'Kolam',
    state: 'Tamil Nadu',
    title: 'The same doorstep, every morning.',
    description: 'Suppliers chase small enquiries one by one, and quietly price in the effort.',
  },
  {
    slug: 'lippan',
    name: 'Lippan',
    state: 'Gujarat',
    title: 'Every mirror gives something away.',
    description:
      'Buy alongside others and they see your volumes, your prices, your suppliers. So nobody does.',
  },
]

export const categories = [
  {
    slug: "permits-licensing",
    name: "Permits & Licensing",
    description:
      "Health licenses and the other permits a new food truck still has to get from the state or the city.",
  },
  {
    slug: "commissaries",
    name: "Commissaries",
    description:
      "What a commissary is under state food codes, and monthly rates kitchens print on their own sites.",
  },
  {
    slug: "insurance",
    name: "Insurance",
    description:
      "Coverage types, documents events and commissaries ask for, and prices only where a carrier publishes them.",
  },
  {
    slug: "pos-payments",
    name: "POS & Payments",
    description:
      "Card rates, hardware prices, and monthly fees published by point-of-sale companies.",
  },
  {
    slug: "financing",
    name: "Financing",
    description:
      "SBA microloan rules, and time-in-business and credit requirements equipment lenders publish.",
  },
  {
    slug: "startup-costs",
    name: "Startup Costs",
    description:
      "A checklist of startup costs with links to the office that publishes the local figure.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

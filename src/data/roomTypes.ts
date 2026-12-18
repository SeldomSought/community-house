/**
 * Room types and prices.
 *
 * The room cards on Rooms & Pricing, the price range on Our Spaces, the
 * room picker on the application form and the banner across the top of
 * the site all read from here. Change a price once, here, and they all
 * follow.
 *
 * The site doesn't list which rooms are open. People email or apply to
 * ask, so nothing here needs updating when someone moves in or out.
 */

export type RoomTypeId = 'cozy' | 'medium' | 'en-suite';

export interface RoomType {
  id: RoomTypeId;
  name: string;
  /** Lowest monthly rent for this kind of room, in dollars. */
  priceFrom: number;
  /** Highest monthly rent, if it changes from house to house. */
  priceTo?: number;
  features: string[];
  /** Value the application form sends to Formspree. Don't change it. */
  formValue: string;
  /** Draws the card with the highlighted frame. */
  featured?: boolean;
}

export const roomTypes: RoomType[] = [
  {
    id: 'cozy',
    name: 'Cozy Room',
    priceFrom: 850,
    features: [
      'Your own bedroom',
      'Shared bathroom',
      'Everything in the house is yours to use',
      'Some furniture if you need it',
    ],
    formValue: 'cozy-room',
  },
  {
    id: 'medium',
    name: 'Medium Sized Room',
    priceFrom: 1050,
    priceTo: 1150,
    features: [
      'Your own bedroom, with more space',
      'The price depends on which house it’s in',
      'Shared bathroom',
      'Everything in the house is yours to use',
    ],
    formValue: 'medium-room',
    featured: true,
  },
  {
    id: 'en-suite',
    name: 'En Suite',
    priceFrom: 1250,
    features: [
      'A larger bedroom',
      'A bathroom that’s only yours',
      'Everything in the house is yours to use',
      'Some furniture if you need it',
    ],
    formValue: 'en-suite',
  },
];

// ── Helpers the components use. No need to edit below here. ──────────

export const formatPrice = (dollars: number): string =>
  `$${dollars.toLocaleString('en-US')}`;

export const priceRange = (): { low: number; high: number } => {
  const prices = roomTypes.flatMap((t) => [t.priceFrom, t.priceTo ?? t.priceFrom]);
  return { low: Math.min(...prices), high: Math.max(...prices) };
};

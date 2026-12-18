/**
 * Room types, prices and which bedrooms are open right now.
 *
 * This is the one file to edit when a room opens up or gets taken.
 * The Rooms & Pricing page, the Our Spaces page and the room picker on
 * the application form all read from here, so nothing else needs touching.
 *
 * ── A room just got taken ──────────────────────────────────────────
 *   Find it in `bedrooms` below and set `available: false`.
 *
 * ── A room just opened up ──────────────────────────────────────────
 *   If it's already in `bedrooms`, set `available: true`.
 *   If not, add an entry (copy one of the others).
 *   Use `availableFrom` if it opens later, e.g. 'February 1'.
 *
 * ── Prices changed ─────────────────────────────────────────────────
 *   Edit `priceFrom` / `priceTo` on the room type, and `price` on the
 *   bedroom itself.
 *
 * The blue banner across the top of every page reads from here too.
 * It hides itself when nothing is open.
 *
 * Later, the dollhouse view of each house can read this same list:
 * every bedroom gets a `house`, and its `available` flag decides
 * whether it lights up as open.
 */

export type HouseId = 'west' | 'main' | 'east';

export const houseNames: Record<HouseId, string> = {
  west: 'West House',
  main: 'Main House',
  east: 'East House',
};

export type RoomTypeId = 'cozy' | 'medium' | 'en-suite';

export interface RoomType {
  id: RoomTypeId;
  name: string;
  /** Lowest monthly rent for this kind of room, in dollars. */
  priceFrom: number;
  /** Highest monthly rent, if it changes from house to house. */
  priceTo?: number;
  bathroom: 'shared' | 'private';
  features: string[];
  /** Value the application form sends to Formspree. Don't change it. */
  formValue: string;
  /** Draws the card with the highlighted frame. */
  featured?: boolean;
}

export interface Bedroom {
  /** Stable name for this bedroom, e.g. 'main-upstairs-front'. */
  id: string;
  type: RoomTypeId;
  /** This bedroom's monthly rent, in dollars. */
  price: number;
  house?: HouseId;
  /** The switch. true = shows up as open on the site. */
  available: boolean;
  /** Leave out if it's open now. Otherwise a date like 'February 1'. */
  availableFrom?: string;
  /** One short line shown under the room, e.g. 'Opens onto the balcony'. */
  note?: string;
}

export const roomTypes: RoomType[] = [
  {
    id: 'cozy',
    name: 'Cozy Room',
    priceFrom: 850,
    bathroom: 'shared',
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
    bathroom: 'shared',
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
    bathroom: 'private',
    features: [
      'A larger bedroom',
      'A bathroom that’s only yours',
      'Everything in the house is yours to use',
      'Some furniture if you need it',
    ],
    formValue: 'en-suite',
  },
];

export const bedrooms: Bedroom[] = [
  {
    id: 'medium-1150',
    type: 'medium',
    price: 1150,
    available: true,
  },
  {
    id: 'en-suite-1250',
    type: 'en-suite',
    price: 1250,
    available: true,
  },
];

// ── Helpers the components use. No need to edit below here. ──────────

const NUMBER_WORDS = [
  'No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six',
  'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
];
export const countWord = (n: number): string => NUMBER_WORDS[n] ?? String(n);

export const formatPrice = (dollars: number): string =>
  `$${dollars.toLocaleString('en-US')}`;

export const roomTypeById = (id: RoomTypeId): RoomType =>
  roomTypes.find((t) => t.id === id)!;

export const openBedrooms = (): Bedroom[] =>
  bedrooms
    .filter((b) => b.available)
    .sort((a, b) => a.price - b.price);

export const priceRange = (): { low: number; high: number } => {
  const prices = roomTypes.flatMap((t) => [t.priceFrom, t.priceTo ?? t.priceFrom]);
  return { low: Math.min(...prices), high: Math.max(...prices) };
};

/**
 * Room pricing blocks. Everything here reads from src/data/bedrooms.ts,
 * so prices and openings are edited in that one file, never in a page.
 *
 *   <RoomTypes />   the three room-type cards (Cozy, Medium, En Suite)
 *   <OpenRooms />   the rooms open right now, or a "we're full" note
 *   <PriceRange />  inline text like "$850 to $1,250"
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  roomTypes,
  bedrooms,
  openBedrooms,
  roomTypeById,
  formatPrice,
  priceRange,
  houseNames,
  countWord,
  type Bedroom,
} from '@site/src/data/bedrooms';

const tourLink = (formValue: string) => `/apply?room=${formValue}`;

export function PriceRange(): JSX.Element {
  const { low, high } = priceRange();
  return <>{formatPrice(low)} to {formatPrice(high)}</>;
}

export function RoomTypes(): JSX.Element {
  return (
    <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-6 tw-my-8">
      {roomTypes.map((type) => {
        const openCount = bedrooms.filter(
          (b) => b.available && b.type === type.id,
        ).length;
        return (
          <div
            key={type.id}
            className={clsx(
              'feature-card room-card',
              `room-ink--${type.id}`,
              type.featured && 'room-card--featured',
            )}
          >
            <span className="room-card__label">{type.name}</span>
            <h3 className="room-card__price">{formatPrice(type.priceFrom)}</h3>
            <p className="room-card__terms">
              {type.priceTo
                ? `to ${formatPrice(type.priceTo)} a month, plus utilities`
                : 'a month, plus utilities'}
            </p>
            <p className={clsx('room-card__open', openCount === 0 && 'room-card__open--none')}>
              {openCount > 0 ? `${openCount} open now` : 'None open right now'}
            </p>
            <ul className="room-card__list">
              {type.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link to={tourLink(type.formValue)} className="btn btn-primary">
              Book a tour
            </Link>
          </div>
        );
      })}
    </div>
  );
}

function details(room: Bedroom): string[] {
  const type = roomTypeById(room.type);
  const parts: string[] = [];
  if (room.house) parts.push(houseNames[room.house]);
  parts.push(type.bathroom === 'private' ? 'Its own bathroom' : 'Shared bathroom');
  if (room.note) parts.push(room.note);
  return parts;
}

export function OpenRooms({ intro = true }: { intro?: boolean }): JSX.Element {
  const open = openBedrooms();

  if (open.length === 0) {
    return (
      <div className="open-rooms open-rooms--empty">
        <p>
          Every room is taken right now. <Link to="/apply">Apply anyway</Link>{' '}
          and we’ll get in touch when one opens up.
        </p>
      </div>
    );
  }

  const openNow = open.filter((b) => !b.availableFrom).length;
  const sentence =
    openNow === open.length
      ? `${countWord(open.length)} ${open.length === 1 ? 'room is' : 'rooms are'} open right now.`
      : `${countWord(open.length)} ${open.length === 1 ? 'room is' : 'rooms are'} open or opening soon.`;

  return (
    <div className="open-rooms">
      {intro && <p className="open-rooms__intro">{sentence}</p>}
      <ul className="open-rooms__list">
        {open.map((room) => {
          const type = roomTypeById(room.type);
          return (
            <li key={room.id} className={clsx('open-rooms__item', `room-ink--${type.id}`)}>
              <div className="open-rooms__text">
                <span className="open-rooms__when">
                  {room.availableFrom ? `Opens ${room.availableFrom}` : 'Open now'}
                </span>
                <span className="open-rooms__name">
                  {type.name}, <span className="open-rooms__price">{formatPrice(room.price)}</span> a month
                </span>
                <span className="open-rooms__details">{details(room).join(' · ')}</span>
              </div>
              <Link to={tourLink(type.formValue)} className="btn btn-primary open-rooms__btn">
                Book a tour
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Room pricing blocks. Prices come from src/data/roomTypes.ts and the
 * email address from src/data/site.ts, so neither is typed into a page.
 *
 *   <RoomTypes />         the three room-type cards (Cozy, Medium, En Suite)
 *   <AvailabilityNote />  "email us or apply to ask what's open"
 *   <PriceRange />        inline text like "$850 to $1,250"
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { roomTypes, formatPrice, priceRange } from '@site/src/data/roomTypes';
import { contactEmail, mailto } from '@site/src/data/site';

const tourLink = (formValue: string) => `/apply?room=${formValue}`;

export function PriceRange(): JSX.Element {
  const { low, high } = priceRange();
  return <>{formatPrice(low)} to {formatPrice(high)}</>;
}

export function RoomTypes(): JSX.Element {
  return (
    <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-6 tw-my-8">
      {roomTypes.map((type) => (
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
          <ul className="room-card__list">
            {type.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link to={tourLink(type.formValue)} className="btn btn-primary">
            Book a tour
          </Link>
        </div>
      ))}
    </div>
  );
}

export function AvailabilityNote(): JSX.Element {
  return (
    <div className="page-cta availability-note">
      <p>
        Which rooms are open changes from month to month. To find out what’s
        available, email us at{' '}
        <a href={mailto('Room availability')}>{contactEmail}</a> or start an
        application.
      </p>
      <div className="availability-note__actions">
        <a href={mailto('Room availability')} className="btn btn-primary">
          Email us
        </a>
        <Link to="/apply" className="btn btn-secondary">
          Apply
        </Link>
      </div>
    </div>
  );
}

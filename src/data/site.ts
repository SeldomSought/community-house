/**
 * Contact details used across the site: the footer, the application page
 * and the room availability note. Change the address here and every
 * "Email us" link on the site follows.
 */
export const contactEmail = 'williamaugustpokorny@gmail.com';

/** A mailto: link, optionally with the subject line filled in. */
export const mailto = (subject?: string): string =>
  subject
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`
    : `mailto:${contactEmail}`;

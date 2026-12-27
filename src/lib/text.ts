/**
 * Removes combining diacritics and normalizes long dashes so display
 * typography (Etxeak) never falls back to a different font for á, é, í, ó,
 * ú, ü, ç, ñ or — / –. The underlying content and metadata keep their
 * original characters.
 */
export function stripDiacritics(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function toDisplayText(value: string): string {
  return stripDiacritics(value).replace(/[\u2012-\u2015\u2212]/g, "-");
}

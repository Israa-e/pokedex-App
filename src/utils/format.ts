export const formatNumber = (id: number) => `#${String(id).padStart(3, '0')}`;

export const titleCase = (slug: string) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

/** PokéAPI heights are in decimetres. */
export function formatHeight(decimetres: number | undefined) {
  if (!decimetres) return 'Unknown';
  const inches = Math.round(decimetres * 3.93701);
  const feet = Math.floor(inches / 12);
  return `${(decimetres / 10).toFixed(1)} m (${feet}' ${String(inches % 12).padStart(2, '0')}")`;
}

/** PokéAPI weights are in hectograms. */
export function formatWeight(hectograms: number | undefined) {
  if (!hectograms) return 'Unknown';
  return `${(hectograms / 10).toFixed(1)} kg (${(hectograms * 0.220462).toFixed(1)} lbs)`;
}

/** Flavor text contains line breaks, form feeds and soft hyphens from the original games. */
export const cleanFlavorText = (text: string) =>
  text.replace(/\u00ad\s*/g, '').replace(/\s+/g, ' ').trim();

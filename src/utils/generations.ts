// National Pokédex ranges per generation. These match PokéAPI's /generation/{id}.
export const GENERATIONS = [
  { id: 1, roman: 'I', region: 'Kanto', first: 1, last: 151, starters: [1, 4, 7] },
  { id: 2, roman: 'II', region: 'Johto', first: 152, last: 251, starters: [152, 155, 158] },
  { id: 3, roman: 'III', region: 'Hoenn', first: 252, last: 386, starters: [252, 255, 258] },
  { id: 4, roman: 'IV', region: 'Sinnoh', first: 387, last: 493, starters: [387, 390, 393] },
  { id: 5, roman: 'V', region: 'Unova', first: 494, last: 649, starters: [495, 498, 501] },
  { id: 6, roman: 'VI', region: 'Kalos', first: 650, last: 721, starters: [650, 653, 656] },
  { id: 7, roman: 'VII', region: 'Alola', first: 722, last: 809, starters: [722, 725, 728] },
  { id: 8, roman: 'VIII', region: 'Galar', first: 810, last: 905, starters: [810, 813, 816] },
  { id: 9, roman: 'IX', region: 'Paldea', first: 906, last: 1025, starters: [906, 909, 912] },
] as const;

export type Generation = (typeof GENERATIONS)[number];

export const findGeneration = (id: number) => GENERATIONS.find((g) => g.id === id);

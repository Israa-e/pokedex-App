import type { PokemonSummary } from '@/api/types';

/** Matches by name (partial) or by exact Pokédex number: "char", "25", "#025". */
export function matchesQuery(pokemon: PokemonSummary, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const digits = q.replace(/^#/, '');
  if (/^\d+$/.test(digits)) return pokemon.id === Number(digits);
  const normalize = (value: string) => value.replace(/[^a-z0-9]/g, '');
  return normalize(pokemon.name).includes(normalize(q));
}

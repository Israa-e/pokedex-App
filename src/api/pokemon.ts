import { API_URL, getJson } from './client';
import type { ChainLink, NamedResource, PokemonResponse, SpeciesResponse } from './types';

import type { PokemonType } from '@/theme/type-colors';

export const idFromUrl = (url: string) => Number(url.split('/').filter(Boolean).pop());

/** Every species in one request, used for browsing and search. Follows `next` if the API pages it. */
export async function fetchSpeciesIndex(signal?: AbortSignal) {
  const results: NamedResource[] = [];
  let url: string | null = `${API_URL}/pokemon-species?limit=2000`;
  while (url) {
    const page: { next: string | null; results: NamedResource[] } = await getJson(url, signal);
    results.push(...page.results);
    url = page.next;
  }
  return results
    .map((item) => ({ id: idFromUrl(item.url), name: item.name }))
    .sort((a, b) => a.id - b.id);
}

export async function fetchTypeMembers(type: PokemonType, signal?: AbortSignal) {
  const data = await getJson<{ pokemon: { slot: number; pokemon: NamedResource }[] }>(
    `${API_URL}/type/${type}`,
    signal,
  );
  // Keep only what is needed; the full response is large. Ids above 10000 are alternate forms.
  return data.pokemon
    .map((entry) => ({ id: idFromUrl(entry.pokemon.url), slot: entry.slot }))
    .filter((entry) => entry.id < 10_000);
}

export const fetchSpecies = (nameOrId: string, signal?: AbortSignal) =>
  getJson<SpeciesResponse>(`${API_URL}/pokemon-species/${encodeURIComponent(nameOrId)}`, signal);

export const fetchPokemon = (id: number, signal?: AbortSignal) =>
  getJson<PokemonResponse>(`${API_URL}/pokemon/${id}`, signal);

export const fetchEvolutionChain = async (url: string, signal?: AbortSignal) =>
  (await getJson<{ chain: ChainLink }>(url, signal)).chain;

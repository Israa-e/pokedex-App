import { useQueries, useQuery, type UseQueryResult } from '@tanstack/react-query';

import { fetchSpeciesIndex, fetchTypeMembers } from '@/api/pokemon';
import type { TypeIndex } from '@/api/types';
import { POKEMON_TYPES, type PokemonType } from '@/theme/type-colors';

export const useSpeciesIndex = () =>
  useQuery({ queryKey: ['species-index'], queryFn: ({ signal }) => fetchSpeciesIndex(signal) });

type Members = Awaited<ReturnType<typeof fetchTypeMembers>>;

function combine(results: UseQueryResult<Members>[]) {
  const slots = new Map<number, [slot: number, type: PokemonType][]>();
  results.forEach((result, i) => {
    result.data?.forEach(({ id, slot }) => {
      slots.set(id, [...(slots.get(id) ?? []), [slot, POKEMON_TYPES[i]]]);
    });
  });
  const typesById: TypeIndex = new Map();
  slots.forEach((entries, id) => {
    typesById.set(id, entries.sort((a, b) => a[0] - b[0]).map(([, type]) => type));
  });
  return {
    typesById,
    isPending: results.some((r) => r.isPending),
    failed: results.filter((r) => r.isError).length,
    refetchFailed: () => results.forEach((r) => r.isError && r.refetch()),
  };
}

/**
 * Types for every Pokémon from 18 cached requests (one per type),
 * instead of one request per card.
 */
export const useTypeIndex = () =>
  useQueries({
    queries: POKEMON_TYPES.map((type) => ({
      queryKey: ['type', type],
      queryFn: ({ signal }: { signal: AbortSignal }) => fetchTypeMembers(type, signal),
    })),
    combine,
  });

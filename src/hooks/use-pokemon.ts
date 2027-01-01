import { useQuery } from '@tanstack/react-query';

import { fetchEvolutionChain, fetchPokemon, fetchSpecies, idFromUrl } from '@/api/pokemon';

/** Species first (it accepts a name or number), then its default form. */
export function usePokemonDetails(nameOrId: string) {
  const species = useQuery({
    queryKey: ['species', nameOrId],
    queryFn: ({ signal }) => fetchSpecies(nameOrId, signal),
    enabled: nameOrId !== '',
  });
  const variety = species.data?.varieties.find((v) => v.is_default);
  const pokemonId = variety ? idFromUrl(variety.pokemon.url) : species.data?.id;
  const pokemon = useQuery({
    queryKey: ['pokemon', pokemonId],
    queryFn: ({ signal }) => fetchPokemon(pokemonId!, signal),
    enabled: pokemonId !== undefined,
  });
  return { species, pokemon };
}

export const useEvolutionChain = (url: string | undefined) =>
  useQuery({
    queryKey: ['evolution-chain', url],
    queryFn: ({ signal }) => fetchEvolutionChain(url!, signal),
    enabled: url !== undefined,
  });

import type { PokemonType } from '@/theme/type-colors';

export interface NamedResource {
  name: string;
  url: string;
}

export interface PokemonSummary {
  id: number;
  name: string;
}

export interface PokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { slot: number; type: NamedResource }[];
  abilities: { is_hidden: boolean; ability: NamedResource | null }[];
  stats: { base_stat: number; stat: NamedResource }[];
}

export interface SpeciesResponse {
  id: number;
  name: string;
  flavor_text_entries: { flavor_text: string; language: NamedResource }[];
  genera: { genus: string; language: NamedResource }[];
  evolution_chain: { url: string } | null;
  varieties: { is_default: boolean; pokemon: NamedResource }[];
}

export interface EvolutionDetail {
  trigger: NamedResource | null;
  min_level: number | null;
  item: NamedResource | null;
  held_item: NamedResource | null;
  known_move: NamedResource | null;
  known_move_type: NamedResource | null;
  location: NamedResource | null;
  trade_species: NamedResource | null;
  party_species: NamedResource | null;
  party_type: NamedResource | null;
  min_happiness: number | null;
  min_affection: number | null;
  min_beauty: number | null;
  time_of_day: string;
  gender: number | null;
  relative_physical_stats: number | null;
  needs_overworld_rain: boolean;
  turn_upside_down: boolean;
}

export interface ChainLink {
  species: NamedResource;
  evolution_details: EvolutionDetail[];
  evolves_to: ChainLink[];
}

export type TypeIndex = Map<number, PokemonType[]>;

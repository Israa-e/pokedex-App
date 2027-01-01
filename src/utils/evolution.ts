import { titleCase } from './format';

import { idFromUrl } from '@/api/pokemon';
import type { ChainLink, EvolutionDetail, PokemonSummary } from '@/api/types';

export interface Evolution {
  from: PokemonSummary;
  to: PokemonSummary;
  condition: string;
}

const summary = (link: ChainLink): PokemonSummary => ({
  id: idFromUrl(link.species.url),
  name: link.species.name,
});

function describe(d: EvolutionDetail) {
  const trigger = d.trigger?.name;
  const parts: string[] = [];
  if (d.min_level != null) parts.push(`Lvl ${d.min_level}`);
  if (d.item) parts.push(titleCase(d.item.name));
  if (trigger === 'trade') parts.push('Trade');
  if (d.trade_species) parts.push(`for ${titleCase(d.trade_species.name)}`);
  if (d.held_item) parts.push(`holding ${titleCase(d.held_item.name)}`);
  if (d.min_happiness != null) parts.push('high friendship');
  if (d.min_affection != null) parts.push('high affection');
  if (d.min_beauty != null) parts.push('high beauty');
  if (d.known_move) parts.push(`knowing ${titleCase(d.known_move.name)}`);
  if (d.known_move_type) parts.push(`knowing a ${titleCase(d.known_move_type.name)} move`);
  if (d.location) parts.push(`at ${titleCase(d.location.name)}`);
  if (d.party_species) parts.push(`with ${titleCase(d.party_species.name)} in party`);
  if (d.party_type) parts.push(`with a ${titleCase(d.party_type.name)} type in party`);
  if (d.time_of_day) parts.push(d.time_of_day === 'day' ? 'by day' : `at ${d.time_of_day.replace('-', ' ')}`);
  if (d.gender === 1) parts.push('female');
  if (d.gender === 2) parts.push('male');
  if (d.relative_physical_stats != null) {
    const sign = ['<', '=', '>'][d.relative_physical_stats + 1];
    parts.push(`Attack ${sign} Defense`);
  }
  if (d.needs_overworld_rain) parts.push('in rain');
  if (d.turn_upside_down) parts.push('holding device upside down');
  if (parts.length === 0) {
    return trigger && trigger !== 'level-up' ? titleCase(trigger) : 'Level up';
  }
  const text = parts.join(', ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Every step in a chain, including each branch. */
export function listEvolutions(chain: ChainLink): Evolution[] {
  return chain.evolves_to.flatMap((next) => {
    // Older games list extra location-based methods; an item method is the current one.
    const withItem = next.evolution_details.filter((d) => d.item);
    const details = withItem.length ? withItem : next.evolution_details;
    const ways = [...new Set(details.map(describe))].slice(0, 2);
    const condition = ways.join(' or ') || 'Special condition';
    return [{ from: summary(chain), to: summary(next), condition }, ...listEvolutions(next)];
  });
}

/** True when no stage branches, so the chain fits in one row. */
export const isLinear = (chain: ChainLink): boolean =>
  chain.evolves_to.length <= 1 && chain.evolves_to.every(isLinear);

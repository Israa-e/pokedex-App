import type { SymbolViewProps } from 'expo-symbols';

type SymbolName = Exclude<SymbolViewProps['name'], string>;

interface TypeTheme {
  /** Start of a card gradient. */
  soft: string;
  /** End of a card gradient. Ink text stays readable on it. */
  base: string;
  /** Icons and bars only, never behind ink text. */
  deep: string;
  icon: SymbolName;
}

const icon = (ios: string, material: string) =>
  ({ ios, android: material, web: material }) as SymbolName;

export const typeThemes = {
  normal: { soft: '#F1F0E8', base: '#C6C5A7', deep: '#6D6D4E', icon: icon('circle', 'circle') },
  fire: { soft: '#FFE8E9', base: '#FF7A6B', deep: '#D9383E', icon: icon('flame.fill', 'local_fire_department') },
  water: { soft: '#E6F0FF', base: '#6BA4FB', deep: '#1558C4', icon: icon('drop.fill', 'water_drop') },
  electric: { soft: '#FFF4D4', base: '#FFC83D', deep: '#D99600', icon: icon('bolt.fill', 'bolt') },
  grass: { soft: '#DFFAF0', base: '#38D399', deep: '#139A6A', icon: icon('leaf.fill', 'eco') },
  ice: { soft: '#E3F8F8', base: '#96D9D6', deep: '#2F7F7C', icon: icon('snowflake', 'ac_unit') },
  fighting: { soft: '#FBE5E3', base: '#E8837E', deep: '#A32620', icon: icon('figure.boxing', 'sports_mma') },
  poison: { soft: '#EFEAFF', base: '#B49BEA', deep: '#6D4EC2', icon: icon('testtube.2', 'science') },
  ground: { soft: '#FAF0D8', base: '#E2BF65', deep: '#8F6F1E', icon: icon('mountain.2.fill', 'landscape') },
  flying: { soft: '#EEEBFE', base: '#B3A4F5', deep: '#5F4BB6', icon: icon('wind', 'air') },
  psychic: { soft: '#FFE6EF', base: '#F9809F', deep: '#C22F63', icon: icon('brain', 'psychology') },
  bug: { soft: '#F1F6D5', base: '#B5C934', deep: '#66730F', icon: icon('ladybug.fill', 'bug_report') },
  rock: { soft: '#F4EFD9', base: '#C9B75A', deep: '#7D6E20', icon: icon('hexagon.fill', 'diamond') },
  ghost: { soft: '#ECE7F3', base: '#A793C4', deep: '#574178', icon: icon('eye.fill', 'visibility') },
  dragon: { soft: '#ECE4FF', base: '#A687FF', deep: '#4B1FC4', icon: icon('pawprint.fill', 'pets') },
  dark: { soft: '#EFE8E3', base: '#B39A89', deep: '#574236', icon: icon('moon.fill', 'dark_mode') },
  steel: { soft: '#EEEEF5', base: '#B7B7CE', deep: '#5D5D7E', icon: icon('shield.fill', 'shield') },
  fairy: { soft: '#FBE9F2', base: '#E8A6C5', deep: '#A84C7B', icon: icon('sparkles', 'auto_awesome') },
} satisfies Record<string, TypeTheme>;

export type PokemonType = keyof typeof typeThemes;

export const POKEMON_TYPES = Object.keys(typeThemes) as PokemonType[];

export const isPokemonType = (value: unknown): value is PokemonType =>
  typeof value === 'string' && Object.hasOwn(typeThemes, value);

/** Used while a Pokémon's type is still loading. */
export const neutralTheme = { soft: '#F4EFE6', base: '#E3DACB', deep: '#5C6278' };

export const themeForType = (type: PokemonType | undefined) =>
  type ? typeThemes[type] : neutralTheme;

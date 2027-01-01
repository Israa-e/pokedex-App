# Pokédex

A collectible-card style Pokédex built with Expo (SDK 58) and Expo Router, using data from
[PokéAPI](https://pokeapi.co).

## Screens

| Home | Pokédex | Details |
|:---:|:---:|:---:|
| <img src="docs/screenshots/home.png" width="240" alt="Home screen"> | <img src="docs/screenshots/pokedex.png" width="240" alt="Pokédex screen"> | <img src="docs/screenshots/details.png" width="240" alt="Details screen"> |
| Search, featured Pokémon and browse by type | All Pokémon, with search, type and favorite filters | About, stats and evolution |

| Generations | Favorites |
|:---:|:---:|
| <img src="docs/screenshots/generations.png" width="240" alt="Generations screen"> | <img src="docs/screenshots/favorites.png" width="240" alt="Favorites screen"> |
| Nine generations, each opening a filtered Pokédex | Saved Pokémon, kept after restarting the app |

## Run

```bash
npm install
npx expo start
```

## Check

```bash
npx tsc --noEmit
npx expo lint
```

## Layout

| Path | Contents |
|---|---|
| `src/app/(tabs)` | Home, Pokédex, Generations and Favorites tabs |
| `src/app/pokemon/[name].tsx` | Pokémon details (name or number) |
| `src/api`, `src/hooks` | PokéAPI client and cached queries |
| `src/components` | Shared UI |
| `src/context` | Favorites, saved with AsyncStorage |
| `src/theme` | Colors, type palette, spacing and fonts from `design/theme.md` |

# Pokédex

A collectible-card style Pokédex built with Expo (SDK 58) and Expo Router, using data from
[PokéAPI](https://pokeapi.co). The design reference is in [`design/`](design).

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

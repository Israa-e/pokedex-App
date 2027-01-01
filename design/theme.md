---
name: "Pokédex Collectible UI"
description: "A vibrant, collectible-card-game inspired Pokémon encyclopedia design system with warm off-white surfaces, 24px rounded gradient cards, and expressive gaming typography."
---

## Overview

Pokédex Collectible UI reimagines the Pokémon encyclopedia as a modern collectible card game and premium mobile gaming companion. Set on a warm off-white canvas (`#FAF7F2`), the interface pairs vibrant coral (`#FF5A5F`) and electric blue (`#2D7FF9`) primary accents with lavender (`#9B7EDE`), mint (`#38D399`), and yellow (`#FFC83D`) type-coded gradients, 24px rounded cards, and layered depth.

## Colors

The palette anchors on a warm off-white canvas (`#FAF7F2`) with deep ink typography (`#1E2235`) and high-energy gaming accents. Each Pokémon type uses a rich two-stop gradient pair (`-light` to `-deep`) for collectible card depth while keeping text and badges high-contrast.

```yaml
colors:
  warm-offwhite: "#FAF7F2"
  coral-red: "#FF5A5F"
  coral-deep: "#D9383E"
  electric-blue: "#2D7FF9"
  blue-deep: "#1558C4"
  mint-green: "#38D399"
  mint-deep: "#139A6A"
  warm-yellow: "#FFC83D"
  yellow-deep: "#D99600"
  lavender-purple: "#9B7EDE"
  lavender-deep: "#6D4EC2"
  light:
    primary: "#2D7FF9"
    on-primary: "#1B1B1B"
    primary-container: "#E6F0FF"
    on-primary-container: "#0B357A"
    secondary: "#FF5A5F"
    on-secondary: "#2D2D2D"
    secondary-container: "#FFE8E9"
    on-secondary-container: "#7A1116"
    tertiary: "#139A6A"
    on-tertiary: "#202020"
    tertiary-container: "#DFFAF0"
    on-tertiary-container: "#06472F"
    warning: "#D99600"
    on-warning: "#3A3A3A"
    warning-container: "#FFF4D4"
    on-warning-container: "#422C00"
    lavender: "#6D4EC2"
    on-lavender: "#FFFFFF"
    lavender-container: "#EFEAFF"
    on-lavender-container: "#2B1663"
    surface: "#FAF7F2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4EFE6"
    surface-container: "#ECE5D9"
    surface-container-high: "#E3DACB"
    surface-container-highest: "#D9CEBD"
    on-surface: "#1E2235"
    on-surface-variant: "#5C6278"
    outline: "#6B7085"
    outline-variant: "#E3DACB"
```

## Typography

Headings and Pokémon names use **Plus Jakarta Sans** for crisp geometric authority, paired with **Nunito** for friendly body copy and **Red Hat Mono** for Pokédex numbers and tabular stat figures.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.6px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 800
    lineHeight: 26px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Mobile-First Fluid Grid** at 390px with 20px (`page-margin`) horizontal padding, 14px (`gutter-md`) to 16px (`gutter-lg`) grid gaps, and 24px (`section`) vertical rhythm between major sections.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  section: 24px
  page-margin: 20px
```

## Elevation & Depth

Collectible cards sit on the `#FAF7F2` warm off-white canvas with soft ambient shadows and subtle inner highlights. Featured cards and hero sections use multi-stop gradients with translucent glass-pill badges (`bg-light-surface-container-lowest/90`) for crisp legibility.

## Shapes

All primary cards use a signature `24px` (`xl`) corner radius, paired with `32px` (`sheet`) top corners on detail panels and full pill (`9999px`) radii on search bars, type chips, and stat progress bars.

```yaml
rounded:
  sm: 10px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 24px
  sheet: 32px
  full: 9999px
```

## Motion & Micro-interaction

Cards and filter chips respond with a crisp 120ms scale-down tap feedback, while tab transitions and progress bar reveals animate smoothly over 240ms.

```yaml
motion:
  tap-feedback:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  tab-switch:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is energetic, concise, and collector-focused. Pokédex numbers are zero-padded (`#001`, `#006`, `#025`), stats use tabular numerals with progress bars, and type labels are paired with elemental icons.

## Components

- [Button](components/button.html) — `button-primary`, `button-primary-disabled`, `button-icon`, `button-icon-hero`, `button-with-icon`
- [Searchbar](components/searchbar.html) — `searchbar-standard`, `searchbar-with-suggestions`
- [Card](components/card.html) — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- [Badge](components/badge.html) — `badge-status`, `badge-numeric`, `badge-dot`
- [Tabs](components/tabs.html) — `tabs-horizontal`, `tabs-with-icon`

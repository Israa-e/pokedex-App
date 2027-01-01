export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, section: 24, page: 20 } as const;

export const radius = { sm: 10, base: 16, md: 20, card: 24, sheet: 32, full: 9999 } as const;

export const shadow = {
  sm: '0px 1px 3px rgba(30,34,53,0.08)',
  md: '0px 4px 10px rgba(30,34,53,0.14)',
  lg: '0px 10px 20px rgba(30,34,53,0.18)',
} as const;

export const motion = { tap: 120, tab: 240 } as const;

export const MIN_TOUCH = 44;
export const MAX_CONTENT_WIDTH = 960;

// Brand tokens — see docs/05_BRAND.md for the full rationale behind each value.
export const colors = {
  background: '#F7F4EF',
  ink: '#232323',
  secondaryText: '#6E6B64',
  border: '#DDD8CE',

  jobSearch: '#7B7FA6',
  wellness: '#7A8B6F',
  // Sparingly: only for the moment both boxes are checked for a day.
  success: '#C08552',
  danger: '#A0453F',

  // Generic call-to-action color, distinct from the two per-action accents above.
  primary: '#7A8B6F',
  primaryMuted: '#BFC9B7',

  // Weekly grid / glance strip cell states. A day only shows one accent color
  // when both boxes are checked (success); a single completed box doesn't
  // currently distinguish which one, since that isn't tracked per day.
  gridEmpty: '#E9E4D8',
  gridPartial: '#D9CBB0',
} as const;

export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
} as const;

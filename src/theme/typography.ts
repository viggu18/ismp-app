import { TextStyle } from 'react-native';

export const fontFamily = {
  light: 'PublicSans_300Light',
  regular: 'PublicSans_400Regular',
  medium: 'PublicSans_500Medium',
  semiBold: 'PublicSans_600SemiBold',
  bold: 'PublicSans_700Bold',
  extraBold: 'PublicSans_800ExtraBold',
} as const;

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;

export const lineHeight = {
  xs: 14,
  sm: 16,
  md: 20,
  base: 24,
  lg: 28,
  xl: 28,
  '2xl': 32,
  '3xl': 38,
} as const;

type TypographyVariant = {
  fontSize: number;
  lineHeight: number;
  fontFamily: string;
  letterSpacing?: number;
};

export const typography: Record<string, TypographyVariant> = {
  // Display
  h1: { fontSize: fontSize['3xl'], lineHeight: lineHeight['3xl'], fontFamily: fontFamily.extraBold },
  h2: { fontSize: fontSize['2xl'], lineHeight: lineHeight['2xl'], fontFamily: fontFamily.bold },
  h3: { fontSize: fontSize.xl, lineHeight: lineHeight.xl, fontFamily: fontFamily.bold },
  h4: { fontSize: fontSize.lg, lineHeight: lineHeight.lg, fontFamily: fontFamily.semiBold },

  // Body
  bodyLg: { fontSize: fontSize.base, lineHeight: lineHeight.base, fontFamily: fontFamily.medium },
  body: { fontSize: fontSize.md, lineHeight: lineHeight.md, fontFamily: fontFamily.regular },
  bodySm: { fontSize: fontSize.sm, lineHeight: lineHeight.sm, fontFamily: fontFamily.regular },

  // Labels
  label: { fontSize: fontSize.md, lineHeight: lineHeight.md, fontFamily: fontFamily.semiBold },
  labelSm: { fontSize: fontSize.sm, lineHeight: lineHeight.sm, fontFamily: fontFamily.semiBold },
  labelXs: { fontSize: fontSize.xs, lineHeight: lineHeight.xs, fontFamily: fontFamily.bold, letterSpacing: 0.5 },

  // Caption
  caption: { fontSize: fontSize.xs, lineHeight: lineHeight.xs, fontFamily: fontFamily.medium },
} as const;

/**
 * Loyalty Program Design System - same tokens as web (Figma)
 */
export const theme = {
  colors: {
    primaryMain: '#113DBC',
    primary50: '#ECF1FD',
    primary100: '#DCE1FA',
    primary900: '#030612',
    backgroundWhite: '#FFFFFF',
    backgroundGrey300: '#ECF3F5',
    backgroundGrey700: '#8FA3A5',
    warning250: '#F9A63A',
  },
  typography: {
    fontFamily: 'Inter',
    heading4: { fontWeight: '700' as const, fontSize: 32, lineHeight: 36 },
    heading6: { fontWeight: '700' as const, fontSize: 20, lineHeight: 24 },
    body2Semibold: { fontWeight: '600' as const, fontSize: 16, lineHeight: 20 },
    caption1Medium: { fontWeight: '500' as const, fontSize: 12, lineHeight: 16 },
    caption1Regular: { fontWeight: '400' as const, fontSize: 12, lineHeight: 16 },
    caption2Regular: { fontWeight: '400' as const, fontSize: 10, lineHeight: 12 },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },
  shadows: {
    sm: { shadowColor: '#030612', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 2, elevation: 1 },
    md: { shadowColor: '#030612', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
    lg: { shadowColor: '#030612', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 },
  },
} as const;

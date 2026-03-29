export const colors = {
  // Brand
  primary: '#ec5b13',
  primaryLight: '#ff732e',
  primarySoft: 'rgba(236, 91, 19, 0.08)',
  primaryBorder: 'rgba(236, 91, 19, 0.15)',

  // Backgrounds
  background: '#f8f6f6',
  surface: '#FFFFFF',
  surfaceHover: '#FAFAFA',

  // Text
  textPrimary: '#1e293b',
  textSecondary: '#64748b',
  textMuted: '#94a3b8',
  textInverse: '#FFFFFF',

  // Borders
  border: '#f1f5f9',
  borderMedium: '#e2e8f0',
  borderDark: '#cbd5e1',

  // Status
  success: '#16a34a',
  successSoft: 'rgba(22, 163, 74, 0.1)',
  warning: '#f59e0b',
  warningSoft: 'rgba(245, 158, 11, 0.1)',
  error: '#dc2626',
  errorSoft: 'rgba(220, 38, 38, 0.1)',
  info: '#2563eb',
  infoSoft: 'rgba(37, 99, 235, 0.1)',

  // Specific UI
  online: '#22c55e',
  star: '#f59e0b',
  starEmpty: '#e2e8f0',
  escrow: '#7c3aed',
  escrowSoft: 'rgba(124, 58, 237, 0.1)',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.08)',
} as const;

export type ColorKey = keyof typeof colors;

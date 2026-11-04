/**
 * AFTERHOURS Design Token System
 * Premium Violet + Magenta flowing neon energy inside darkness
 */

export const colors = {
  // Foundations
  bg: {
    primary: '#08060D',
    secondary: '#100B18',
    surface: '#171020',
    surfaceHover: '#21182E',
    surfaceActive: '#2B1F3C',
    glass: 'rgba(23, 16, 32, 0.72)',
    backdrop: 'rgba(8, 6, 13, 0.88)',
  },
  // Accents & Brand
  accent: {
    deepPurple: '#5425A8',
    purpleDeep: '#371470',
    violet: '#8B5CF6',
    brightViolet: '#A855F7',
    violetLight: '#A78BFA',
    violetDark: '#7C3AED',
    magenta: '#E83ECA',
    magentaGlow: 'rgba(232, 62, 202, 0.4)',
    lavender: '#C4B5FD',
    neonGlow: 'rgba(139, 92, 246, 0.4)',
  },
  // Text Hierarchy
  text: {
    primary: '#F5F3FF',
    secondary: '#A49BB5',
    muted: '#6D637E',
    inverse: '#08060D',
  },
  // Borders
  border: {
    subtle: 'rgba(255, 255, 255, 0.06)',
    default: 'rgba(139, 92, 246, 0.16)',
    active: 'rgba(196, 181, 253, 0.40)',
    magenta: 'rgba(232, 62, 202, 0.35)',
    glow: 'rgba(232, 62, 202, 0.65)',
  },
  // Status
  status: {
    online: '#10B981',
    busy: '#F59E0B',
    offline: '#6B7280',
    error: '#EF4444',
  },
} as const;

export const gradients = {
  primary: 'linear-gradient(135deg, #8B5CF6 0%, #E83ECA 100%)',
  primaryHover: 'linear-gradient(135deg, #9D74FF 0%, #F055D6 100%)',
  ambient: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(139, 92, 246, 0.16) 0%, rgba(232, 62, 202, 0.08) 45%, rgba(8, 6, 13, 0) 75%)',
  radialEnergy: 'radial-gradient(circle at 50% 50%, #A855F7 0%, rgba(232, 62, 202, 0.35) 45%, rgba(84, 37, 168, 0.15) 65%, rgba(8, 6, 13, 0) 80%)',
  atmospheric: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.14) 0%, rgba(232, 62, 202, 0.07) 50%, rgba(23, 16, 32, 0) 80%)',
} as const;

export const shadows = {
  glowSm: '0 0 16px -2px rgba(139, 92, 246, 0.22)',
  glowMd: '0 0 28px -4px rgba(139, 92, 246, 0.32)',
  glowLg: '0 0 42px -6px rgba(139, 92, 246, 0.45)',
  glowMagenta: '0 0 24px -2px rgba(232, 62, 202, 0.35)',
  glowVioletMagenta: '0 0 28px -4px rgba(139, 92, 246, 0.3), 0 0 16px -2px rgba(232, 62, 202, 0.25)',
  surface: '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
  glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
  innerHighlight: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
} as const;

export const typography = {
  fonts: {
    display: '"Space Grotesk", system-ui, -apple-system, sans-serif',
    body: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    mono: '"Space Mono", monospace',
  },
  sizes: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
  },
} as const;

export const radius = {
  sm: '0.375rem', // 6px
  md: '0.625rem', // 10px
  lg: '0.875rem', // 14px
  xl: '1.25rem',  // 20px
  full: '9999px',
} as const;

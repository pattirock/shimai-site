/**
 * Design System - Official Branding Colors and Tokens
 * Natural green + terracotta with minimalist organic style
 */

export const colors = {
  // Primary Colors
  primary: {
    main: '#5A8F6F',      // Primary green (natural)
    light: '#7FB069',     // Accent green (brighter)
    dark: '#4A7A5D',      // Dark green (darker shade)
  },
  
  // Secondary Colors
  secondary: {
    main: '#C07A5F',      // Terracotta (warm accent)
    light: '#D89A7F',     // Light terracotta
    dark: '#A85A3F',      // Dark terracotta
  },
  
  // Neutral Colors
  neutral: {
    cream: '#F9F7F5',     // Warm cream background
    white: '#FFFFFF',     // Pure white
    gray: '#E8E5E1',      // Light gray
    text: '#2B2B2B',      // Dark text
  },
  
  // Semantic Colors
  semantic: {
    success: '#5A8F6F',   // Use primary green
    error: '#C07A5F',     // Use terracotta
    warning: '#D89A7F',   // Light terracotta
    info: '#7FB069',      // Accent green
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
  '4xl': '80px',
};

export const typography = {
  fontFamily: {
    base: "'Inter', 'Segoe UI', sans-serif",
    heading: "'Poppins', 'Inter', sans-serif",
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '32px',
    '4xl': '36px',
    '5xl': '48px',
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  letterSpacing: {
    tight: '-0.02em',
    normal: '0em',
    wide: '0.02em',
    wider: '0.04em',
  },
};

export const gradients = {
  // Green-Terracotta gradients
  greenTerracotta: {
    subtle: 'linear-gradient(135deg, #5A8F6F 0%, #C07A5F 100%)',
    soft: 'linear-gradient(135deg, rgba(90, 143, 111, 0.9) 0%, rgba(192, 122, 95, 0.9) 100%)',
    dark: 'linear-gradient(135deg, #4A7A5D 0%, #A85A3F 100%)',
  },
  
  // Green only
  green: {
    light: 'linear-gradient(135deg, #7FB069 0%, #5A8F6F 100%)',
    dark: 'linear-gradient(135deg, #5A8F6F 0%, #4A7A5D 100%)',
  },
  
  // Background gradients
  background: {
    subtle: 'linear-gradient(135deg, #F9F7F5 0%, #E8E5E1 100%)',
    overlay: 'linear-gradient(135deg, rgba(43, 43, 43, 0.4) 0%, rgba(90, 143, 111, 0.3) 100%)',
  },
};

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '50%',
};

export const shadows = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.05)',
  md: '0 4px 12px rgba(0, 0, 0, 0.1)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.15)',
  green: '0 8px 24px rgba(90, 143, 111, 0.15)',
  terracotta: '0 8px 24px rgba(192, 122, 95, 0.15)',
};

export const transitions = {
  fast: '150ms ease-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-out',
};

/*
PURPOSE:
Quản lý theme toàn app.

Bao gồm:

colors

spacing

borderRadius

fontSize

Lý do tạo:
Tránh hardcode style.
*/
/**
 * Central design system for the  lication.
 * All UI components should reference these tokens for consistency.
 */

const colors = {
  primary: "#9B86F6",    // Purple — primary actions, FAB, highlights
  secondary: "#FFFFFF",  // White — buttons, text on dark backgrounds
  background: "#E9E6F6", // Light lavender — screen backgrounds
  card: "#FFFFFF",       // White — card backgrounds
  text: "#1F2937",       // Dark gray — primary text
  subtext: "#FFFFFF",    // Muted purple-gray — secondary / hint text
  danger: "#EF4444",     // Red — delete actions, errors
  success: "#22C55E",    // Green — completed state, confirmations
  border: "#D9D0F6",     // Soft purple — card borders, dividers
  shadow: "#8C7BFF",     // Purple-tinted — shadow color for depth
  backgroundHeader: "#9B86F6",
  textHeader: "#FFFFFF",  // Dark gray — header text
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 24,
};

const fontSize = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

export const theme = {
  colors,
  spacing,
  radius,
  fontSize,
} as const;

export type Theme = typeof theme;
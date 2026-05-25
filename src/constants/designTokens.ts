export const designTokens = {
  bg: "#020c18",
  bgCard: "#06101e",
  bgCard2: "#0b192d",
  border: "#0f2038",
  borderAcc: "#163459",
  blue: "#3b82f6",
  blueLight: "#60a5fa",
  blueDark: "#1d4ed8",
  indigo: "#818cf8",
  text: "#f0f6ff",
  muted: "#8facc8",
  dim: "#3d5978",
} as const;

export type DesignTokens = typeof designTokens;

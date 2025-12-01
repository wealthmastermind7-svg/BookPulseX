import { Platform } from "react-native";

export const NeonColors = {
  cyan: "#00FFE6",
  magenta: "#FF00FB",
  cyanGlow: "rgba(0, 255, 230, 0.15)",
  magentaGlow: "rgba(255, 0, 251, 0.15)",
  cyanBright: "rgba(0, 255, 230, 0.4)",
  magentaBright: "rgba(255, 0, 251, 0.4)",
};

export const Colors = {
  light: {
    text: "#FFFFFF",
    textSecondary: "#B8B8D1",
    buttonText: "#FFFFFF",
    tabIconDefault: "#B8B8D1",
    tabIconSelected: NeonColors.cyan,
    link: NeonColors.cyan,
    backgroundRoot: "#030013",
    backgroundDefault: "#0A0520",
    backgroundSecondary: "#120830",
    backgroundTertiary: "#1A0C40",
  },
  dark: {
    text: "#FFFFFF",
    textSecondary: "#B8B8D1",
    buttonText: "#FFFFFF",
    tabIconDefault: "#B8B8D1",
    tabIconSelected: NeonColors.cyan,
    link: NeonColors.cyan,
    backgroundRoot: "#030013",
    backgroundDefault: "#0A0520",
    backgroundSecondary: "#120830",
    backgroundTertiary: "#1A0C40",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  giant: {
    fontSize: 48,
    fontWeight: "800" as const,
    letterSpacing: 2,
    textTransform: "uppercase" as const,
  },
  h1: {
    fontSize: 32,
    fontWeight: "800" as const,
    letterSpacing: 1,
    textTransform: "uppercase" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    fontWeight: "700" as const,
    textTransform: "uppercase" as const,
  },
  h4: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  metadata: {
    fontSize: 12,
    fontWeight: "500" as const,
    letterSpacing: 1,
    textTransform: "uppercase" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  float: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  neonCyan: {
    shadowColor: NeonColors.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  neonMagenta: {
    shadowColor: NeonColors.magenta,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const appTheme = {
  colors: {
    background: "#000000",
    surface: "#0f0f0f",
    surfaceElevated: "#161616",
    border: "#2a2a2a",
    text: "#ffffff",
    textMuted: "#9a9a9a",
    accent: "#ffffff",
    success: "#b2ffb9",
    danger: "#ffb3b3",
    chartTrack: "#1f1f1f"
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30
  },
  radius: {
    sm: 10,
    md: 14,
    lg: 20
  },
  typography: {
    title: {
      fontSize: 28,
      fontWeight: "700" as const,
      letterSpacing: 0.8
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700" as const,
      letterSpacing: 0.4
    },
    body: {
      fontSize: 15,
      fontWeight: "400" as const,
      lineHeight: 21
    },
    caption: {
      fontSize: 12,
      fontWeight: "600" as const,
      letterSpacing: 0.8
    }
  }
};

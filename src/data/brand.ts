export const BRAND_KIT = {
  name: "FASTCLEAN",
  descriptor: "Cleaning Service",
  region: "Semarang dan sekitarnya",
  assets: {
    logoPrimary: "/brand/logo-primary.svg",
    logoPrimaryDark: "/brand/logo-primary-dark.svg",
    logoStacked: "/brand/logo-stacked.svg",
    logoMark: "/brand/logo-mark.svg",
    logoMarkMono: "/brand/logo-mark-mono.svg",
    favicon: "/brand/favicon.svg",
    board: "/brand/brand-board.svg",
  },
  colors: {
    primary: {
      deepTeal: "#0F766E",
      deepTealHover: "#115E59",
      freshTeal: "#14B8A6",
      aquaGlint: "#5EEAD4",
      mistTint: "#E6F4F1",
    },
    secondary: {
      deepNavy: "#0F2438",
      slateInk: "#475B6D",
    },
    neutrals: {
      cleanWhite: "#FAFCFC",
      pureCard: "#FFFFFF",
      surfaceGray: "#F1F6F6",
      borderSubtle: "#DCE7E6",
    },
    darkMode: {
      surface: "#09131D",
      surfaceElevated: "#0F1E2D",
      surfaceMuted: "#132536",
      border: "#1F364B",
      ink: "#F1F5F9",
      inkMuted: "#9FB2C3",
    },
  },
  typography: {
    primary: "Plus Jakarta Sans",
    fallback: "ui-sans-serif, system-ui, sans-serif",
    weights: [400, 500, 600, 700, 800] as const,
  },
} as const;

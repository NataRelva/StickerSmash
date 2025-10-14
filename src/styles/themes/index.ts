import { StyleSheet } from "react-native";

// Primeiro, definimos as constantes básicas que não dependem do theme
const BASE_ELEVATION = {
  s: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  m: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  l: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
};

// Agora criamos o tema
export const theme = {
  name: "missionPlatform",
  mode: "light",

  colors: {
    background: "#FFFFFF",
    surface: "#F8FAFC",
    surfaceVariant: "#FFFFFF",
    primary: "#2563EB",
    primaryVariant: "#1E40AF",
    secondary: "#10B981",
    secondaryVariant: "#059669",
    textPrimary: "#1F2937",
    textSecondary: "#6B7280",
    textTertiary: "#9CA3AF",
    border: "#E5E7EB",
    divider: "#F3F4F6",
    accent: "#DC2626",
    warning: "#F59E0B",
    success: "#10B981",
    error: "#DC2626",
    disabled: "#D1D5DB",
  },

  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    none: 0,
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
    round: 999,
  },

  elevation: BASE_ELEVATION,

  typography: StyleSheet.create({
    hero: {
      fontFamily: "Inter-Bold",
      fontSize: 32,
      lineHeight: 40,
      letterSpacing: -0.5,
      color: "#1F2937",
    },
    h1: {
      fontFamily: "Inter-Bold",
      fontSize: 28,
      lineHeight: 36,
      letterSpacing: -0.3,
      color: "#1F2937",
    },
    h2: {
      fontFamily: "Inter-SemiBold",
      fontSize: 24,
      lineHeight: 32,
      letterSpacing: -0.2,
      color: "#1F2937",
    },
    h3: {
      fontFamily: "Inter-SemiBold",
      fontSize: 20,
      lineHeight: 28,
      letterSpacing: -0.1,
      color: "#1F2937",
    },
    bodyLarge: {
      fontFamily: "Inter-Regular",
      fontSize: 18,
      lineHeight: 28,
      letterSpacing: 0,
      color: "#1F2937",
    },
    body: {
      fontFamily: "Inter-Regular",
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0,
      color: "#1F2937",
    },
    bodySmall: {
      fontFamily: "Inter-Regular",
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      color: "#1F2937",
    },
    caption: {
      fontFamily: "Inter-Regular",
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0.2,
      color: "#6B7280",
    },
    overline: {
      fontFamily: "Inter-Medium",
      fontSize: 10,
      lineHeight: 14,
      letterSpacing: 0.5,
      color: "#6B7280",
      textTransform: "uppercase",
    },
  }),

  buttons: StyleSheet.create({
    primary: {
      backgroundColor: "#10B981",
      borderRadius: 12,
      paddingVertical: 14,
      paddingHorizontal: 24,
    },
    primaryText: {
      fontFamily: "Inter-SemiBold",
      fontSize: 16,
      color: "#FFFFFF",
      textAlign: "center",
    },
    secondary: {
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: "#2563EB",
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 24,
    },
    secondaryText: {
      fontFamily: "Inter-SemiBold",
      fontSize: 16,
      color: "#2563EB",
      textAlign: "center",
    },
    tertiary: {
      backgroundColor: "transparent",
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    tertiaryText: {
      fontFamily: "Inter-Medium",
      fontSize: 14,
      color: "#6B7280",
      textAlign: "center",
    },
  }),

  // Agora os componentes que usam elevation podem referenciar BASE_ELEVATION diretamente
  card: StyleSheet.create({
    base: {
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 20,
      marginVertical: 8,
      ...BASE_ELEVATION.s,
    },
    interactive: {
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 20,
      marginVertical: 8,
      ...BASE_ELEVATION.s,
      borderWidth: 1,
      borderColor: "transparent",
    },
    featured: {
      backgroundColor: "#FFFFFF",
      borderRadius: 20,
      padding: 24,
      marginVertical: 8,
      ...BASE_ELEVATION.m,
      borderLeftWidth: 4,
      borderLeftColor: "#10B981",
    },
  }),

  videoCard: StyleSheet.create({
    container: {
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      overflow: "hidden",
      ...BASE_ELEVATION.s,
    },
    videoContainer: {
      width: "100%",
      aspectRatio: 16/9,
      backgroundColor: "#000000",
    },
    content: {
      padding: 16,
    },
    title: {
      fontFamily: "Inter-SemiBold",
      fontSize: 18,
      color: "#1F2937",
      marginBottom: 8,
    },
    description: {
      fontFamily: "Inter-Regular",
      fontSize: 14,
      color: "#6B7280",
      lineHeight: 20,
    },
    meta: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 12,
    },
    urgencyBadge: {
      backgroundColor: "#FEE2E2",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
    },
    urgencyText: {
      fontFamily: "Inter-Medium",
      fontSize: 12,
      color: "#DC2626",
    },
  }),

  missionButton: StyleSheet.create({
    container: {
      backgroundColor: "#10B981",
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 32,
      ...BASE_ELEVATION.m,
      shadowColor: "#10B981",
      shadowOpacity: 0.3,
    },
    text: {
      fontFamily: "Inter-Bold",
      fontSize: 18,
      color: "#FFFFFF",
      textAlign: "center",
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
  }),

  layout: StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: "#FFFFFF",
    },
    container: {
      flex: 1,
      paddingHorizontal: 16,
    },
    header: {
      backgroundColor: "#FFFFFF",
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: "#F3F4F6",
    },
    section: {
      marginVertical: 24,
    },
  }),
};

// Estilos globais separados
export const globalStyles = StyleSheet.create({
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  flexRowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  flexCol: {
    flexDirection: "column",
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  mb_xs: { marginBottom: 4 },
  mb_s: { marginBottom: 8 },
  mb_m: { marginBottom: 16 },
  mb_l: { marginBottom: 24 },
  mt_xs: { marginTop: 4 },
  mt_s: { marginTop: 8 },
  mt_m: { marginTop: 16 },
  mt_l: { marginTop: 24 },
  p_m: { padding: 16 },
  p_l: { padding: 24 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  badgeSuccess: {
    backgroundColor: "#D1FAE5",
  },
  badgeWarning: {
    backgroundColor: "#FEF3C7",
  },
  badgeError: {
    backgroundColor: "#FEE2E2",
  },
});

export type Theme = typeof theme;
export type Colors = keyof typeof theme.colors;
export type Spacing = keyof typeof theme.spacing;
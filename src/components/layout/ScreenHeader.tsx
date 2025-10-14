import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../styles/themes";

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  showMissionAccent?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ 
  title, 
  subtitle,
  showMissionAccent = true 
}) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Título com hierarquia clara - MINIMALISMO */}
      {title && (
        <Text style={[
          theme.typography.h1, 
          styles.title, 
          { color: theme.colors.textPrimary }
        ]}>
          {title}
        </Text>
      )}
      
      {/* Subtítulo informativo - BAUHAUS: função utilitária */}
      {subtitle && (
        <Text style={[
          theme.typography.body, 
          styles.subtitle, 
          { color: theme.colors.textSecondary }
        ]}>
          {subtitle}
        </Text>
      )}
      
      {/* Elemento de destaque - POP ART: comunicação visual */}
      {showMissionAccent && (
        <View style={styles.accentContainer}>
          <View style={[styles.accentLine, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.accentDot, { backgroundColor: theme.colors.secondary }]} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start", // BAUHAUS: alinhamento estruturado
    paddingVertical: theme.spacing.l,
    paddingHorizontal: theme.spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    marginBottom: theme.spacing.xs,
    textAlign: "left", // MINIMALISMO: alinhamento natural
  },
  subtitle: {
    marginBottom: theme.spacing.m,
    textAlign: "left",
  },
  accentContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: theme.spacing.xs,
  },
  accentLine: {
    width: 32, // Proporção áurea simplificada
    height: 3,
    borderRadius: 2,
  },
  accentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: theme.spacing.xs,
  },
});
// src/components/action/MissionButton.tsx
import { theme } from "@/src/styles/themes";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface MissionButtonProps {
  title: string;
  href?: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
}

export const MissionButton: React.FC<MissionButtonProps> = ({
  title,
  href,
  onPress,
  variant = "primary"
}) => {
  const buttonStyle = variant === "primary" 
    ? theme.missionButton.container
    : [theme.missionButton.container, { backgroundColor: theme.colors.primary }];

  const textStyle = theme.missionButton.text;

  // POP ART: Botão com impacto visual forte
  const ButtonContent = (
    <TouchableOpacity 
      style={buttonStyle}
      onPress={onPress}
    >
      <Text style={textStyle}>
        🚀 {title} {/* Emoji para engajamento imediato */}
      </Text>
    </TouchableOpacity>
  );

  // Expo Router: Integração com navegação
  if (href) {
    return (
      <Link href={{
        pathname: href as any,
        params: {}
      }} asChild>
        {ButtonContent}
      </Link>
    );
  }

  return ButtonContent;
};
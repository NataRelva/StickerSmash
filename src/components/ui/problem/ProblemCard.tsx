// src/components/problem/ProblemCard.tsx
import { theme } from "@/src/styles/themes";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ProblemCardProps {
  id: string;
  title: string;
  description: string;
  videoThumbnail?: string;
  urgency: "low" | "medium" | "high";
  user: {
    name: string;
    rating: number;
  };
  location: string;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  id,
  title,
  description,
  videoThumbnail,
  urgency,
  user,
  location
}) => {
  const getUrgencyColor = () => {
    switch (urgency) {
      case "high": return theme.colors.error;
      case "medium": return theme.colors.warning;
      case "low": return theme.colors.success;
      default: return theme.colors.textTertiary;
    }
  };

  const getUrgencyText = () => {
    switch (urgency) {
      case "high": return "Urgente";
      case "medium": return "Moderado";
      case "low": return "Normal";
      default: return "";
    }
  };

  return (
    <Link href={{
      pathname: '../problem/[id]',
      params: { id: id }
    }}>
      <TouchableOpacity style={theme.videoCard.container}>
        {/* MINIMALISMO: Container limpo */}
        <View style={theme.videoCard.videoContainer}>
          {videoThumbnail ? (
            <Image 
              source={{ uri: videoThumbnail }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          ) : (
            <View style={{ 
              flex: 1, 
              backgroundColor: theme.colors.surface,
              justifyContent: "center",
              alignItems: "center"
            }}>
              <Text style={[theme.typography.body, { color: theme.colors.textTertiary }]}>
                📹 Vídeo do Problema
              </Text>
            </View>
          )}
          
          {/* POP ART: Badge de urgência vibrante */}
          <View style={[
            theme.videoCard.urgencyBadge,
            { position: "absolute", top: 12, right: 12, backgroundColor: getUrgencyColor() + "20" }
          ]}>
            <Text style={[
              theme.videoCard.urgencyText,
              { color: getUrgencyColor() }
            ]}>
              {getUrgencyText()}
            </Text>
          </View>
        </View>

        {/* BAUHAUS: Conteúdo estruturado */}
        <View style={theme.videoCard.content}>
          <Text style={theme.videoCard.title} numberOfLines={2}>
            {title}
          </Text>
          
          <Text style={theme.videoCard.description} numberOfLines={3}>
            {description}
          </Text>

          <View style={theme.videoCard.meta}>
            <View>
              <Text style={[theme.typography.caption, { color: theme.colors.primary }]}>
                👤 {user.name}
              </Text>
              <Text style={[theme.typography.caption, { marginLeft: 8 }]}>
                ⭐ {user.rating}
              </Text>
            </View>
            
            <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
              📍 {location}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
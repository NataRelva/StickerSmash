import { theme } from "@/src/styles/themes";
import React from "react";
import { FlatList, RefreshControl } from "react-native";
import { ProblemCard } from "./ProblemCard";

interface Problem {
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

interface ProblemFeedProps {
  problems: Problem[];
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const ProblemFeed: React.FC<ProblemFeedProps> = ({
  problems,
  refreshing = false,
  onRefresh
}) => {
  // BAUHAUS: Renderização funcional
  const renderProblemCard = ({ item }: { item: Problem }) => (
    <ProblemCard {...item} />
  );

  return (
    <FlatList
      data={problems}
      renderItem={renderProblemCard}
      keyExtractor={(item) => item.id}
      // MINIMALISMO: Espaçamento limpo
      contentContainerStyle={{
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s
      }}
      // POP ART: Feedback visual no refresh
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[theme.colors.primary, theme.colors.secondary]}
          tintColor={theme.colors.primary}
        />
      }
      showsVerticalScrollIndicator={false}
      // Performance para listas grandes
      initialNumToRender={10}
      maxToRenderPerBatch={5}
      windowSize={10}
    />
  );
};
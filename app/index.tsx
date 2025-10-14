// app/index.tsx
import { ScreenLayout } from "@/src/components/layout/ScreenLayout";
import { useMissionSync } from "@/src/hooks/UseSyncHook";
import { theme } from "@/src/styles/themes";
import { Link } from "expo-router";
import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";


const ScreenHeader: React.FC<{ 
  title: string; 
  subtitle: string; 
  showMissionAccent?: boolean 
}> = ({ title, subtitle, showMissionAccent = false }) => {
  return (
    <View style={[styles.headerContainer, { backgroundColor: theme.colors.background }]}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.headerSubtitle}>{subtitle}</Text>
      {showMissionAccent && (
        <View style={styles.accentContainer}>
          <View style={[styles.accentLine, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.accentDot, { backgroundColor: theme.colors.secondary }]} />
        </View>
      )}
    </View>
  );
};

// ====== COMPONENTES DE PROBLEMA ======
const UrgencyTag: React.FC<{ urgency: "low" | "medium" | "high" }> = ({ urgency }) => {
  const getConfig = () => {
    switch (urgency) {
      case "high":
        return { backgroundColor: "#FEE2E2", color: "#DC2626", text: "URGENTE" };
      case "medium":
        return { backgroundColor: "#FEF3C7", color: "#D97706", text: "MÉDIA" };
      case "low":
        return { backgroundColor: "#D1FAE5", color: "#059669", text: "NORMAL" };
      default:
        return { backgroundColor: "#F3F4F6", color: "#6B7280", text: "PENDENTE" };
    }
  };

  const config = getConfig();

  return (
    <View style={[styles.urgencyTag, { backgroundColor: config.backgroundColor }]}>
      <Text style={[styles.urgencyText, { color: config.color }]}>
        {config.text}
      </Text>
    </View>
  );
};

const ProblemCard: React.FC<{ problem: any }> = ({ problem }) => {
  return (
    <View style={styles.problemCard}>
      {/* Header com categoria e urgência */}
      <View style={styles.cardHeader}>
        <Text style={[styles.categoryText, { color: problem.categoryColor }]}>
          {problem.category}
        </Text>
        <UrgencyTag urgency={problem.urgency} />
      </View>

      {/* Título e descrição */}
      <Text style={styles.cardTitle}>{problem.title}</Text>
      <Text style={styles.cardDescription}>{problem.description}</Text>

      {/* Meta informações */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={styles.metaText}>📍 {problem.location}</Text>
        </View>
        <Text style={[styles.priceText, { color: theme.colors.primary }]}>
          {problem.priceRange}
        </Text>
      </View>

      {/* Status e engajamento */}
      <View style={styles.statsRow}>
        <View style={[
          styles.statusBadge,
          problem.status === 'Aberto' ? styles.statusOpen :
          problem.status === 'Em Andamento' ? styles.statusProgress :
          styles.statusResolved
        ]}>
          <Text style={styles.statusText}>{problem.status}</Text>
        </View>
        
        <View style={styles.engagementRow}>
          <Text style={styles.engagementText}>👁️ {problem.views}</Text>
          <Text style={[styles.engagementText, { marginLeft: theme.spacing.s }]}>
            💜 {problem.interestCount}
          </Text>
        </View>
      </View>

      {/* Publicador e data */}
      <View style={styles.publisherRow}>
        <Text style={styles.publisherText}>
          Por {problem.user.name} • {problem.date}
        </Text>
      </View>
    </View>
  );
};

const ProblemFeed: React.FC<{ 
  problems: any[]; 
  isLoading?: boolean; 
  emptyMessage?: React.ReactNode 
}> = ({ problems, isLoading = false, emptyMessage }) => {
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Carregando problemas...</Text>
      </View>
    );
  }

  if (problems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        {emptyMessage || (
          <>
            <Text style={styles.emptyTitle}>📭 Nenhuma demanda encontrada</Text>
            <Text style={styles.emptyDescription}>
              No momento não há problemas disponíveis na sua área.
            </Text>
          </>
        )}
      </View>
    );
  }

  return (
    <View style={styles.problemFeed}>
      {problems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
    </View>
  );
};

// ====== COMPONENTES DE AÇÃO ======
const MissionButton: React.FC<{ 
  title: string; 
  href: string;
  variant?: "primary" | "secondary";
}> = ({ title, href, variant = "primary" }) => {
  const isPrimary = variant === "primary";
  
  return (
    <Link href={{
      pathname: href as any,
    }}>
      <TouchableOpacity 
        style={[
          styles.missionButton,
          isPrimary ? styles.missionButtonPrimary : styles.missionButtonSecondary
        ]}
      >
        <Text style={[
          styles.missionButtonText,
          isPrimary ? styles.missionButtonTextPrimary : styles.missionButtonTextSecondary
        ]}>
          🚀 {title}
        </Text>
      </TouchableOpacity>
    </Link>
  );
};

// ====== PÁGINA PRINCIPAL ======
export default function Index() {
  const { problems, isLoading, isSyncing, refreshProblems } = useMissionSync();

  return (
    <ScreenLayout>
      {/* HEADER */}
      <ScreenHeader 
        title="Feed de Problemas"
        subtitle="Encontre oportunidades para ajudar e ganhar"
        showMissionAccent={true}
      />

      {/* CONTEÚDO PRINCIPAL */}
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={isSyncing}
            onRefresh={refreshProblems}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* BOTÃO DE AÇÃO PRINCIPAL */}
        <View style={styles.actionSection}>
          <MissionButton 
            title="Publicar Meu Problema"
            href="/post-problem"
          />
        </View>

        {/* SEÇÃO DE DEMANDAS */}
        <View style={styles.demandsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📋 Demandas Disponíveis</Text>
            <Text style={styles.sectionCount}>{problems.length} problemas</Text>
          </View>
          
          <Text style={styles.sectionDescription}>
            Encontre problemas que você pode resolver e ganhe dinheiro
          </Text>

          <ProblemFeed 
            problems={problems}
            isLoading={isLoading}
            emptyMessage={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>📭 Nenhuma demanda encontrada</Text>
                <Text style={styles.emptyDescription}>
                  No momento não há problemas disponíveis. 
                  Seja o primeiro a publicar uma demanda!
                </Text>
              </View>
            }
          />
        </View>

        {/* SEÇÃO DE DESTAQUE */}
        <View style={styles.highlightSection}>
          <View style={styles.highlightCard}>
            <Text style={styles.highlightTitle}>💡 Como funciona?</Text>
            <View style={styles.stepsContainer}>
              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>1</Text>
                </View>
                <Text style={styles.stepText}>Publique seu problema com foto ou vídeo</Text>
              </View>
              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>2</Text>
                </View>
                <Text style={styles.stepText}>Receba ofertas de profissionais interessados</Text>
              </View>
              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>3</Text>
                </View>
                <Text style={styles.stepText}>Escolha o melhor profissional para o serviço</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💼 {problems.length} oportunidades disponíveis • Atualizado agora
        </Text>
      </View>
    </ScreenLayout>
  );
}

// ====== ESTILOS ======
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.m,
  },
  
  // Header
  headerContainer: {
    alignItems: "flex-start",
    paddingVertical: theme.spacing.l,
    paddingHorizontal: theme.spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "Inter-Bold",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.m,
  },
  accentContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: theme.spacing.xs,
  },
  accentLine: {
    width: 32,
    height: 3,
    borderRadius: 2,
  },
  accentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: theme.spacing.xs,
  },
  
  // Action Section
  actionSection: {
    marginBottom: theme.spacing.l,
  },
  missionButton: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
    ...theme.elevation.m,
  },
  missionButtonPrimary: {
    backgroundColor: theme.colors.secondary,
    shadowColor: theme.colors.secondary,
  },
  missionButtonSecondary: {
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
  },
  missionButtonText: {
    fontSize: 18,
    fontFamily: "Inter-Bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  missionButtonTextPrimary: {
    color: "#FFFFFF",
  },
  missionButtonTextSecondary: {
    color: "#FFFFFF",
  },
  
  // Demands Section
  demandsSection: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  sectionTitle: {
    fontSize: 24,
    fontFamily: "Inter-SemiBold",
    color: theme.colors.textPrimary,
  },
  sectionCount: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: theme.colors.textTertiary,
  },
  sectionDescription: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.m,
  },
  
  // Problem Feed
  problemFeed: {
    gap: theme.spacing.m,
  },
  problemCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.elevation.s,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  categoryText: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  cardDescription: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.s,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.s,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
  },
  priceText: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.s,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.s,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.s,
  },
  statusOpen: {
    backgroundColor: "#DBEAFE",
  },
  statusProgress: {
    backgroundColor: "#FEF3C7",
  },
  statusResolved: {
    backgroundColor: "#D1FAE5",
  },
  statusText: {
    fontSize: 10,
    fontFamily: "Inter-SemiBold",
    textTransform: "uppercase",
  },
  engagementRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  engagementText: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: theme.colors.textTertiary,
  },
  publisherRow: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.s,
  },
  publisherText: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: theme.colors.textTertiary,
  },
  
  // Urgency Tag
  urgencyTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urgencyText: {
    fontSize: 10,
    fontFamily: "Inter-SemiBold",
    textTransform: "uppercase",
  },
  
  // Loading & Empty States
  loadingContainer: {
    padding: theme.spacing.xl,
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.elevation.s,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: "Inter-SemiBold",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.s,
    textAlign: "center",
  },
  emptyDescription: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  
  // Highlight Section
  highlightSection: {
    marginBottom: theme.spacing.xxl,
  },
  highlightCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.l,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.secondary,
    ...theme.elevation.m,
  },
  highlightTitle: {
    fontSize: 20,
    fontFamily: "Inter-SemiBold",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.m,
  },
  stepsContainer: {
    gap: theme.spacing.m,
  },
  step: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing.m,
  },
  stepNumberText: {
    fontSize: 12,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
  },
  stepText: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: theme.colors.textPrimary,
    flex: 1,
  },
  
  // Footer
  footer: {
    padding: theme.spacing.m,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  footerText: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: theme.colors.textTertiary,
    textAlign: "center",
  },
});
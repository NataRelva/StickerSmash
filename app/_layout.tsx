// app/_layout.tsx
import { globalStyles, theme } from '@/src/styles/themes';
import { Stack, usePathname, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Componente Icon baseado no nosso sistema de design
const Icon = ({ name, color = theme.colors.textSecondary, size = 20 }: { 
  name: string; 
  color?: string; 
  size?: number;
}) => {
  const iconMap = {
    'home': '🏠',
    'post': '📝',
    'list': '📋',
    'opportunity': '🌟',
    'profile': '👤',
    'logo': '🛠️',
    'star': '⭐',
  };

  return (
    <Text style={{ 
      color: color, 
      fontSize: size,
      fontFamily: 'Inter-Regular'
    }}>
      {iconMap[name as keyof typeof iconMap] || ''}
    </Text>
  );
};

// Componente NavItem com nossa fundamentação teórica
const NavItem = ({ 
  iconName, 
  title, 
  screen, 
  isActive, 
  onPress 
}: { 
  iconName: string; 
  title: string; 
  screen: string; 
  isActive: boolean; 
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity 
      style={[
        styles.navItem,
        isActive && { 
          backgroundColor: theme.colors.primary,
          ...theme.elevation.s
        }
      ]}
      onPress={onPress}
    >
      <Icon 
        name={iconName} 
        color={isActive ? theme.colors.background : theme.colors.primary} 
        size={20} 
      />
      <Text style={[
        styles.navText,
        isActive && styles.navTextActive
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Componente Sidebar - BAUHAUS: Estrutura clara + MINIMALISMO: Simplicidade
const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [width, setWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  const isMobile = width <= 768;

  // MINIMALISMO: Sidebar apenas para desktop
  if (isMobile) {
    return null;
  }

  const navItems = [
    { iconName: 'home', title: 'Feed de Problemas', screen: '/feed' },
    { iconName: 'post', title: 'Publicar Problema', screen: '/post-problem' },
    { iconName: 'list', title: 'Meus Problemas', screen: '/my-problems' },
    { iconName: 'opportunity', title: 'Oportunidades', screen: '/opportunities' },
    { iconName: 'profile', title: 'Meu Perfil', screen: '/profile' },
  ];

  return (
    <View style={styles.sidebar}>
      {/* BAUHAUS: Logo com estrutura clara */}
      <View style={styles.logoContainer}>
        <View style={globalStyles.flexRow}>
          <Icon name="logo" size={28} color={theme.colors.primary} />
          <View style={{ marginLeft: theme.spacing.s }}>
            <Text style={styles.logoTitle}>SoluçãoFácil</Text>
            <Text style={styles.logoSubtitle}>Conectando soluções</Text>
          </View>
        </View>
      </View>

      {/* MINIMALISMO: Navegação limpa */}
      <View style={styles.navGroup}>
        {navItems.map((item) => (
          <NavItem
            key={item.screen}
            iconName={item.iconName}
            title={item.title}
            screen={item.screen}
            isActive={pathname === item.screen}
            onPress={() => router.push(item.screen as any)}
          />
        ))}
      </View>

      {/* POP ART: Elemento de destaque sutil */}
      <View style={styles.sidebarFooter}>
        <View style={[
          globalStyles.badge, 
          globalStyles.badgeSuccess,
          { alignSelf: 'flex-start' as const }
        ]}>
          <Text style={theme.typography.overline}>
            🚀 Missão Ativa
          </Text>
        </View>
      </View>
    </View>
  );
};

// Bottom Tab Bar para mobile - POP ART: Navegação engajante
const BottomTabBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [width, setWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  const isMobile = width <= 768;

  if (!isMobile) {
    return null;
  }

  const tabs = [
    { iconName: 'home', title: 'Feed', screen: '/feed' },
    { iconName: 'post', title: 'Publicar', screen: '/post-problem' },
    { iconName: 'list', title: 'Meus', screen: '/my-problems' },
    { iconName: 'opportunity', title: 'Oport.', screen: '/opportunities' },
    { iconName: 'profile', title: 'Perfil', screen: '/profile' },
  ];

  return (
    <View style={styles.bottomTabBar}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.screen;
        return (
          <TouchableOpacity
            key={tab.screen}
            style={styles.tabItem}
            onPress={() => router.push(tab.screen as any)}
          >
            <Icon 
              name={tab.iconName} 
              color={isActive ? theme.colors.primary : theme.colors.textTertiary} 
              size={22} 
            />
            <Text style={[
              styles.tabText,
              isActive && styles.tabTextActive
            ]}>
              {tab.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default function RootLayout() {
  const [width, setWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  const isMobile = width <= 768;

  return (
    <SafeAreaProvider>
      {/* BAUHAUS: Status bar consistente */}
      <StatusBar 
        style="dark" 
        backgroundColor={theme.colors.background}
      />
      
      <View style={styles.container}>
        {/* Sidebar - apenas desktop */}
        <Sidebar />
        
        {/* Conteúdo principal */}
        <View style={styles.mainContent}>
          <Stack
            screenOptions={{
              headerShown: false, // Usamos nossos próprios headers
              contentStyle: {
                backgroundColor: theme.colors.background,
              },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="feed" />
            <Stack.Screen name="post-problem" />
            <Stack.Screen name="my-problems" />
            <Stack.Screen name="opportunities" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="problems/[id]" />
          </Stack>
        </View>

        {/* Bottom Tab Bar - apenas mobile */}
        <BottomTabBar />
      </View>
    </SafeAreaProvider>
  );
}

// CORREÇÃO: Usando StyleSheet.create com tipos TypeScript corretos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.colors.background,
  },
  
  sidebar: {
    width: 280,
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.m,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
    justifyContent: 'space-between' as const,
  },
  
  logoContainer: {
    marginBottom: theme.spacing.xl,
    paddingBottom: theme.spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  
  logoTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.primary,
    marginBottom: 2,
  },
  
  logoSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textTertiary,
  },
  
  navGroup: {
    gap: theme.spacing.xs,
    flex: 1,
  },
  
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginVertical: 2,
  },
  
  navText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    marginLeft: theme.spacing.s,
  },
  
  navTextActive: {
    color: theme.colors.background,
    fontFamily: 'Inter-SemiBold',
  },
  
  sidebarFooter: {
    paddingTop: theme.spacing.m,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  
  mainContent: {
    flex: 1,
  },
  
  bottomTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    ...theme.elevation.m,
    paddingBottom: theme.spacing.m,
    paddingTop: theme.spacing.s,
  },
  
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.s,
  },
  
  tabText: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textTertiary,
    marginTop: 4,
  },
  
  tabTextActive: {
    color: theme.colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
});
import { useResponsive } from '@/src/hooks/StatusMobileHook';
import React from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';

interface ScreenLayoutProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({ children, style }) => {
  const { isMobile } = useResponsive();

  return (
    <ScrollView 
      style={[
        styles.mainContent, 
        { paddingHorizontal: isMobile ? 16 : 32 },
        style
      ]}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    paddingVertical: 32,
  },
});
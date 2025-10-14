// src/components/layout/ScreenLayout.tsx
import { theme } from "@/src/styles/themes";
import { useRouter, useSegments } from "expo-router";
import React from "react";
import { SafeAreaView, StatusBar } from "react-native";

interface ScreenLayoutProps {
  children: React.ReactNode;
  withSafeArea?: boolean;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({ 
  children, 
  withSafeArea = true 
}) => {
  const router = useRouter();
  const segments = useSegments();

  const Wrapper = withSafeArea ? SafeAreaView : React.Fragment;
  const wrapperProps = withSafeArea 
    ? { style: { flex: 1, backgroundColor: theme.colors.background } }
    : {};

  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor={theme.colors.background}
      />
      <Wrapper {...wrapperProps}>
        {children}
      </Wrapper>
    </>
  );
};
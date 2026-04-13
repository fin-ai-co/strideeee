import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SwingAiProvider } from "./src/context/SwingAiContext";
import { RootTabs } from "./src/navigation/RootTabs";
import { appTheme } from "./src/utils/theme";

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: appTheme.colors.background,
    card: appTheme.colors.surface,
    text: appTheme.colors.text,
    border: appTheme.colors.border,
    primary: appTheme.colors.accent
  }
};

export default function App(): JSX.Element {
  return (
    <SafeAreaProvider>
      <SwingAiProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <RootTabs />
        </NavigationContainer>
      </SwingAiProvider>
    </SafeAreaProvider>
  );
}

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SettingsProvider } from "../context/SettingsContext";
import { SubscriptionProvider } from "../context/SubscriptionContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <SubscriptionProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false }} />
        </SubscriptionProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}

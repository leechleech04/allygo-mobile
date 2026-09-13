import { SymbolView } from "expo-symbols";
import { Tabs } from "expo-router";

import { colors } from "@/theme/tokens";

export default function TravelerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "홈", tabBarIcon: ({ color }) => <SymbolView name={{ ios: "house.fill", android: "home", web: "home" }} size={22} tintColor={color} /> }} />
      <Tabs.Screen name="request" options={{ title: "도움 요청", tabBarIcon: ({ color }) => <SymbolView name={{ ios: "plus.circle.fill", android: "add_circle", web: "add_circle" }} size={22} tintColor={color} /> }} />
      <Tabs.Screen name="history" options={{ title: "이력", tabBarIcon: ({ color }) => <SymbolView name={{ ios: "clock.fill", android: "history", web: "history" }} size={22} tintColor={color} /> }} />
      <Tabs.Screen name="my-page" options={{ title: "마이", tabBarIcon: ({ color }) => <SymbolView name={{ ios: "person.fill", android: "person", web: "person" }} size={22} tintColor={color} /> }} />
    </Tabs>
  );
}

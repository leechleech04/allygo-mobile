import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from "@/components/ui";
import { useAuthStore } from "@/features/auth";
import { colors } from "@/theme/tokens";

export default function TravelerTabsIndex() {
  const user = useAuthStore((state) => state.session?.user);
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>ALLYGO</Text>
      <Text style={styles.title}>{user?.nickname ?? "여행객"}님,{`\n`}어떤 도움이 필요하세요?</Text>
      <Card style={styles.hero}>
        <View style={styles.icon}><SymbolView name={{ ios: "hands.sparkles.fill", android: "volunteer_activism", web: "volunteer_activism" }} size={30} tintColor={colors.primary} /></View>
        <View style={styles.copy}><Text style={styles.heroTitle}>도움 요청 시작하기</Text><Text style={styles.heroDescription}>통역, 길 찾기, 서류 도움, 현장 동행까지 상황에 맞는 도우미를 연결해요.</Text></View>
      </Card>
      <Text style={styles.notice}>AllyGo는 긴급 구조기관을 대신하지 않습니다. 긴급 상황에서는 현지 공식 기관에 연락하세요.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },
  eyebrow: { marginTop: 26, color: colors.primary, fontSize: 12, fontWeight: "800", letterSpacing: 1.8 },
  title: { marginTop: 10, color: colors.textPrimary, fontSize: 26, fontWeight: "800", lineHeight: 36 },
  hero: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 28 },
  icon: { width: 58, height: 58, alignItems: "center", justifyContent: "center", borderRadius: 18, backgroundColor: colors.primarySoft },
  copy: { flex: 1, gap: 7 },
  heroTitle: { color: colors.textPrimary, fontSize: 17, fontWeight: "800" },
  heroDescription: { color: colors.textSecondary, fontSize: 13, lineHeight: 20 },
  notice: { marginTop: "auto", marginBottom: 20, color: colors.textMuted, fontSize: 11, lineHeight: 17, textAlign: "center" },
});

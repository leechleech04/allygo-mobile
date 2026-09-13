import { SymbolView } from "expo-symbols";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import { Card, PrimaryButton, Screen, ScreenScroll } from "@/components/ui";
import { colors } from "@/theme/tokens";

const items = ["휴대폰 인증 완료", "기본 설정 저장 완료", "여행객 프로필 생성 완료"];

export function OnboardingCompleteScreen() {
  return (
    <Screen>
      <StatusBar style="dark" />
      <ScreenScroll>
        <View style={styles.hero}>
          <View style={styles.successRing}>
            <SymbolView name={{ ios: "checkmark", android: "check", web: "check" }} size={34} tintColor={colors.surface} />
          </View>
          <Text style={styles.title}>AllyGo에 오신 것을 환영해요!</Text>
          <Text style={styles.subtitle}>가입과 초기 설정이 모두 완료됐어요.{`\n`}이제 필요한 순간에 믿을 수 있는 도움을 요청할 수 있어요.</Text>
        </View>
        <Card style={styles.card}>
          <Text style={styles.roleTitle}>여행객으로 시작해요</Text>
          <Text style={styles.roleDescription}>도움 요청과 매칭 기능을 바로 이용할 수 있어요.</Text>
          <View style={styles.rule} />
          {items.map((item) => <View key={item} style={styles.item}><SymbolView name={{ ios: "checkmark.circle.fill", android: "check_circle", web: "check_circle" }} size={18} tintColor={colors.green} /><Text style={styles.itemText}>{item}</Text><Text style={styles.done}>완료</Text></View>)}
        </Card>
        <View style={styles.action}><PrimaryButton label="홈으로 시작하기" onPress={() => router.replace("/(protected)/(traveler-tabs)")} /></View>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", paddingTop: 72 },
  successRing: { width: 76, height: 76, alignItems: "center", justifyContent: "center", borderRadius: 38, backgroundColor: colors.green, shadowColor: colors.green, shadowOpacity: 0.25, shadowRadius: 18, elevation: 8 },
  title: { marginTop: 32, color: colors.textPrimary, fontSize: 22, fontWeight: "800", textAlign: "center" },
  subtitle: { marginTop: 11, color: colors.textSecondary, fontSize: 13, lineHeight: 21, textAlign: "center" },
  card: { gap: 12, marginTop: 28 },
  roleTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: "800" },
  roleDescription: { color: colors.textSecondary, fontSize: 13, lineHeight: 20 },
  rule: { height: 1, marginVertical: 3, backgroundColor: colors.border },
  item: { flexDirection: "row", alignItems: "center", gap: 9, minHeight: 34 },
  itemText: { flex: 1, color: colors.textPrimary, fontSize: 13 },
  done: { color: colors.green, fontSize: 11, fontWeight: "700" },
  action: { marginTop: 48 },
});

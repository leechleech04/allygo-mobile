import { SymbolView } from "expo-symbols";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  AppHeader,
  Card,
  CheckRow,
  PrimaryButton,
  Screen,
  ScreenScroll,
} from "@/components/ui";
import { colors } from "@/theme/tokens";

const notices = [
  {
    symbol: { ios: "shield", android: "shield", web: "shield" } as const,
    tint: "#B45309",
    title: "긴급 상황은 공식 기관에 먼저 알려주세요",
    description:
      "AllyGo는 사용자 간 도움을 연결하는 서비스이며 경찰·소방·의료 등 긴급 구조기관을 대신하지 않습니다.",
  },
  {
    symbol: { ios: "sparkles", android: "auto_awesome", web: "auto_awesome" } as const,
    tint: colors.primary,
    title: "AI 분석은 판단을 돕는 참고 정보예요",
    description:
      "AI가 요청 분석과 번역을 지원하지만 결과가 항상 정확한 것은 아닙니다. 중요한 내용은 직접 확인해 주세요.",
  },
  {
    symbol: { ios: "location", android: "location_on", web: "location_on" } as const,
    tint: "#15803D",
    title: "위치는 필요한 범위에서만 사용해요",
    description:
      "현장 지원과 경로 안내에 필요한 위치만 처리하며 공유 상태와 사용 목적을 명확히 안내합니다.",
  },
];

export function SafetyPolicyScreen() {
  const [agreed, setAgreed] = useState(false);
  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="안전한 이용 안내" onBack={() => router.back()} />
      <ScreenScroll>
        <Text style={styles.title}>이용 전에 꼭 확인해 주세요</Text>
        <Text style={styles.subtitle}>안전한 도움 연결을 위해 아래 내용을 확인해 주세요.</Text>

        <View style={styles.cards}>
          {notices.map((notice) => (
            <Card key={notice.title} style={styles.noticeCard}>
              <View style={[styles.icon, { backgroundColor: `${notice.tint}12` }]}>
                <SymbolView name={notice.symbol} size={22} tintColor={notice.tint} />
              </View>
              <View style={styles.noticeCopy}>
                <Text style={styles.noticeTitle}>{notice.title}</Text>
                <Text style={styles.noticeDescription}>{notice.description}</Text>
              </View>
            </Card>
          ))}
        </View>

        <Card style={styles.policyLinks}>
          <Text style={styles.policyHeading}>정책 자세히 보기</Text>
          <Pressable onPress={() => router.push("/policy/terms")}>
            <Text style={styles.link}>이용약관 ›</Text>
          </Pressable>
          <Pressable onPress={() => router.push("/policy/privacy")}>
            <Text style={styles.link}>개인정보 처리방침 ›</Text>
          </Pressable>
        </Card>

        <View style={styles.consent}>
          <CheckRow
            checked={agreed}
            label="위의 안전 및 데이터 처리 안내를 확인했습니다."
            onPress={() => setAgreed((value) => !value)}
          />
          <PrimaryButton
            disabled={!agreed}
            label="확인했어요"
            onPress={() => router.replace("/onboarding/permissions")}
          />
        </View>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 10, color: colors.textPrimary, fontSize: 23, fontWeight: "800", lineHeight: 31 },
  subtitle: { marginTop: 8, color: colors.textSecondary, fontSize: 14, lineHeight: 22 },
  cards: { gap: 12, marginTop: 24 },
  noticeCard: { flexDirection: "row", gap: 14, padding: 18 },
  icon: { width: 42, height: 42, alignItems: "center", justifyContent: "center", borderRadius: 13 },
  noticeCopy: { flex: 1, gap: 7 },
  noticeTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "700", lineHeight: 22 },
  noticeDescription: { color: colors.textSecondary, fontSize: 13, lineHeight: 21 },
  policyLinks: { gap: 13, marginTop: 12, padding: 18 },
  policyHeading: { color: colors.textSecondary, fontSize: 13, fontWeight: "700" },
  link: { color: colors.primary, fontSize: 14, fontWeight: "600" },
  consent: { gap: 14, marginTop: 16 },
});

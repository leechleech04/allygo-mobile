import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { AppHeader, Card, InlineMessage, PrimaryButton, Screen, ScreenScroll, StepProgress, SwitchRow } from "@/components/ui";
import { apiErrorCode, apiErrorMessage, useAuthStore } from "@/features/auth";
import { colors } from "@/theme/tokens";

import { completeOnboarding, getInitialSettings, saveInitialSettings } from "../api/onboarding-api";
import { InitialSettings } from "../types/onboarding";

const languages = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
];

export function InitialSettingsScreen() {
  const markComplete = useAuthStore((state) => state.markOnboardingComplete);
  const [settings, setSettings] = useState<InitialSettings | null>(null);
  const [language, setLanguage] = useState("ko");
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    void getInitialSettings()
      .then((result) => {
        if (!mounted) return;
        if (result.onboardingCompleted) {
          void markComplete();
          router.replace("/(protected)/initial-setup/complete");
          return;
        }
        setSettings(result);
        setLanguage(result.defaultLanguageCode);
        setNotifications(result.notificationPreferences.every((item) => item.pushEnabled));
        setLocationSharing(result.settings.locationSharingDefault);
      })
      .catch((caught) => mounted && setError(apiErrorMessage(caught)))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [markComplete]);

  const submit = async () => {
    if (!settings) return;
    setSaving(true);
    setError(null);
    try {
      const timezoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      await saveInitialSettings({
        nationalityCode: settings.nationalityCode,
        defaultLanguageCode: language,
        locationSharingDefault: locationSharing,
        timezoneName,
        notificationPreferences: settings.notificationPreferences.map((item) => ({
          ...item,
          pushEnabled: notifications,
          inAppEnabled: notifications,
        })),
      });
      await completeOnboarding();
      await markComplete();
      router.replace("/(protected)/initial-setup/complete");
    } catch (caught) {
      if (apiErrorCode(caught) === "ONBOARDING_ALREADY_COMPLETED") {
        await markComplete();
        router.replace("/(protected)/initial-setup/complete");
        return;
      }
      setError(apiErrorMessage(caught));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Screen><StatusBar style="dark" /><View style={styles.loading}><ActivityIndicator color={colors.primary} size="large" /></View></Screen>;
  }

  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="초기 설정" />
      <ScreenScroll>
        <StepProgress active={3} />
        <Text style={styles.title}>나에게 맞게 설정해 볼까요?</Text>
        <Text style={styles.subtitle}>언어와 도움 연결 방식을 설정하면 더 편리하게 이용할 수 있어요.</Text>
        {settings ? (
          <>
            <Card style={styles.card}>
              <Text style={styles.sectionTitle}>지역 · 언어</Text>
              <Text style={styles.label}>국적</Text>
              <View style={styles.readonly}><Text style={styles.readonlyText}>🇰🇷  대한민국 ({settings.nationalityCode})</Text></View>
              <Text style={styles.label}>기본 언어</Text>
              <View style={styles.languageRow}>
                {languages.map((item) => (
                  <Pressable key={item.code} onPress={() => setLanguage(item.code)} style={[styles.language, language === item.code && styles.languageActive]}>
                    <Text style={[styles.languageLabel, language === item.code && styles.languageLabelActive]}>{item.label}</Text>
                  </Pressable>
                ))}
              </View>
            </Card>
            <Card style={styles.card}>
              <SwitchRow value={notifications} onValueChange={setNotifications} title="알림 받기" description="매칭 결과, 새 메시지와 지원 상태를 놓치지 않도록 알려드려요." />
            </Card>
            <Card style={styles.card}>
              <SwitchRow value={locationSharing} onValueChange={setLocationSharing} title="위치 공유 기본값" description="현장 지원 요청 시 위치 공유 선택을 미리 설정할 수 있어요." />
            </Card>
          </>
        ) : null}
        <InlineMessage message={error} />
        <View style={styles.action}><PrimaryButton disabled={!settings} label="설정 완료" loading={saving} onPress={() => void submit()} /></View>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { marginTop: 18, color: colors.textPrimary, fontSize: 22, fontWeight: "800" },
  subtitle: { marginTop: 8, color: colors.textSecondary, fontSize: 13, lineHeight: 21 },
  card: { gap: 13, marginTop: 14 },
  sectionTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "800" },
  label: { color: colors.textSecondary, fontSize: 12, fontWeight: "600" },
  readonly: { minHeight: 48, justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: 13, paddingHorizontal: 14 },
  readonlyText: { color: colors.textPrimary, fontSize: 14, fontWeight: "600" },
  languageRow: { flexDirection: "row", gap: 8 },
  language: { flex: 1, minHeight: 42, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: 12 },
  languageActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  languageLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: "600" },
  languageLabelActive: { color: colors.primary },
  action: { marginTop: 18 },
});

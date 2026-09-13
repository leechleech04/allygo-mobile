import { SymbolView } from "expo-symbols";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { AppHeader, InlineMessage, PrimaryButton, Screen, ScreenScroll } from "@/components/ui";
import { apiErrorMessage } from "@/features/auth";
import { colors, shadows } from "@/theme/tokens";

import { rememberPermissionSnapshot, syncPendingPermissionSnapshot } from "../api/onboarding-api";
import {
  getDevicePermissionSnapshot,
  PermissionKey,
  requestSelectedPermissions,
} from "../model/device-permissions";
import { PermissionSnapshot } from "../types/onboarding";

const permissions: {
  key: PermissionKey;
  title: string;
  description: string;
  symbol: { ios: string; android: string; web: string };
  tint: string;
  field: keyof PermissionSnapshot;
}[] = [
  { key: "location", title: "위치", description: "현장 지원, 주변 도우미 연결과 이동 경로 안내에 사용해요.", symbol: { ios: "location", android: "location_on", web: "location_on" }, tint: colors.primary, field: "locationStatus" },
  { key: "notification", title: "알림", description: "매칭 결과, 새 메시지와 지원 상태를 빠르게 알려드려요.", symbol: { ios: "bell", android: "notifications", web: "notifications" }, tint: colors.teal, field: "notificationStatus" },
  { key: "camera", title: "카메라", description: "도움 요청 이미지와 인증 자료를 직접 촬영할 때 사용해요.", symbol: { ios: "camera", android: "photo_camera", web: "photo_camera" }, tint: colors.green, field: "cameraStatus" },
  { key: "microphone", title: "마이크", description: "음성으로 도움을 요청하거나 지원 통화를 이용할 때 사용해요.", symbol: { ios: "microphone", android: "mic", web: "mic" }, tint: "#D97706", field: "microphoneStatus" },
];

export function PermissionScreen() {
  const [snapshot, setSnapshot] = useState<PermissionSnapshot | null>(null);
  const [selected, setSelected] = useState<PermissionKey[]>(["location", "camera"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void getDevicePermissionSnapshot().then(setSnapshot).catch(() => undefined);
  }, []);

  const toggle = (key: PermissionKey) => {
    setSelected((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  };

  const finish = async (request: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const next = request
        ? await requestSelectedPermissions(selected)
        : await getDevicePermissionSnapshot();
      setSnapshot(next);
      await rememberPermissionSnapshot(next);
      await syncPendingPermissionSnapshot().catch(() => undefined);
      router.replace("/auth/sign-in");
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="권한 설정" onBack={() => router.back()} />
      <ScreenScroll>
        <Text style={styles.title}>필요한 순간에{`\n`}더 빠르게 도와드릴게요</Text>
        <Text style={styles.subtitle}>권한별 사용 목적을 확인하고 원하는 항목을 허용해 주세요.</Text>
        <View style={styles.list}>
          {permissions.map((permission) => {
            const status = snapshot?.[permission.field];
            const checked = status === "GRANTED" || selected.includes(permission.key);
            return (
              <View key={permission.key} style={[styles.permissionCard, checked && styles.permissionCardSelected]}>
                <View style={[styles.icon, { backgroundColor: `${permission.tint}12` }]}>
                  <SymbolView name={permission.symbol as never} size={23} tintColor={permission.tint} />
                </View>
                <View style={styles.copy}>
                  <Text style={styles.permissionTitle}>{permission.title}</Text>
                  <Text style={styles.description}>{permission.description}</Text>
                  {status === "DENIED" || status === "RESTRICTED" ? (
                    <Text style={styles.denied}>허용 안 됨 · 기기 설정에서 변경할 수 있어요</Text>
                  ) : status === "GRANTED" ? (
                    <Text style={styles.granted}>허용됨</Text>
                  ) : null}
                </View>
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}
                  onPress={() => toggle(permission.key)}
                  style={[styles.selector, checked && styles.selectorChecked]}
                >
                  <Text style={styles.selectorText}>{checked ? "✓" : ""}</Text>
                </Pressable>
              </View>
            );
          })}
        </View>
        <Text style={styles.note}>권한은 기기 설정에서 언제든 변경할 수 있어요. 허용하지 않아도 앱을 둘러볼 수 있습니다.</Text>
        <InlineMessage message={error} />
        <View style={styles.actions}>
          <PrimaryButton loading={loading} label={`선택한 권한 허용 (${selected.length})`} onPress={() => void finish(true)} />
          <PrimaryButton disabled={loading} label="나중에" onPress={() => void finish(false)} secondary />
        </View>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 10, color: colors.textPrimary, fontSize: 23, fontWeight: "800", lineHeight: 31 },
  subtitle: { marginTop: 8, color: colors.textSecondary, fontSize: 14, lineHeight: 22 },
  list: { gap: 12, marginTop: 22 },
  permissionCard: { minHeight: 104, flexDirection: "row", alignItems: "center", gap: 14, borderWidth: 1, borderColor: "transparent", borderRadius: 20, backgroundColor: colors.surface, padding: 16, ...shadows.card },
  permissionCardSelected: { borderColor: "rgba(37,99,235,0.18)", backgroundColor: "#F8FBFF" },
  icon: { width: 46, height: 46, alignItems: "center", justifyContent: "center", borderRadius: 14 },
  copy: { flex: 1, gap: 4 },
  permissionTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "700" },
  description: { color: colors.textSecondary, fontSize: 12, lineHeight: 19 },
  selector: { width: 24, height: 24, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: 7 },
  selectorChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
  selectorText: { color: colors.surface, fontSize: 15, fontWeight: "800" },
  denied: { color: colors.danger, fontSize: 11 },
  granted: { color: "#15803D", fontSize: 11, fontWeight: "700" },
  note: { marginVertical: 18, color: colors.textMuted, fontSize: 12, lineHeight: 19 },
  actions: { gap: 10, paddingBottom: 10 },
});

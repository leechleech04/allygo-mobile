import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card, Field, InlineMessage, PrimaryButton, Screen, ScreenScroll } from "@/components/ui";
import { syncPendingPermissionSnapshot } from "@/features/onboarding/api/onboarding-api";
import { colors } from "@/theme/tokens";

import { apiErrorMessage, login } from "../api/auth-api";
import { useAuthStore } from "../model/auth-store";

export function SignInScreen() {
  const establish = useAuthStore((state) => state.establish);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const valid = loginId.trim().length >= 4 && password.length >= 8;

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const session = await login(loginId, password);
      await establish(session);
      await syncPendingPermissionSnapshot().catch(() => undefined);
      router.replace(
        session.onboardingCompleted
          ? "/(protected)/(traveler-tabs)"
          : "/(protected)/initial-setup",
      );
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <StatusBar style="dark" />
      <ScreenScroll>
        <View style={styles.brand}>
          <View style={styles.logoShell}>
            <Image source={require("../../../../assets/images/allygo-logo.png")} style={styles.logo} />
          </View>
          <Text style={styles.brandName}>AllyGo</Text>
        </View>
        <Text style={styles.title}>다시 만나서 반가워요</Text>
        <Text style={styles.subtitle}>AllyGo에 로그인하고 필요한 도움을 연결해 보세요.</Text>

        <Card style={styles.form}>
          <Field
            autoComplete="username"
            label="아이디"
            onChangeText={setLoginId}
            placeholder="아이디를 입력해 주세요"
            returnKeyType="next"
            value={loginId}
          />
          <Field
            autoComplete="current-password"
            label="비밀번호"
            onChangeText={setPassword}
            onSubmitEditing={() => valid && void submit()}
            placeholder="비밀번호를 입력해 주세요"
            returnKeyType="done"
            secureTextEntry
            value={password}
          />
          <Pressable onPress={() => router.push("/auth/account-recovery")}>
            <Text style={styles.recovery}>아이디·비밀번호 찾기</Text>
          </Pressable>
          <InlineMessage message={error} />
          <PrimaryButton disabled={!valid} label="로그인" loading={loading} onPress={() => void submit()} />
        </Card>

        <View style={styles.signUpRow}>
          <Text style={styles.signUpCopy}>아직 계정이 없으신가요?</Text>
          <Pressable onPress={() => router.push("/auth/sign-up")}>
            <Text style={styles.signUpLink}>회원가입</Text>
          </Pressable>
        </View>
        <View style={styles.policyRow}>
          <Pressable onPress={() => router.push("/policy/terms")}><Text style={styles.policyLink}>이용약관</Text></Pressable>
          <Text style={styles.divider}>|</Text>
          <Pressable onPress={() => router.push("/policy/privacy")}><Text style={styles.policyLink}>개인정보 처리방침</Text></Pressable>
        </View>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: { marginTop: 58, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12 },
  logoShell: { width: 54, height: 54, alignItems: "center", justifyContent: "center", borderRadius: 18, backgroundColor: colors.primarySoft },
  logo: { width: 34, height: 34 },
  brandName: { color: colors.textPrimary, fontSize: 24, fontWeight: "800" },
  title: { marginTop: 26, color: colors.textPrimary, fontSize: 24, fontWeight: "800", textAlign: "center" },
  subtitle: { marginTop: 9, color: colors.textSecondary, fontSize: 14, lineHeight: 22, textAlign: "center" },
  form: { gap: 16, marginTop: 26 },
  recovery: { alignSelf: "flex-end", color: colors.textMuted, fontSize: 12, fontWeight: "600" },
  signUpRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 24 },
  signUpCopy: { color: colors.textSecondary, fontSize: 14 },
  signUpLink: { color: colors.primary, fontSize: 14, fontWeight: "700" },
  policyRow: { flexDirection: "row", justifyContent: "center", gap: 12, marginTop: 110 },
  policyLink: { color: colors.textMuted, fontSize: 12 },
  divider: { color: colors.border },
});

import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { AppHeader, Card, Field, InlineMessage, PrimaryButton, Screen, ScreenScroll } from "@/components/ui";
import { colors } from "@/theme/tokens";

import { apiErrorMessage, confirmPhoneVerification, findLoginId, resetPassword, sendPhoneVerification } from "../api/auth-api";

type Mode = "id" | "password";

function normalizeKoreanPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("0") ? `+82${digits.slice(1)}` : `+${digits.replace(/^\+/, "")}`;
}

export function AccountRecoveryScreen() {
  const [mode, setMode] = useState<Mode>("id");
  const [phone, setPhone] = useState("");
  const [verificationId, setVerificationId] = useState<number | null>(null);
  const [verificationToken, setVerificationToken] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [maskedLoginId, setMaskedLoginId] = useState<string | null>(null);
  const [expiresIn, setExpiresIn] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!verificationId || expiresIn <= 0) return;
    const timer = setInterval(() => setExpiresIn((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [expiresIn, verificationId]);

  const changeMode = (next: Mode) => {
    setMode(next);
    setVerificationId(null);
    setVerificationToken(null);
    setCode("");
    setMaskedLoginId(null);
    setMessage(null);
    setError(null);
  };

  const send = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await sendPhoneVerification(
        normalizeKoreanPhone(phone),
        mode === "id" ? "FIND_LOGIN_ID" : "RESET_PASSWORD",
      );
      setVerificationId(result.verificationId);
      setExpiresIn(result.expiresIn);
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  const verify = async () => {
    if (!verificationId) return;
    setLoading(true);
    setError(null);
    try {
      const result = await confirmPhoneVerification(verificationId, code);
      if (mode === "id") {
        const found = await findLoginId(result.verificationToken);
        setMaskedLoginId(found.maskedLoginId);
        setMessage("가입한 아이디를 찾았어요.");
      } else {
        setVerificationToken(result.verificationToken);
        setMessage("본인 확인이 완료됐어요. 새 비밀번호를 입력해 주세요.");
      }
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  const reset = async () => {
    if (!verificationToken) return;
    setLoading(true);
    setError(null);
    try {
      await resetPassword(verificationToken, newPassword, newPasswordConfirm);
      setMessage("비밀번호가 재설정되었습니다. 새 비밀번호로 로그인해 주세요.");
      setVerificationToken(null);
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="계정 찾기" onBack={() => router.back()} />
      <ScreenScroll>
        <View style={styles.tabs}>
          <Tab active={mode === "id"} label="아이디 찾기" onPress={() => changeMode("id")} />
          <Tab active={mode === "password"} label="비밀번호 재설정" onPress={() => changeMode("password")} />
        </View>
        <Text style={styles.title}>{mode === "id" ? "아이디를 찾아드릴게요" : "비밀번호를 다시 설정해요"}</Text>
        <Text style={styles.subtitle}>가입하신 휴대폰 번호로 본인 인증을 진행해 주세요.</Text>
        <Card style={styles.form}>
          <Field editable={false} label="국가번호" value="🇰🇷  대한민국   +82" />
          <Field editable={!verificationId} keyboardType="phone-pad" label="휴대폰 번호" onChangeText={setPhone} placeholder="010 1234 5678" value={phone} />
          {!verificationId ? (
            <PrimaryButton disabled={phone.replace(/\D/g, "").length < 10} label="인증번호 받기" loading={loading} onPress={() => void send()} />
          ) : !verificationToken && !maskedLoginId ? (
            <>
              <Field keyboardType="number-pad" label={`인증번호 · ${Math.floor(expiresIn / 60)}:${String(expiresIn % 60).padStart(2, "0")}`} maxLength={6} onChangeText={(value) => setCode(value.replace(/\D/g, ""))} placeholder="6자리 인증번호" value={code} />
              <PrimaryButton disabled={code.length !== 6 || expiresIn === 0} label="본인 확인" loading={loading} onPress={() => void verify()} />
            </>
          ) : null}

          {maskedLoginId ? (
            <View style={styles.result}><Text style={styles.resultLabel}>가입한 아이디</Text><Text style={styles.resultValue}>{maskedLoginId}</Text></View>
          ) : null}

          {verificationToken ? (
            <>
              <Field label="새 비밀번호" onChangeText={setNewPassword} placeholder="영문·숫자·특수문자 포함 8자 이상" secureTextEntry value={newPassword} />
              <Field error={newPasswordConfirm && newPassword !== newPasswordConfirm ? "비밀번호가 일치하지 않습니다." : null} label="새 비밀번호 확인" onChangeText={setNewPasswordConfirm} placeholder="한 번 더 입력해 주세요" secureTextEntry value={newPasswordConfirm} />
              <PrimaryButton disabled={newPassword.length < 8 || newPassword !== newPasswordConfirm} label="비밀번호 재설정" loading={loading} onPress={() => void reset()} />
            </>
          ) : null}
          <InlineMessage message={message} tone="success" />
          <InlineMessage message={error} />
          {(maskedLoginId || (message && !verificationToken && mode === "password")) ? (
            <PrimaryButton label="로그인으로 돌아가기" onPress={() => router.replace("/auth/sign-in")} secondary />
          ) : null}
        </Card>
      </ScreenScroll>
    </Screen>
  );
}

function Tab({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.tab, active && styles.tabActive]}><Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  tabs: { flexDirection: "row", borderRadius: 14, backgroundColor: "#F1F5F9", padding: 3 },
  tab: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center", borderRadius: 11 },
  tabActive: { backgroundColor: colors.primary },
  tabLabel: { color: colors.textSecondary, fontSize: 14, fontWeight: "700" },
  tabLabelActive: { color: colors.surface },
  title: { marginTop: 24, color: colors.textPrimary, fontSize: 22, fontWeight: "800" },
  subtitle: { marginTop: 8, color: colors.textSecondary, fontSize: 13, lineHeight: 21 },
  form: { gap: 16, marginTop: 20 },
  result: { alignItems: "center", gap: 8, borderRadius: 14, backgroundColor: colors.primarySoft, padding: 20 },
  resultLabel: { color: colors.textSecondary, fontSize: 12 },
  resultValue: { color: colors.primary, fontSize: 22, fontWeight: "800" },
});

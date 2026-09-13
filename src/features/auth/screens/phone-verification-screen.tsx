import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { AppHeader, Card, Field, InlineMessage, PrimaryButton, Screen, ScreenScroll, StepProgress } from "@/components/ui";
import { syncPendingPermissionSnapshot } from "@/features/onboarding/api/onboarding-api";
import { colors } from "@/theme/tokens";

import { apiErrorMessage, confirmPhoneVerification, sendPhoneVerification, signUp } from "../api/auth-api";
import { useAuthStore } from "../model/auth-store";
import { useSignUpStore } from "../model/sign-up-store";

function normalizeKoreanPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) return `+82${digits.slice(1)}`;
  if (digits.startsWith("82")) return `+${digits}`;
  return value.startsWith("+") ? `+${digits}` : `+82${digits}`;
}

function clock(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export function PhoneVerificationScreen() {
  const draft = useSignUpStore((state) => state.draft);
  const updateDraft = useSignUpStore((state) => state.update);
  const resetDraft = useSignUpStore((state) => state.reset);
  const establish = useAuthStore((state) => state.establish);
  const [verificationId, setVerificationId] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [expiresIn, setExpiresIn] = useState(0);
  const [resendIn, setResendIn] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!verificationId) return;
    const timer = setInterval(() => {
      setExpiresIn((value) => Math.max(0, value - 1));
      setResendIn((value) => Math.max(0, value - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [verificationId]);

  const phoneValid = draft.phoneNumber.replace(/\D/g, "").length >= 10;

  const send = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await sendPhoneVerification(normalizeKoreanPhone(draft.phoneNumber), "SIGN_UP");
      setVerificationId(result.verificationId);
      setExpiresIn(result.expiresIn);
      setResendIn(result.resendAvailableIn);
      setCode("");
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  const confirm = async () => {
    if (!verificationId) return;
    setLoading(true);
    setError(null);
    try {
      const verified = await confirmPhoneVerification(verificationId, code);
      const session = await signUp(draft, verified.verificationToken);
      await establish(session);
      await syncPendingPermissionSnapshot().catch(() => undefined);
      resetDraft();
      router.replace("/(protected)/initial-setup");
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="휴대폰 인증" onBack={() => router.back()} />
      <ScreenScroll>
        <StepProgress active={2} />
        <Text style={styles.title}>휴대폰 번호를 인증해 주세요</Text>
        <Text style={styles.subtitle}>안전한 서비스 이용과 계정 보호를 위해 본인 확인이 필요해요.</Text>
        <Card style={styles.form}>
          <Field editable={false} label="국가번호" value="🇰🇷  대한민국   +82" />
          <Field
            editable={!verificationId}
            keyboardType="phone-pad"
            label="휴대폰 번호"
            onChangeText={(phoneNumber) => updateDraft({ phoneNumber })}
            placeholder="010 1234 5678"
            value={draft.phoneNumber}
          />
          {!verificationId ? (
            <PrimaryButton disabled={!phoneValid} label="인증번호 받기" loading={loading} onPress={() => void send()} />
          ) : (
            <>
              <Field
                keyboardType="number-pad"
                label={`인증번호 · 남은 시간 ${clock(expiresIn)}`}
                maxLength={6}
                onChangeText={(value) => setCode(value.replace(/\D/g, ""))}
                placeholder="6자리 인증번호"
                value={code}
              />
              <Pressable disabled={resendIn > 0 || loading} onPress={() => void send()}>
                <Text style={[styles.resend, resendIn > 0 && styles.resendDisabled]}>
                  {resendIn > 0 ? `재전송까지 ${resendIn}초` : "인증번호 재전송"}
                </Text>
              </Pressable>
              <PrimaryButton disabled={code.length !== 6 || expiresIn === 0} label="인증 완료" loading={loading} onPress={() => void confirm()} />
            </>
          )}
          <InlineMessage message={error} />
        </Card>
      </ScreenScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 24, color: colors.textPrimary, fontSize: 23, fontWeight: "800" },
  subtitle: { marginTop: 9, color: colors.textSecondary, fontSize: 14, lineHeight: 22 },
  form: { gap: 17, marginTop: 24 },
  resend: { alignSelf: "flex-end", color: colors.primary, fontSize: 12, fontWeight: "700" },
  resendDisabled: { color: colors.textMuted },
});

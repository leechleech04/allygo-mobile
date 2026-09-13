import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { AppHeader, Card, CheckRow, Field, InlineMessage, PrimaryButton, Screen, ScreenScroll, StepProgress } from "@/components/ui";
import { colors } from "@/theme/tokens";

import { useSignUpStore } from "../model/sign-up-store";

const loginIdPattern = /^[a-z0-9_]{4,50}$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,64}$/;

export function SignUpScreen() {
  const draft = useSignUpStore((state) => state.draft);
  const update = useSignUpStore((state) => state.update);
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [touched, setTouched] = useState(false);

  const loginIdValid = loginIdPattern.test(draft.loginId.trim().toLowerCase());
  const passwordValid = passwordPattern.test(draft.password);
  const passwordMatches = draft.password === draft.passwordConfirm;
  const profileValid = draft.name.trim().length > 0 && draft.nickname.trim().length >= 2;
  const valid = loginIdValid && passwordValid && passwordMatches && profileValid && terms && privacy && draft.safetyAgreed;

  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title="회원가입" onBack={() => router.back()} />
      <ScreenScroll>
        <StepProgress active={1} />
        <Text style={styles.title}>AllyGo와 함께 시작해요</Text>
        <Text style={styles.subtitle}>안전한 도움 연결을 위해 기본 정보를 입력해 주세요.</Text>
        <Card style={styles.form}>
          <Field error={touched && !loginIdValid ? "영문 소문자, 숫자, 밑줄로 4자 이상 입력해 주세요." : null} label="아이디" onChangeText={(loginId) => update({ loginId })} placeholder="사용할 아이디를 입력해 주세요" value={draft.loginId} />
          <Field error={touched && !passwordValid ? "영문, 숫자, 특수문자를 포함해 8자 이상 입력해 주세요." : null} label="비밀번호" onChangeText={(password) => update({ password })} placeholder="비밀번호를 입력해 주세요" secureTextEntry value={draft.password} />
          <Field error={touched && !passwordMatches ? "비밀번호가 일치하지 않습니다." : null} label="비밀번호 확인" onChangeText={(passwordConfirm) => update({ passwordConfirm })} placeholder="비밀번호를 한 번 더 입력해 주세요" secureTextEntry value={draft.passwordConfirm} />
          <Field label="이름" onChangeText={(name) => update({ name })} placeholder="이름을 입력해 주세요" value={draft.name} />
          <Field label="닉네임" onChangeText={(nickname) => update({ nickname })} placeholder="서비스에서 사용할 닉네임" value={draft.nickname} />
          <Field editable={false} label="국적" value="대한민국 (KR)" />
        </Card>

        <Card style={styles.agreements}>
          <CheckRow checked={terms && privacy && draft.safetyAgreed} label="전체 동의" onPress={() => { const next = !(terms && privacy && draft.safetyAgreed); setTerms(next); setPrivacy(next); update({ safetyAgreed: next }); }} />
          <View style={styles.rule} />
          <PolicyRow checked={terms} label="서비스 이용약관" onPress={() => setTerms((value) => !value)} route="/policy/terms" />
          <PolicyRow checked={privacy} label="개인정보 처리방침" onPress={() => setPrivacy((value) => !value)} route="/policy/privacy" />
          <CheckRow checked={draft.safetyAgreed} badge="필수" label="안전 및 위치정보 안내" onPress={() => update({ safetyAgreed: !draft.safetyAgreed })} />
        </Card>
        <InlineMessage message={touched && !valid ? "필수 정보를 올바르게 입력하고 모든 필수 안내에 동의해 주세요." : null} />
        <View style={styles.action}>
          <PrimaryButton label="휴대폰 인증하기" onPress={() => { setTouched(true); if (valid) router.push("/auth/phone-verification"); }} />
        </View>
      </ScreenScroll>
    </Screen>
  );
}

function PolicyRow({ checked, label, onPress, route }: { checked: boolean; label: string; onPress: () => void; route: "/policy/terms" | "/policy/privacy" }) {
  return (
    <View style={styles.policyRow}>
      <View style={styles.policyCheck}><CheckRow checked={checked} badge="필수" label={label} onPress={onPress} /></View>
      <Pressable onPress={() => router.push(route)}><Text style={styles.chevron}>›</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 18, color: colors.textPrimary, fontSize: 22, fontWeight: "800" },
  subtitle: { marginTop: 8, color: colors.textSecondary, fontSize: 13, lineHeight: 21 },
  form: { gap: 16, marginTop: 20 },
  agreements: { gap: 4, marginTop: 14, paddingVertical: 12 },
  rule: { height: 1, backgroundColor: "#F1F5F9" },
  policyRow: { flexDirection: "row", alignItems: "center" },
  policyCheck: { flex: 1 },
  chevron: { color: colors.textMuted, fontSize: 24, paddingHorizontal: 8 },
  action: { marginTop: 16 },
});

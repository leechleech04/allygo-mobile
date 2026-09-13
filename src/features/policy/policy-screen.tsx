import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import { AppHeader, Card, Screen, ScreenScroll } from "@/components/ui";
import { colors } from "@/theme/tokens";

interface PolicySection {
  title: string;
  body: string;
}

export function PolicyScreen({
  title,
  documentTitle,
  version,
  sections,
}: {
  title: string;
  documentTitle: string;
  version: string;
  sections: PolicySection[];
}) {
  return (
    <Screen>
      <StatusBar style="dark" />
      <AppHeader title={title} onBack={() => router.back()} />
      <ScreenScroll>
        <Card style={styles.summary}>
          <View style={styles.titleRow}>
            <Text style={styles.documentTitle}>{documentTitle}</Text>
            <Text style={styles.latest}>최신</Text>
          </View>
          <Text style={styles.metadata}>버전 {version}   ·   시행일 2025.12.01</Text>
          <Text style={styles.announced}>공고일 2025.11.15</Text>
        </Card>
        <Card style={styles.body}>
          <Text style={styles.bodyTitle}>{documentTitle}</Text>
          {sections.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionBody}>{section.body}</Text>
            </View>
          ))}
          <Text style={styles.footer}>본 문서는 표시된 시행일부터 적용됩니다.</Text>
        </Card>
      </ScreenScroll>
    </Screen>
  );
}

export const termsSections: PolicySection[] = [
  { title: "제1조 (목적)", body: "이 약관은 AllyGo 서비스의 이용과 관련하여 회사와 회원 간의 권리·의무 및 책임 사항을 규정함을 목적으로 합니다." },
  { title: "제2조 (정의)", body: "서비스는 AllyGo 플랫폼과 관련 서비스 일체를 말합니다. 여행객은 도움을 요청하는 회원, 도우미는 현장 또는 원격 지원을 제공하는 회원을 말합니다." },
  { title: "제3조 (약관의 효력 및 변경)", body: "약관은 서비스 화면에 게시하거나 기타 방법으로 공지함으로써 효력이 발생합니다. 회사는 관련 법령을 위반하지 않는 범위에서 약관을 개정할 수 있습니다." },
  { title: "제4조 (서비스의 제공)", body: "여행객과 도우미 간 매칭, 채팅과 통화, 위치 기반 현장 지원 연결 및 별도 공지하는 부가 서비스를 제공합니다." },
  { title: "제5조 (이용자의 의무)", body: "회원은 허위 정보 제공, 타인 정보 도용, 불법 콘텐츠 게시, 서비스 운영 방해 등 법령과 운영 정책에 반하는 행위를 해서는 안 됩니다." },
  { title: "제6조 (개인정보 보호)", body: "회사는 관련 법령에 따라 회원의 개인정보를 보호하며 세부 내용은 개인정보 처리방침에서 확인할 수 있습니다." },
  { title: "제7조 (서비스 이용 제한)", body: "운영 정책을 중대하게 위반한 경우 서비스 이용이 제한될 수 있으며, 회원은 고객센터를 통해 이의를 제기할 수 있습니다." },
  { title: "제8조 (분쟁 해결 및 준거법)", body: "서비스 관련 분쟁은 대한민국 법률에 따라 해석·적용합니다." },
];

export const privacySections: PolicySection[] = [
  { title: "제1조 (처리하는 개인정보 항목)", body: "계정, 휴대폰 본인 확인, 도움 요청, 채팅, 기기 및 접속 기록을 처리합니다. 위치 정보는 현장 지원 요청 시 이용자 동의 후 필요한 범위에서 처리합니다." },
  { title: "제2조 (처리 목적)", body: "회원 가입과 계정 관리, 안전한 도움 연결, 본인 인증, 서비스 운영 및 개선을 위해 정보를 사용합니다." },
  { title: "제3조 (보유 및 이용기간)", body: "목적 달성 또는 동의 철회 후 안전하게 파기합니다. 현재 위치는 최대 24시간, 세션 최신 위치는 세션 종료 후 24시간 보관하며 법적 의무가 있으면 해당 기간을 따릅니다." },
  { title: "제4조 (제3자 제공)", body: "원칙적으로 개인정보를 제3자에게 제공하지 않습니다. 이용자가 사전에 동의했거나 법령에 따른 요구가 있는 경우에만 예외로 합니다." },
  { title: "제5조 (처리 위탁)", body: "결제, 번역 등 서비스 제공에 필요한 업무를 위탁할 수 있으며 계약을 통해 개인정보 보호 의무를 관리합니다." },
  { title: "제6조 (파기 절차 및 방법)", body: "보유기간이 경과하거나 처리 목적이 달성된 정보는 복구할 수 없는 방법으로 파기합니다." },
  { title: "제7조 (이용자 권리)", body: "이용자는 개인정보 열람, 정정·삭제, 처리 정지 및 동의 철회를 요청할 수 있습니다." },
  { title: "제8조 (안전성 확보 조치)", body: "암호화, 접근 통제, 접근 이력 기록과 정기적인 교육 및 감사를 통해 정보를 보호합니다." },
  { title: "제9조 (문의처)", body: "개인정보 관련 문의는 서비스 내 고객센터 또는 privacy@allygo.app으로 접수할 수 있습니다." },
];

const styles = StyleSheet.create({
  summary: { marginTop: 10 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  documentTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: "800" },
  latest: { borderRadius: 7, backgroundColor: "rgba(34,197,94,0.1)", color: "#15803D", fontSize: 10, fontWeight: "700", paddingHorizontal: 6, paddingVertical: 3 },
  metadata: { marginTop: 9, color: colors.textSecondary, fontSize: 12, fontWeight: "600" },
  announced: { marginTop: 6, color: colors.textMuted, fontSize: 11 },
  body: { marginTop: 14, paddingBottom: 26 },
  bodyTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: "800" },
  section: { gap: 9, borderBottomWidth: 1, borderBottomColor: "#F1F5F9", paddingVertical: 20 },
  sectionTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "800" },
  sectionBody: { color: colors.textSecondary, fontSize: 13, lineHeight: 22 },
  footer: { marginTop: 22, color: colors.textMuted, fontSize: 11, textAlign: "center" },
});

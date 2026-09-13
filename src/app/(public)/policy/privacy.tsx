import { PolicyScreen, privacySections } from "@/features/policy/policy-screen";

export default function PrivacyScreen() {
  return <PolicyScreen documentTitle="AllyGo 개인정보 처리방침" sections={privacySections} title="개인정보 처리방침" version="v1.8" />;
}

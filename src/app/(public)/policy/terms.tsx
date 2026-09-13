import { PolicyScreen, termsSections } from "@/features/policy/policy-screen";

export default function TermsScreen() {
  return <PolicyScreen documentTitle="AllyGo 서비스 이용약관" sections={termsSections} title="서비스 이용약관" version="v2.4" />;
}

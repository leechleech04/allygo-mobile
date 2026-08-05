import AsyncStorage from "@react-native-async-storage/async-storage";

export const onboardingCompletedStorageKey =
  "@allygo/onboarding-completed";

export async function hasCompletedOnboardingIntroduction() {
  // 항상 온보딩을 표시하기 위해 완료 여부를 false로 반환합니다.
  return false;
}

export async function completeOnboardingIntroduction() {
  // 완료 저장을 하지 않도록 no-op 처리합니다.
  return;
}

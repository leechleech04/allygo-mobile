import AsyncStorage from "@react-native-async-storage/async-storage";

export const onboardingCompletedStorageKey =
  "@allygo/onboarding-completed";

export async function hasCompletedOnboardingIntroduction() {
  return (
    (await AsyncStorage.getItem(onboardingCompletedStorageKey)) === "true"
  );
}

export async function completeOnboardingIntroduction() {
  await AsyncStorage.setItem(onboardingCompletedStorageKey, "true");
}

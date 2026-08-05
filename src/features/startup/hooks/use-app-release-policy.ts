import { useQuery } from "@tanstack/react-query";
import { Platform } from "react-native";

import { getAppReleasePolicy } from "../api/get-app-release-policy";
import { AppPlatform } from "../types/app-release-policy";

export const appReleasePolicyQueryKey = (platform: AppPlatform) =>
  ["app-release-policy", platform] as const;

export function useAppReleasePolicy() {
  const platform: AppPlatform =
    Platform.OS === "ios" ? "IOS" : "ANDROID";

  return useQuery({
    queryKey: appReleasePolicyQueryKey(platform),
    queryFn: () => getAppReleasePolicy(platform),
  });
}

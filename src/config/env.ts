const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

const positiveNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = {
  apiBaseUrl: trimTrailingSlash(
    process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://10.0.2.2:8080",
  ),
  policyDocumentIds: {
    terms: positiveNumber(process.env.EXPO_PUBLIC_TERMS_POLICY_ID, 101),
    privacy: positiveNumber(process.env.EXPO_PUBLIC_PRIVACY_POLICY_ID, 102),
    safety: positiveNumber(process.env.EXPO_PUBLIC_SAFETY_POLICY_ID, 103),
  },
} as const;

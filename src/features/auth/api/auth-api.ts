import { AxiosError } from "axios";

import { env } from "@/config/env";
import { apiClient } from "@/services/api/client";
import { ApiErrorResponse, ApiResponse } from "@/types/api";

import { getOrCreateDeviceId } from "../model/token-storage";
import {
  AuthSessionPayload,
  PhoneVerificationConfirmed,
  PhoneVerificationSent,
  SignUpDraft,
  VerificationPurpose,
} from "../types/auth";

export async function sendPhoneVerification(
  phoneNumber: string,
  purpose: VerificationPurpose,
) {
  const response = await apiClient.post<ApiResponse<PhoneVerificationSent>>(
    "/api/auth/phone-verifications",
    { phoneNumber, purpose },
  );
  return response.data.data;
}

export async function confirmPhoneVerification(
  verificationId: number,
  verificationCode: string,
) {
  const response = await apiClient.post<ApiResponse<PhoneVerificationConfirmed>>(
    `/api/auth/phone-verifications/${verificationId}/confirm`,
    { verificationCode },
  );
  return response.data.data;
}

export async function login(loginId: string, password: string) {
  const deviceId = await getOrCreateDeviceId();
  const response = await apiClient.post<ApiResponse<AuthSessionPayload>>(
    "/api/auth/login",
    { loginId: loginId.trim().toLowerCase(), password, deviceId },
  );
  return response.data.data;
}

export async function signUp(draft: SignUpDraft, verificationToken: string) {
  const deviceId = await getOrCreateDeviceId();
  const response = await apiClient.post<ApiResponse<AuthSessionPayload>>(
    "/api/auth/sign-up",
    {
      verificationToken,
      loginId: draft.loginId.trim().toLowerCase(),
      password: draft.password,
      passwordConfirm: draft.passwordConfirm,
      name: draft.name.trim(),
      nickname: draft.nickname.trim(),
      nationalityCode: draft.nationalityCode,
      policyAgreements: [
        { policyDocumentId: env.policyDocumentIds.terms, agreed: true },
        { policyDocumentId: env.policyDocumentIds.privacy, agreed: true },
        { policyDocumentId: env.policyDocumentIds.safety, agreed: draft.safetyAgreed },
      ],
      deviceId,
    },
  );
  return { ...response.data.data, currentUiMode: "TRAVELER" };
}

export async function findLoginId(verificationToken: string) {
  const response = await apiClient.post<ApiResponse<{ maskedLoginId: string }>>(
    "/api/auth/login-id/find",
    { verificationToken },
  );
  return response.data.data;
}

export async function resetPassword(
  verificationToken: string,
  newPassword: string,
  newPasswordConfirm: string,
) {
  await apiClient.post("/api/auth/password/reset", {
    verificationToken,
    newPassword,
    newPasswordConfirm,
  });
}

export function apiErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const body = error.response?.data as ApiErrorResponse | undefined;
    if (body?.message) return body.message;
    if (!error.response) return "연결 상태를 확인하고 다시 시도해 주세요.";
  }
  return "일시적인 문제가 발생했어요. 잠시 후 다시 시도해 주세요.";
}

export function apiErrorCode(error: unknown) {
  if (!(error instanceof AxiosError)) return null;
  return (error.response?.data as ApiErrorResponse | undefined)?.code ?? null;
}

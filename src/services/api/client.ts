import { AxiosHeaders, create, InternalAxiosRequestConfig } from "axios";

import { env } from "@/config/env";
import { useAuthStore } from "@/features/auth/model/auth-store";
import { refreshStoredSession } from "@/features/auth/model/session-manager";
import { readStoredSession } from "@/features/auth/model/token-storage";

type RetryableRequest = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
  _authSessionUserId?: number;
};

const unauthenticatedPaths = [
  "/api/app-release-policy",
  "/api/auth/login",
  "/api/auth/sign-up",
  "/api/auth/login-id/find",
  "/api/auth/password/reset",
  "/api/auth/phone-verifications",
  "/api/auth/token/refresh",
];

function isUnauthenticatedRequest(url?: string) {
  return unauthenticatedPaths.some((path) => url?.startsWith(path));
}

function authorizationToken(headers: RetryableRequest["headers"]) {
  if (!headers) return null;
  const value = AxiosHeaders.from(headers).get("Authorization");
  if (typeof value !== "string" || !value.startsWith("Bearer ")) return null;
  return value.slice("Bearer ".length);
}

export const apiClient = create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  if (isUnauthenticatedRequest(config.url)) return config;
  const session = await readStoredSession();
  if (session) {
    const request = config as RetryableRequest;
    request._authSessionUserId = session.user.userId;
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config as RetryableRequest | undefined;
    if (
      error.response?.status !== 401 ||
      !request ||
      request._authRetry ||
      isUnauthenticatedRequest(request.url)
    ) {
      throw error;
    }

    const sentAccessToken = authorizationToken(request.headers);
    if (!sentAccessToken) throw error;

    request._authRetry = true;
    try {
      const current = await readStoredSession();
      let session;
      if (current && current.accessToken !== sentAccessToken) {
        if (current.user.userId !== request._authSessionUserId) throw error;
        session = current;
      } else {
        session = await refreshStoredSession();
      }

      if (!session) {
        useAuthStore.setState({ session: null, status: "anonymous" });
        throw error;
      }

      useAuthStore.setState({ session, status: "authenticated" });
      request.headers = AxiosHeaders.from(request.headers);
      request.headers.set("Authorization", `Bearer ${session.accessToken}`);
      return apiClient.request(request);
    } catch (refreshError) {
      const remaining = await readStoredSession();
      if (!remaining) {
        useAuthStore.setState({ session: null, status: "anonymous" });
      }
      throw refreshError;
    }
  },
);

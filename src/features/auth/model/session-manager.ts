import { AxiosError, create } from "axios";

import { env } from "@/config/env";
import { ApiResponse } from "@/types/api";

import { AuthTokenPayload, StoredSession } from "../types/auth";
import {
  clearStoredSessionIfCurrent,
  readStoredSession,
  replaceStoredSessionTokens,
} from "./token-storage";

const accessTokenRefreshBufferMs = 30_000;

const refreshClient = create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: { Accept: "application/json" },
});

let refreshPromise: Promise<StoredSession | null> | null = null;

function expiresAt(expiresInSeconds: number, now: number) {
  return now + Math.max(0, expiresInSeconds) * 1_000;
}

export function createStoredSession(
  payload: import("../types/auth").AuthSessionPayload,
  now = Date.now(),
): StoredSession {
  const {
    accessToken,
    refreshToken,
    accessTokenExpiresIn,
    refreshTokenExpiresIn,
    ...user
  } = payload;

  return {
    accessToken,
    refreshToken,
    accessTokenExpiresAt: expiresAt(accessTokenExpiresIn, now),
    refreshTokenExpiresAt: expiresAt(refreshTokenExpiresIn, now),
    user,
  };
}

export function hasUsableAccessToken(session: StoredSession, now = Date.now()) {
  return (
    typeof session.accessTokenExpiresAt === "number" &&
    session.accessTokenExpiresAt > now + accessTokenRefreshBufferMs
  );
}

function isTerminalRefreshFailure(error: unknown) {
  if (!(error instanceof AxiosError)) return false;
  const status = error.response?.status;
  return status === 400 || status === 401 || status === 403;
}

async function performRefresh() {
  const session = await readStoredSession();
  if (!session) return null;

  const refreshToken = session.refreshToken;
  if (
    typeof session.refreshTokenExpiresAt === "number" &&
    session.refreshTokenExpiresAt <= Date.now()
  ) {
    await clearStoredSessionIfCurrent(refreshToken);
    return null;
  }

  try {
    const response = await refreshClient.post<ApiResponse<AuthTokenPayload>>(
      "/api/auth/token/refresh",
      { refreshToken },
    );
    const tokens = response.data.data;
    const now = Date.now();
    return await replaceStoredSessionTokens(refreshToken, {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      accessTokenExpiresAt: expiresAt(tokens.accessTokenExpiresIn, now),
      refreshTokenExpiresAt: expiresAt(tokens.refreshTokenExpiresIn, now),
    });
  } catch (error) {
    if (isTerminalRefreshFailure(error)) {
      await clearStoredSessionIfCurrent(refreshToken);
    }
    throw error;
  }
}

export function refreshStoredSession() {
  if (!refreshPromise) {
    refreshPromise = performRefresh().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

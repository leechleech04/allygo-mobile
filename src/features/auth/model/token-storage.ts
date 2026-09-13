import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { StoredSession } from "../types/auth";

const sessionKey = "allygo.auth.session";
const deviceIdKey = "@allygo/device-id";
let sessionOperation = Promise.resolve();

async function secureStoreAvailable() {
  return Platform.OS !== "web" && (await SecureStore.isAvailableAsync());
}

function serializeSessionOperation<T>(operation: () => Promise<T>) {
  const result = sessionOperation.then(operation);
  sessionOperation = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function readStoredSessionUnsafe(): Promise<StoredSession | null> {
  const raw = (await secureStoreAvailable())
    ? await SecureStore.getItemAsync(sessionKey)
    : await AsyncStorage.getItem(sessionKey);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as Partial<StoredSession>;
    if (
      typeof session.accessToken !== "string" ||
      typeof session.refreshToken !== "string" ||
      !session.user ||
      typeof session.user !== "object"
    ) {
      await clearStoredSessionUnsafe();
      return null;
    }
    return session as StoredSession;
  } catch {
    await clearStoredSessionUnsafe();
    return null;
  }
}

async function writeStoredSessionUnsafe(session: StoredSession) {
  const raw = JSON.stringify(session);
  if (await secureStoreAvailable()) {
    await SecureStore.setItemAsync(sessionKey, raw);
  } else {
    await AsyncStorage.setItem(sessionKey, raw);
  }
}

async function clearStoredSessionUnsafe() {
  if (await secureStoreAvailable()) {
    await SecureStore.deleteItemAsync(sessionKey);
  } else {
    await AsyncStorage.removeItem(sessionKey);
  }
}

export function readStoredSession() {
  return serializeSessionOperation(readStoredSessionUnsafe);
}

export function writeStoredSession(session: StoredSession) {
  return serializeSessionOperation(() => writeStoredSessionUnsafe(session));
}

export function clearStoredSession() {
  return serializeSessionOperation(clearStoredSessionUnsafe);
}

export function clearStoredSessionIfCurrent(refreshToken: string) {
  return serializeSessionOperation(async () => {
    const current = await readStoredSessionUnsafe();
    if (current?.refreshToken !== refreshToken) return false;
    await clearStoredSessionUnsafe();
    return true;
  });
}

export function replaceStoredSessionTokens(
  refreshToken: string,
  tokens: Pick<
    StoredSession,
    | "accessToken"
    | "refreshToken"
    | "accessTokenExpiresAt"
    | "refreshTokenExpiresAt"
  >,
) {
  return serializeSessionOperation(async () => {
    const current = await readStoredSessionUnsafe();
    if (!current || current.refreshToken !== refreshToken) return current;

    const next = { ...current, ...tokens };
    await writeStoredSessionUnsafe(next);
    return next;
  });
}

export async function readAccessToken() {
  return (await readStoredSession())?.accessToken ?? null;
}

export async function getOrCreateDeviceId() {
  const current = await AsyncStorage.getItem(deviceIdKey);
  if (current) return current;
  const next = `allygo-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  await AsyncStorage.setItem(deviceIdKey, next);
  return next;
}

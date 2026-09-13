import AsyncStorage from "@react-native-async-storage/async-storage";

import { readAccessToken } from "@/features/auth/model/token-storage";
import { apiClient } from "@/services/api/client";
import { ApiResponse } from "@/types/api";

import { InitialSettings, PermissionSnapshot } from "../types/onboarding";

const pendingPermissionsKey = "@allygo/pending-permission-snapshot";

export async function getInitialSettings() {
  const response = await apiClient.get<ApiResponse<InitialSettings>>(
    "/api/onboarding/initial-settings",
  );
  return response.data.data;
}

export async function saveInitialSettings(settings: {
  nationalityCode: string;
  defaultLanguageCode: string;
  locationSharingDefault: boolean;
  timezoneName: string;
  notificationPreferences: InitialSettings["notificationPreferences"];
}) {
  const response = await apiClient.put<ApiResponse<InitialSettings>>(
    "/api/onboarding/initial-settings",
    settings,
  );
  return response.data.data;
}

export async function completeOnboarding() {
  const response = await apiClient.post<
    ApiResponse<{ onboardingCompleted: boolean; onboardingCompletedAt: string }>
  >("/api/onboarding/complete");
  return response.data.data;
}

export async function savePermissionSnapshot(snapshot: PermissionSnapshot) {
  const { updatedAt: _updatedAt, ...request } = snapshot;
  const response = await apiClient.put<
    ApiResponse<{ permissionSnapshot: PermissionSnapshot }>
  >("/api/onboarding/permissions", request);
  return response.data.data.permissionSnapshot;
}

export async function rememberPermissionSnapshot(snapshot: PermissionSnapshot) {
  await AsyncStorage.setItem(pendingPermissionsKey, JSON.stringify(snapshot));
}

export async function syncPendingPermissionSnapshot() {
  const token = await readAccessToken();
  if (!token) return;
  const raw = await AsyncStorage.getItem(pendingPermissionsKey);
  if (!raw) return;
  const snapshot = JSON.parse(raw) as PermissionSnapshot;
  await savePermissionSnapshot(snapshot);
  await AsyncStorage.removeItem(pendingPermissionsKey);
}
